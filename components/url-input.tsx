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
        className="rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm text-stone-800 shadow-sm shadow-stone-200/50 outline-none transition-colors placeholder:text-stone-300 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100"
      />
    </FormField>
  );
}
