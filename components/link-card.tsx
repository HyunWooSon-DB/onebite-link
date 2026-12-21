import type { Link } from "@/types";

type LinkCardProps = {
  link: Link;
};

function getHostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function LinkCard({ link }: LinkCardProps) {
  const hostname = getHostname(link.url);

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-hover flex h-full flex-col gap-3.5 rounded-[16px] bg-[var(--card)] p-5 shadow-[var(--shadow-card)]"
    >
      <div className="flex items-center gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[var(--hover-bg)] text-lg font-bold text-[var(--accent)]">
          {link.title.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <h3 className="truncate text-base font-bold text-[var(--text)]">
            {link.title}
          </h3>
          <p className="truncate text-[13px] leading-[1.4] text-[var(--text-sub)]">
            {hostname}
          </p>
        </div>
      </div>
      {link.description && (
        <p className="line-clamp-2 text-[14px] leading-[1.6] text-[var(--text-sub)]">
          {link.description}
        </p>
      )}
    </a>
  );
}
