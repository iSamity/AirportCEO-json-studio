export interface AirplaneJson {
  name: string;
  shortName: string;
}

export interface DocumentRule {
  id: string;
  description: string;
}

export interface FieldRule {
  key: string;
  label: string;
  input: "text";
  required: boolean;
  checks: string[];
  description: string;
}

export interface RuleConfig {
  documentRules: DocumentRule[];
  fields: FieldRule[];
}

export interface ValidationError {
  field?: string;
  message: string;
  description?: string;
  hint?: string;
  linePreview?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}

export type CheckFn = (value: unknown) => boolean;
