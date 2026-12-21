import FormField from "@/components/form-field";

export default function UrlInput() {
  return (
    <FormField label="링크" htmlFor="url">
      <input
        id="url"
        name="url"
        type="url"
        required
        placeholder="https://example.com"
        className="field rounded-[10px] border border-[var(--border)] bg-[var(--card)] px-3.5 py-3 text-base text-[var(--text)]"
      />
    </FormField>
  );
}
