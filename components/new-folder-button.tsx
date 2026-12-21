"use client";

import { useRef, useState } from "react";
import NewFolderForm from "@/components/new-folder-form";

export default function NewFolderButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // 열 때마다 key를 바꿔 폼을 새로 그려, 이전 입력값·에러 메시지를 초기화
  const [openCount, setOpenCount] = useState(0);

  const open = () => {
    setOpenCount((count) => count + 1);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="btn-secondary cursor-pointer rounded-[12px] bg-[var(--hover-bg)] px-4 py-2 text-[15px] font-bold text-[var(--accent)]"
      >
        + 새 폴더
      </button>

      {/* 네이티브 <dialog>: showModal()로 화면 가운데에 열리고, ESC·배경 클릭으로 닫힘 */}
      <dialog
        ref={dialogRef}
        aria-labelledby="new-folder-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="modal m-auto w-[calc(100%-40px)] max-w-[400px] rounded-[16px] bg-[var(--card)] p-0 text-[var(--text)]"
      >
        <NewFolderForm key={openCount} onCancel={close} onSuccess={close} />
      </dialog>
    </>
  );
}
