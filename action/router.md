# 路由系统

## 文件路由

从 v3.0.0 开始，项目使用 Vue Router 5 官方文件路由（`vue-router/vite`），四个 UI 版本共用该方案。配置入口为 `build/plugins/router.ts`。

- 扫描 `src/views` 中的页面，排除所有 `components` 目录。
- 通过虚拟模块 `vue-router/auto-routes` 提供生成的路由树。
- 生成类型声明 `typings/app/typed-router.d.ts`，用于路由名、导航和动态参数的类型提示。
- 页面通过 `definePage()` 声明标题、权限、布局、重定向等配置。开发环境支持路由热更新。

```ts
// build/plugins/router.ts 中的核心配置
VueRouter({
  routesFolder: 'src/views',
  exclude: ['**/components/**'],
  dts: 'typings/app/typed-router.d.ts',
})
```

生成的类型声明由插件维护。修改页面后，可在开发服务器运行时查看最新的路由名。旧版本升级请参考 [迁移指南](/start/migration)。

## 新建页面

### 普通页面

创建 `src/views/user/index.vue`。

```vue
<template>
  <div>用户管理</div>
</template>

<script setup lang="ts">
definePage({
  meta: {
    title: '用户管理',
    icon: 'mdi:account',
    order: 10,
  },
})
</script>
```

插件为该页面生成路径 `/user` 和路由名 `/user/`。如果需要在菜单中显示页面，应声明 `meta.title`。

### 多级路由与分组

下面是项目现有的系统设置路由结构的一部分。

```text
src/views/
└── setting/
    ├── _parent.vue
    ├── user/
    │   └── index.vue
    └── role/
        ├── _parent.vue
        ├── list/
        │   └── index.vue
        └── config/
            └── [id].vue
```

`_parent.vue` 用于声明目录对应的父级路由。纯菜单分组使用 `meta.group: true`，项目会在 `src/router/route-tree.ts` 中移除该记录的渲染组件，保留它的菜单、权限和面包屑信息。

例如 `src/views/setting/role/_parent.vue`，可以同时配置分组标题和重定向。

```vue
<script setup lang="ts">
definePage({
  redirect: '/setting/role/list',
  meta: {
    group: true,
    title: '角色管理',
    order: 2,
    roles: 'menu0003',
  },
})
</script>
```

纯分组无需编写模板。没有重定向且自身没有实际页面的目录直接访问将进入 404。没有标题的目录节点会将可见子菜单提升到实际菜单层级。

### 动态路由与类型化导航

`src/views/setting/role/config/[id].vue` 会生成动态路径 `/setting/role/config/:id`。默认路由名以文件路径为基础，包含占位符，准确名称请查看 `typings/app/typed-router.d.ts`。

```ts
const router = useRouter()

router.push({
  name: '/setting/role/config/[id]',
  params: { id: 1 },
})
// 或 router.push('/setting/role/config/1')
```

在目标页面中获取参数。

```ts
const route = useRoute<'/setting/role/config/[id]'>()
const id = Number(route.params.id)
```

普通 index 页面路由名通常带末尾斜杠。例如 `/setting/user/` 对应 URL `/setting/user`，首页 `src/views/index/index.vue` 对应路由名 `//` 和 URL `/`。

导航时还可以通过 `query` 传递查询条件，使用 `route.query` 读取。

```ts
router.push({
  name: '/setting/user/',
  query: { keyword: 'admin' },
})
```

::: tip 提示
清理示例页面时，请保留 `src/views/index/index.vue`、`src/views/login/index.vue` 和 `src/views/404/index.vue`。守卫、首页导航和标签页逻辑依赖这些页面。
:::

## 路由元数据

项目的业务元数据类型扩展位于 `typings/app/modue.d.ts`，布局字段由布局插件提供。

