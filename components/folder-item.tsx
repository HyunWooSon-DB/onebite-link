"use client";

import { useState } from "react";
import type { Folder } from "@/types";
import DeleteFolderDialog from "@/components/delete-folder-dialog";
import SidebarItem from "@/components/sidebar-item";

type FolderItemProps = {
  folder: Folder;
};

export default function FolderItem({ folder }: FolderItemProps) {
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="folder-item relative">
      {/* 우측 삭제 버튼 자리만큼 여백을 둬 긴 이름이 버튼 밑으로 겹치지 않게 함 */}
      <SidebarItem label={folder.name} href={`/folder/${folder.id}`} className="pr-10" />

      <button
        type="button"
        onClick={() => setConfirming(true)}
        aria-label={`${folder.name} 폴더 삭제`}
        title="폴더 삭제"
        className="folder-delete absolute top-1/2 right-1.5 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[8px] text-[var(--text-sub)]"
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

      <DeleteFolderDialog
        folder={folder}
        open={confirming}
        onClose={() => setConfirming(false)}
      />
    </div>
  );
}
