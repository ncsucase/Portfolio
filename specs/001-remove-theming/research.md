# Research: Remove Theming

## R1. Dark-only visuals (spec open decision)

- **Decision**: Keep the dark token set only as a scoped class `.dark-panel`, applied by a block option `darkPanel: true`, replacing `.force-dark` and `theme: 'dark'`.
- **Rationale**: Four blocks in `src/samples/a-better-candlesticks-chart.js` use ten SVGs tokenized against dark values because the client's product is dark-only. On the light page they already sit on a `--bg` panel via `.story-figure-dark`; with only light tokens that panel would turn white and the visuals would break. The rename removes "theme" vocabulary so the site has no theming concept left.
- **Alternatives**: (a) Redraw visuals in light colors: changes case-study content, high effort. (b) Hardcode dark colors per SVG: loses the token convention in CLAUDE.md. (c) Keep `.force-dark` name: leaves misleading theme language.

## R2. Pre-paint script and stored preference

- **Decision**: Delete the inline script in `index.html`; do not clean `localStorage['theme']`.
- **Rationale**: With no `dark`/`light` class logic, nothing reads the key, so stale values are inert (FR-005). The light tokens live on `:root`, so first paint is light with no flash (FR-006).
- **Alternatives**: Add a one-time `removeItem`: extra code for no visible benefit.

## R3. `color-scheme`

- **Decision**: Change `color-scheme: light dark` to `light` on `:root`; keep `color-scheme: dark` inside `.dark-panel`.
- **Rationale**: `light dark` makes browsers render form controls, scrollbars, and forced-dark heuristics follow the OS preference, violating FR-002.

## R4. Header layout

- **Decision**: Remove `ThemeToggle` and `.theme-toggle` rules, then re-check the header grid (desktop 3-column with `justify-self: end` toggle; mobile 2-column `1fr auto`, nav on row 2).
- **Rationale**: Columns reserved for the toggle leave a gap or misalignment (FR-004). Exact grid change is confirmed visually during implementation.

## R5. `theme` naming collision

- **Decision**: Leave the content metadata field `theme` untouched.
- **Rationale**: It categorizes stories (Design, Leadership); renaming would be out of scope and risks breaking cards and layouts.

## R6. Guidance docs

- **Decision**: Update CLAUDE.md: remove dark column from the token table and the "Light and dark mode… toggled on `<html>` class" line, replace the "Dark-only visuals" section with the `darkPanel` description, keep the suffix and filter guidance.
