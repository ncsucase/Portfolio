# Implementation Plan: Remove Theming (Single Light Style)

**Branch**: `001-remove-theming` (not checked out; work is on `main`) | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-remove-theming/spec.md`

## Summary

Delete the light/dark theming system so the site has one set of style tokens (today's light values). Remove the toggle component and its header wiring, the theme state/localStorage logic in the layout, the pre-paint theme script in `index.html`, and the `html.dark` token block in `src/index.css`. The four dark-only candlestick visuals depict a client's dark-only app, so their dark palette survives as a scoped, non-theming "dark panel" (renamed from `force-dark`/`theme: 'dark'`). Update CLAUDE.md SVG guidance accordingly.

## Technical Context

**Language/Version**: JavaScript (ES modules), React, Vite
**Primary Dependencies**: React, Vite, SVGR (`?react` imports); no UI library
**Storage**: None (previously `localStorage['theme']`, now unused)
**Testing**: No test suite; manual visual verification plus `npm run build` and lint if configured
**Target Platform**: Static site on Cloudflare Pages, modern browsers
**Project Type**: Web (static single-page app)
**Performance Goals**: Remove the blocking inline script; no new work
**Constraints**: No flash of dark on load; no visual change to existing light appearance
**Scale/Scope**: ~8 source files touched, 4 story visuals reviewed, plus CLAUDE.md

## Constitution Check

`.specify/memory/constitution.md` is still the unfilled template, so there are no ratified principles to gate on. Result: **PASS (no constraints)**. Project CLAUDE.md constraints (custom tokens only, no third-party UI lib, SVG token conventions) are respected; the change reduces complexity.

## Project Structure

### Documentation (this feature)

```text
specs/001-remove-theming/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── checklists/requirements.md
└── tasks.md             # created by /speckit-tasks
```

(No `contracts/`: the feature adds no external interface.)

### Source Code (files affected)

```text
index.html                                  # remove pre-paint theme <script>
CLAUDE.md                                   # rewrite dark-only guidance, token table dark column
src/
├── index.css                               # drop color-scheme dark, html.dark block; keep scoped .dark-panel
├── layouts/SiteLayout.jsx                  # remove theme state, effect, localStorage, Header props
├── components/
│   ├── Header.jsx / Header.css             # remove ThemeToggle + .theme-toggle rules, fix grid
│   ├── ThemeToggle.jsx                     # delete
│   ├── StoryRenderer.jsx / .css            # rename theme:'dark' handling to dark panel
└── samples/a-better-candlesticks-chart.js  # 4 blocks: theme:'dark' → darkPanel:true
```

**Structure Decision**: Existing single-project React/Vite layout; edits only, no new directories.

**Do not touch**: the story/perspective metadata field `theme` (values like `'Design'`, `'Leadership'`) used by `StoryCard.jsx`, `StoryLayout.jsx`, and `_template.js` files. It is a content category, unrelated to visual theming.

## Complexity Tracking

No constitution violations. One deliberate deviation from the spec's letter is recorded below.

| Deviation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Keep a scoped dark palette (`.dark-panel`) for 4 candlestick visuals | They illustrate a client's dark-only product; light tokens would change the design being shown | Redrawing 10 SVGs in light colors alters the case study content and is far larger than this simplification |

This makes FR-007 ("exactly one definition") true for the **site**; the dark panel is a content illustration palette. Spec assumptions are updated to match.
