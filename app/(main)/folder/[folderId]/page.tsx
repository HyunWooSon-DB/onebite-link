import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LinkGrid from "@/components/link-grid";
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

export default async function FolderPage({
  params,
}: PageProps<"/folder/[folderId]">) {
  const { folderId } = await params;
  const folder = getFolderById(Number(folderId));

  if (!folder) notFound();

  return (
    <>
      <PageTitle>{folder.name}</PageTitle>
      <LinkGrid links={getLinksByFolderId(folder.id)} />
    </>
  );
}
