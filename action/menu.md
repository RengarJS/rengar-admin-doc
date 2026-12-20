# 菜单

菜单由业务路由树自动生成，核心实现位于 `src/stores/modules/menu.ts`。在页面的 `definePage()` 中配置 `meta`，即可同步菜单信息。

## 添加菜单

```vue
<script setup lang="ts">
definePage({
  meta: {
    title: '用户管理',
    icon: 'mdi:account',
    order: 1,
    roles: 'menu0004',
  },
})
</script>
```

同级菜单按照 `order` 升序排列。权限不足或配置了 `hideInMenu: true` 的路由及其子菜单会被过滤。目录分组通过 `_parent.vue` 声明，详见 [多级路由与分组](/action/router#多级路由与分组)。

## 隐藏页面及菜单高亮

例如角色配置页需要通过角色管理进入，但不单独显示在菜单中。

```ts
definePage({
  meta: {
    title: '角色配置',
    hideInMenu: true,
    activeMenu: '/setting/role',
    roles: 'menu0007',
  },
})
```

`activeMenu` 使用菜单的完整路径。页面类型的路由名可能带末尾斜杠，菜单路径则会统一标准化为完整 URL 路径。

## 外链菜单

```ts
definePage({
  meta: {
    title: 'Vue 官网',
    href: 'https://cn.vuejs.org/',
    icon: 'logos:vue',
  },
})
```

配置 `href` 后，点击菜单打开外部地址。实际示例位于 `src/views/docs/vue/index.vue`。

## 菜单图标

- `meta.icon` 支持 Iconify 图标名称（如 `mdi:account`）。
- `meta.localIcon` 支持项目中的本地 SVG（如 `i-local-logo`）。
- 如果希望将图标作为构建时组件打包，可以在 `src/router/config.ts` 中按路由完整路径配置。以下是项目首页的配置。

```ts
import HomeIcon from '~icons/mingcute/home-2-line'

export const extraRoutesConfig = {
  '/': { icon: HomeIcon },
}
```

保留文件中的 `isExtra` 等现有导出。图标最终由 `src/components/MenuIcon/index.vue` 渲染，更多用法见 [图标](/action/icon)。

## 菜单搜索与面包屑

菜单搜索使用已过滤权限的菜单叶子节点，搜索历史最多保存 10 项，存储于 localStorage。面包屑根据真实匹配路由和菜单信息生成，纯分组也可以展示标题。
