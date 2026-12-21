"use client";

import { useFormStatus } from "react-dom";

type SubmitButtonProps = {
  children: React.ReactNode;
  pendingText?: string;
};

export default function SubmitButton({ children, pendingText = "저장 중…" }: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="btn-primary mt-1 w-full cursor-pointer rounded-[12px] bg-[var(--accent)] px-6 py-3.5 text-base font-bold text-white disabled:cursor-not-allowed disabled:text-[var(--text-sub)]"
    >
      {pending ? pendingText : children}
    </button>
  );
}
