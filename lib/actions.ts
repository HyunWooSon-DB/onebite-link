"use server";

import { revalidatePath } from "next/cache";
import { addFolder, mockFolders, removeFolder, renameFolder } from "@/lib/mock-data";

export type FolderFormState = {
  ok: boolean;
  error?: string;
};

export type DeleteFolderState = {
  ok: boolean;
  error?: string;
};

const MAX_FOLDER_NAME_LENGTH = 20;
const FOLDER_NOT_FOUND = "폴더를 찾을 수 없어요. 이미 삭제되었을 수 있어요.";

// 폴더 이름 검증. 통과하면 정리된 이름을, 실패하면 에러 메시지를 돌려준다.
// excludeId: 수정 시 자기 자신과의 이름 중복은 허용하기 위해 사용
function validateFolderName(
  raw: FormDataEntryValue | null,
  excludeId?: number,
): { name: string } | { error: string } {
  const name = String(raw ?? "").trim();

  if (!name) {
    return { error: "폴더 이름을 입력해 주세요." };
  }
  if (name.length > MAX_FOLDER_NAME_LENGTH) {
    return { error: `폴더 이름은 ${MAX_FOLDER_NAME_LENGTH}자 이하로 입력해 주세요.` };
  }
  if (mockFolders.some((folder) => folder.id !== excludeId && folder.name === name)) {
    return { error: "이미 같은 이름의 폴더가 있어요." };
  }
  return { name };
}

export async function createFolder(formData: FormData): Promise<FolderFormState> {
  const result = validateFolderName(formData.get("name"));
  if ("error" in result) return { ok: false, error: result.error };

  addFolder(result.name);
  // 사이드바가 있는 (main) 레이아웃 전체를 갱신해 새 폴더를 바로 표시
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function updateFolder(id: number, formData: FormData): Promise<FolderFormState> {
  if (!Number.isInteger(id)) return { ok: false, error: FOLDER_NOT_FOUND };

  const result = validateFolderName(formData.get("name"), id);
  if ("error" in result) return { ok: false, error: result.error };

  if (!renameFolder(id, result.name)) return { ok: false, error: FOLDER_NOT_FOUND };

  // 사이드바와 폴더 페이지 제목에 바뀐 이름을 바로 반영
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function deleteFolder(id: number): Promise<DeleteFolderState> {
  if (!Number.isInteger(id) || !removeFolder(id)) {
    return { ok: false, error: FOLDER_NOT_FOUND };
  }

  revalidatePath("/", "layout");
  return { ok: true };
}
