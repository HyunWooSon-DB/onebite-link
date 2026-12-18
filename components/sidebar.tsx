import type { Folder } from "@/types";
import SidebarItem from "@/components/sidebar-item";
import FolderList from "@/components/folder-list";

type SidebarProps = {
  folders: Folder[];
};

export default function Sidebar({ folders }: SidebarProps) {
  return (
    <aside className="w-56 shrink-0 border-r border-stone-200/70 bg-stone-100/60 p-4">
      <nav className="flex flex-col gap-4">
        <SidebarItem label="All" href="/" />
        <FolderList folders={folders} />
      </nav>
    </aside>
  );
}
