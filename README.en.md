# @plinth-lab/deckcore-ui

[简体中文](./README.md) | **English**

> **Plinth DeckCore Open-Source Enterprise Vue 3 UI Primitives & Multi-Container Theme Engine (MIT License)**
>
> High-density Enterprise Vue 3 UI Primitives & `WeakMap` Multi-Container Theme Engine, powered by **Reka UI**, **Tailwind CSS v4**, and **TanStack Virtual**.

[![License: MIT](https://img.shields.io/badge/License-MIT-amber.svg)](./LICENSE)
[![Vue 3](https://img.shields.io/badge/Vue-3.5%2B-42b883.svg)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6.svg)](https://www.typescriptlang.org/)

- **Website & Docs**: https://plinth-lab.com/
- **Full-Stack Live Demo**: https://demo.plinth-lab.com/
- **Component Playground**: https://plinth-lab.com/demo
- **Open-Source Suite**: [deckcore-community](https://github.com/plinth-lab/deckcore-community) · [deckcore-ui](https://github.com/plinth-lab/deckcore-ui) · [deckcore-grid](https://github.com/plinth-lab/deckcore-grid) · [taskd](https://github.com/plinth-lab/taskd)
- **QQ Group**: `1134554599` · **Contact**: `contact@plinth-lab.com`

---

## Key Features

1. **High-Density Enterprise Primitives (35+ Components / 110+ Exports)**:
   - `FdVirtualSelect` / `FdVirtualTreeSelect`: **100,000-option virtual scrolling**, tag collapse, option pinning, and remote search;
   - `FdDatePicker`: single date, date range, datetime, month, **ISO week row picker**, and quick presets;
   - `FdDataGrid`: high-performance virtualized data grid with sticky frozen columns and drag resize;
   - `FdDialog` / `FdDrawer` / `FdConfirm` / `FdToast`: container-scoped mounting and click-to-copy error dialogs;
   - Full set of form & data-display primitives (`FdButton`, `FdInput`, `FdSelect`, `FdRadioGroup`, `FdCheckbox`, `FdSwitch`, `FdTabs`, `FdTag`, `FdMetricCard`, `FdFilterBuilder`, etc.).
2. **`WeakMap` Multi-Container Theme Engine**:
   - **14 built-in light & dark presets** plus `registerThemePreset()` for custom brand themes;
   - Multiple micro-frontends or embedded panels on the same page can switch light/dark themes independently without polluting `:root` or `localStorage`.
3. **Zero Backend Coupling · MIT License**:
   - Pure Vue 3 component library with zero business lock-in—free for personal and commercial projects.

---

## Quick Install

```bash
npm install @plinth-lab/deckcore-ui vue reka-ui lucide-vue-next @tanstack/vue-virtual
```

## Usage Example

```ts
import '@plinth-lab/deckcore-ui/style.css'
import {
  FdButton,
  FdVirtualSelect,
  FdDatePicker,
  applyDeckCoreTheme
} from '@plinth-lab/deckcore-ui'

// Apply a preset theme globally or scoped to a specific DOM container
applyDeckCoreTheme({ preset: 'robin-feather' })
```

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { FdButton, FdDatePicker, FdVirtualSelect } from '@plinth-lab/deckcore-ui'

const region = ref('')
const week = ref('')
const options = Array.from({ length: 10000 }, (_, i) => ({
  value: `item_${i + 1}`,
  label: `Virtual Option #${i + 1}`
}))
</script>

<template>
  <div style="display: flex; gap: 12px; align-items: center;">
    <FdVirtualSelect v-model="region" :options="options" placeholder="Search 10,000 items..." />
    <FdDatePicker v-model="week" type="week" show-week-number placeholder="Select ISO week" />
    <FdButton variant="primary">Query</FdButton>
  </div>
</template>
```

---

## Full-Stack Admin Platform & Industry Suites

Looking for a **zero-frontend-code PHP 7.2~8.5 + Vue 3 schema-driven admin framework** (dynamic JSON extension forms, 100k-row Excel reporting & range charting, Feishu-style embedded docs, Hub-Spoke SSO federation, deny-first RBAC audit, AI Copilot, and `taskd` Task Center)?

- **Editions & Pricing**: https://plinth-lab.com/pricing
- **Live Admin Demo**: https://demo.plinth-lab.com/
- **Industry Sandboxes**: [Control Hub](https://hub.plinth-lab.com/) · [Global UA & Publishing](https://ua.plinth-lab.com/) · [Game LiveOps](https://game.plinth-lab.com/)

## License

[MIT](./LICENSE) © 2026 Plinth Lab (磐石工坊)
