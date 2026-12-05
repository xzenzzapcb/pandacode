# PandaCode UI Redesign — Phase 3 Content and Density Stress Audit

**Date:** 2026-12-03
**Task:** PUI-003
**Repository:** `xzenzzapcb/pandacode`
**Branch:** `feature/ui-redesign/minimal-premium`
**Source baseline:** upstream `main`, PandaCode `0.3.171`, `20a00a40a1ccb9a9de9806e709911d04f92cdddf`
**Scope:** Thai/Unicode long-content stress checks for navigation, branch metadata, inspector and composer. No application source code changed.

## 1. Verification

- `npx playwright test -c scripts/screenshots/ui-redesign.config.ts --grep 'Thai and long Unicode'` — PASS, 1/1.
- Full dedicated UI redesign browser suite — PASS, 2/2 (Thai content stress plus the 10-case responsive matrix).
- Browser fixture uses explicit Thai strings injected into `src/preview.ts` and sample showcase state. It does not alter production data or claim Thai localization of the application chrome.

## 2. Results

### Navigation title, project and branch

- A long Thai task title remains present in the task row's DOM text while the visual row uses the existing ellipsis behavior.
- A long Thai project name and branch name remain represented in the row metadata; the compact row does not force the sidebar wider or cause page-level overflow.
- At 1100px, the sidebar remains 205px and the inspector remains 254px. Inspector `scrollWidth` does not exceed its client width.

### Composer at 1100px and 480px

- The Thai prompt wraps within the textarea width; `scrollWidth <= clientWidth` in both cases.
- At 480px, the 215-character prompt reaches the existing 180px maximum height and uses internal vertical scrolling (`overflow-y:auto`). Real keyboard typing moves the textarea's `scrollTop` so the latest lines remain visible.
- The document remains 480px wide; no page-level horizontal overflow.
- Captures: `docs/ui-redesign/baseline/thai-content-1100.webp` and `thai-content-480.webp`.

## 3. Decision

**GO:** current compact navigation, project/branch metadata, inspector width and composer behavior survive this Thai/Unicode stress fixture. No reproducible clipping or layout defect was found in the tested states, so no CSS override is justified by this test.

**Not claimed:** full Thai translation/localization, every Unicode script, IME composition on native WebView, every composer state, accessibility acceptance or native OS acceptance. Existing IME/keyboard contracts remain covered by their own suites and must be rerun after relevant source changes.

## 4. Next implementation boundary

The current upstream UI already has a mature semantic token layer and compact control scales. Phase 4 should compare targeted component refinements against explicit visual acceptance criteria rather than changing shared tokens for the sake of visible churn. Any change must preserve the user's approved Minimal Premium direction, Light/Dark themes, imported themes, wallpaper options, accessibility and all existing feature entry points.
