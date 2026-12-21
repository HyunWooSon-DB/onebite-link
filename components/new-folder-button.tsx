"use client";

import { useState } from "react";
import Modal from "@/components/modal";
import NewFolderForm from "@/components/new-folder-form";

export default function NewFolderButton() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="btn-secondary cursor-pointer rounded-[12px] bg-[var(--hover-bg)] px-4 py-2 text-[15px] font-bold text-[var(--accent)]"
      >
        + 새 폴더
      </button>

      {/* 닫혀 있을 땐 폼을 그리지 않으므로, 열 때마다 입력값·에러가 초기화됨 */}
      <Modal open={open} onClose={close} labelledBy="new-folder-title">
        <NewFolderForm onCancel={close} onSuccess={close} />
      </Modal>
    </>
  );
}
