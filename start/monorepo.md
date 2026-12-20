# Monorepo 介绍

每个 UI 版本都是一个独立的 pnpm workspace，应用位于仓库根目录，共享工具和组件放在 `packages/` 中。

## 工作区配置

`pnpm-workspace.yaml` 的主要配置如下。

```yaml
packages:
  - 'packages/*'
  - '!**/test/**'
linkWorkspacePackages: true
ignoreWorkspaceRootCheck: true
```

在根目录安装应用依赖使用 `pnpm add dayjs -w`。为指定子包安装依赖可以使用 `--filter`。

```bash
pnpm add dayjs -F @rengar-admin/axios
```

也可以切换到该子包的目录执行 `pnpm add dayjs`。子包应在自身的 `package.json` 中声明它直接使用的依赖。

## 项目子包

| 包名 | 用途 |
| --- | --- |
| `@rengar-admin/axios` | Axios 请求基类 |
| `@rengar-admin/color` | 颜色变量及色阶生成 |
| `@rengar-admin/layout` | 共享布局组件，源码目录 `packages/rengar-admin-layout` |
| `@rengar-admin/unocss` | UnoCSS 预设和图标工具，仅用于 UnoCSS 版本 |
| `@rengar-admin/vite-plugin-version` | 打包时生成版本信息 |
| `@rengar-admin/vite-plugin-vue-inject-name` | 注入页面组件名称，支持缓存 |

根应用通过 `workspace:^` 引用这些本地包。文件路由由 Vue Router 官方插件提供。

更多信息请参考 [pnpm 工作区](https://pnpm.io/zh/workspaces)。
