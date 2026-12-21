type FormFieldProps = {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
};

export default function FormField({ label, htmlFor, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-[15px] font-bold text-[var(--text)]">
        {label}
      </label>
      {children}
    </div>
  );
}
