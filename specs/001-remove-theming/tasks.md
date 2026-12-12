# Tasks: Remove Theming (Single Light Style)

**Input**: Design documents from `/specs/001-remove-theming/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md
**Tests**: None requested. Verification is `npm run build`, a grep check, and the manual steps in quickstart.md.

**Format**: `- [ ] T### [P?] [US#] Description with file path`. `[P]` means a different file with no dependency on unfinished tasks.

**Do NOT touch** the story/perspective metadata field `theme` (`'Design'`, `'Leadership'`, `meta.theme`, `story.theme` in `StoryCard.jsx`, `StoryLayout.jsx`, `_template.js` files, `src/perspectives/*`, `src/stories/*`). It is a content category, not styling.

## Phase 1: Setup

- [X] T001 Confirm baseline: run `npm run build` from repo root and note it passes, and open `npm run dev` to capture the current light appearance of Home, one story, and About for before/after comparison.

## Phase 2: Foundational

No blocking prerequisites beyond Phase 1; user story phases may begin.

## Phase 3: User Story 1 - Consistent light appearance for every visitor (Priority: P1) 🎯 MVP

**Goal**: Every page always renders light, ignoring OS preference and stored `localStorage['theme']`, with no dark flash.

**Independent Test**: With `prefers-color-scheme: dark` emulated and `localStorage.theme='dark'`, hard reload Home, a story, and About; all light, no flash.

- [X] T002 [P] [US1] In `index.html`, delete the inline `<script>` block (the IIFE that reads `localStorage.getItem('theme')`, checks `prefers-color-scheme`, and adds `dark`/`light` to `document.documentElement`).
- [X] T003 [P] [US1] In `src/layouts/SiteLayout.jsx`, remove the `theme` `useState`, `handleThemeChange`, and the `useEffect` that toggles `dark`/`light` classes on `document.documentElement`; change `<Header theme={theme} onThemeChange={handleThemeChange} />` to `<Header />`; remove the now-unused `useEffect` import (keep `useState`, still used by `AnimatedOutlet`).
- [X] T004 [US1] In `src/index.css`, change `color-scheme: light dark;` on `:root` (line ~175) to `color-scheme: light;`.
- [X] T005 [US1] In `src/index.css`, change the selector `html.dark,\n.force-dark {` (line ~190) to just `.dark-panel {`, and update the comment above it to say this is a scoped palette for illustrations of a client's dark-only product, not a site theme. Do not change any token values in the block.
- [X] T006 [US1] In `src/index.css`, rename the `.force-dark { color-scheme: dark; --color-error: ...; color: var(--text); }` rule (line ~299) to `.dark-panel`, and update its comment to match (aliased tokens must be re-declared so nested panels pick up the dark palette). Depends on T005.
- [X] T007 [US1] In `src/index.css`, scan the whole file (and `src/styles/` if present) for any other `html.dark`, `html.light`, `.dark`, or `.light` selectors and `prefers-color-scheme` media queries; remove them or convert to `.dark-panel` only where they style dark panel content. Report what was found.

**Checkpoint**: Site renders light everywhere; the candlestick visuals are temporarily unstyled until US3 renames the class usage.

## Phase 4: User Story 2 - Primary navigation without a theme control (Priority: P1)

**Goal**: No light/dark button in the header at any width; layout stays balanced.

**Independent Test**: At desktop and ≤640px widths the header shows logo and nav only, nav centered on desktop, and nothing theme-related is focusable.

- [X] T008 [US2] In `src/components/Header.jsx`, remove `import ThemeToggle from './ThemeToggle'`, the `<ThemeToggle ... />` element, and the `{ theme, onThemeChange }` props (signature becomes `export default function Header()`).
- [X] T009 [P] [US2] Delete `src/components/ThemeToggle.jsx` (and any `ThemeToggle.css` if it exists).
- [X] T010 [US2] In `src/components/Header.css`, delete the `.theme-toggle` and `.theme-toggle:hover` rules and the `.theme-toggle { grid-column: 2; grid-row: 1; }` rule inside the `@media (max-width: 640px)` block. Keep `grid-template-columns: 1fr auto 1fr` on desktop so the nav stays centered between the logo and an empty third column. Keep the mobile 2-column grid, with logo in row 1 and nav in row 2.
- [X] T011 [US2] Run `npm run dev` and inspect the header at 1280px, 1024px, 640px, and 375px; confirm alignment, no gap or overflow, and that Tab order contains only the logo and nav links. Adjust `src/components/Header.css` if the mobile layout looks unbalanced.

**Checkpoint**: Navigation is toggle-free on all widths.

## Phase 5: User Story 3 - Story visuals read correctly on the light appearance (Priority: P2)

**Goal**: All visuals legible; the four dark-only candlestick visuals still show on a dark panel via the renamed mechanism.

**Independent Test**: Every story and sample visually checked; `a-better-candlesticks-chart` panels still dark with correct colors.

