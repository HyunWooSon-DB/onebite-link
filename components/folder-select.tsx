import type { Folder } from "@/types";
import FormField from "@/components/form-field";

type FolderSelectProps = {
  folders: Folder[];
};

export default function FolderSelect({ folders }: FolderSelectProps) {
  return (
    <FormField label="폴더" htmlFor="folderId">
      <div className="relative">
        <select
          id="folderId"
          name="folderId"
          defaultValue=""
          className="w-full appearance-none rounded-xl border border-stone-200 bg-white py-2.5 pr-11 pl-4 text-sm text-stone-800 shadow-sm shadow-stone-200/50 outline-none transition-colors focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100"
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
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-stone-400"
        >
          <path d="M5 7.5l5 5 5-5" />
        </svg>
      </div>
    </FormField>
  );
}
