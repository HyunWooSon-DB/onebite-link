"use client";

import { useState, useTransition } from "react";
import type { Folder, Link } from "@/types";
import FolderSelect from "@/components/folder-select";
import FormField from "@/components/form-field";
import { updateLink, type UpdateLinkState } from "@/lib/actions";

type EditLinkFormProps = {
  link: Pick<Link, "id" | "title" | "description" | "folderId">;
  folders: Folder[];
  titleId: string;
  onCancel: () => void;
  onSuccess: () => void;
};

const FIELD_CLASS =
  "field w-full rounded-[10px] border bg-[var(--card)] px-3.5 py-3 text-base text-[var(--text)]";

// 링크의 폴더·제목·설명을 수정하는 폼
export default function EditLinkForm({
  link,
  folders,
  titleId,
  onCancel,
  onSuccess,
}: EditLinkFormProps) {
  const [pending, startTransition] = useTransition();
  const [state, setState] = useState<UpdateLinkState>({ ok: false });

  const prefix = `edit-link-${link.id}`;
  const errorFor = (field: UpdateLinkState["field"]) =>
    state.field === field ? state.error : undefined;
  const borderFor = (field: UpdateLinkState["field"]) =>
    state.field === field ? "border-[var(--error)]" : "border-[var(--border)]";

  // form action 대신 onSubmit을 써서, 실패해도 React가 입력값을 초기화하지 않게 함
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await updateLink(link.id, formData);
      setState(result);
      if (result.ok) onSuccess();
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 p-6">
      <h2 id={titleId} className="text-[20px] leading-[1.4] font-bold">
        링크 수정
      </h2>

      <FolderSelect
        id={`${prefix}-folder`}
        folders={folders}
        defaultValue={link.folderId === null ? "" : String(link.folderId)}
        error={errorFor("folderId")}
      />

      <FormField label="제목" htmlFor={`${prefix}-title`}>
        <input
          id={`${prefix}-title`}
          name="title"
          type="text"
          autoFocus
          autoComplete="off"
          maxLength={200}
          defaultValue={link.title}
          aria-invalid={!!errorFor("title")}
          aria-describedby={errorFor("title") ? `${prefix}-title-error` : undefined}
          className={`${FIELD_CLASS} ${borderFor("title")}`}
        />
        {errorFor("title") && (
          <p id={`${prefix}-title-error`} className="text-[13px] leading-[1.4] text-[var(--error)]">
            {errorFor("title")}
          </p>
        )}
      </FormField>

      <FormField label="설명" htmlFor={`${prefix}-description`}>
        <textarea
          id={`${prefix}-description`}
          name="description"
          rows={3}
          maxLength={300}
          defaultValue={link.description ?? ""}
          placeholder="링크에 대한 메모를 남겨보세요"
          aria-invalid={!!errorFor("description")}
          aria-describedby={
            errorFor("description") ? `${prefix}-description-error` : undefined
          }
          className={`${FIELD_CLASS} resize-none leading-[1.6] ${borderFor("description")}`}
        />
        {errorFor("description") && (
          <p
            id={`${prefix}-description-error`}
            className="text-[13px] leading-[1.4] text-[var(--error)]"
          >
            {errorFor("description")}
          </p>
        )}
      </FormField>

      {/* 특정 필드와 무관한 에러 (예: 이미 삭제된 링크) */}
      {state.error && !state.field && (
        <p role="alert" className="text-[13px] leading-[1.4] text-[var(--error)]">
          {state.error}
        </p>
      )}

      <div className="flex gap-2.5">
        <button
          type="button"
          onClick={onCancel}
          disabled={pending}
          className="btn-secondary flex-1 cursor-pointer rounded-[12px] bg-[var(--hover-bg)] px-6 py-3.5 text-base font-bold text-[var(--accent)] disabled:cursor-not-allowed"
        >
          취소
        </button>
        <button
          type="submit"
          disabled={pending}
          className="btn-primary flex-1 cursor-pointer rounded-[12px] bg-[var(--accent)] px-6 py-3.5 text-base font-bold text-white disabled:cursor-not-allowed disabled:text-[var(--text-sub)]"
        >
          {pending ? "저장 중…" : "저장"}
        </button>
      </div>
    </form>
  );
}
