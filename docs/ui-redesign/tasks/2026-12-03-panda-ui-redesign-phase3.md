# Task Planner — PandaCode UI Redesign Phase 3 (Thai/Unicode Content Stress)

## A. Intake

- **Task:** PUI-003 — verify long Thai/Unicode content in compact navigation, branch metadata, inspector and composer.
- **Date:** 2026-12-03.
- **Repository:** `xzenzzapcb/pandacode`; upstream `aicodeking/pandacode`.
- **Branch:** `feature/ui-redesign/minimal-premium`.
- **Scope:** browser-preview fixture and regression test only; no product source edits.

## B. Work items

| ID | Deliverable | Owner | Acceptance | Status |
|---|---|---|---|---|
| PUI-12 | Add long Thai task/project/branch fixtures | Team Lead | Full values remain in DOM and compact rows do not expand the layout | [x] |
| PUI-13 | Verify composer wrapping and internal scroll at 1100px and 480px | Team Lead | No horizontal clipping; latest typed lines remain visible at max height | [x] |
| PUI-14 | Verify inspector containment at 1100px | Team Lead | Inspector scroll width does not exceed client width | [x] |
| PUI-15 | Store reproducible content stress screenshots | Team Lead | Two WebP screenshots and fixture provenance documented | [x] |
| PUI-16 | Decide whether evidence supports CSS changes | Team Lead | No source edit unless a reproducible defect is demonstrated | [x] |

## C. Evidence

- [x] Dedicated Thai/Unicode Playwright test — 1/1 passed.
- [x] Combined UI redesign browser suite — 2/2 passed.
- [x] Task title, project and branch strings retain their full content in the DOM.
- [x] At 480px, 215-character Thai composer content wraps, reaches the 180px cap and scrolls internally during keyboard typing.
- [x] At 480px, document width remains 480px; no horizontal overflow.
- [x] At 1100px, inspector containment check passes.
- [x] No application source/CSS changed; no unnecessary CSS workaround introduced.

## D. NC-TEAM-003 verification matrix

| Subtask | Unit/Contract | E2E | Smoke | Team Lead review | Evidence / reason |
|---|---|---|---|---|---|
| PUI-12 | DOM content and computed ellipsis | PASS | PASS: preview renders long Thai labels | PASS | Full text retained; compact row remains bounded |
| PUI-13 | Textarea geometry/overflow metrics | PASS | PASS: keyboard typing at 480px | PASS | Internal scrolling keeps latest lines visible |
| PUI-14 | Inspector width metrics | PASS | PASS: 1100px viewport | PASS | No inspector horizontal overflow |
| PUI-15 | N/A: artifact verification | PASS | PASS: images read/reviewed | PASS | `thai-content-1100.webp`, `thai-content-480.webp` |
| PUI-16 | N/A: evidence-based decision | PASS | PASS: no CSS edits | PASS | No reproducible visual defect found |

## E. Final handoff

- **Phase 3 result:** GO for content-stress coverage and Phase 4 targeted design implementation planning.
- **Implementation acceptance:** NOT CLAIMED; this phase added test tooling and evidence only.
- **Localization acceptance:** NOT CLAIMED; app chrome is not translated by this fixture.
- **Native acceptance:** NOT CLAIMED.
- **Next:** Phase 4 screen-specific refinements only where a concrete visual difference and regression acceptance test can be defined. Do not duplicate or bypass the existing upstream design-token system.
