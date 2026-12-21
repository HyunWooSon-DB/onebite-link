"use client";

import { useEffect, useRef } from "react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  role?: "dialog" | "alertdialog";
  // false면 ESC·배경 클릭으로 닫히지 않음 (처리 중일 때 사용)
  dismissible?: boolean;
  children: React.ReactNode;
};

// 네이티브 <dialog> 기반 모달: 화면 가운데에 열리고, ESC·배경 클릭으로 닫힘
export default function Modal({
  open,
  onClose,
  labelledBy,
  role = "dialog",
  dismissible = true,
  children,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      role={role}
      aria-labelledby={labelledBy}
      // ESC 등 브라우저가 직접 닫은 경우에도 상태를 맞춘다
      onClose={onClose}
      onCancel={(e) => {
        if (!dismissible) e.preventDefault();
      }}
      onClick={(e) => {
        if (dismissible && e.target === e.currentTarget) onClose();
      }}
      className="modal m-auto w-[calc(100%-40px)] max-w-[400px] rounded-[16px] bg-[var(--card)] p-0 text-[var(--text)]"
    >
      {open && children}
    </dialog>
  );
}
