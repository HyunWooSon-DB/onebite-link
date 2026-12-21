import type { Folder } from "@/types";
import UrlInput from "@/components/url-input";
import FolderSelect from "@/components/folder-select";
import SubmitButton from "@/components/submit-button";

type NewLinkFormProps = {
  folders: Folder[];
};

export default function NewLinkForm({ folders }: NewLinkFormProps) {
  // TODO: 저장 로직(Server Action) 연결
  return (
    <form className="flex w-full flex-col gap-5 rounded-[16px] bg-[var(--card)] p-6 shadow-[var(--shadow-card)]">
      <UrlInput />
      <FolderSelect folders={folders} />
      <SubmitButton>저장하기</SubmitButton>
    </form>
  );
}
