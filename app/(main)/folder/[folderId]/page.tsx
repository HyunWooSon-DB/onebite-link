import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LinkGrid from "@/components/link-grid";
import LinkGridSkeleton from "@/components/link-grid-skeleton";
import PageTitle from "@/components/page-title";
import { getFolderById, getLinksByFolderId, mockFolders } from "@/lib/mock-data";

export function generateStaticParams() {
  return mockFolders.map((folder) => ({ folderId: String(folder.id) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/folder/[folderId]">): Promise<Metadata> {
  const { folderId } = await params;
  const folder = getFolderById(Number(folderId));
  return { title: folder ? `${folder.name} | 한입 링크` : "한입 링크" };
}

async function FolderContent({ params }: Pick<PageProps<"/folder/[folderId]">, "params">) {
  const { folderId } = await params;
  const folder = getFolderById(Number(folderId));

  if (!folder) notFound();

  return (
    <>
      <PageTitle>{folder.name}</PageTitle>
      <LinkGrid links={getLinksByFolderId(folder.id)} folders={mockFolders} />
    </>
  );
}

export default function FolderPage({ params }: PageProps<"/folder/[folderId]">) {
  return (
    // params는 요청 시점에 정해지므로 Suspense 안에서 읽어야
    // 폴더가 추가·수정되어 페이지를 다시 만들 때도 미리 렌더링이 막히지 않는다
    <Suspense fallback={<LinkGridSkeleton />}>
      <FolderContent params={params} />
    </Suspense>
  );
}
