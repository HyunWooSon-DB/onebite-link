import type { Link } from "@/types";

type LinkCardProps = {
  link: Link;
};

const AVATAR_COLORS = [
  "bg-rose-100 text-rose-600",
  "bg-amber-100 text-amber-700",
  "bg-emerald-100 text-emerald-700",
  "bg-sky-100 text-sky-700",
  "bg-indigo-100 text-indigo-600",
  "bg-violet-100 text-violet-600",
  "bg-teal-100 text-teal-700",
  "bg-orange-100 text-orange-600",
];

function getHostname(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function getAvatarColor(seed: string) {
  let hash = 0;
  for (const ch of seed) hash = (hash * 31 + ch.charCodeAt(0)) | 0;
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export default function LinkCard({ link }: LinkCardProps) {
  const hostname = getHostname(link.url);

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-full flex-col gap-2 rounded-2xl border border-stone-200/70 bg-white p-4 shadow-sm shadow-stone-200/50 transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-100"
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex size-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${getAvatarColor(link.title)}`}
        >
          {link.title.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-stone-800">{link.title}</h3>
          <p className="truncate text-xs text-stone-400">{hostname}</p>
        </div>
      </div>
      {link.description && (
        <p className="line-clamp-2 text-sm text-stone-500">{link.description}</p>
      )}
    </a>
  );
}
