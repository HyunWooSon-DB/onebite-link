"use client";

import { useState } from "react";
import Modal from "@/components/modal";
import FolderForm from "@/components/folder-form";
import { createFolder } from "@/lib/actions";

const TITLE_ID = "new-folder-title";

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
      <Modal open={open} onClose={close} labelledBy={TITLE_ID}>
        <FolderForm
          title="새 폴더"
          titleId={TITLE_ID}
          action={createFolder}
          onCancel={close}
          onSuccess={close}
        />
      </Modal>
    </>
  );
}
