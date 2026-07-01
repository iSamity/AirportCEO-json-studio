import "./style.css";
import { renderCreateView } from "./create";
import { loadRules } from "./rules";
import { getRoute, navigate, onRouteChange } from "./router";
import { renderValidateView } from "./validate-view";

const app = document.querySelector<HTMLElement>("#app")!;

function renderHome(): void {
  app.innerHTML = `
    <div class="flex min-h-screen flex-col items-center justify-center px-4 py-16">
      <h1 class="mb-3 text-center text-4xl font-bold text-brand-yellow">Airplane JSON Studio</h1>
      <p class="mb-12 max-w-md text-center text-brand-white/70">
        Create or validate airline JSON files in your browser.
      </p>
      <div class="flex w-full max-w-sm flex-col gap-4">
        <button
          type="button"
          data-route="create"
          class="rounded-lg bg-brand-yellow px-6 py-4 text-lg font-semibold text-brand-dark transition hover:brightness-95"
        >
          Create new JSON
        </button>
        <button
          type="button"
          data-route="validate"
          class="rounded-lg border-2 border-brand-white px-6 py-4 text-lg font-semibold text-brand-white transition hover:border-brand-yellow hover:text-brand-yellow"
        >
          Validate JSON
        </button>
      </div>
    </div>
  `;

  app.querySelector('[data-route="create"]')?.addEventListener("click", () => navigate("create"));
  app.querySelector('[data-route="validate"]')?.addEventListener("click", () => navigate("validate"));
}

async function render(): Promise<void> {
  const route = getRoute();
  const rules = await loadRules();

  if (route === "home") {
    renderHome();
    return;
  }

  if (route === "create") {
    renderCreateView(app, rules, () => navigate("home"));
    return;
  }

  renderValidateView(app, rules, () => navigate("home"));
}

loadRules()
  .then(() => {
    onRouteChange(() => {
      void render();
    });
  })
  .catch((err) => {
    app.innerHTML = `
      <div class="flex min-h-screen items-center justify-center px-4">
        <p class="text-red-400">Failed to load rules: ${err instanceof Error ? err.message : "Unknown error"}</p>
      </div>
    `;
  });
