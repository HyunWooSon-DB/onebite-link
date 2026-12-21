import type { Folder, Link } from "@/types";

// TODO: 백엔드/DB 연동 전까지 사용하는 임시 데이터
export const mockFolders: Folder[] = [
  { id: 1, name: "개발" },
  { id: 2, name: "디자인" },
  { id: 3, name: "읽을거리" },
  { id: 4, name: "도구" },
];

// TODO: DB 연동 전까지 서버 메모리에만 저장 (서버 재시작 시 초기화)
export function addFolder(name: string): Folder {
  const id = Math.max(0, ...mockFolders.map((folder) => folder.id)) + 1;
  const folder = { id, name };
  mockFolders.push(folder);
  return folder;
}

export function renameFolder(id: number, name: string): boolean {
  const folder = mockFolders.find((folder) => folder.id === id);
  if (!folder) return false;

  folder.name = name;
  return true;
}

// 폴더만 삭제하고, 안에 있던 링크는 "폴더 없음"으로 옮겨 전체 링크에 남긴다
export function removeFolder(id: number): boolean {
  const index = mockFolders.findIndex((folder) => folder.id === id);
  if (index === -1) return false;

  mockFolders.splice(index, 1);
  for (const link of mockLinks) {
    if (link.folderId === id) link.folderId = null;
  }
  return true;
}

// 새 링크는 목록 맨 앞에 추가 (최신순)
export function addLink(data: Omit<Link, "id" | "createdAt">): Link {
  const id = Math.max(0, ...mockLinks.map((link) => link.id)) + 1;
  const link: Link = { ...data, id, createdAt: new Date().toISOString() };
  mockLinks.unshift(link);
  return link;
}

export function updateLinkById(
  id: number,
  data: Pick<Link, "title" | "description" | "folderId">,
): boolean {
  const link = mockLinks.find((link) => link.id === id);
  if (!link) return false;

  link.title = data.title;
  link.description = data.description;
  link.folderId = data.folderId;
  return true;
}

export function removeLink(id: number): boolean {
  const index = mockLinks.findIndex((link) => link.id === id);
  if (index === -1) return false;

  mockLinks.splice(index, 1);
  return true;
}

export function getFolderById(id: number) {
  return mockFolders.find((folder) => folder.id === id);
}

export function getLinksByFolderId(folderId: number) {
  return mockLinks.filter((link) => link.folderId === folderId);
}

export const mockLinks: Link[] = [
  {
    id: 1,
    title: "Next.js Docs",
    url: "https://nextjs.org/docs",
    description: "Next.js 공식 문서",
    folderId: 1,
    createdAt: "2026-12-01",
  },
  {
    id: 2,
    title: "React",
    url: "https://react.dev",
    description: "React 공식 문서와 튜토리얼",
    folderId: 1,
    createdAt: "2026-12-03",
  },
  {
    id: 3,
    title: "Tailwind CSS",
    url: "https://tailwindcss.com",
    description: "유틸리티 퍼스트 CSS 프레임워크",
    folderId: 2,
    createdAt: "2026-12-05",
  },
  {
    id: 4,
    title: "Figma",
    url: "https://www.figma.com",
    description: "협업 디자인 툴",
    folderId: 2,
    createdAt: "2026-12-07",
  },
  {
    id: 5,
    title: "MDN Web Docs",
    url: "https://developer.mozilla.org",
    description: "웹 표준 레퍼런스",
    folderId: 3,
    createdAt: "2026-12-10",
  },
  {
    id: 6,
    title: "GitHub",
    url: "https://github.com",
    folderId: 4,
    createdAt: "2026-12-12",
  },
];