| 字段 | 类型 | 作用 |
| --- | --- | --- |
| `title` | string | 菜单、标签页和面包屑标题 |
| `group` | boolean | 纯分组，跳过父级组件渲染 |
| `icon` | string | Iconify 图标名称，如 `mdi:account` |
| `localIcon` | string | 本地 SVG 图标，如 `i-local-logo` |
| `roles` | string / string[] | 所需权限码，数组满足任意一项即可 |
| `order` | number | 同级菜单排序，升序，默认 0 |
| `hideInMenu` | boolean | 隐藏菜单及其子菜单 |
| `activeMenu` | string | 指定高亮的菜单路径，如 `/setting/role` |
| `href` | string | 菜单外链地址 |
| `constant` | boolean | 无需登录即可访问 |
| `layout` | string / false | 选择布局文件，或关闭布局 |
| `keepAlive` | boolean | 启用页面缓存 |
| `hideInTab` | boolean | 不生成标签页 |
| `fixedInTab` | boolean | 固定标签页 |
| `multipleTab` | boolean | 按完整 URL 区分同一路由的标签页 |
| `showBack` | boolean | 显示标签栏返回按钮 |

登录和 404 页使用 `layout: false`。登录页由守卫单独处理，404 页使用 `constant: true`。

## 路由处理流程

1. `vue-router/auto-routes` 产生文件路由。
2. `src/router/route-tree.ts` 整理业务路由树，处理纯分组和自定义图标。
3. `src/router/index.ts` 调用 `setupLayouts()` 包装布局，添加未匹配路径到 `/404` 的重定向。
4. `src/router/guard.ts` 执行登录及权限校验，初始化菜单、标签和缓存；导航成功后登记页面缓存。

菜单基于业务路由树生成，详细说明见 [菜单](/action/menu) 和 [权限系统](/action/auth)。

## 路由扩展配置

`src/router/config.ts` 的 `extraRoutesConfig` 目前用于按完整路径指定组件形式的图标。其他页面路由参数（例如自定义名称、重定向）通过 `definePage` 设置。

如果业务需要额外的全局导航校验，可在 `src/router/guard.ts` 中扩展；页面内可使用 Vue Router 的 `onBeforeRouteLeave`、`onBeforeRouteUpdate` 等守卫。

如果需要改为手动路由，须同时调整 `src/router/route-tree.ts` 的业务路由来源、`src/router/index.ts` 的路由及热更新入口，并确保路由仍能被菜单、标签页、缓存和布局处理逻辑使用。

## 标签页

标签页状态在 `src/stores/modules/tab.ts` 中管理，组件位于 `src/layouts/components/AppTabs.vue`。标签页列表会保存到 sessionStorage，初始化时根据 `fullPath` 重新解析路由。

例如详情页可以配置如下。

```ts
definePage({
  meta: {
    title: '角色配置',
    hideInMenu: true,
    activeMenu: '/setting/role',
    multipleTab: true,
    showBack: true,
  },
})
```

这样访问不同 ID 的详情页会产生不同标签，标签栏左侧提供返回按钮。`fixedInTab: true` 用于首页等固定标签，`hideInTab: true` 则隐藏标签。默认情况下同一个页面路由只保留一个标签。

## 页面缓存与过渡动画

为页面设置 `meta.keepAlive: true` 即可启用缓存，示例在 `src/views/example/keep-alive/index.vue`。页面组件名由 `packages/vite-plugin-vue-inject-name` 自动注入，例如 `Page-example/keep-alive/index`。

多级菜单中的缓存页面应使用 `group: true` 的纯分组父级，以便直接在默认布局的 `AppRouterView` 中渲染业务页面。

`src/stores/modules/keepAlive.ts` 根据仍打开的标签及已加载组件名称生成 KeepAlive 列表。关闭该页面最后一个标签后，对应缓存会被移除。`multipleTab` 用于区分标签，缓存仍以页面组件为单位。

路由动画和 KeepAlive 容器位于 `src/layouts/components/AppRouterView.vue`。可通过 `src/config/app.ts` 中的 `transitionName` 选择 `fade`、`slide-left`、`slide-right`、`slide-up`、`slide-down`、`scale` 或 `none`。

::: warning 注意
参与路由过渡的页面组件应使用单个有效根元素，避免多个根节点导致页面切换或动画异常。
:::
