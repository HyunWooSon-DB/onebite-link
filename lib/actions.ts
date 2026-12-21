"use server";

import { revalidatePath } from "next/cache";
import { addFolder, mockFolders } from "@/lib/mock-data";

export type CreateFolderState = {
  ok: boolean;
  error?: string;
};

const MAX_FOLDER_NAME_LENGTH = 20;

export async function createFolder(formData: FormData): Promise<CreateFolderState> {
  const name = String(formData.get("name") ?? "").trim();

  if (!name) {
    return { ok: false, error: "폴더 이름을 입력해 주세요." };
  }
  if (name.length > MAX_FOLDER_NAME_LENGTH) {
    return { ok: false, error: `폴더 이름은 ${MAX_FOLDER_NAME_LENGTH}자 이하로 입력해 주세요.` };
  }
  if (mockFolders.some((folder) => folder.name === name)) {
    return { ok: false, error: "이미 같은 이름의 폴더가 있어요." };
  }

  addFolder(name);
  // 사이드바가 있는 (main) 레이아웃 전체를 갱신해 새 폴더를 바로 표시
  revalidatePath("/", "layout");
  return { ok: true };
}
