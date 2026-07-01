import type { CheckFn } from "./types";

export const CHECKS: Record<string, CheckFn> = {
  string: (value) => typeof value === "string",
  nonEmpty: (value) => typeof value === "string" && value.trim() !== "",
};

export function runCheck(checkName: string, value: unknown): boolean {
  const check = CHECKS[checkName];
  if (!check) return true;
  return check(value);
}

export const CHECK_LABELS: Record<string, string> = {
  string: "must be a text string",
  nonEmpty: "must not be empty",
};
