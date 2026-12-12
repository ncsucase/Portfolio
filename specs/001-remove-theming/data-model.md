# Data Model: Remove Theming

No persisted data. Conceptual changes only.

| Entity | Before | After |
|--------|--------|-------|
| Style tokens | Two sets: `:root` (light), `html.dark` and `.force-dark` (dark) | One set on `:root`; a scoped `.dark-panel` set for client-dark illustrations only |
| Visitor theme preference | `localStorage['theme']` = `light` or `dark`, read at load | Not read or written; any existing value is inert |
| `<html>` class | `dark` or `light` toggled at runtime | No theme class |
| Story block option | `theme: 'dark'` on `inline-svg` blocks | `darkPanel: true` |
| Story metadata `theme` | Content category string | Unchanged (not related to styling) |

## Validation rules

- No code path reads `localStorage['theme']` or `prefers-color-scheme`.
- `darkPanel` is only meaningful on figure blocks; absence means normal light rendering.
