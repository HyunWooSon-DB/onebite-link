"use client";

import { useActionState } from "react";
import { createFolder, type CreateFolderState } from "@/lib/actions";

type NewFolderFormProps = {
  onCancel: () => void;
  onSuccess: () => void;
};

const INITIAL_STATE: CreateFolderState = { ok: false };

export default function NewFolderForm({ onCancel, onSuccess }: NewFolderFormProps) {
  const [state, formAction, pending] = useActionState(
    async (_prev: CreateFolderState, formData: FormData) => {
      const result = await createFolder(formData);
      if (result.ok) onSuccess();
      return result;
    },
    INITIAL_STATE,
  );

  const hasError = !!state.error;

  return (
    <form action={formAction} className="flex flex-col gap-5 p-6">
      <h2 id="new-folder-title" className="text-[20px] leading-[1.4] font-bold">
        새 폴더
      </h2>

      <div className="flex flex-col gap-2">
        <label htmlFor="folder-name" className="text-[15px] font-bold">
          폴더 이름
        </label>
        <input
          id="folder-name"
          name="name"
          type="text"
          autoFocus
          autoComplete="off"
          maxLength={20}
          placeholder="예: 공부 자료"
          aria-invalid={hasError}
          aria-describedby={hasError ? "folder-name-error" : undefined}
          className={`field rounded-[10px] border bg-[var(--card)] px-3.5 py-3 text-base text-[var(--text)] ${
            hasError ? "border-[var(--error)]" : "border-[var(--border)]"
          }`}
        />
        {hasError && (
          <p id="folder-name-error" className="text-[13px] leading-[1.4] text-[var(--error)]">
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
          {pending ? "저장 중…" : "저장"}
        </button>
      </div>
    </form>
  );
}
