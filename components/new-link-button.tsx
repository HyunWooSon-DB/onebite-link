import Link from "next/link";

export default function NewLinkButton() {
  return (
    <Link
      href="/new"
      className="rounded-full bg-indigo-500 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-indigo-200 transition-colors hover:bg-indigo-400"
    >
      + 새 링크
    </Link>
  );
}
