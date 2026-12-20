# 布局

## 路由布局

`rengar-admin` 使用 `vite-plugin-vue-layouts-next` 自动收集 `src/layouts` 中的布局文件，插件配置位于 `build/plugins/layout.ts`，会排除 `components/**` 和 `strategies/**`。

默认布局在 `src/layouts/default.vue`，由 `src/router/index.ts` 调用 `setupLayouts()` 接入路由。`src/App.vue` 直接渲染 `RouterView`。

如果页面需要独立显示，例如登录、404，可以关闭布局。

```ts
definePage({
  meta: {
    title: '独立页面',
    layout: false,
    hideInMenu: true,
  },
})
```

需要自定义布局时，可在 `src/layouts` 下创建布局文件，如 `custom.vue`，并在页面的 `definePage` 中配置 `layout: 'custom'`。布局组件中使用 `RouterView` 展示对应页面；需要默认的页面缓存和过渡效果时，可复用 `AppRouterView`。

## 四种后台布局

默认布局通过 `src/layouts/strategies/index.ts` 切换不同布局策略。

| 配置值 | 说明 | 实现目录 |
| --- | --- | --- |
| `aside` | 左侧菜单 | `asideLayout` |
| `top` | 顶部菜单 | `topLayout` |
| `top-aside` | 顶部菜单与侧边菜单组合 | `asideTopLayout` |
| `aside-double` | 左侧双菜单 | `asideDoubleLayout` |

策略文件位于 `src/layouts/strategies/`。通过系统设置或 `src/config/app.ts` 的 `userConfig` 切换默认布局、宽高、标签页、页脚、面包屑、反色栏及子菜单固定状态。

```ts
// src/config/app.ts
const userConfig: App.UserConfig = {
  version: 2,
  layoutMode: 'aside',
  asideWidth: 220,
  headerHeight: 56,
  footerHeight: 46,
  tabHeight: 40,
  gap: 12,
  showTabs: true,
  showBreadcrumb: true,
  showFooter: false,
  invertedHeader: false,
  invertedAside: false,
  primaryColor: '#8B5CF6',
  transitionName: 'slide-left',
  grayMode: false,
  colorWeakMode: false,
  showWaterMark: false,
  fixedSubMenu: true,
}
```

用户布局配置会持久化到 localStorage。更改默认配置后，可以在设置中恢复默认，也可以递增 `version` 以让应用比较并同步新的配置。

## 共享布局组件

四种 UI 版本均使用 workspace 子包 `@rengar-admin/layout`，源码位于 `packages/rengar-admin-layout`，支持以下组件。

| 组件 | 用途 |
| --- | --- |
| `RLayout` | 布局容器，默认纵向排列，`has-sider` 时横向排列 |
| `RLayoutHeader` | 顶部区域 |
| `RLayoutSider` | 可折叠侧边栏 |
| `RLayoutContent` | 自适应剩余空间的内容区 |
| `RLayoutFooter` | 底部区域 |

```vue
<template>
  <RLayout style="height: 100dvh" has-sider>
    <RLayoutSider :width="220" :collapsed="collapsed" :collapsed-width="64">
      菜单
    </RLayoutSider>
    <RLayout>
      <RLayoutHeader>顶部</RLayoutHeader>
      <RLayoutContent>内容</RLayoutContent>
      <RLayoutFooter>底部</RLayoutFooter>
    </RLayout>
  </RLayout>
</template>

<script setup lang="ts">
import { RLayout, RLayoutSider, RLayoutHeader, RLayoutContent, RLayoutFooter } from '@rengar-admin/layout'
const collapsed = ref(false)
</script>
```

该子包内部使用 Vue 和 CSS，实现侧边栏宽度过渡以及内容区域布局。主题通过各版本的 `src/assets/styles/layout-theme.css` 注入，包含 `--r-layout-color`、`--r-layout-sider-color`、`--r-layout-text` 等变量。

详细变量和属性说明可以查看各版本的 `packages/rengar-admin-layout/README.md`。
