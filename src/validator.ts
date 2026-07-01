import type { RuleConfig, ValidationError, ValidationResult } from "./types";
import { CHECK_LABELS, runCheck } from "./checks";
import { friendlyJsonParseError } from "./json-errors";

export function validateJsonString(
  raw: string,
  rules: RuleConfig,
): ValidationResult {
  let parsed: unknown;

  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    const syntaxRule = rules.documentRules.find((r) => r.id === "jsonSyntax");
    const friendly = friendlyJsonParseError(err, raw);
    return {
      valid: false,
      errors: [
        {
          message: friendly.message,
          hint: friendly.hint,
          linePreview: friendly.linePreview,
          description: syntaxRule?.description,
        },
      ],
    };
  }

  return validateObject(parsed, rules);
}

export function validateObject(
  data: unknown,
  rules: RuleConfig,
): ValidationResult {
  const errors: ValidationError[] = [];

  const rootRule = rules.documentRules.find((r) => r.id === "rootObject");
  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    errors.push({
      message: "Root value must be a JSON object",
      description: rootRule?.description,
    });
    return { valid: false, errors };
  }

  const record = data as Record<string, unknown>;

  for (const field of rules.fields) {
    const value = record[field.key];

    if (field.required && (value === undefined || value === null)) {
      errors.push({
        field: field.label,
        message: `"${field.key}" is required`,
        description: field.description,
      });
      continue;
    }

    if (value === undefined || value === null) continue;

    for (const checkName of field.checks) {
      if (!runCheck(checkName, value)) {
        errors.push({
          field: field.label,
          message: `"${field.key}" ${CHECK_LABELS[checkName] ?? `failed check "${checkName}"`}`,
          description: field.description,
        });
        break;
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

export function validateFormValues(
  values: Record<string, string>,
  rules: RuleConfig,
): ValidationResult {
  const data: Record<string, string> = {};
  for (const field of rules.fields) {
    data[field.key] = values[field.key] ?? "";
  }
  return validateObject(data, rules);
}
