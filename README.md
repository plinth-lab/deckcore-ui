# @plinth-lab/deckcore-ui

**简体中文** | [English](./README.en.md)

> **磐台 DeckCore 开源 Vue 3 企业级 UI 组件库与多容器主题引擎（MIT License）**
>
> High-density Enterprise Vue 3 UI Primitives & `WeakMap` Multi-Container Theme Engine, powered by **Reka UI**, **Tailwind CSS v4**, and **TanStack Virtual**.

[![License: MIT](https://img.shields.io/badge/License-MIT-amber.svg)](./LICENSE)
[![Vue 3](https://img.shields.io/badge/Vue-3.5%2B-42b883.svg)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6.svg)](https://www.typescriptlang.org/)

- **官网与在线文档**：https://plinth-lab.com/
- **全栈实机后台演示**：https://demo.plinth-lab.com/
- **组件库实时试玩**：https://plinth-lab.com/demo
- **开源全家桶**：[deckcore-community](https://github.com/plinth-lab/deckcore-community) · [deckcore-ui](https://github.com/plinth-lab/deckcore-ui) · [deckcore-grid](https://github.com/plinth-lab/deckcore-grid) · [taskd](https://github.com/plinth-lab/taskd)
- **技术交流 QQ 群**：`1134554599` · **商务邮箱**：`contact@plinth-lab.com`

---

## 核心特性

1. **高密度企业中后台原语（35+ 组件 / 110+ 导出）**：
   - `FdVirtualSelect` / `FdVirtualTreeSelect`：支持 **10 万项虚拟滚动**、多选标签折叠、常用项置顶与远程搜索；
   - `FdDatePicker`：完整支持单日、日期范围、日期时间、月份、**ISO 整周行选择（`gggg-ww周`）** 与快捷预设；
   - `FdDataGrid`：高性能虚拟数据网格、列冻结、拖拽调宽；
   - `FdDialog` / `FdDrawer` / `FdConfirm` / `FdToast`：支持容器级挂载隔离与弹窗文案点击一键复制；
   - `FdButton` / `FdInput` / `FdSelect` / `FdRadioGroup` / `FdCheckbox` / `FdSwitch` / `FdTabs` / `FdTag` / `FdMetricCard` / `FdFilterBuilder` 等全套基础与复合控件。
2. **`WeakMap` 多容器主题隔离引擎**：
   - 内置 **14 套亮/暗预设主题**（含羽白星紫、夜幕星穹等），支持通过 `registerThemePreset()` 注册自定义品牌主题；
   - 同一页面多个微前端容器或嵌入面板可独立切换亮/暗主题，互不污染全局 `:root` 与 `localStorage`。
3. **无商业绑定 · MIT 自由商用**：
   - 零业务耦合、零后端依赖，可自由用于任意个人或企业 Vue 3 项目。

---

## 快速安装

```bash
npm install @plinth-lab/deckcore-ui vue reka-ui lucide-vue-next @tanstack/vue-virtual
```

## 使用示例

```ts
import { createApp } from 'vue'
import '@plinth-lab/deckcore-ui/style.css'
import {
  FdButton,
  FdVirtualSelect,
  FdDatePicker,
  applyDeckCoreTheme
} from '@plinth-lab/deckcore-ui'

// 应用内置主题（支持传入指定 DOM 容器实现局部主题隔离）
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
  label: `高密度虚拟选项 #${i + 1}`
}))
</script>

<template>
  <div style="display: flex; gap: 12px; align-items: center;">
    <FdVirtualSelect v-model="region" :options="options" placeholder="搜索 10,000 项..." />
    <FdDatePicker v-model="week" type="week" show-week-number format="gggg-ww周" placeholder="选择所属周" />
    <FdButton variant="primary">查询</FdButton>
  </div>
</template>
```

---

## 完整全栈底座与行业后台套件

如果你需要**零前端代码、后端 PHP 7.2~8.5 声明 Schema 即生成完整中后台**（含动态扩展表单、10 万行报表选区制图、类飞书文档中心、多后台联邦 SSO、RBAC 拒绝优先审计、AI 导数与 `taskd` 任务中心），欢迎访问：

- **官网与定价**：https://plinth-lab.com/pricing
- **全栈功能演示**：https://demo.plinth-lab.com/
- **开箱行业后台沙盒**：[总控中心 Hub](https://hub.plinth-lab.com/) · [海外买量发行后台](https://ua.plinth-lab.com/) · [游戏 GM 与研发运营后台](https://game.plinth-lab.com/)

## License

[MIT](./LICENSE) © 2026 Plinth Lab (磐石工坊)
