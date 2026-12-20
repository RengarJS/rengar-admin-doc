# shadcn-vue

对应仓库为 [rengar-admin-shadcn](https://github.com/RengarJS/rengar-admin-shadcn)，基于 [shadcn-vue](https://www.shadcn-vue.com/)、Reka UI 和 Tailwind CSS 4。

## 组件使用

基础 UI 组件的源码位于 `src/components/ui/`，例如 `button`、`input`、`dialog`、`table`。可通过各组件目录的导出显式导入组件。

```vue
<template>
  <Input v-model="keyword" placeholder="请输入关键词" />
  <Button @click="submit">查询</Button>
</template>

<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const keyword = ref('')

function submit() {
  window.$message.success('查询成功')
}
</script>
```

项目还提供 `AppButton`、`AppDataTable`、`AppForm`、`AppFormField`、`AppDialog`、`AppSelect` 等适配业务页面的公共组件，位于 `src/components/`。

## 添加组件

项目已有 `components.json`，配置了 new-york 风格、Lucide 图标及 Tailwind CSS 入口和路径别名。在 shadcn-vue 版项目根目录，可通过 CLI 添加缺少的组件，例如

```bash
pnpm dlx shadcn-vue@latest add accordion
```

添加或更新组件时应检查现有本地实现，避免覆盖已有项目定制。

## 全局服务

`src/main.ts` 初始化 `window.$message`（vue-sonner toast）、`window.$dialog` 和 `window.$loadingBar`。其中确认框与进度条封装在 `src/utils/feedback.ts`，由 `AppProvider` 渲染。

```ts
window.$dialog.warning({
  title: '确认删除',
  content: '删除后无法恢复',
  positiveText: '确定',
  negativeText: '取消',
  async onPositiveClick() {
    // 在此 await 实际删除请求
  },
})
```

## 主题与样式

`src/assets/styles/main.css` 使用 Tailwind CSS 4 的 `@theme inline` 映射语义变量。建议使用 `bg-background`、`text-foreground`、`border-border`、`bg-primary` 等主题类。

`src/utils/theme.ts` 更新 `--primary`、`--primary-foreground`、`--ring` 和 `--primary-50` 至 `--primary-950` 等颜色；共享布局样式仍由 `layout-theme.css` 管理。

图标支持 Lucide、Iconify、本地 SVG。`SvgIcon` 通过项目内图标映射优先使用已打包的 Iconify 图标，详见 [图标](/action/icon)。
