import type { Metadata } from "next";
import NewLinkForm from "@/components/new-link-form";
import PageTitle from "@/components/page-title";
import { mockFolders } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "새 링크 | 한입 링크",
};

export default function NewLinkPage() {
  return (
    <div className="mx-auto w-full max-w-[640px]">
      <PageTitle>새 링크 추가</PageTitle>
      <NewLinkForm folders={mockFolders} />
    </div>
  );
}
