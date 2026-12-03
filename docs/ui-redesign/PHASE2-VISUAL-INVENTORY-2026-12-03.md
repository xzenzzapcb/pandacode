# PandaCode UI Redesign — Phase 2 Visual Inventory

**Date:** 2026-12-03
**Task:** PUI-002
**Repository:** `xzenzzapcb/pandacode`
**Branch:** `feature/ui-redesign/minimal-premium`
**Source baseline:** upstream `main`, PandaCode `0.3.171`, `20a00a40a1ccb9a9de9806e709911d04f92cdddf`
**Phase scope:** browser-preview screenshots, responsive measurements, existing design-token review and baseline verification. No product source code was changed.

## 1. Evidence captured

- Existing screenshot suite: `npm run screenshots` — **10/10 passed**.
- Dedicated responsive matrix: `npx playwright test -c scripts/screenshots/ui-redesign.config.ts` — **1/1 passed**, covering 10 isolated contexts (5 viewport sizes × Light/Dark).
- No horizontal document overflow was measured in any of the 10 responsive cases.
- Screenshot and metric evidence is stored in `docs/ui-redesign/baseline/`; see its README for provenance and limitations.
- These browser previews use the repository's preview harness and sample fixture data. They do not prove native Tauri/WKWebView or real-provider behavior.

## 2. Measured layout baseline

The measurements below are from the main workspace in isolated browser contexts with the inspector initially open. Dimensions are CSS pixels; screenshots use device scale factor 2.

| Viewport | Sidebar | Main pane | Inspector | Composer container | Horizontal overflow |
|---|---:|---:|---:|---:|---|
| 1440 × 940 | 235 | 903 | 286 | 179 | No |
| 1100 × 800 | 205 | 625 | 254 | 179 | No |
| 920 × 800 | 195 | 717 | Hidden | 179 | No |
| 650 × 800 | 58 | 592 | Hidden | 179 | No |
| 480 × 844 | 58 | 422 | Hidden | 179 | No |

The measurements are identical between Light and Dark for these geometry values.

### Verified responsive behavior

- At 1440px, the three-column workspace is visible: sidebar, conversation and inspector.
- At 1100px, the sidebar and inspector contract while retaining the three-column layout.
- At 920px, the inspector is removed from the grid; conversation expands.
- At 650px and below, the sidebar becomes a 58px icon rail; the inspector remains hidden and the conversation retains the available width.
- At 480px, the measured document width remains exactly 480px; no page-level horizontal overflow.

The breakpoint rules are in `src/styles.css`, `src/inset-shell.css`, `src/sidebar-tree.css` and related feature styles. The responsive matrix verifies current behavior; it does not imply every panel or modal has been exhaustively tested at every width.

## 3. Screen-by-screen visual inventory

| Area | Current baseline observation | Redesign disposition |
|---|---|---|
| Main conversation | Clear separation of user prompt, turn card, changed-files summary, composer and inspector. Wallpaper is visible behind the conversation while turn content remains on solid surfaces. | Preserve hierarchy and theme/wallpaper controls. Avoid global surface redesign. |
| Sidebar | Dense task navigation with title, project/provider and activity metadata. Long titles are ellipsized instead of expanding rows. | Keep compact rows; verify long Thai/Unicode titles and keyboard/tooltip access in a dedicated localization pass. |
| Composer | Input, attachment/voice controls, send action and model/team/context controls remain grouped. Measured container height is 179px in the captured sample states. | Do not reduce height based on a screenshot alone; verify idle, multiline, queue, attachment and context states before tuning. |
| Inspector / diff | Right panel is a distinct third column at desktop widths; changed-file cards and diff content remain legible in the captured 286px panel. | Preserve resizer, tabs and file-state semantics. Test dense diffs and long paths at 254px before any width adjustment. |
| Board | Four status columns are visually distinct. The sample dataset leaves large unused canvas space. | Treat whitespace as sample-data dependent; do not shrink cards or force-fill the board without real-density evidence. |
| GitHub view | Uses a dedicated full workspace view with a clear view header and content region. | Preserve navigation and existing GitHub actions; visual work must not change integration behavior. |
| Agent flyout | Worker states, completion and review readiness are grouped in a floating panel. | Preserve all status and approval affordances; only tune spacing after state-rich fixtures. |
| Model picker | Search field, recent entry, harness rail and model list support a large catalog (sample UI indicates 24 harnesses / 102 models). | Preserve search and keyboard navigation; do not hide model metadata solely to reduce height. |
| Settings / Appearance | Settings navigation is separate from a focused content column. The remaining whitespace is intentional layout breathing room in the captured view. | Keep settings scannable and preserve all theme/accent/import options. Avoid stretching controls across the entire window. |
| Simulator | Inspector hosts the simulator with device frame and controls. | Preserve inspector lifecycle and device actions; validate native simulator separately. |
| Light/Dark scenes | Both themes retain text/surface contrast while the scene changes behind the content. | Preserve theme and scene token ownership; test solid surfaces, wallpapers off, imported themes and high-contrast variants. |
| Bot surfaces | Bot conversation and settings use the same workspace/Settings visual language. | Keep bot and channel workflows intact; include in feature regression. |

