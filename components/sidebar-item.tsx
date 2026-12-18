"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type SidebarItemProps = {
  label: string;
  href: string;
};

// 현재 경로가 href와 같을 때 활성 상태로 표시
export default function SidebarItem({ label, href }: SidebarItemProps) {
  const active = usePathname() === href;

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`block w-full truncate rounded-lg px-3 py-2 text-left text-sm transition-colors ${
        active
          ? "bg-indigo-100 font-medium text-indigo-700"
          : "text-stone-600 hover:bg-stone-200/60"
      }`}
    >
      {label}
    </Link>
  );
}
