# Task Planner — PandaCode UI Redesign Phase 2 (Visual Baseline)

## A. Intake

- **Task:** PUI-002 — capture actual upstream browser-preview UI states and establish responsive geometry.
- **Date:** 2026-12-03.
- **Repository:** `xzenzzapcb/pandacode`; upstream `aicodeking/pandacode`.
- **Branch:** `feature/ui-redesign/minimal-premium`.
- **Baseline:** `0.3.171` / `20a00a40a1ccb9a9de9806e709911d04f92cdddf`.
- **Approved direction:** Minimal Premium; Compact density; Light and Dark; selective upstream strategy.
- **Scope:** screenshots, responsive metrics, source/design-token review, build and unit-test baseline; no product source edits.

## B. Work items

| ID | Deliverable | Owner | Acceptance | Status |
|---|---|---|---|---|
| PUI-06 | Capture core workspace, board, GitHub, Settings, agent, model-picker, diff and simulator states | Team Lead | Existing screenshot suite passes and artifacts are preserved outside README screenshot assets | [x] |
| PUI-07 | Add isolated responsive matrix for Light/Dark × 1440/1100/920/650/480 widths | Team Lead | 10 cases measured; no document horizontal overflow | [x] |
| PUI-08 | Record geometry and screen-by-screen visual inventory | Team Lead | Observations reference the actual upstream checkout and screenshots | [x] |
| PUI-09 | Review token ownership and existing design contracts | Team Lead | No duplicate token framework proposed; accessibility/theme/motion contracts retained | [x] |
| PUI-10 | Establish build and unit-test baseline | Team Lead | Build succeeds; test summary recorded | [x] |
| PUI-11 | Create Phase 3 focused implementation handoff | Team Lead | Candidate work is scoped and unsupported acceptance claims are excluded | [x] |

## C. Evidence

- [x] `npm run screenshots` — 10/10 passed.
- [x] `npx playwright test -c scripts/screenshots/ui-redesign.config.ts` — 1/1 passed, 10 isolated theme/viewport cases.
- [x] `docs/ui-redesign/baseline/responsive-matrix.json` records geometry and overflow flags.
- [x] 24 visual baseline assets stored under `docs/ui-redesign/baseline/` (core screen captures plus responsive captures).
- [x] All 10 responsive cases report `horizontalOverflow=false`.
- [x] `npm run build` — PASS (existing Vite chunk/dynamic-import warnings recorded).
- [x] `npm test` — 1,817 total; 1,792 passed; 25 skipped; 0 failed.
- [x] `docs/screenshots/` restored after using the repository screenshot runner; README/product artwork is unchanged by this task.
- [ ] Native Tauri/WKWebView tests — not run; preview screenshots are not native acceptance evidence.
- [ ] Real provider/integration and production-data tests — not run; sample preview data only.
- [ ] Thai/Unicode and accessibility matrices — planned for Phase 3 targeted verification.

## D. NC-TEAM-003 verification matrix

| Subtask | Unit/Contract | E2E | Smoke | Team Lead review | Evidence / reason |
|---|---|---|---|---|---|
| PUI-06 | Existing screenshot selectors | PASS: 10 screenshot tests | PASS: Vite preview starts and renders | PASS | Existing screenshot runner; sample preview fixtures |
| PUI-07 | Responsive geometry metrics | PASS: no overflow across 10 cases | PASS: isolated contexts at all widths/themes | PASS | `responsive-matrix.json` and 10 screenshots |
| PUI-08 | N/A: visual review | N/A | PASS: screenshots opened/reviewed | PASS | Visual inventory and measured layout table |
| PUI-09 | Existing static token tests | PASS as part of `npm test` | PASS: source ownership inspected | PASS | Existing design system retained |
| PUI-10 | Full unit suite | PASS: 1,792 passed / 0 failed | PASS: production build | PASS | Build and test output recorded in audit |
| PUI-11 | N/A: planning | N/A | PASS: planner and audit written | PASS | Phase 3 candidate list and boundaries |

## E. Final handoff

- **Phase 2 result:** GO for baseline completion and Phase 3 scoped implementation.
- **Implementation acceptance:** NOT CLAIMED; no application source code changed.
- **Native acceptance:** NOT CLAIMED.
- **Merge/release:** Not requested; no PR or merge to `main` performed.
- **Next task:** Phase 3 Thai/Unicode overflow fixtures, composer state matrix, inspector density checks and targeted minimal CSS/component improvements only where evidence identifies a real defect.
