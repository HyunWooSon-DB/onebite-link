"use client";

import { useState } from "react";
import type { Link } from "@/types";
import ConfirmDialog from "@/components/confirm-dialog";
import { deleteLink } from "@/lib/actions";

type LinkCardShellProps = {
  link: Pick<Link, "id" | "title">;
  children: React.ReactNode;
};

// 링크 카드의 겉틀 + 우측 상단 삭제 버튼.
// <a> 안에는 <button>을 넣을 수 없으므로 카드 링크(children)와 버튼을 형제로 둔다.
export default function LinkCardShell({ link, children }: LinkCardShellProps) {
  const [confirming, setConfirming] = useState(false);

  return (
    <>
      <div className="link-card card-hover relative h-full overflow-hidden rounded-[16px] bg-[var(--card)] shadow-[var(--shadow-card)]">
        {children}

        <button
          type="button"
          onClick={() => setConfirming(true)}
          aria-label={`${link.title} 링크 삭제`}
          title="링크 삭제"
          className="link-delete absolute top-2.5 right-2.5 flex size-9 cursor-pointer items-center justify-center rounded-full bg-[var(--card)] text-[var(--text-sub)] shadow-[var(--shadow-card-hover)]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-[18px]"
          >
            <path d="M3 6h18" />
            <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
          </svg>
        </button>
      </div>

      {/* 모달을 카드 밖에 두어, 모달 위에 마우스가 있어도 카드 호버 상태가 유지되지 않게 함 */}
      <ConfirmDialog
        open={confirming}
        onClose={() => setConfirming(false)}
        titleId={`delete-link-title-${link.id}`}
        title="이 링크를 삭제할까요?"
        description={
          <>
            <span className="font-bold text-[var(--text)]">{link.title}</span>
            <br />
            삭제한 링크는 되돌릴 수 없어요.
          </>
        }
        onConfirm={() => deleteLink(link.id)}
      />
    </>
  );
}
