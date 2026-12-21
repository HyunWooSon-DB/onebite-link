import type { Folder } from "@/types";
import SidebarItem from "@/components/sidebar-item";
import FolderList from "@/components/folder-list";

type SidebarProps = {
  folders: Folder[];
};

export default function Sidebar({ folders }: SidebarProps) {
  return (
    <aside className="w-60 shrink-0 bg-[var(--card)] px-4 pt-9 shadow-[1px_0_0_rgba(0,0,0,0.06)]">
      <nav className="flex flex-col gap-7">
        <SidebarItem label="전체 링크" href="/" />
        <FolderList folders={folders} />
      </nav>
    </aside>
  );
}
