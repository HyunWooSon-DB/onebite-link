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
    <form className="flex w-full flex-col gap-5 rounded-2xl border border-stone-200/70 bg-white p-6 shadow-sm shadow-stone-200/50">
      <UrlInput />
      <FolderSelect folders={folders} />
      <SubmitButton>저장</SubmitButton>
    </form>
  );
}
