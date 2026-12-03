# PandaCode UI Redesign — Phase 4 Accessibility Baseline

**Date:** 2026-12-03
**Task:** PUI-004
**Repository:** `xzenzzapcb/pandacode`
**Branch:** `feature/ui-redesign/minimal-premium`
**Source baseline:** upstream `main`, PandaCode `0.3.171`, `20a00a40a1ccb9a9de9806e709911d04f92cdddf`
**Scope:** existing browser tests for dark/light appearance, reduced transparency, increased contrast, reduced motion and forced colors. No application source code changed.

## 1. Tests executed

Command:

```sh
npx playwright test tests/ui.spec.ts -g 'synchronizes dark mode|keeps menus readable and usable'
```

Result: **2/2 passed** in Chromium.

### Test A — native appearance and reduced transparency

- Disables wallpapers and checks the native appearance adapter receives dark-mode preference changes.
- Emulates reduced transparency and increased contrast through Chromium CDP.
- Verifies the app falls back to solid native material, floating menu backdrop blur is disabled and measured main-text contrast remains at least 4.5:1.
- Confirms the prompt and open/close behavior remain usable.

The native appearance adapter is supplied a mocked macOS response by the test. This is not proof of actual macOS WKWebView material integration.

### Test B — reduced motion, reduced transparency, increased contrast and forced colors

- Emulates all four media preferences simultaneously.
- Verifies the media queries are active.
- Opens the project filter with keyboard interaction and checks focus remains usable.
- Verifies the menu has no backdrop filter, uses a solid background and a visible border.
- Selects a project by keyboard and confirms the filter state changes correctly.

## 2. Visual evidence

`docs/ui-redesign/baseline/accessibility-dark-high-contrast.webp` is captured from the existing test after wallpapers are disabled and high-contrast/reduced-transparency settings are emulated. The UI uses solid surfaces and visible boundaries while preserving the same navigation, transcript, inspector and composer hierarchy.

## 3. Decision

**GO:** the tested accessibility fallback paths pass in Chromium and provide no evidence that the shared token layer needs replacement.

**Not claimed:** complete WCAG audit, actual OS-level forced-colors behavior on Windows, native macOS vibrancy/liquid-glass acceptance, VoiceOver/NVDA acceptance, or exhaustive component coverage. The current test is browser emulation with preview data.

## 4. Implementation guardrails

Any upcoming visual change must preserve:

- Light and Dark themes and user-selected accents/imported themes.
- Wallpaper-off and solid-surface modes.
- Reduced transparency, increased contrast, forced colors and reduced motion.
- Keyboard focus, menu navigation, selection and accessible names.
- Existing semantic token ownership; do not add literal greys/accent colors or a parallel token system.

Native platform smoke tests remain required for changes to WKWebView, native appearance, drag/drop, dialogs or keyboard/IME behavior.
