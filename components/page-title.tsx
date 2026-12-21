type PageTitleProps = {
  children: React.ReactNode;
};

export default function PageTitle({ children }: PageTitleProps) {
  return (
    <h1 className="mb-7 text-[26px] leading-[1.3] font-bold text-[var(--text)]">
      {children}
    </h1>
  );
}
