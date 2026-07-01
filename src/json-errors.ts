export interface FriendlyJsonError {
  message: string;
  hint?: string;
  line?: number;
  column?: number;
  linePreview?: string;
}

function extractLocation(message: string): { line?: number; column?: number } {
  const chrome = message.match(/line (\d+) column (\d+)\)/i);
  if (chrome) {
    return { line: Number(chrome[1]), column: Number(chrome[2]) };
  }

  const firefox = message.match(/at line (\d+) column (\d+)/i);
  if (firefox) {
    return { line: Number(firefox[1]), column: Number(firefox[2]) };
  }

  return {};
}

function getLinePreview(raw: string, line: number, column?: number): string | undefined {
  const lines = raw.split(/\r?\n/);
  const index = line - 1;
  if (index < 0 || index >= lines.length) return undefined;

  const text = lines[index];
  const pointer =
    column && column > 0
      ? `\n${" ".repeat(Math.max(0, column - 1))}^`
      : "";

  return `${text}${pointer}`;
}

function translateMessage(message: string): { message: string; hint?: string } {
  const lower = message.toLowerCase();

  if (lower.includes("expected ',' or '}' after property value")) {
    return {
      message: "A value is not finished correctly.",
      hint: "Add a comma before the next field, or close the object with `}`.",
    };
  }

  if (lower.includes("expected ',' or ']' after array element")) {
    return {
      message: "A list item is not finished correctly.",
      hint: "Add a comma between items, or close the list with `]`.",
    };
  }

  if (lower.includes("expected property name") || lower.includes("double-quoted property name")) {
    return {
      message: "A field name is missing or not wrapped in quotes.",
      hint: 'Field names must look like `"name": "value"`.',
    };
  }

  if (lower.includes("unexpected end of json input")) {
    return {
      message: "The JSON ends too soon.",
      hint: "Check for a missing closing `}` or `]`, or an unfinished quote.",
    };
  }

  if (lower.includes("unexpected token")) {
    return {
      message: "There is an unexpected character or word.",
      hint: "Check for a missing comma, quote, or bracket near the highlighted spot.",
    };
  }

  if (lower.includes("trailing comma")) {
    return {
      message: "There is an extra comma at the end of a list or object.",
      hint: "Remove the comma after the last item.",
    };
  }

  if (lower.includes("bad control character") || lower.includes("bad escaped character")) {
    return {
      message: "There is an invalid character inside the text.",
      hint: "Remove odd symbols or fix broken escape sequences like `\\n`.",
    };
  }

  if (lower.includes("unterminated string")) {
    return {
      message: "A text value is missing its closing quote.",
      hint: 'Add a closing `"` at the end of the value.',
    };
  }

  if (lower.includes("after json")) {
    return {
      message: "There is extra text after the JSON object.",
      hint: "Remove anything that appears after the final `}`.",
    };
  }

  return {
    message: "The JSON could not be read.",
    hint: "Check commas, quotes, and curly braces `{ }` around your fields.",
  };
}

export function friendlyJsonParseError(
  err: unknown,
  raw: string,
): FriendlyJsonError {
  const rawMessage = err instanceof Error ? err.message : "Invalid JSON";
  const { line, column } = extractLocation(rawMessage);
  const translated = translateMessage(rawMessage);

  const location =
    line !== undefined
      ? `Problem near line ${line}${column ? `, character ${column}` : ""}.`
      : undefined;

  return {
    message: [translated.message, location].filter(Boolean).join(" "),
    hint: translated.hint,
    line,
    column,
    linePreview: line !== undefined ? getLinePreview(raw, line, column) : undefined,
  };
}
