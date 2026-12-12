# Feature Specification: Remove Theming (Single Light Style)

**Feature Branch**: `001-remove-theming` (no branch created; no git hook registered)

**Created**: 2026-12-12

**Status**: Draft

**Input**: User description: "Simplify the styles by removing the theming capability. No more light/dark mode. Use the light mode styles as the new, single set of styles. Include the removal of the light/dark button in the primary navigation."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Consistent light appearance for every visitor (Priority: P1)

A visitor opens any page of the portfolio and always sees the light appearance, regardless of their device's color-scheme preference or any previously stored choice. There is no alternate appearance.

**Why this priority**: This is the core of the change. The site becomes a single, predictable visual design, and the light styling is the one the designer intends to present.

**Independent Test**: Load the home page, a story page, and the About page on a device set to dark mode and on one set to light mode, including a browser that previously stored a "dark" preference. Every page renders with the light appearance.

**Acceptance Scenarios**:

1. **Given** a visitor whose device prefers dark mode, **When** they open any page, **Then** the page renders with the light appearance.
2. **Given** a returning visitor who previously chose dark mode with the toggle, **When** they load the site, **Then** the page renders light and the old preference has no effect.
3. **Given** any page on the site, **When** it loads, **Then** there is no flash of a dark or unthemed appearance before the light appearance shows.

---

### User Story 2 - Primary navigation without a theme control (Priority: P1)

A visitor looks at the primary navigation (desktop and mobile) and sees only content navigation. The light/dark button is gone, and the remaining items are laid out cleanly with no gap or misalignment where it used to be.

**Why this priority**: The control would do nothing once theming is removed, so it must go in the same change.

**Independent Test**: Inspect the primary navigation at desktop and mobile widths and confirm the theme button is absent and the layout is balanced.

**Acceptance Scenarios**:

1. **Given** any page at desktop width, **When** the visitor views the primary navigation, **Then** no light/dark control is shown and the remaining items are aligned correctly.
2. **Given** any page at mobile width (including any open menu state), **When** the visitor views the navigation, **Then** no light/dark control is shown.
3. **Given** a keyboard or screen-reader user, **When** they move through the navigation, **Then** no theme control is reachable or announced.

---

### User Story 3 - Story visuals read correctly on the light appearance (Priority: P2)

Story pages contain diagrams, charts, and annotated images, some of which previously adapted to the theme, and some of which were authored as dark-only panels. After the change, every visual remains legible and visually intentional on the light page, with no leftover dark-mode behavior.

**Why this priority**: The visuals are the core of the stories. Removing theming must not degrade them, but this is secondary to the site-wide change.

**Independent Test**: Review every published story and sample page in the light appearance and confirm each diagram, chart, image, and callout is legible, with correct colors and contrast.

**Acceptance Scenarios**:

1. **Given** a story containing diagrams that used theme-dependent colors, **When** it is viewed, **Then** the diagrams show their light-mode colors and remain legible.
2. **Given** a visual that was explicitly authored as dark-only (shown on a dark panel), **When** it is viewed, **Then** it still displays as intended and is not broken or illegible against the light page.
3. **Given** any story, **When** it is viewed, **Then** no content references or depends on a theme choice.

---

### User Story 4 - Simpler design system for the author (Priority: P3)

The site's author maintains one set of style values instead of two. Guidance used when adding new stories and visuals describes a single appearance, with no instruction to provide light/dark variants or theme-forcing options.

**Why this priority**: This delivers the "simplify" goal for ongoing maintenance but has no visitor-facing effect.

**Independent Test**: Review the style definitions and project guidance and confirm there is only one set of color values and no mention of dark mode, theme toggling, or dark-only content options.

**Acceptance Scenarios**:

1. **Given** the style definitions, **When** the author reviews them, **Then** each design value has exactly one definition (the former light value).
2. **Given** the project guidance and story templates, **When** the author reads them, **Then** they contain no instructions about dark mode or theme switching.

---

### Edge Cases

- A visitor has a stored theme preference from before the change: it is ignored and harmlessly left or cleared; it must not cause errors or a dark flash.
- Browser or OS-level forced dark rendering and the `prefers-color-scheme: dark` setting: the site still presents its light appearance as designed.
- Content that was authored as "dark-only" (dark panel behind a visual): must be handled deliberately, either retaining an intentional dark panel or restyling it, so it does not look broken. [See Assumptions]
- Colors previously defined only in dark mode (e.g., glow or shadow values) have no light counterpart to fall back on: the light values are used.
- Embedded or printed output and social/link previews: use the light appearance.
- Browser UI color hints (e.g., address bar color) must not advertise a dark theme.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The site MUST display a single appearance on every page, equal to the current light-mode appearance.
- **FR-002**: The site MUST NOT change appearance based on the visitor's device or browser color-scheme preference.
- **FR-003**: The primary navigation MUST NOT include a light/dark (theme) control at any screen size or menu state.
- **FR-004**: The navigation layout MUST remain balanced and correctly aligned after the control is removed, at desktop and mobile widths.
- **FR-005**: Any previously stored visitor theme preference MUST have no effect on rendering and MUST NOT cause errors.
- **FR-006**: Pages MUST NOT show a flash of dark or alternate appearance while loading.
- **FR-007**: Every design value (color, shadow, glow, and similar) MUST have exactly one definition, using the former light-mode value.
- **FR-008**: All story and sample visuals (diagrams, charts, annotated images, callouts) MUST remain legible and visually correct under the single appearance.
- **FR-009**: Content previously marked or authored as dark-only MUST be reviewed and either rendered intentionally or restyled so it displays correctly on the light page.
- **FR-010**: Story/content authoring options and templates MUST NOT offer or require any theme-related setting.
- **FR-011**: Project guidance documents MUST be updated to describe a single appearance and remove light/dark and theme-forcing instructions.
- **FR-012**: No existing page, story, or navigation destination may be lost or broken by this change.

### Key Entities

- **Appearance (style values)**: The single set of design values (colors, shadows, glows, text and surface treatments) that define how the site looks. Formerly two sets (light, dark); now one.
- **Visitor theme preference**: A previously stored visitor choice of light or dark. After this change it is obsolete and has no effect.
- **Dark-only visual**: A story visual authored to display on a dark panel regardless of page theme. Needs an explicit decision about its presentation.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of pages (home, every story, every sample/perspective page, About) display the light appearance when viewed on devices set to dark mode.
- **SC-002**: 0 light/dark controls are present or reachable in the primary navigation across desktop and mobile widths.
- **SC-003**: A visitor with a previously stored "dark" preference sees the light appearance on first load with no visible flash of a dark appearance.
- **SC-004**: 100% of existing story visuals are verified legible with acceptable text contrast on the light appearance (reviewed page by page).
- **SC-005**: The number of defined sets of style values drops from two to one, with no remaining references to dark mode or theme switching in styles, content options, or project guidance.
- **SC-006**: All pre-existing pages and navigation links remain reachable after the change.

## Assumptions

- The current light-mode values are the intended final design and need no visual changes beyond removing dark behavior.
- Dark-only visuals (content authored to sit on a dark panel) are kept looking as intended, rather than being redrawn. Decided in planning: they retain a scoped dark palette as content illustration (not site theming), so "one set of style values" applies to the site itself.
- Stored visitor preferences from earlier visits may be left in place or cleaned up; either is acceptable as long as it has no effect.
- The site's overall layout, typography, and content are out of scope and unchanged.
- There is no plan to reintroduce theming; the removal is a permanent simplification rather than a feature flag.
