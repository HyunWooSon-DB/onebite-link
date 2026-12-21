"use client";

import { useState } from "react";
import type { Folder } from "@/types";
import DeleteFolderDialog from "@/components/delete-folder-dialog";
import FolderForm from "@/components/folder-form";
import Modal from "@/components/modal";
import SidebarItem from "@/components/sidebar-item";
import { updateFolder } from "@/lib/actions";

type FolderItemProps = {
  folder: Folder;
};

const ACTION_BUTTON_CLASS =
  "folder-action flex size-8 cursor-pointer items-center justify-center rounded-[8px] text-[var(--text-sub)]";

export default function FolderItem({ folder }: FolderItemProps) {
  const [mode, setMode] = useState<"idle" | "edit" | "delete">("idle");
  const close = () => setMode("idle");

  const editTitleId = `edit-folder-title-${folder.id}`;

  return (
    <div className="folder-item relative">
      {/* 우측 수정·삭제 버튼 자리만큼 여백을 둬 긴 이름이 버튼 밑으로 겹치지 않게 함 */}
      <SidebarItem label={folder.name} href={`/folder/${folder.id}`} className="pr-[4.75rem]" />

      <div className="absolute top-1/2 right-1.5 flex -translate-y-1/2 gap-0.5">
        <button
          type="button"
          onClick={() => setMode("edit")}
          aria-label={`${folder.name} 폴더 이름 수정`}
          title="이름 수정"
          className={`folder-edit ${ACTION_BUTTON_CLASS}`}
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
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
        </button>

        <button
          type="button"
          onClick={() => setMode("delete")}
          aria-label={`${folder.name} 폴더 삭제`}
          title="폴더 삭제"
          className={`folder-delete ${ACTION_BUTTON_CLASS}`}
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

      <Modal open={mode === "edit"} onClose={close} labelledBy={editTitleId}>
        <FolderForm
          title="폴더 이름 수정"
          titleId={editTitleId}
          defaultName={folder.name}
          action={(formData) => updateFolder(folder.id, formData)}
          onCancel={close}
          onSuccess={close}
        />
      </Modal>

      <DeleteFolderDialog folder={folder} open={mode === "delete"} onClose={close} />
    </div>
  );
}
