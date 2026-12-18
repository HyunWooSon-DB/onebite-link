import type { Folder } from "@/types";
import SidebarItem from "@/components/sidebar-item";

type FolderListProps = {
  folders: Folder[];
};

export default function FolderList({ folders }: FolderListProps) {
  return (
    <section>
      <h2 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-stone-400">
        폴더
      </h2>
      {folders.length === 0 ? (
        <p className="px-3 text-sm text-stone-400">폴더가 없습니다.</p>
      ) : (
        <ul className="flex flex-col gap-1">
          {folders.map((folder) => (
            <li key={folder.id}>
              <SidebarItem label={folder.name} href={`/folder/${folder.id}`} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
