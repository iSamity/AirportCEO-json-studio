import type { RuleConfig } from "./types";

let cachedRules: RuleConfig | null = null;

export async function loadRules(): Promise<RuleConfig> {
  if (cachedRules) return cachedRules;

  const base = import.meta.env.BASE_URL;
  const response = await fetch(`${base}rules.json`);
  if (!response.ok) {
    throw new Error(`Failed to load rules.json (${response.status})`);
  }

  cachedRules = (await response.json()) as RuleConfig;
  return cachedRules;
}
