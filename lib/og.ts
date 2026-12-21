import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

// 서버에서만 사용 (Route Handler, Server Action)

export type OpenGraph = {
  url: string;
  title: string;
  description: string | null;
  image: string | null;
  siteName: string | null;
};

export class OpenGraphError extends Error {
  constructor(
    message: string,
    readonly status: 400 | 422 | 502 | 504,
  ) {
    super(message);
    this.name = "OpenGraphError";
  }
}

const TIMEOUT_MS = 5000;
const MAX_REDIRECTS = 5;
// OG 태그는 <head> 안에 있으므로 앞부분만 읽는다
const MAX_BYTES = 1024 * 1024;
const USER_AGENT = "Mozilla/5.0 (compatible; OnebiteLinkBot/1.0; +opengraph)";

/* ---------------- URL 검증 ---------------- */

// 사용자 입력을 http(s) URL로 정규화. 스킴이 없으면 https를 붙인다.
export function normalizeUrl(input: string): URL {
  const trimmed = input.trim();
  if (!trimmed) throw new OpenGraphError("링크를 입력해 주세요.", 400);

  const withScheme = /^[a-z][a-z\d+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`;
  let url: URL;
  try {
    url = new URL(withScheme);
  } catch {
    throw new OpenGraphError("올바른 링크 형식이 아니에요.", 400);
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new OpenGraphError("http 또는 https 링크만 저장할 수 있어요.", 400);
  }
  if (url.username || url.password) {
    throw new OpenGraphError("아이디·비밀번호가 포함된 링크는 저장할 수 없어요.", 400);
  }
  return url;
}

// 서버 내부망(localhost, 사설 IP 등)으로의 요청을 막아 SSRF를 방지
function isPrivateIp(ip: string): boolean {
  if (isIP(ip) === 4) {
    const [a, b] = ip.split(".").map(Number);
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 198 && (b === 18 || b === 19)) ||
      a >= 224
    );
  }
  const v6 = ip.toLowerCase();
  const mapped = v6.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
  if (mapped) return isPrivateIp(mapped[1]);
  return (
    v6 === "::" ||
    v6 === "::1" ||
    v6.startsWith("fc") ||
    v6.startsWith("fd") ||
    /^fe[89ab]/.test(v6) ||
    v6.startsWith("ff")
  );
}

async function assertPublicHost(url: URL) {
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (host === "localhost" || host.endsWith(".localhost")) {
    throw new OpenGraphError("내부 주소는 저장할 수 없어요.", 400);
  }

  let addresses: { address: string }[];
  try {
    addresses = isIP(host) ? [{ address: host }] : await lookup(host, { all: true });
  } catch {
    throw new OpenGraphError("존재하지 않는 주소예요. 링크를 다시 확인해 주세요.", 422);
  }
  if (addresses.some(({ address }) => isPrivateIp(address))) {
    throw new OpenGraphError("내부 주소는 저장할 수 없어요.", 400);
  }
}

/* ---------------- 가져오기 ---------------- */

// 리다이렉트를 직접 따라가며 매 단계마다 주소를 검증
async function fetchHtml(start: URL): Promise<{ finalUrl: URL; html: string }> {
  let url = start;

  for (let i = 0; i <= MAX_REDIRECTS; i++) {
    await assertPublicHost(url);

    let res: Response;
    try {
      res = await fetch(url, {
        redirect: "manual",
        signal: AbortSignal.timeout(TIMEOUT_MS),
        headers: {
          "user-agent": USER_AGENT,
          accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
          "accept-language": "ko,en;q=0.8",
        },
      });
    } catch (error) {
      if (error instanceof Error && error.name === "TimeoutError") {
        throw new OpenGraphError("사이트 응답이 너무 느려요. 잠시 후 다시 시도해 주세요.", 504);
      }
      throw new OpenGraphError("사이트에 연결할 수 없어요.", 502);
    }

    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get("location");
      if (!location) throw new OpenGraphError("사이트 정보를 가져오지 못했어요.", 502);
      url = normalizeUrl(new URL(location, url).href);
      continue;
    }
    if (!res.ok) {
      throw new OpenGraphError(`사이트 정보를 가져오지 못했어요. (HTTP ${res.status})`, 502);
    }

    const contentType = res.headers.get("content-type") ?? "";
    if (contentType && !/html|xml/i.test(contentType)) {
      // 이미지·PDF 등 HTML이 아닌 링크: OG 없이 주소만 사용
      await res.body?.cancel();
      return { finalUrl: url, html: "" };
    }

    const bytes = await readLimited(res);
    return { finalUrl: url, html: decode(bytes, contentType) };
  }

  throw new OpenGraphError("리다이렉트가 너무 많아요.", 502);
}

async function readLimited(res: Response): Promise<Uint8Array> {
  if (!res.body) return new Uint8Array();

  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  while (total < MAX_BYTES) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    total += value.byteLength;
  }
  await reader.cancel().catch(() => {});

  const merged = new Uint8Array(Math.min(total, MAX_BYTES));
  let offset = 0;
  for (const chunk of chunks) {
    const slice = chunk.subarray(0, merged.length - offset);
    merged.set(slice, offset);
    offset += slice.length;
    if (offset >= merged.length) break;
  }
  return merged;
}

// EUC-KR 등 UTF-8이 아닌 한국 사이트를 위해 문자셋을 판별해 디코딩
function decode(bytes: Uint8Array, contentType: string): string {
  const head = new TextDecoder("latin1").decode(bytes.subarray(0, 4096));
  const charset =
    contentType.match(/charset=["']?([\w-]+)/i)?.[1] ??
    head.match(/<meta[^>]+charset=["']?([\w-]+)/i)?.[1] ??
    "utf-8";

  try {
    return new TextDecoder(charset.toLowerCase()).decode(bytes);
  } catch {
    return new TextDecoder("utf-8").decode(bytes);
  }
}

/* ---------------- 파싱 ---------------- */

function decodeEntities(text: string): string {
  return text
    .replace(/&#x([\da-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");
}

function clean(value: string | undefined, maxLength: number): string | null {
  if (!value) return null;
  const text = decodeEntities(value).replace(/\s+/g, " ").trim();
  if (!text) return null;
  return text.length > maxLength ? `${text.slice(0, maxLength - 1)}…` : text;
}

function parseMetaTags(html: string): Map<string, string> {
  const meta = new Map<string, string>();

  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const attrs: Record<string, string> = {};
    for (const [, name, , dq, sq, bare] of tag.matchAll(
      /([^\s=/<>]+)\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/g,
    )) {
      attrs[name.toLowerCase()] = dq ?? sq ?? bare ?? "";
    }

    const key = (attrs.property ?? attrs.name ?? "").toLowerCase();
    // 같은 키가 여러 번 나오면 첫 번째 값을 사용 (og:image 여러 장 등)
    if (key && attrs.content !== undefined && !meta.has(key)) {
      meta.set(key, attrs.content);
    }
  }
  return meta;
}

function toAbsoluteHttpUrl(value: string | null, base: URL): string | null {
  if (!value) return null;
  try {
    const url = new URL(value, base);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

export function parseOpenGraph(html: string, pageUrl: URL): OpenGraph {
  const meta = parseMetaTags(html);
  const pick = (...keys: string[]) => keys.map((key) => meta.get(key)).find(Boolean);

  const titleTag = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1];

  return {
    url: toAbsoluteHttpUrl(clean(pick("og:url"), 2048), pageUrl) ?? pageUrl.href,
    title:
      clean(pick("og:title", "twitter:title"), 200) ??
      clean(titleTag, 200) ??
      pageUrl.hostname.replace(/^www\./, ""),
    description: clean(pick("og:description", "twitter:description", "description"), 300),
    image: toAbsoluteHttpUrl(
      clean(pick("og:image:secure_url", "og:image", "og:image:url", "twitter:image", "twitter:image:src"), 2048),
      pageUrl,
    ),
    siteName: clean(pick("og:site_name", "application-name"), 100),
  };
}

/* ---------------- 진입점 ---------------- */

export async function fetchOpenGraph(input: string): Promise<OpenGraph> {
  const url = normalizeUrl(input);
  const { finalUrl, html } = await fetchHtml(url);
  return parseOpenGraph(html, finalUrl);
}
