# Task Planner — PandaCode UI Redesign Phase 6 (Composer & Inspector)

## A. Intake

- **Task:** PUI-006 — validate compact composer and inspector behavior without speculative redesign.
- **Date:** 2026-12-03.
- **Repository:** `xzenzzapcb/pandacode`; upstream `aicodeking/pandacode`.
- **Branch:** `feature/ui-redesign/minimal-premium`.
- **Approved direction:** Minimal Premium; Compact density; Light/Dark; selective upstream.
- **Scope:** inspect composer and inspector CSS, measure existing layouts, strengthen targeted regression coverage, and make a local CSS change only when evidence demonstrates a real defect.

## B. Work items

| ID | Deliverable | Owner | Acceptance | Status |
|---|---|---|---|---|
| PUI-26 | Capture composer/inspector baseline and source ownership | Team Lead | Existing controls and tokens mapped | [x] |
| PUI-27 | Verify idle/multiline composer at 480–1440px in Light/Dark | Team Lead | No overflow, clipping, or lost controls | [x] |
| PUI-28 | Verify inspector open/closed, long paths and diff content | Team Lead | File names and diff remain usable; no horizontal page overflow | [x] |
| PUI-29 | Apply only evidence-backed local refinements | Team Lead | No global token churn or behavior changes; no-op is valid | [x] |
| PUI-30 | Run targeted E2E, build, unit and screenshot suites | Team Lead | Results and known baseline failures recorded accurately | [x] |
| PUI-31 | Publish Phase 6 evidence and commit/push | Team Lead | Clean working tree; branch comparison verified | [x] |

## C. Preservation constraints

- Preserve all composer actions, attachments, model/mode/team controls, context chips, send/stop and steering behavior.
- Preserve IME composition, multiline typing, keyboard navigation, focus-visible, reduced motion and reduced transparency.
- Preserve inspector tabs, search, file tree, diff controls, commit controls, design comments and simulator/browser panels.
- Preserve Light/Dark themes, accents, wallpapers and high-contrast/forced-colors behavior.
- Prefer local CSS ownership; do not change shared design-system tokens without cross-component evidence.

## D. Verification matrix

| Area | Viewports | Themes | Required states |
|---|---|---|---|
| Composer | 480, 650, 920, 1100, 1440 | Light, Dark | Idle, long Thai multiline, attachments/context, disabled and active send |
| Inspector | 480, 650, 920, 1100, 1440 | Light, Dark | Open/closed, long filenames, large diff, search and empty state |

## E. Merge gate

Do not open or merge a PR in this phase. If the current UI already satisfies Compact/Minimal Premium and regression requirements, record a verified no-op instead of inventing visual changes. Record the two previously identified long-thread Playwright failures as upstream baseline failures unless new evidence changes that conclusion.
