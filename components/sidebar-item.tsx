"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type SidebarItemProps = {
  label: string;
  href: string;
  className?: string;
};

function SidebarLink({ label, href, className = "", active }: SidebarItemProps & { active: boolean }) {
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

// 현재 경로는 요청 시점에만 알 수 있으므로, 이 부분만 Suspense 안에서 읽는다
function ActiveAwareSidebarLink(props: SidebarItemProps) {
  const active = usePathname() === props.href;
  return <SidebarLink {...props} active={active} />;
}

// 현재 경로가 href와 같을 때 활성 상태로 표시
export default function SidebarItem(props: SidebarItemProps) {
  return (
    // 미리 렌더링되는 정적 셸에는 비활성 상태로 그려두고, 경로를 알게 되면 교체
    <Suspense fallback={<SidebarLink {...props} active={false} />}>
      <ActiveAwareSidebarLink {...props} />
    </Suspense>
  );
}
