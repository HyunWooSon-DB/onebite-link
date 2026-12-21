import FormField from "@/components/form-field";

type UrlInputProps = {
  defaultValue?: string;
  error?: string;
};

export default function UrlInput({ defaultValue, error }: UrlInputProps) {
  return (
    <FormField label="링크" htmlFor="url">
      <input
        // 값이 복원될 때 defaultValue가 반영되도록 key로 다시 그림
        key={defaultValue}
        id="url"
        name="url"
        type="url"
        inputMode="url"
        autoComplete="url"
        autoFocus
        defaultValue={defaultValue}
        placeholder="https://example.com"
        aria-invalid={!!error}
        aria-describedby={error ? "url-error" : undefined}
        className={`field rounded-[10px] border bg-[var(--card)] px-3.5 py-3 text-base text-[var(--text)] ${
          error ? "border-[var(--error)]" : "border-[var(--border)]"
        }`}
      />
      {error && (
        <p id="url-error" role="alert" className="text-[13px] leading-[1.4] text-[var(--error)]">
          {error}
        </p>
      )}
    </FormField>
  );
}
