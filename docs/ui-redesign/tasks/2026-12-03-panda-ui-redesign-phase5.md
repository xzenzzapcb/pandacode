# Task Planner — PandaCode UI Redesign Phase 5 (Compact Sidebar Refinement)

## A. Intake

- **Task:** PUI-005 — make the multi-line task rows slightly denser without changing global design tokens.
- **Date:** 2026-12-03.
- **Repository:** `xzenzzapcb/pandacode`; upstream `aicodeking/pandacode`.
- **Branch:** `feature/ui-redesign/minimal-premium`.
- **Approved direction:** Minimal Premium; Compact density; Light/Dark; selective upstream.
- **Evidence:** baseline task rows use `--ds-row-h-sub:48px`; the sidebar's two-line content uses a 20px task-top, 18px task-head and 1px gap, with 5px vertical padding. This leaves a small local opportunity to reduce row padding while preserving content.
- **Scope:** one CSS-only override in `src/redesign/sidebar.css`, plus a targeted regression assertion. No global token change, no DOM/event/data behavior change.

## B. Work items

| ID | Deliverable | Owner | Acceptance | Status |
|---|---|---|---|---|
| PUI-21 | Record sidebar-only density scope and preservation rules | Team Lead | Global design-system tokens and one-line rows remain unchanged | [x] |
| PUI-22 | Reduce multi-line sidebar task-row vertical padding and local minimum height | Team Lead | Row target 45px; title/project/status still fit | [x] |
| PUI-23 | Add regression checks for Thai/long titles, project and branch metadata | Team Lead | Full strings remain in DOM; no horizontal overflow or child clipping | [x] |
| PUI-24 | Run sidebar, responsive, Thai-content, build and unit tests | Team Lead | Scoped checks pass; unrelated upstream long-thread failures recorded | [x] |
| PUI-25 | Capture before/after screenshot and record measured density change | Team Lead | Same fixture/viewport/theme compared | [x] |

## C. Preservation constraints

- Preserve full task title, project, branch, provider, age and state semantics.
- Preserve running/attention/failed/limited/unread indicators and their status tones.
- Preserve selected, hover, focus-visible and active states.
- Preserve action menus, keyboard navigation, drag/reorder, resize and persisted sidebar width.
- Do not alter the global `--ds-row-h-sub` token; it is shared by other components.
- Keep one-line task rows and the 58px collapsed sidebar rail unchanged.
- Do not reduce text size or remove metadata to achieve density.

## D. Verification matrix

| Subtask | Unit/Contract | E2E | Smoke | Team Lead review | Evidence / reason |
|---|---|---|---|---|---|
| PUI-21 | Existing token contracts | N/A | PASS: source ownership reviewed | PASS | `src/redesign/sidebar.css` is the local owner |
| PUI-22 | CSS and layout assertions | PASS | PASS | PASS | Multi-line task row measures 45px vs 49px before |
| PUI-23 | Thai/Unicode content assertions | PASS | PASS | PASS | Full task/project/branch strings retained; no horizontal overflow |
| PUI-24 | Existing sidebar/unit suites | PASS for scoped suites | PASS: 32 sidebar/content tests | PASS | Build/unit/screenshot pass; two unrelated long-thread tests fail on pristine CSS too |
| PUI-25 | Screenshot diff | PASS | PASS | PASS | Same Thai fixture at 1100px and 480px, Dark theme; 49px → 45px |

## E. Merge gate

No PR/merge to `main` in this phase. If any title, project, branch, state indicator, keyboard/focus behavior or row action clips/regresses, revert the CSS-only change and keep the evidence-backed baseline.
