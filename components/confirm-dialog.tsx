"use client";

import { useState, useTransition } from "react";
import Modal from "@/components/modal";

type ConfirmResult = { ok: boolean; error?: string };

type ConfirmDialogProps = {
  open: boolean;
  onClose: () => void;
  titleId: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  confirmLabel?: string;
  pendingLabel?: string;
  // 확인 시 실행. ok면 모달을 닫고 onSuccess 호출, 아니면 error를 모달 안에 표시
  onConfirm: () => Promise<ConfirmResult>;
  onSuccess?: () => void;
};

// 삭제처럼 되돌릴 수 없는 작업 전에 한 번 더 묻는 확인 모달
export default function ConfirmDialog({
  open,
  onClose,
  titleId,
  title,
  description,
  confirmLabel = "삭제",
  pendingLabel = "삭제 중…",
  onConfirm,
  onSuccess,
}: ConfirmDialogProps) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string>();

  const close = () => {
    if (pending) return;
    setError(undefined);
    onClose();
  };

  const handleConfirm = () => {
    startTransition(async () => {
      const result = await onConfirm();
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setError(undefined);
      onClose();
      onSuccess?.();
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
            {title}
          </h2>
          {description && (
            <p className="text-[15px] leading-[1.6] text-[var(--text-sub)]">{description}</p>
          )}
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
            onClick={handleConfirm}
            disabled={pending}
            className="btn-danger flex-1 cursor-pointer rounded-[12px] bg-[var(--error)] px-6 py-3.5 text-base font-bold text-white disabled:cursor-not-allowed disabled:text-[var(--text-sub)]"
          >
            {pending ? pendingLabel : confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  );
}
