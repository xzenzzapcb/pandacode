# PandaCode UI Redesign — Phase 5 Compact Sidebar Refinement

**Date:** 2026-12-03
**Task:** PUI-005
**Repository:** `xzenzzapcb/pandacode`
**Branch:** `feature/ui-redesign/minimal-premium`
**Source baseline:** upstream `main`, PandaCode `0.3.171`, `20a00a40a1ccb9a9de9806e709911d04f92cdddf`

## 1. Change implemented

One local CSS-only change in `src/redesign/sidebar.css`:

```css
.sidebar .task-item {
  row-gap: 1px;
  min-height: 45px;
  padding: 3px 10px 3px 42px;
}
```

The previous row measured 49px (20px task-top + 18px task-head + 1px gap + 10px vertical padding). The new row measures 45px (same text/control geometry, 6px vertical padding). This is a 4px / 8.2% height reduction for multi-line sidebar task rows.

No global token was changed: `--ds-row-h-sub` remains 48px for other shared components. One-line rows, the 58px collapsed rail, font sizes, status indicators, actions, task data and interaction handlers are unchanged.

## 2. Before/after evidence

Same browser-preview fixture, Dark theme and viewport; only the sidebar row CSS differs:

| Viewport | Before | After | Change |
|---|---:|---:|---:|
| 1100 × 800 | 49px | 45px | -4px per row |

- Before: `docs/ui-redesign/baseline/thai-content-1100-before.webp`.
- After: `docs/ui-redesign/baseline/thai-content-1100.webp`.
- The 480px before/after pair is retained for composer stress evidence; the sidebar is collapsed to its icon rail at that width, so those images are not used to claim a row-height difference.

The fixture contains long Thai task, project and branch strings. Full values remain in the DOM and the compact row continues to use ellipsis rather than wrapping the sidebar wider.

## 3. Regression corrections

- Updated `tests/sidebar-scale.spec.ts` to expect the new 45px measured row height; its 1.6× scaling/no-overlap assertions remain intact.
- Updated `tests/sidebar-sections.spec.ts` expected row-menu contents to include the existing `Export debug session…` action already rendered by `src/main.ts`. This corrects a stale assertion; no new menu feature was added.
- The Thai/Unicode content fixture now asserts the 45px row geometry and verifies the composer and inspector remain contained.

## 4. Verification results

| Check | Result |
|---|---|
| `tests/sidebar-scale.spec.ts`, `tests/sidebar-sections.spec.ts`, Thai content spec | **32/32 passed** (single worker) |
| `npm run build` | **PASS** (existing Vite dynamic-import/chunk warnings remain) |
| `npm test` | **PASS**, exit code 0 |
| `npm run screenshots` | **10/10 passed** |
| UI redesign matrix + Thai content spec | **2/2 passed**; responsive matrix covers 10 theme/viewport cases |

A broader 73-test run initially reported four failures. The sidebar row-height assertion and stale row-menu assertion were corrected and then passed in the 32-test scoped rerun. Two unrelated long-thread resize tests in `tests/layout-preferences.spec.ts` still fail when rerun with the original upstream `src/redesign/sidebar.css` restored:

1. `rows skip work only while the size changes, and a following thread stays pinned`: expected `content-visibility: visible`, received `auto` before the resize assertion.
2. `a reader scrolled up keeps their place when the width settles`: fixture row `data-message-id="5081"` never attaches before timeout.

These failures reproduce without the sidebar CSS change and are recorded as upstream baseline issues, not hidden or attributed to this change.

## 5. Acceptance

**GO for the compact sidebar refinement:** 4px saved per multi-line row, Thai/long metadata retained, scoped sidebar tests green, build/unit and screenshot suites green. No PR or merge to `main` was created.

**Not claimed:** native macOS/Windows/Linux visual acceptance, full app release readiness or closure of the two unrelated long-thread baseline failures.
