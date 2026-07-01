# Airplane JSON Studio

A simple browser app to **create** and **validate** airline JSON files. Hosted on GitHub Pages — no backend, no accounts.

## Live site

After enabling GitHub Pages (see below), the site will be at:

`https://<your-username>.github.io/AirportCEO-json-studio/`

## Local development

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173/AirportCEO-json-studio/`).

Build for production:

```bash
npm run build
npm run preview
```

## GitHub Pages setup

1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push to the `main` branch — the workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and deploys automatically.

The `base` path in [`vite.config.ts`](vite.config.ts) must match your GitHub repo name (`AirportCEO-json-studio`).

## Editing validation rules

Rules and field descriptions live in [`public/rules.json`](public/rules.json). See [`RULES.md`](RULES.md) for a contributor guide — no coding required to update descriptions or add fields.

## Project structure

- `public/rules.json` — validation rules and help text (editable on GitHub)
- `src/validator.ts` — generic validation engine
- `src/create.ts` — rules-driven create form
- `src/validate-view.ts` — paste/upload validation UI
