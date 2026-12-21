import type { Folder } from "@/types";
import FormField from "@/components/form-field";

type FolderSelectProps = {
  folders: Folder[];
  defaultValue?: string;
  // 한 화면에 폼이 여러 개일 수 있어 id를 바꿀 수 있게 함
  id?: string;
  error?: string;
};

export default function FolderSelect({
  folders,
  defaultValue = "",
  id = "folderId",
  error,
}: FolderSelectProps) {
  return (
    <FormField label="폴더" htmlFor={id}>
      <div className="relative">
        <select
          id={id}
          name="folderId"
          key={defaultValue}
          defaultValue={defaultValue}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`field w-full appearance-none rounded-[10px] border bg-[var(--card)] py-3 pr-11 pl-3.5 text-base text-[var(--text)] ${
            error ? "border-[var(--error)]" : "border-[var(--border)]"
          }`}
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
      {error && (
        <p id={`${id}-error`} className="text-[13px] leading-[1.4] text-[var(--error)]">
          {error}
        </p>
      )}
    </FormField>
  );
}
