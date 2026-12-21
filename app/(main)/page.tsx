import LinkGrid from "@/components/link-grid";
import PageTitle from "@/components/page-title";
import { mockFolders, mockLinks } from "@/lib/mock-data";

export default function Home() {
  return (
    <>
      <PageTitle>전체 링크</PageTitle>
      <LinkGrid links={mockLinks} folders={mockFolders} />
    </>
  );
}
