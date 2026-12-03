# Task Planner — PandaCode UI Redesign Phase 4 (Accessibility Baseline)

## A. Intake

- **Task:** PUI-004 — verify appearance/accessibility fallbacks before any visual implementation.
- **Date:** 2026-12-03.
- **Repository:** `xzenzzapcb/pandacode`; upstream `aicodeking/pandacode`.
- **Branch:** `feature/ui-redesign/minimal-premium`.
- **Scope:** run existing Chromium browser tests and preserve a high-contrast visual capture; no product source edits.

## B. Work items

| ID | Deliverable | Owner | Acceptance | Status |
|---|---|---|---|---|
| PUI-17 | Verify dark mode and native appearance preference synchronization | Team Lead | Existing test passes and preference changes are observed | [x] |
| PUI-18 | Verify reduced transparency and increased contrast fallbacks | Team Lead | Solid material, no blur and contrast >= 4.5 in tested surface | [x] |
| PUI-19 | Verify reduced motion, transparency, contrast and forced-colors menu usability | Team Lead | Focus and keyboard selection remain usable | [x] |
| PUI-20 | Store high-contrast evidence and scope limitations | Team Lead | Screenshot provenance and mocked/native limitations documented | [x] |

## C. Evidence

- [x] Chromium targeted run: 2/2 passed.
- [x] Reduced transparency + increased contrast => solid material and no menu backdrop blur.
- [x] Main text contrast metric in the tested scenario >= 4.5:1.
- [x] Reduced motion + reduced transparency + increased contrast + forced-colors emulation keeps project-filter keyboard navigation usable.
- [x] High-contrast screenshot stored at `docs/ui-redesign/baseline/accessibility-dark-high-contrast.webp`.
- [ ] Native macOS WKWebView material test — not run.
- [ ] Windows forced-colors + NVDA — not run.
- [ ] macOS VoiceOver — not run.

## D. NC-TEAM-003 verification matrix

| Subtask | Unit/Contract | E2E | Smoke | Team Lead review | Evidence / reason |
|---|---|---|---|---|---|
| PUI-17 | Existing appearance test | PASS | PASS: browser adapter receives dark-mode changes | PASS | Mock native platform adapter in Chromium |
| PUI-18 | Contrast and surface metrics | PASS | PASS: solid fallback and no blur | PASS | Test A, main contrast >= 4.5 |
| PUI-19 | Keyboard/focus assertions | PASS | PASS: project filter selection | PASS | Test B, all four media preferences emulated |
| PUI-20 | N/A: artifact verification | PASS | PASS: screenshot read/reviewed | PASS | `accessibility-dark-high-contrast.webp` |

## E. Final handoff

- **Phase 4 result:** GO for browser-emulated accessibility baseline.
- **Implementation acceptance:** NOT CLAIMED; no application source code changed.
- **Native acceptance:** NOT CLAIMED; platform tests remain pending.
- **Next:** Phase 5 can implement narrowly scoped visual refinements only after a screen-specific target and regression criteria are recorded. Keep existing accessibility and token contracts intact.
