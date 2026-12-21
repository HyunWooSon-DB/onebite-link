import type { Folder } from "@/types";
import FormField from "@/components/form-field";

type FolderSelectProps = {
  folders: Folder[];
  defaultValue?: string;
};

export default function FolderSelect({ folders, defaultValue = "" }: FolderSelectProps) {
  return (
    <FormField label="폴더" htmlFor="folderId">
      <div className="relative">
        <select
          id="folderId"
          name="folderId"
          key={defaultValue}
          defaultValue={defaultValue}
          className="field w-full appearance-none rounded-[10px] border border-[var(--border)] bg-[var(--card)] py-3 pr-11 pl-3.5 text-base text-[var(--text)]"
        >
          <option value="">폴더 없음</option>
          {folders.map((folder) => (
            <option key={folder.id} value={folder.id}>
              {folder.name}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-[var(--text-sub)]"
        >
          <path d="M5 7.5l5 5 5-5" />
        </svg>
      </div>
    </FormField>
  );
}
