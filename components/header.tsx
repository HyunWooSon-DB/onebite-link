import Link from "next/link";
import NewLinkButton from "@/components/new-link-button";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b border-stone-200/70 bg-white/80 px-6 backdrop-blur">
      <Link
        href="/"
        className="flex items-center gap-2 text-xl font-bold tracking-tight text-stone-800"
      >
        <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-300 to-rose-300 text-sm text-white">
          🔗
        </span>
        한입 링크
      </Link>
      <NewLinkButton />
    </header>
  );
}
