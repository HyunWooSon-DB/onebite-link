import type { Folder, Link } from "@/types";
import LinkCard from "@/components/link-card";

type LinkGridProps = {
  links: Link[];
  // 링크 수정 모달의 폴더 선택 목록
  folders: Folder[];
};

export default function LinkGrid({ links, folders }: LinkGridProps) {
  if (links.length === 0) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-2 rounded-[16px] bg-[var(--card)] shadow-[var(--shadow-card)]">
        <span className="text-4xl">📭</span>
        <p className="text-[15px] font-bold text-[var(--text-sub)]">
          등록된 링크가 없어요
        </p>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} folders={folders} />
        </li>
      ))}
    </ul>
  );
}
