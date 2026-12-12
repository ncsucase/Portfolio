# Quickstart: Validate Theming Removal

**Prerequisites**: Node installed, dependencies installed (`npm install`).

## Automated checks

```bash
npm run build          # must succeed with no import errors (ThemeToggle removed)
```

```bash
# Expect no matches (excluding story metadata `theme:` fields and specs/):
rg -n "ThemeToggle|localStorage|prefers-color-scheme|html\.dark|force-dark|handleThemeChange" src index.html CLAUDE.md
```

## Manual checks (`npm run dev`)

1. **Dark OS preference**: set the OS or browser (DevTools → Rendering → emulate `prefers-color-scheme: dark`) to dark. Load Home, a story, and About. All render light. (US1, SC-001)
2. **Stale preference**: in the console run `localStorage.setItem('theme','dark')`, hard reload. Page is light, no dark flash. (SC-003)
3. **Navigation**: at ≥1024px and at 640px and below, the header has no theme button and the logo and links are aligned; Tab through the header to confirm nothing theme-related is focusable. (US2, SC-002)
4. **Story visuals**: open every story and sample; confirm diagrams, charts, and annotated images are legible. Open `a-better-candlesticks-chart` and confirm its four visuals still appear on dark panels with correct colors. (US3, SC-004)
5. **Links**: click through all nav and story links. (SC-006)

**Expected outcome**: all steps pass with no console errors.