- [X] T012 [US3] In `src/components/StoryRenderer.jsx` line ~113, replace `block.theme === 'dark' ? ' force-dark story-figure-dark' : ''` with `block.darkPanel ? ' dark-panel story-figure-dark-panel' : ''`.
- [X] T013 [US3] In `src/components/StoryRenderer.css` (rule at line ~61), rename `.story-figure .story-figure-dark` to `.story-figure .story-figure-dark-panel`, and rewrite the comment: it is a dark panel for visuals of a client's dark-only UI; the panel uses `--bg` from the `.dark-panel` palette so SVG fades into it.
- [X] T014 [P] [US3] In `src/samples/a-better-candlesticks-chart.js` replace `theme: 'dark'` with `darkPanel: true` on the four `inline-svg` blocks (`exampleBullishGradient`, `exampleBearishGradient`, `typicalCandlestickChart`, `newCandlestickChart`, around lines 61, 62, 76, 77). Leave any other `theme:` metadata in the file unchanged. Also reword the line ~52 text only if it implies the site has a dark mode (it refers to the client's app, so likely no change).
- [X] T015 [US3] Search `src/` for any other `block.theme`, `theme: 'dark'`, or `force-dark` usage (including `src/stories/*.js`, `src/perspectives/*.js`, `src/components/AnnotatedImage*`, `src/components/CTA.css`) and convert or remove. Report anything found. Exclude content-category `theme:` metadata fields.
- [X] T016 [US3] Visually review every story, sample, and perspective page in `npm run dev` for legibility of diagrams, charts, annotated images, and callouts under light tokens. List any visual with contrast or color problems and fix them with token usage (per CLAUDE.md SVG guidelines). Confirm the candlestick page shows four dark panels.

**Checkpoint**: Content intact and legible.

## Phase 6: User Story 4 - Simpler design system for the author (Priority: P3)

**Goal**: Guidance and templates describe a single appearance.

**Independent Test**: CLAUDE.md and templates contain no dark-mode, toggle, or `theme: 'dark'` guidance; the dark panel is documented as an illustration option only.

- [X] T017 [P] [US4] In `CLAUDE.md`, under "Design System", replace "Light and dark mode via CSS custom properties toggled on <html> class" with a single-appearance statement (one light token set on `:root`, no theming).
- [X] T018 [P] [US4] In `CLAUDE.md` "Token reference" table, remove the Dark column so only Light values remain, and drop the "(inherits)" cells. Remove the sentence about dark cascading via `html.dark`, and fix the "Why CSS tokens work in SVGs" paragraph to mention only `:root`.
- [X] T019 [US4] In `CLAUDE.md`, rewrite the "Dark-only visuals" section: SVGs depicting a client's dark-only product use tokens and set `darkPanel: true` on the `inline-svg` block, which applies the `.dark-panel` palette and a dark panel background. State clearly this is for illustration content, not a site theme.
- [X] T020 [P] [US4] Check `src/stories/_template.js` and `src/perspectives/_template.js` for any dark-mode or `theme: 'dark'` comments or options (leave the `theme` category field alone); update comments if the block options are documented there to list `darkPanel` in place of dark theme.
- [X] T021 [P] [US4] Search `.specify/` and `README.md` (if any) for mentions of the theme toggle or dark mode and update them (do not edit `specs/001-remove-theming/*`).

## Phase 7: Polish & Cross-Cutting

- [X] T022 Run `npm run build` and fix any errors (e.g., leftover `ThemeToggle` import).
- [X] T023 Run `rg -n "ThemeToggle|localStorage|prefers-color-scheme|html\.dark|force-dark|handleThemeChange|theme-toggle" src index.html CLAUDE.md` and confirm zero matches (apart from the content `theme` metadata, which this pattern doesn't match).
- [X] T024 Walk through all steps in `specs/001-remove-theming/quickstart.md` (dark OS emulation, stale `localStorage.theme='dark'`, nav at all widths, visuals, links) and confirm no console errors.
- [X] T025 Check built output in `dist/` or a Cloudflare preview is not needed; instead confirm no `meta name="theme-color"` or dark-leaning browser UI hints exist in `index.html` or `public/`.

## Dependencies & Execution Order

- Phase 1 → everything else.
- US1: T002 and T003 parallel; T004 → T005 → T006 → T007 (same file, sequential).
- US2: T008 → T009 (delete after import removed) → T010 → T011. T003 and T008 together remove all `Header` props use; do both before running the app.
- US3 depends on T005/T006 (the `.dark-panel` class exists). T012 → T013 → T014 → T015 → T016.
- US4 can run in parallel with anything after the design is settled (docs only), but T019 should follow T012.
- Polish after all stories.

## Parallel Opportunities

- T002 ∥ T003 (different files)
- T009 ∥ T010 after T008
- T017, T018, T020, T021 (docs/templates, different files; T017, T018, T019 share CLAUDE.md so do them in one pass)

## Implementation Strategy

- **MVP**: US1 + US2 (Phases 3 and 4) give the user-visible result: a light-only site with no toggle. Stop and verify with quickstart steps 1–3.
- Then US3 (keeps candlestick visuals correct, required before shipping since T005 renames the dark palette class), then US4 docs, then polish.
- Do not ship after US1 alone: the candlestick visuals depend on US3's rename.
