"use client";

import { useRouter } from "next/navigation";
import type { Folder } from "@/types";
import ConfirmDialog from "@/components/confirm-dialog";
import { deleteFolder } from "@/lib/actions";

type DeleteFolderDialogProps = {
  folder: Folder;
  open: boolean;
  onClose: () => void;
};

export default function DeleteFolderDialog({ folder, open, onClose }: DeleteFolderDialogProps) {
  const router = useRouter();

  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      titleId={`delete-folder-title-${folder.id}`}
      title={<>&lsquo;{folder.name}&rsquo; 폴더를 삭제할까요?</>}
      description={<>폴더 안의 링크는 삭제되지 않고 &lsquo;전체 링크&rsquo;에 그대로 남아요.</>}
      onConfirm={() => deleteFolder(folder.id)}
      onSuccess={() => {
        // 지금 보고 있던 폴더를 지웠다면 전체 링크로 이동
        // (usePathname은 미리 렌더링을 막으므로, 클릭 시점의 주소를 직접 읽음)
        if (window.location.pathname === `/folder/${folder.id}`) router.replace("/");
      }}
    />
  );
}
