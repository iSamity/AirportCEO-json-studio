import type { RuleConfig } from "./types";
import { validateJsonString } from "./validator";

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function renderValidateView(
  container: HTMLElement,
  rules: RuleConfig,
  onBack: () => void,
): void {
  container.innerHTML = `
    <div class="mx-auto max-w-2xl px-4 py-10">
      <button type="button" data-action="back" class="mb-6 text-sm text-brand-white/70 underline-offset-2 hover:text-brand-yellow hover:underline">
        &larr; Back
      </button>
      <h1 class="mb-2 text-2xl font-bold text-brand-yellow">Validate JSON</h1>
      <p class="mb-6 text-brand-white/70">Paste JSON below or upload a <code class="text-brand-yellow">.json</code> file.</p>

      <details class="mb-6 rounded-lg border border-brand-white/20 bg-brand-white/5">
        <summary class="cursor-pointer px-4 py-3 font-medium text-brand-yellow select-none">
          What we check
        </summary>
        <div class="space-y-4 border-t border-brand-white/10 px-4 py-4 text-sm">
          <div>
            <h3 class="mb-2 font-semibold text-brand-white">Document rules</h3>
            <ul class="list-disc space-y-1 pl-5 text-brand-white/70">
              ${rules.documentRules.map((r) => `<li>${r.description}</li>`).join("")}
            </ul>
          </div>
          <div>
            <h3 class="mb-2 font-semibold text-brand-white">Fields</h3>
            <ul class="space-y-3">
              ${rules.fields
                .map(
                  (f) => `
                <li class="rounded-md bg-brand-white/5 px-3 py-2">
                  <span class="font-medium text-brand-yellow">${f.label}</span>
                  <span class="text-brand-white/50"> (${f.key})</span>
                  ${f.required ? '<span class="ml-1 text-xs text-brand-yellow">required</span>' : ""}
                  <p class="mt-1 text-brand-white/70">${f.description}</p>
                </li>`,
                )
                .join("")}
            </ul>
          </div>
        </div>
      </details>

      <div class="space-y-4">
        <div>
          <label for="json-input" class="mb-1 block text-sm font-medium">JSON content</label>
          <textarea
            id="json-input"
            data-json-input
            rows="10"
            class="w-full rounded-lg border-2 border-brand-white/20 bg-brand-white px-3 py-2 font-mono text-sm text-brand-dark placeholder:text-brand-dark/40 focus:border-brand-yellow focus:outline-none"
            placeholder='{ "name": "...", "shortName": "..." }'
          ></textarea>
        </div>

        <div>
          <label for="file-input" class="mb-1 block text-sm font-medium">Or upload a file</label>
          <input
            id="file-input"
            type="file"
            accept=".json,application/json"
            data-file-input
            class="w-full text-sm text-brand-white/70 file:mr-4 file:rounded-lg file:border-0 file:bg-brand-yellow file:px-4 file:py-2 file:font-semibold file:text-brand-dark hover:file:brightness-95"
          />
        </div>

        <button
          type="button"
          data-validate
          class="w-full rounded-lg bg-brand-yellow px-4 py-3 font-semibold text-brand-dark transition hover:brightness-95"
        >
          Validate
        </button>

        <div data-result hidden></div>
      </div>
    </div>
  `;

  const textarea = container.querySelector<HTMLTextAreaElement>("[data-json-input]")!;
  const fileInput = container.querySelector<HTMLInputElement>("[data-file-input]")!;
  const resultEl = container.querySelector<HTMLElement>("[data-result]")!;

  fileInput.addEventListener("change", async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    textarea.value = await file.text();
    resultEl.hidden = true;
  });

  container.querySelector("[data-validate]")?.addEventListener("click", () => {
    const raw = textarea.value.trim();
    resultEl.hidden = false;

    if (!raw) {
      resultEl.className =
        "rounded-lg border-2 border-red-400/50 bg-brand-white px-4 py-4 text-brand-dark";
      resultEl.innerHTML = `<p class="font-semibold text-red-600">No content</p><p class="mt-1 text-sm">Paste JSON or upload a file first.</p>`;
      return;
    }

    const result = validateJsonString(raw, rules);

    if (result.valid) {
      resultEl.className =
        "rounded-lg border-2 border-brand-yellow bg-brand-yellow/10 px-4 py-4";
      resultEl.innerHTML = `
        <p class="font-semibold text-brand-yellow">Valid</p>
        <p class="mt-1 text-sm text-brand-white/80">The JSON passes all checks.</p>
      `;
    } else {
      resultEl.className =
        "rounded-lg border-2 border-red-400/50 bg-brand-white px-4 py-4 text-brand-dark";
      resultEl.innerHTML = `
        <p class="mb-3 font-semibold text-red-600">${result.errors.length} issue${result.errors.length === 1 ? "" : "s"} found</p>
        <ul class="space-y-3 text-sm">
          ${result.errors
            .map(
              (err) => `
            <li class="border-l-4 border-red-400 pl-3">
              ${err.field ? `<span class="font-medium">${err.field}:</span> ` : ""}${err.message}
              ${err.hint ? `<p class="mt-1 text-brand-dark/80"><span class="font-medium">How to fix:</span> ${err.hint}</p>` : ""}
              ${err.linePreview ? `<pre class="mt-2 overflow-x-auto rounded bg-brand-dark/5 p-2 font-mono text-xs text-brand-dark">${escapeHtml(err.linePreview)}</pre>` : ""}
              ${err.description ? `<p class="mt-1 text-brand-dark/60">${err.description}</p>` : ""}
            </li>`,
            )
            .join("")}
        </ul>
      `;
    }
  });

  container.querySelector("[data-action=back]")?.addEventListener("click", onBack);
}
