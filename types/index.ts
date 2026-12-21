export type Folder = {
  id: number;
  name: string;
};

export type Link = {
  id: number;
  title: string;
  url: string;
  description?: string;
  // 오픈 그래프 썸네일 이미지 주소
  thumbnail?: string;
  folderId: number | null;
  createdAt: string;
};
