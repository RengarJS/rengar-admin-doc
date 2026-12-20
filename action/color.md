# 颜色与主题

## 默认主题配置

四种 UI 版本均通过 `src/config/app.ts` 的 `userConfig` 设置主题色和默认布局。例如将主色设置为紫色。

```ts
primaryColor: '#8B5CF6',
```

建议使用六位十六进制颜色值。`src/utils/theme.ts` 根据主色生成一组颜色，并同步到当前版本的 CSS 变量或组件主题。已经持久化用户设置的浏览器可以通过设置面板恢复默认配置，或在修改默认配置时递增 `userConfig.version`。

## UnoCSS 版本

Naive UI、Element Plus 和 Antdv Next 使用 UnoCSS，`packages/unocss` 自定义预设结合 `@rengar-admin/color` 提供 Tailwind 风格颜色和可变化的 `primary` 色阶。

```vue
<template>
  <div class="text-primary">主题文字</div>
  <div class="bg-primary-100">浅色背景</div>
  <div style="color: var(--color-primary)">通过 CSS 变量使用</div>
</template>
```

主色为 `--color-primary`，带色阶的变量如 `--color-primary-500`。普通颜色如 `--color-red-500` 可以在使用 UnoCSS 预设的版本中使用。

## shadcn-vue 版

shadcn-vue 使用 Tailwind CSS 4，`src/assets/styles/main.css` 定义了 UI 语义变量与色阶映射。主色为 `--primary`，色阶变量如 `--primary-500`，通过 `@theme inline` 映射到 Tailwind 的颜色类。

```vue
<template>
  <div class="bg-background text-foreground border border-border">
    自适应主题的内容
  </div>
  <div class="bg-primary text-primary-foreground">主题按钮</div>
</template>
```

## 深色模式适配

`src/stores/modules/app.ts` 管理 `themeMode`（`light`、`dark`、`auto`）及实际生效的 `theme`。主题切换会更新 HTML 根节点的 `dark` 类，因此四种版本都可以使用 `dark:` 变体。

```vue
<template>
  <div class="text-gray-700 dark:text-gray-200">主题文字</div>
</template>
```

不同组件库的颜色适配机制如下。

| 版本 | 主题入口 |
| --- | --- |
| Naive UI | `NConfigProvider` 的 `theme` 和 `theme-overrides` |
| Element Plus | Element Plus 暗色样式、`--el-color-primary` |
| Antdv Next | `AConfigProvider` 的主题算法和 `token.colorPrimary` |
| shadcn-vue | `main.css` 的 `:root`、`.dark`、`--primary` 等语义变量 |

共享布局组件的配色通过 `src/assets/styles/layout-theme.css` 映射。自定义布局或全局样式时，可复用 `--r-layout-color`、`--r-layout-text`、`--r-layout-border` 等变量。

第三方组件需要自行适配时，可通过 `useAppStore().theme` 获取当前生效主题。
