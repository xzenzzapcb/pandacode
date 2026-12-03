# Task Planner — PandaCode UI Redesign Phase 1 (Upstream Re-baseline)

## A. Intake

- **Task:** PUI-001 — establish the correct upstream baseline and carry forward the approved redesign direction.
- **Date:** 2026-12-03.
- **Repository:** `xzenzzapcb/pandacode`; upstream `aicodeking/pandacode`.
- **Branch:** `feature/ui-redesign/minimal-premium`, based on upstream-identical `main` at `20a00a40a1ccb9a9de9806e709911d04f92cdddf` (`0.3.171`).
- **Approved direction:** Minimal Premium; Compact density; Light and Dark; selective upstream strategy.
- **Scope:** repository provenance, source ownership and design-system baseline; documentation only.
- **Out of scope:** production UI edits, framework changes, feature deletion, native/core/DB changes, PR/merge/release.

## B. Work items

| ID | Deliverable | Owner | Acceptance | Status |
|---|---|---|---|---|
| PUI-01 | Create a distinct organization fork from upstream | Team Lead | GitHub reports fork parent correctly | [x] |
| PUI-02 | Synchronize fork baseline with upstream main | Team Lead | Compare is identical; 0 ahead / 0 behind | [x] |
| PUI-03 | Create isolated redesign branch from synchronized main | Team Lead | Branch starts at upstream baseline SHA | [x] |
| PUI-04 | Re-audit actual upstream UI source ownership and design foundation | Team Lead | Findings reference files in this checkout, not Nexora integration branch | [x] |
| PUI-05 | Carry forward approved direction and feature-preservation/test gates | Team Lead | Audit and planner accurately scope Phase 1 as documentation only | [x] |

## C. Evidence and verification

- [x] Fork created: `https://github.com/xzenzzapcb/pandacode`.
- [x] Fork parent verified as `aicodeking/pandacode`.
- [x] Fork `main` compared with upstream `main`: `identical`, `ahead_by=0`, `behind_by=0`.
- [x] Baseline commit verified: `20a00a40a1ccb9a9de9806e709911d04f92cdddf` (`0.3.171`).
- [x] Isolated branch created from the synchronized `main`.
- [x] Reviewed `AGENTS.md`, package scripts and actual UI/design-system source inventory.
- [x] Replaced Nexora-specific assumptions with an upstream-only audit and explicit re-baseline note.
- [ ] Runtime/build/unit/browser/native tests — not applicable to docs-only change; no source behavior changed.
- [ ] Independent reviewer — not available in this execution; must review before implementation merge.

## D. NC-TEAM-003 verification matrix

| Subtask | Unit/Contract | E2E | Smoke | Team Lead review | Evidence / reason |
|---|---|---|---|---|---|
| PUI-01 | N/A: repository operation | N/A | PASS: fork metadata | PASS | GitHub fork metadata and parent verified |
| PUI-02 | N/A: ref comparison | N/A | PASS: compare endpoint | PASS | Upstream/fork `main` identical |
| PUI-03 | N/A: branch metadata | N/A | PASS: branch created from main | PASS | Branch starts at synchronized baseline |
| PUI-04 | N/A: read-only source inventory | N/A | PASS: source files and package metadata read | PASS | Actual upstream source tree and `AGENTS.md` reviewed |
| PUI-05 | N/A: documentation only | N/A | PASS: report/planner staged for commit | PASS | Scope and unsupported acceptance claims reviewed |

## E. Final handoff

- **Phase 1 result:** GO for upstream re-baseline and Phase 2 visual-baseline planning.
- **Implementation acceptance:** NOT CLAIMED; no program source changed.
- **Test status:** No runtime tests, CI, Playwright or native tests run; docs-only scope.
- **Merge/release:** Not requested; no PR or merge to main performed.
- **Next task:** Phase 2 screenshot capture and screen-by-screen visual inventory on the exact upstream baseline, then propose minimal token/component adjustments backed by evidence.
