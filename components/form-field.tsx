type FormFieldProps = {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
};

export default function FormField({ label, htmlFor, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-stone-600">
        {label}
      </label>
      {children}
    </div>
  );
}
