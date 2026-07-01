# How to edit validation rules

Validation rules live in [`public/rules.json`](public/rules.json). You can edit this file directly on GitHub without writing any code.

## Change a description

1. Open `public/rules.json` on GitHub.
2. Click **Edit** (pencil icon).
3. Find the field and update the `"description"` text.
4. Save and commit. The site will redeploy automatically.

Example — update the short name help text:

```json
"description": "Used sometimes for shortened names"
```

## Add a new field

Copy an existing block in the `"fields"` array and change the values:

```json
{
  "key": "myField",
  "label": "My field",
  "input": "text",
  "required": true,
  "checks": ["string", "nonEmpty"],
  "description": "Explain what this field is for"
}
```

| Property | Meaning |
|----------|---------|
| `key` | Property name in the JSON file |
| `label` | Label shown on the create form |
| `input` | Input type on the create form (`text` for now) |
| `required` | `true` if the field must be present |
| `checks` | List of validation checks (see below) |
| `description` | Help text shown on the form and validate page |

## Allowed check types

Only use values from this list in `"checks"`:

| Check | What it does |
|-------|--------------|
| `string` | Value must be a text string |
| `nonEmpty` | String must not be blank |

Do not invent new check names — ask a developer to add new check types if needed.

## Document rules

The `"documentRules"` section describes checks that apply to the whole file (JSON syntax and root type). You can update the descriptions there; the rule IDs (`jsonSyntax`, `rootObject`) should not be changed unless a developer updates the code.
