# Task Planner — PandaCode UI Redesign Phase 7 (Workspace & Navigation)

## A. Intake

- **Task:** PUI-007 — cross-panel consistency, workspace layout and navigation acceptance.
- **Date:** 2026-12-03.
- **Repository:** `xzenzzapcb/pandacode`; upstream `aicodeking/pandacode`.
- **Branch:** `feature/ui-redesign/minimal-premium`.
- **Direction:** Minimal Premium, Compact density, Light/Dark, selective upstream.
- **Scope:** workspace shell, sidebar/navigation, board and gallery panels, inspector integration, responsive transitions and keyboard/focus behavior.

## B. Work items

| ID | Deliverable | Acceptance | Status |
|---|---|---|---|
| PUI-32 | Map workspace shell and panel CSS ownership | No duplicate/conflicting ownership | [x] |
| PUI-33 | Audit navigation and sidebar states | Expanded/collapsed, active, hover, focus and overflow verified | [x] |
| PUI-34 | Audit Workspace/Board/Gallery/Inspector integration | Panel boundaries and scroll ownership verified | [x] |
| PUI-35 | Cross-theme responsive matrix | Light/Dark at 480, 650, 920, 1100, 1440px | [x] |
| PUI-36 | Keyboard/accessibility and reduced-motion checks | Focus visible, contrast preferences, forced colors, motion preferences preserved | [x] |
| PUI-37 | Evidence-backed fixes and regression tests | Local minimal changes only; verified no-op allowed | [x] |
| PUI-38 | Full verification, report, commit and push | Build/tests pass; baseline failures documented; clean branch | [x] |

## C. Preservation constraints

- Preserve all existing workspace modes, navigation destinations, sessions, task actions, drag/drop and context menus.
- Preserve sidebar compact sizing from Phase 5 and all collapsed rail behavior.
- Preserve board, gallery, inspector, settings, bot and conversation features.
- Preserve Light/Dark, accent colors, wallpapers, native appearance synchronization and responsive breakpoints.
- Preserve keyboard navigation, focus-visible, reduced motion, reduced transparency, increased contrast and forced colors.
- No mock data in production code; screenshot fixtures remain test-only.
- Do not change shared design tokens without evidence across all consumers.

## D. Acceptance and merge gate

- No page-level horizontal overflow at tested widths.
- No clipped active navigation, hidden essential actions, overlapping panels or competing scroll containers.
- Panel visibility and width transitions must be intentional and tested.
- Any CSS change must have a failing-before/passing-after regression assertion.
- Do not open or merge a PR during this phase. Record the two known upstream long-thread layout test failures accurately.
