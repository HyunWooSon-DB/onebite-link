"use client";

import { useActionState } from "react";
import type { Folder } from "@/types";
import UrlInput from "@/components/url-input";
import FolderSelect from "@/components/folder-select";
import SubmitButton from "@/components/submit-button";
import { createLink, type CreateLinkState } from "@/lib/actions";

type NewLinkFormProps = {
  folders: Folder[];
};

const INITIAL_STATE: CreateLinkState = {};

export default function NewLinkForm({ folders }: NewLinkFormProps) {
  // 성공하면 서버 액션이 해당 폴더(또는 전체) 페이지로 이동시킨다
  const [state, formAction] = useActionState(createLink, INITIAL_STATE);

  return (
    <form
      action={formAction}
      noValidate
      className="flex w-full flex-col gap-5 rounded-[16px] bg-[var(--card)] p-6 shadow-[var(--shadow-card)]"
    >
      {/* 제출 후 React가 폼을 초기화하므로, 실패 시 입력값은 defaultValue로 복원 */}
      <UrlInput defaultValue={state.values?.url} error={state.error} />
      <FolderSelect folders={folders} defaultValue={state.values?.folderId} />
      <SubmitButton pendingText="링크 정보를 가져오는 중…">저장하기</SubmitButton>
      <p className="-mt-2 text-center text-[13px] leading-[1.4] text-[var(--text-sub)]">
        저장하면 제목·설명·썸네일을 자동으로 가져와요.
      </p>
    </form>
  );
}
