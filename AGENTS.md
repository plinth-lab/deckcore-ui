# @plinth-lab/deckcore-ui — Agent Guide

## 1. Repository Role
- **Package**: `@plinth-lab/deckcore-ui` (MIT License)
- **Scope**: Pure Vue 3.5+ high-density enterprise UI primitives (`src/ui/`) and `WeakMap`-isolated multi-container theme runtime (`src/theme/`).
- **Zero Business Coupling**: No backend assumptions, no commercial runtime imports, and no internal company identifiers.

## 2. Entry Points & Machine-Readable Assets
- **Library entry**: `src/ui/library.ts` (re-exports `src/ui/index.ts` and `src/theme/index.ts` plus CSS tokens/utilities).
- **Stylesheet**: `@plinth-lab/deckcore-ui/style.css` (must be imported once by consumers).
- **AI Discovery**: `llms.txt` and `ai-manifest.json` (also exported as `./llms.txt` and `./ai-manifest.json`).

## 3. Key Conventions & Pitfalls
- **Multi-Container Theme Isolation**: Call `applyDeckCoreTheme({ preset: 'robin-feather' }, containerEl)` with a DOM `HTMLElement` as the second argument to isolate themes per micro-frontend/panel via `WeakMap` without mutating `:root` or `localStorage`. Omitting `target` applies globally.
- **ISO Week Picker (`FdDatePicker`)**: Use `type="week" show-week-number format="gggg-ww周"` for ISO week row selection.
- **Virtual Selectors**: `FdVirtualSelect` and `FdVirtualTreeSelect` depend on `@tanstack/vue-virtual` peer dependency and handle 100k+ options.
- **Optional CodeMirror Peers**: `FdCodeViewer` uses optional CodeMirror 6 peer dependencies; do not make them required for consumers who do not use code viewing.
- **Overlay Scoping**: Dialogs/drawers/popovers support container-scoped mounting (`to` / portal props) to avoid covering host navigation shells.
- **Strict Boundary**: `src/ui/` and `src/theme/` must never contain parent-escaping imports (`../../`) or commercial runtime references.

## 4. Verification Commands
```bash
npm run typecheck
npm run build
node --input-type=module -e "import { applyDeckCoreTheme } from './dist/deckcore-ui.es.js'; if (typeof applyDeckCoreTheme !== 'function') throw new Error('Missing theme API'); applyDeckCoreTheme({});"
```
