import type { RuleConfig } from "./types";
import { validateFormValues } from "./validator";

export function renderCreateView(
  container: HTMLElement,
  rules: RuleConfig,
  onBack: () => void,
): void {
  const values: Record<string, string> = {};
  for (const field of rules.fields) {
    values[field.key] = "";
  }

  container.innerHTML = `
    <div class="mx-auto max-w-lg px-4 py-10">
      <button type="button" data-action="back" class="mb-6 text-sm text-brand-white/70 underline-offset-2 hover:text-brand-yellow hover:underline">
        &larr; Back
      </button>
      <h1 class="mb-2 text-2xl font-bold text-brand-yellow">Create new JSON</h1>
      <p class="mb-8 text-brand-white/70">Fill in the fields below to generate a JSON file.</p>
      <form data-create-form class="space-y-6">
        ${rules.fields
          .map(
            (field) => `
          <div>
            <label for="field-${field.key}" class="mb-1 block text-sm font-medium">
              ${field.label}${field.required ? ' <span class="text-brand-yellow">*</span>' : ""}
            </label>
            <input
              id="field-${field.key}"
              name="${field.key}"
              type="${field.input}"
              ${field.required ? "required" : ""}
              class="w-full rounded-lg border-2 border-brand-white/20 bg-brand-white px-3 py-2 text-brand-dark placeholder:text-brand-dark/40 focus:border-brand-yellow focus:outline-none"
              placeholder="${field.label}"
            />
            <p class="mt-1 text-xs text-brand-white/60">${field.description}</p>
          </div>`,
          )
          .join("")}
        <button
          type="submit"
          data-submit
          disabled
          class="w-full rounded-lg bg-brand-yellow px-4 py-3 font-semibold text-brand-dark transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Generate &amp; download
        </button>
      </form>
    </div>
  `;

  const form = container.querySelector<HTMLFormElement>("[data-create-form]")!;
  const submitBtn = container.querySelector<HTMLButtonElement>("[data-submit]")!;

  const updateSubmitState = () => {
    for (const field of rules.fields) {
      const input = form.elements.namedItem(field.key) as HTMLInputElement;
      values[field.key] = input?.value ?? "";
    }
    const result = validateFormValues(values, rules);
    submitBtn.disabled = !result.valid;
  };

  form.addEventListener("input", updateSubmitState);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    updateSubmitState();
    const result = validateFormValues(values, rules);
    if (!result.valid) return;

    const json: Record<string, string> = {};
    for (const field of rules.fields) {
      json[field.key] = values[field.key].trim();
    }

    const blob = new Blob([JSON.stringify(json, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "airplane.json";
    anchor.click();
    URL.revokeObjectURL(url);
  });

  container.querySelector("[data-action=back]")?.addEventListener("click", onBack);
  updateSubmitState();
}
