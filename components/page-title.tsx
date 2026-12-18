type PageTitleProps = {
  children: React.ReactNode;
};

export default function PageTitle({ children }: PageTitleProps) {
  return <h1 className="mb-4 text-lg font-semibold text-stone-800">{children}</h1>;
}
