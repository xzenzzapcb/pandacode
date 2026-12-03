# PandaCode UI Redesign — Phase 1 Upstream Baseline Audit

**Date:** 2026-12-03  
**Task:** PUI-001  
**Repository:** `xzenzzapcb/pandacode` (fork of `aicodeking/pandacode`)  
**Branch:** `feature/ui-redesign/minimal-premium`  
**Baseline:** upstream `main` / PandaCode `0.3.171` / `20a00a40a1ccb9a9de9806e709911d04f92cdddf`  
**Scope:** read-only audit of the actual upstream baseline; this document does not claim runtime or visual acceptance.

## 1. User-approved direction

- Visual direction: **Minimal Premium**.
- Density: **Compact**, without sacrificing readability or feature discoverability.
- Themes: preserve **Light and Dark** and all existing theme customizations.
- Upstream strategy: **Selective**; the current upstream baseline is the source of truth for this fork.
- Preserve existing product capabilities, local data, native behavior, accessibility and platform support. No feature deletion or product-scope change is authorized by this visual redesign.

## 2. Repository baseline and provenance

| Item | Verified state |
|---|---|
| Upstream | `aicodeking/pandacode`, default branch `main` |
| Fork | `xzenzzapcb/pandacode` |
| Fork relationship | GitHub reports `isFork=true`, parent `aicodeking/pandacode` |
| Baseline | `0.3.171`, commit `20a00a40a1ccb9a9de9806e709911d04f92cdddf` |
| Initial sync | GitHub compare reports `identical`, `ahead_by=0`, `behind_by=0` |
| Working branch | `feature/ui-redesign/minimal-premium`, created from fork `main` |
| Source changes in this phase | None; documentation only |

This audit supersedes the earlier *Nexora integration-line* audit as the working baseline. The earlier report was prepared against `TheerasakPing/nexora-code` and a divergent Nexora integration branch; its dimensions, file-size comparisons, branch facts and Nexora-specific constraints must **not** be treated as measurements or findings about this upstream PandaCode checkout.

## 3. Architecture and design-system ownership

The checked-out upstream baseline is a Tauri 2 desktop application with a Rust native layer and a TypeScript/DOM frontend. No frontend framework replacement is proposed.

Primary UI ownership identified from the source tree and project guidance:

- `src/main.ts` — top-level application composition, state and event/render orchestration; very large and behavior-sensitive. Avoid broad rewrites.
- `src/styles.css` — primary application styles and shared layout rules.
- `src/tokens.css` — foundational spacing, typography, geometry and semantic tokens.
- `src/type-base.css` — shared HTML/typography reset used by light DOM and shadow surfaces.
- `src/design-system.css` — shared `--ds-*` design-system tokens and reusable card/row/control primitives.
- `src/inset-shell.css` — inset shell/panel geometry.
- `src/sidebar-tree.css`, `src/sidebar-tree.ts`, `src/sidebar-resize.ts` — sidebar styling, tree behavior and resize/persistence contracts.
- `src/theme.ts`, `src/theme-settings.ts`, `src/palette.ts`, `src/palette-core.ts` — theme selection, accent and imported theme handling.
- `src/appearance.ts` — native appearance and accessibility preferences.
- `src/motion.ts`, `src/motion.css` and related motion modules — interaction motion and reduced-motion behavior.
- `src/settings.ts`, `src/settings-sections.ts` and feature-specific modules — settings and distributed feature UI.

The project guidance in `AGENTS.md` is part of the design contract. It requires semantic palette/design tokens, restrained surfaces, consistent typography and geometry, reduced-motion paths, accessibility fallbacks, and feature-specific implementation guidance in `docs/agent-reference.md`. Read the relevant reference section before modifying a subsystem.

## 4. Verified design foundation

The upstream baseline already contains a substantial design system; a new parallel token framework is not justified by the current evidence.

| Foundation | Verified source |
|---|---|
| Base tokens | `src/tokens.css` |
| Shared type reset | `src/type-base.css` |
| Design-system primitives/tokens | `src/design-system.css` |
| Inset application shell | `src/inset-shell.css` |
| Main styles | `src/styles.css` |
| Theme state/settings | `src/theme.ts`, `src/theme-settings.ts` |
| Palette and imported themes | `src/palette.ts`, `src/palette-core.ts` |
| Accessibility/native appearance | `src/appearance.ts` |
| Motion/reduced motion | `src/motion.ts`, `src/motion.css` |

