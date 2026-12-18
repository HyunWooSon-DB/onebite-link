import type { Metadata } from "next";
import NewLinkForm from "@/components/new-link-form";
import PageTitle from "@/components/page-title";
import { mockFolders } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "새 링크 | 한입 링크",
};

export default function NewLinkPage() {
  return (
    // 헤더(4rem)와 main 상하 패딩(3rem)을 뺀 높이 안에서 가운데 정렬
    <div className="flex min-h-[calc(100vh-7rem)] items-center justify-center">
      <div className="w-full max-w-xl">
        <PageTitle>새 링크</PageTitle>
        <NewLinkForm folders={mockFolders} />
      </div>
    </div>
  );
}
