"use client";

import { useActionState } from "react";
import type { FolderFormState } from "@/lib/actions";

type FolderFormProps = {
  title: string;
  titleId: string;
  defaultName?: string;
  submitLabel?: string;
  action: (formData: FormData) => Promise<FolderFormState>;
  onCancel: () => void;
  onSuccess: () => void;
};

const INITIAL_STATE: FolderFormState = { ok: false };

// 폴더 추가·수정 모달에서 함께 쓰는 폴더 이름 입력 폼
export default function FolderForm({
  title,
  titleId,
  defaultName = "",
  submitLabel = "저장",
  action,
  onCancel,
  onSuccess,
}: FolderFormProps) {
  const [state, formAction, pending] = useActionState(
    async (_prev: FolderFormState, formData: FormData) => {
      const result = await action(formData);
      if (result.ok) onSuccess();
      return result;
    },
    INITIAL_STATE,
  );

  const hasError = !!state.error;
  const inputId = `${titleId}-name`;
  const errorId = `${titleId}-error`;

  return (
    <form action={formAction} className="flex flex-col gap-5 p-6">
      <h2 id={titleId} className="text-[20px] leading-[1.4] font-bold">
        {title}
      </h2>

      <div className="flex flex-col gap-2">
        <label htmlFor={inputId} className="text-[15px] font-bold">
          폴더 이름
        </label>
        <input
          id={inputId}
          name="name"
          type="text"
          autoFocus
          autoComplete="off"
          maxLength={20}
          defaultValue={defaultName}
          // 수정 시 기존 이름을 전체 선택해 바로 덮어쓸 수 있게
          onFocus={(e) => e.currentTarget.select()}
          placeholder="예: 공부 자료"
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          className={`field rounded-[10px] border bg-[var(--card)] px-3.5 py-3 text-base text-[var(--text)] ${
            hasError ? "border-[var(--error)]" : "border-[var(--border)]"
          }`}
        />
        {hasError && (
          <p id={errorId} className="text-[13px] leading-[1.4] text-[var(--error)]">
            {state.error}
          </p>
        )}
      </div>

      <div className="flex gap-2.5">
        <button
          type="button"
          onClick={onCancel}
          className="btn-secondary flex-1 cursor-pointer rounded-[12px] bg-[var(--hover-bg)] px-6 py-3.5 text-base font-bold text-[var(--accent)]"
        >
          취소
        </button>
        <button
          type="submit"
          disabled={pending}
          className="btn-primary flex-1 cursor-pointer rounded-[12px] bg-[var(--accent)] px-6 py-3.5 text-base font-bold text-white disabled:cursor-not-allowed disabled:bg-[var(--border)] disabled:text-[var(--text-sub)]"
        >
          {pending ? "저장 중…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
