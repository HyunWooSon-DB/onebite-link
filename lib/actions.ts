"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  addFolder,
  addLink,
  getFolderById,
  mockFolders,
  mockLinks,
  removeFolder,
  removeLink,
  renameFolder,
  updateLinkById,
} from "@/lib/mock-data";
import { fetchOpenGraph, normalizeUrl, OpenGraphError, type OpenGraph } from "@/lib/og";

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

/* ---------------- 링크 ---------------- */

export type CreateLinkState = {
  error?: string;
  // 실패 시 입력값을 유지하기 위해 제출한 값을 돌려준다
  values?: { url: string; folderId: string };
};

export async function createLink(
  _prev: CreateLinkState,
  formData: FormData,
): Promise<CreateLinkState> {
  const rawUrl = String(formData.get("url") ?? "");
  const rawFolderId = String(formData.get("folderId") ?? "");
  const values = { url: rawUrl, folderId: rawFolderId };

  const folderId = rawFolderId ? Number(rawFolderId) : null;
  if (folderId !== null && !getFolderById(folderId)) {
    return { error: "선택한 폴더를 찾을 수 없어요. 다시 선택해 주세요.", values };
  }

  let og: OpenGraph;
  try {
    og = await fetchOpenGraph(rawUrl);
  } catch (error) {
    if (!(error instanceof OpenGraphError)) throw error;
    // 사이트가 봇 접근을 막거나 응답이 느린 경우엔 주소만으로라도 저장
    if (error.status === 502 || error.status === 504) {
      const url = normalizeUrl(rawUrl);
      og = {
        url: url.href,
        title: url.hostname.replace(/^www\./, ""),
        description: null,
        image: null,
        siteName: null,
      };
    } else {
      return { error: error.message, values };
    }
  }

  // "https://a.com"과 "https://a.com/"처럼 표기만 다른 주소도 같은 링크로 취급
  const savedUrl = new URL(og.url).href;
  if (mockLinks.some((link) => URL.canParse(link.url) && new URL(link.url).href === savedUrl)) {
    return { error: "이미 저장된 링크예요.", values };
  }

  addLink({
    url: savedUrl,
    title: og.title,
    description: og.description ?? undefined,
    thumbnail: og.image ?? undefined,
    folderId,
  });

  revalidatePath("/", "layout");
  // redirect는 예외를 던지므로 try/catch 밖에서 호출
  redirect(folderId === null ? "/" : `/folder/${folderId}`);
}

export type DeleteLinkState = {
  ok: boolean;
  error?: string;
};

export async function deleteLink(id: number): Promise<DeleteLinkState> {
  if (!Number.isInteger(id) || !removeLink(id)) {
    return { ok: false, error: "링크를 찾을 수 없어요. 이미 삭제되었을 수 있어요." };
  }

  // 전체 링크·폴더 페이지 목록에서 바로 사라지도록 갱신
  revalidatePath("/", "layout");
  return { ok: true };
}

export type UpdateLinkState = {
  ok: boolean;
  error?: string;
  field?: "title" | "description" | "folderId";
};

const MAX_LINK_TITLE_LENGTH = 200;
const MAX_LINK_DESCRIPTION_LENGTH = 300;

// 링크의 폴더·제목·설명만 수정 (주소와 썸네일은 그대로)
export async function updateLink(id: number, formData: FormData): Promise<UpdateLinkState> {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const rawFolderId = String(formData.get("folderId") ?? "");
  const folderId = rawFolderId ? Number(rawFolderId) : null;

  if (!title) {
    return { ok: false, field: "title", error: "제목을 입력해 주세요." };
  }
  if (title.length > MAX_LINK_TITLE_LENGTH) {
    return {
      ok: false,
      field: "title",
      error: `제목은 ${MAX_LINK_TITLE_LENGTH}자 이하로 입력해 주세요.`,
    };
  }
  if (description.length > MAX_LINK_DESCRIPTION_LENGTH) {
    return {
      ok: false,
      field: "description",
      error: `설명은 ${MAX_LINK_DESCRIPTION_LENGTH}자 이하로 입력해 주세요.`,
    };
  }
  if (folderId !== null && !getFolderById(folderId)) {
    return { ok: false, field: "folderId", error: "선택한 폴더를 찾을 수 없어요. 다시 선택해 주세요." };
  }

  const updated =
    Number.isInteger(id) &&
    updateLinkById(id, { title, description: description || undefined, folderId });
  if (!updated) {
    return { ok: false, error: "링크를 찾을 수 없어요. 이미 삭제되었을 수 있어요." };
  }

  // 폴더를 옮기면 이전·새 폴더 페이지 모두 바뀌므로 레이아웃 전체를 갱신
  revalidatePath("/", "layout");
  return { ok: true };
}
