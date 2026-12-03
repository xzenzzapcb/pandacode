# PandaCode UI redesign — visual baseline

Captured on 2026-12-03 from the upstream-identical PandaCode `0.3.171` baseline at commit `20a00a40a1ccb9a9de9806e709911d04f92cdddf`.

## Screenshot provenance

- `conversation.webp`, `streaming.webp`, `board.webp`, `github.webp`, `agents-flyout.webp`, `simulator.webp`, `diff.webp`, `tiled-threads.webp`, `settings.webp`, `scenes.webp`, `bot.webp`, `bot-settings.webp`, `model-picker.webp`, `turn-card.webp` come from the repository's existing `npm run screenshots` suite. That suite uses `scripts/screenshots/showcase.js` and route-level browser-preview substitutions to populate **sample preview data**. These are visual fixtures, not screenshots of a live provider session or production user data.
- `viewport-{theme}-{width}.webp` and `responsive-matrix.json` come from `scripts/screenshots/ui-redesign-matrix.spec.ts`. Each screenshot uses an isolated browser context, the preview harness and sample showcase data. Viewport sizes are 1440×940, 1100×800, 920×800, 650×800 and 480×844 at device scale factor 2, in both Light and Dark themes.
- Screenshots are intentionally stored separately from `docs/screenshots/` so README/product artwork is not changed by the redesign audit.

## Files

| Image | Coverage |
|---|---|
| `conversation.webp` | Main workspace, sidebar, transcript, composer and inspector |
| `streaming.webp` | Live/streaming turn and composer |
| `board.webp` | Project board |
| `github.webp` | GitHub view |
| `agents-flyout.webp` | Agent team status flyout |
| `simulator.webp` | Inspector with simulator |
| `diff.webp` | Changed-files and diff viewer |
| `tiled-threads.webp` | Multiple thread tiles |
| `settings.webp` | Settings / Appearance, Dark theme |
| `scenes.webp` | Conversation in Light theme with daytime scene |
| `bot.webp`, `bot-settings.webp` | Bot conversation and bot settings |
| `model-picker.webp` | Harness/model picker |
| `turn-card.webp` | Turn card close-up |
| `viewport-*.webp` | Responsive viewport and theme matrix |
| `responsive-matrix.json` | Measured viewport and element bounds, including overflow flag |

Do not treat the sample data as product behavior evidence. Native Tauri/WKWebView, real integrations, real user data and OS-level interactions require separate smoke tests.

Additional content stress captures:

- `thai-content-1100.webp` — long Thai task/project/branch labels and a multiline composer at 1100px, with inspector present.
- `thai-content-480.webp` — the same Thai composer text at 480px; the prompt scrolls internally at its 180px cap while the page remains within the viewport.

These are also generated from the browser preview with explicitly injected Thai fixture strings, not live project data.

Accessibility capture:

- `accessibility-dark-high-contrast.webp` — Chromium browser preview with wallpapers disabled, increased contrast and reduced transparency, showing the solid-surface fallback and keyboard-open project filter. The associated tests emulate media preferences; this is not a native OS screenshot.

Sidebar density comparison:

- `thai-content-1100-before.webp` / `thai-content-1100.webp` — same 1100px Thai-content fixture before and after the 4px compact row reduction.
- `thai-content-480-before.webp` / `thai-content-480.webp` — same 480px composer stress fixture before and after; the sidebar is collapsed at this width, so these do not show the row-height change.
