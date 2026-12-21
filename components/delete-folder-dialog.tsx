"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Folder } from "@/types";
import Modal from "@/components/modal";
import { deleteFolder } from "@/lib/actions";

type DeleteFolderDialogProps = {
  folder: Folder;
  open: boolean;
  onClose: () => void;
};

export default function DeleteFolderDialog({ folder, open, onClose }: DeleteFolderDialogProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string>();

  const titleId = `delete-folder-title-${folder.id}`;

  const close = () => {
    if (pending) return;
    setError(undefined);
    onClose();
  };

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deleteFolder(folder.id);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      onClose();
      // 지금 보고 있던 폴더를 지웠다면 전체 링크로 이동
      // (usePathname은 미리 렌더링을 막으므로, 클릭 시점의 주소를 직접 읽음)
      if (window.location.pathname === `/folder/${folder.id}`) router.replace("/");
    });
  };

  return (
    <Modal
      open={open}
      onClose={close}
      labelledBy={titleId}
      role="alertdialog"
      dismissible={!pending}
    >
      <div className="flex flex-col gap-5 p-6">
        <div className="flex flex-col gap-2">
          <h2 id={titleId} className="text-[20px] leading-[1.4] font-bold break-all">
            &lsquo;{folder.name}&rsquo; 폴더를 삭제할까요?
          </h2>
          <p className="text-[15px] leading-[1.6] text-[var(--text-sub)]">
            폴더 안의 링크는 삭제되지 않고 &lsquo;전체 링크&rsquo;에 그대로 남아요.
          </p>
          {error && (
            <p role="alert" className="text-[13px] leading-[1.4] text-[var(--error)]">
              {error}
            </p>
          )}
        </div>

        <div className="flex gap-2.5">
          {/* 실수 방지를 위해 취소 버튼에 먼저 포커스 */}
          <button
            type="button"
            autoFocus
            onClick={close}
            disabled={pending}
            className="btn-secondary flex-1 cursor-pointer rounded-[12px] bg-[var(--hover-bg)] px-6 py-3.5 text-base font-bold text-[var(--accent)] disabled:cursor-not-allowed"
          >
            취소
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={pending}
            className="btn-danger flex-1 cursor-pointer rounded-[12px] bg-[var(--error)] px-6 py-3.5 text-base font-bold text-white disabled:cursor-not-allowed disabled:text-[var(--text-sub)]"
          >
            {pending ? "삭제 중…" : "삭제"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
