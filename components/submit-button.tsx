type SubmitButtonProps = {
  children: React.ReactNode;
};

export default function SubmitButton({ children }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      className="btn-primary mt-1 w-full cursor-pointer rounded-[12px] bg-[var(--accent)] px-6 py-3.5 text-base font-bold text-white"
    >
      {children}
    </button>
  );
}
