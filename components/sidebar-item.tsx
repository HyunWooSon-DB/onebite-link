"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type SidebarItemProps = {
  label: string;
  href: string;
  className?: string;
};

// 현재 경로가 href와 같을 때 활성 상태로 표시
export default function SidebarItem({ label, href, className = "" }: SidebarItemProps) {
  const active = usePathname() === href;

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`nav-item block w-full truncate rounded-[12px] px-3.5 py-2.5 text-left text-[15px] ${
        active
          ? "bg-[var(--hover-bg)] font-bold text-[var(--accent)]"
          : "font-medium text-[var(--text)]"
      } ${className}`}
    >
      {label}
    </Link>
  );
}
