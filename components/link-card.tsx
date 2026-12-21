import type { Folder, Link } from "@/types";
import LinkCardShell from "@/components/link-card-shell";
import LinkThumbnail from "@/components/link-thumbnail";

type LinkCardProps = {
  link: Link;
  folders: Folder[];
};

function getHostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function LinkCard({ link, folders }: LinkCardProps) {
  const hostname = getHostname(link.url);

  return (
    <LinkCardShell link={link} folders={folders}>
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-full flex-col"
      >
        <LinkThumbnail src={link.thumbnail} title={link.title} />

        <div className="flex flex-1 flex-col gap-1.5 p-5">
          <h3 className="line-clamp-2 text-base leading-[1.4] font-bold text-[var(--text)]">
            {link.title}
          </h3>
          {link.description && (
            <p className="line-clamp-2 text-[14px] leading-[1.6] text-[var(--text-sub)]">
              {link.description}
            </p>
          )}
          <p className="mt-auto truncate pt-1.5 text-[13px] leading-[1.4] font-bold text-[var(--accent)]">
            {hostname}
          </p>
        </div>
      </a>
    </LinkCardShell>
  );
}