## 4. Existing design-system assessment

The upstream baseline already implements the approved Minimal Premium direction in a structured way:

- `src/tokens.css` owns foundational type, geometry and radius tokens.
- `src/type-base.css` owns shared HTML and typography resets.
- `src/design-system.css` defines semantic surfaces, borders, row/card/control primitives and state tones.
- `src/inset-shell.css` defines the inset window/panel shell.
- `src/palette.ts`, `src/palette-core.ts`, `src/theme.ts`, `src/theme-settings.ts` and `src/appearance.ts` preserve theme, accent, imported-theme and accessibility behavior.
- `src/motion.ts` and `src/motion.css` preserve motion and reduced-motion behavior.

Existing compact dimensions include 38px standard design-system rows, 48px sub-rows, 36px buttons, 24/28/32px small/standard/large control scales, and 14px root type scale. These values are already governed by repository tests and source guidance. Avoid adding a second token layer or changing shared geometry without a specific visual defect and corresponding tests.

## 5. Candidate improvements (not yet implemented)

1. **Localization and long-content verification:** add Thai/Unicode fixture strings for task titles, project names, branches, model/harness names, inspector tabs and Settings descriptions; verify ellipsis, wrapping, accessible names and tooltips.
2. **Composer state matrix:** compare idle, multiline, attachment, queued message, team-enabled, context/branch strip and streaming/stop states. Only then decide whether a compact idle composer variant is warranted.
3. **Inspector density:** measure code/diff readability at the 254px responsive width, tab overflow and long file paths. Preserve the current resize and keyboard contracts.
4. **Wallpaper and accessibility:** capture wallpaper on/off, solid surfaces, imported VS Code theme, increased contrast, forced colors, reduced transparency and reduced motion.
5. **Board content density:** test sparse and populated boards using fixture counts representative of actual projects; do not treat the sparse showcase board as a defect.
6. **Native verification:** run WKWebView/macOS smoke tests for drag/drop, dialogs, resizing, menus, keyboard/IME and native appearance after CSS changes.

No priority-0 visual defect was established by this baseline. The above are verification/optimization candidates, not accepted defects.

## 6. Build and unit-test baseline

Executed on the unchanged upstream source tree:

| Command | Result |
|---|---|
| `npm run build` | PASS — TypeScript check and Vite production build completed |
| `npm test` | PASS — 1,817 tests total; 1,792 passed, 25 skipped, 0 failed |
| `npm run screenshots` | PASS — 10 passed |
| `npx playwright test -c scripts/screenshots/ui-redesign.config.ts` | PASS — 1 test, 10 viewport/theme cases, 0 horizontal overflow |

Existing build warnings remain: Vite reports several modules both statically and dynamically imported, and the main JS chunk is approximately 1,128.93 kB (375.47 kB gzip), above the configured 500 kB warning threshold. These are upstream baseline observations, not regressions from this UI task.

`npm ci` reported 4 dependency advisories (2 low, 2 high). They were not auto-fixed as part of this UI-only audit; dependency remediation should be handled as a separate scoped task.

## 7. Phase 2 decision and next phase

**GO:** visual baseline, responsive measurements, screenshot provenance and screen inventory are complete. The upstream design system already matches much of the approved visual direction; targeted improvements should be evidence-led.

**NOT CLAIMED:** full visual acceptance, Thai localization acceptance, native macOS/Windows/Linux acceptance, real integration behavior, accessibility matrix completion or redesign implementation.

**Next:** Phase 3 should begin with a focused implementation task for Thai/Unicode overflow and composer/inspector state fixtures. Preserve existing tokens and behavior. Keep the changes small, CSS/component scoped, and run targeted Playwright plus the full build/unit baseline before considering merge.
