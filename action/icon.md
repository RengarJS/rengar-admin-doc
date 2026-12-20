# 图标

项目使用 [Iconify](https://icones.js.org/)，支持在线图标、构建时打包的 SVG 组件和本地 SVG。shadcn-vue 版还可以使用 Lucide 图标。

## 使用 Iconify 图标

通过项目的 `SvgIcon` 组件使用标准 `集合:图标` 名称。

```vue
<template>
  <SvgIcon icon="ri:home-3-line" />
  <SvgIcon icon="mdi:account" />
</template>
```

`SvgIcon` 内部使用 `@iconify/vue`，未本地打包的图标可能需要联网获取。shadcn-vue 版会优先查找 `src/components/SvgIcon/icons.ts` 中的本地图标映射。

## 构建时打包 Iconify 图标

四种版本均配置了 `unplugin-icons`，可以将图标打包为 Vue 组件，内网也可以正常使用。

```vue
<template>
  <HomeIcon />
  <SvgIcon :icon="HomeIcon" />
</template>

<script setup lang="ts">
import HomeIcon from '~icons/mingcute/home-2-line'
</script>
```

UnoCSS 版本还可以通过组件解析器使用图标组件，或使用 CSS 类。

```vue
<template>
  <i-ri-home-3-line />
  <div class="i-ri:home-3-line" />
</template>
```

在路由元数据中需要使用离线组件时，可参考 [菜单图标](/action/menu#菜单图标) 的 `extraRoutesConfig`。shadcn-vue 版也可在 `src/components/SvgIcon/icons.ts` 中补充图标的静态映射。

## 本地 SVG

将 SVG 放入 `src/assets/svg-icons/`，例如 `logo.svg`，四个版本均可通过封装组件使用。

```vue
<template>
  <SvgIcon local-icon="i-local-logo" />
</template>
```

UnoCSS 版本还支持 `class="i-local-logo"`，由 `uno.config.ts` 和 `generateIconSafelist` 加载本地文件，新增 SVG 后如未生效可重启开发服务器。

shadcn-vue 版通过 `import.meta.glob` 加载本地 SVG 文件，使用 `SvgIcon` 的遮罩展示。

## Logo

替换 `public/favicon.ico` 和 `src/assets/svg-icons/logo.svg` 即可自定义项目 Logo。
