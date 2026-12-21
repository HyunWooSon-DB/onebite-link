import Link from "next/link";
import NewFolderButton from "@/components/new-folder-button";
import NewLinkButton from "@/components/new-link-button";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center justify-between bg-[var(--card)] px-5 shadow-[var(--shadow-nav)]">
      <Link
        href="/"
        className="link-text flex items-center gap-2 text-[20px] font-bold text-[var(--text)]"
      >
        <span className="flex size-8 items-center justify-center rounded-[10px] bg-[var(--accent-brand)] text-base">
          🔗
        </span>
        한입 링크
      </Link>
      <div className="flex items-center gap-2">
        <NewFolderButton />
        <NewLinkButton />
      </div>
    </header>
  );
}
