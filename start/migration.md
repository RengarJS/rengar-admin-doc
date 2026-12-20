# 从 v2 升级至 v3

v3.0.0 引入 Vue Router 官方文件路由、自动布局及新的路由树处理机制。已从 v2.x 开发业务的项目，可按以下步骤迁移。

## 路由迁移

| v2.x | v3.x |
| --- | --- |
| `packages/vite-plugin-vue-routes` | `vue-router/vite`，配置在 `build/plugins/router.ts` |
| `src/router/routes.ts` | `vue-router/auto-routes` 虚拟模块 |
| 在生成文件中维护 `meta` 和 `redirect` | 在对应页面的 `definePage()` 内维护 |
| `typings/app/vite-plugin-routes.d.ts` | `typings/app/typed-router.d.ts` |
| `setting-role-config` 等连字符路由名 | `/setting/role/config/[id]` 等文件路由名 |
| `meta.layout: 'blank'` | `meta.layout: false` |
| 首页 `src/views/home` | `src/views/index/index.vue`（路径 `/`） |

将原路由文件内的标题、图标、权限、缓存和重定向配置迁移到对应页面中。对于只有菜单分组的父级目录，创建 `_parent.vue` 并设置 `group: true`。

```vue
<script setup lang="ts">
definePage({
  meta: {
    group: true,
    title: '系统设置',
    icon: 'mdi:cog',
    order: 1,
  },
})
</script>
```

更新 `router.push`、`router.replace`、`useRoute` 中使用的旧路由名，并将 `activeMenu` 和 `extraRoutesConfig` 的键改成完整 URL 路径。

```ts
// v2
router.push({ name: 'setting-role-config', params: { id: 1 } })

// v3
router.push({ name: '/setting/role/config/[id]', params: { id: 1 } })
```

新名称以当前项目生成的 `typed-router.d.ts` 为准，详细规则见 [路由系统](/action/router)。

## 布局与缓存

从 v3 开始，布局由 `vite-plugin-vue-layouts-next` 接入，基础布局入口为 `src/layouts/default.vue`。新增的共享布局包 `@rengar-admin/layout` 用于构建四种布局策略。

页面缓存仍由 `meta.keepAlive` 控制。迁移时检查组件名注入插件、`AppRouterView.vue` 和标签页的联动逻辑。新版会尝试根据持久化标签的 `fullPath` 恢复新的路由名称。

## 环境与依赖

- 将根目录旧环境文件的配置迁移至 `env/` 下对应模式文件。
- 使用 pnpm 安装当前版本的依赖，包括 Vue Router 5 和 Vite 8。需同步 workspace 中的本地包。
- 原有代码可以继续使用对应版本的 UI 库。如果切换至其他 UI 版本，还需要适配组件、主题和全局服务。

## 验证迁移

执行 `pnpm dev`、`pnpm type-check` 和 `pnpm build`，并验证登录、授权菜单、动态详情路由、页面刷新、标签页、缓存、移动端和主题切换是否正常。系统设置的后端接口及已有权限码按项目实际业务保留。