The repository guidance explicitly prohibits literal accent colors and arbitrary greys in shared UI, calls for semantic tokens, hairline borders and restrained shadows, and defines rules for typography, radii, selects, motion, forced colors, increased contrast and reduced transparency. Any redesign must extend or tune these existing foundations rather than bypass them.

## 5. Audit findings and safe implementation boundaries

1. **Do not recreate the design system.** The baseline already has token, type, component and shell layers. First inspect actual rendered screens and identify concrete inconsistencies or density problems.
2. **Keep `src/main.ts` behavior stable.** Prefer isolated CSS/component changes. Any DOM or event changes need explicit contract tests and feature-owner review.
3. **Preserve theme inputs.** Light/Dark, user accent, wallpaper-derived accent, imported VS Code themes and native appearance/accessibility preferences are existing behavior, not redesign targets for removal.
4. **Preserve accessibility.** Keyboard operation, focus visibility, forced colors, increased contrast, reduced transparency and reduced motion must remain supported.
5. **Preserve native interaction contracts.** Tauri/WebView behavior, drag/drop, IME composition, dialogs, menus, resize handles and OS-level file drops need native-aware verification; browser screenshots alone are insufficient.
6. **Preserve all feature entry points.** Sidebar, composer, transcript/tool trace, inspector, Settings, agent/team controls, providers, integrations, previews and platform-specific panels must remain reachable and functional.
7. **No speculative dimensions.** The prior Nexora-specific pixel recommendations are not carried over. Establish actual baseline screenshots and computed measurements from this checkout before proposing new values.

## 6. Feature-preservation checklist

The implementation review must explicitly cover, where present in this baseline:

- Project/task/thread navigation, search, sorting, pinning, grouping and archive behavior.
- Composer, attachments, mentions, slash commands, queue/steering and model/provider controls.
- Streaming, transcript history/windowing, tool traces, errors, retry/stop and approval flows.
- Sidebar, header, inspector tabs, diff/files/browser views and panel resizing.
- Git/GitHub views, branches/worktrees and pull-request affordances.
- Terminal, previews, local VM/sandbox and simulator-related views.
- Agent teams/subagents, Skills, MCP, schedules, recipes and related settings.
- Theme, accent, imported themes, wallpaper, appearance, accessibility and updater UI.
- Mobile-specific surfaces and all supported OS-specific behavior.

This is a preservation checklist, not a claim that every item has been exhaustively tested in Phase 1.

## 7. Required visual baseline before implementation

Capture repeatable screenshots and interaction evidence from this exact commit before changing styles:

- Main window: wide, medium and narrow layouts; sidebar expanded/collapsed; inspector open/closed.
- Light and Dark themes; default and non-default accent; imported theme if a fixture is available.
- Sidebar with long project/thread names, active/running states and populated groups.
- Conversation with long response, tool activity, code, tables, attachments and streaming state.
- Composer idle/expanded, queued message and approval-related controls.
- Inspector tabs and representative diff/files/browser content.
- Settings and accessibility variants.
- Thai and other long/non-Latin labels to detect clipping and wrapping regressions.

Record viewport, theme, data fixture, screenshot path and commit for every capture. Use real fixture data or explicitly identified test fixtures; never present preview mocks as production evidence.

## 8. Test and acceptance gates

Before implementation acceptance, run the applicable checks from `AGENTS.md` and `CONTRIBUTING.md`:

- `npm run build` (includes TypeScript typecheck).
- `npm test`.
- `npm run test:release` when shared release/UI code is affected.
- `npm run test:rust` when native commands, persistence or Rust code is affected.
- Playwright Chromium suite and WebKit suite for changed UI flows; use a free `PW_PORT` for a separate worktree.
- Native macOS/Windows/Linux smoke tests when the change touches platform-specific behavior. Do not infer native acceptance from browser-only tests.
- Theme/accessibility matrix: Light, Dark, accent/imported theme, keyboard/focus, reduced motion, reduced transparency, increased contrast and forced colors.
- Responsive/localization matrix: wide/medium/narrow window sizes, Thai strings, long names and narrow-height windows.

No runtime tests, CI, browser E2E or native acceptance tests were run as part of this documentation-only re-baseline.

## 9. Phase 1 decision

**GO:** upstream baseline is established; user-approved visual direction and safe implementation boundaries are recorded; proceed to a screenshot/visual inventory task.

**NOT ACCEPTED:** visual redesign implementation, feature parity, runtime quality, performance, native behavior or release readiness. These require source changes and test evidence.

**Next step:** create a separate Phase 2 planner for baseline screenshots and a screen-by-screen visual inventory. Only then propose small, evidence-backed changes to existing tokens/components. No broad rewrite and no merge to `main` without a separate review/approval.
