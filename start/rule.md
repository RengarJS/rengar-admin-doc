# 项目规范

## 自动引入

`unplugin-auto-import` 的配置位于 `build/plugins/auto-import.ts`，包含 Vue、Pinia 和 Vue Router 常用 API（包括 `definePage`）。

模板组件通过 `unplugin-vue-components` 解析。具体 UI 组件的解析方式见 [UI 版本](/action/ui)。

- Vue、Pinia、Vue Router 的自动引入范围以 `typings/app/auto-imports.d.ts` 为准。
- Naive UI 版额外自动导入 `useDialog`、`useMessage`、`useNotification` 和 `useLoadingBar`。
- 公共组件、Iconify 图标组件的自动解析结果可参考 `typings/app/components.d.ts`。
- 在 script 或 TSX 中直接使用的组件、类型及未配置自动引入的 API 需要显式导入。项目 API、Store 与自定义 Hooks 也应按实际模块导入。

## 组件命名

组件命名使用 PascalCase，例如 `UserCard`、`CustomButton`。

- 公共组件通常放在 `src/components/UserCard/index.vue`，可按组件插件规则自动引入。
- 页面局部组件放在 `src/views/user/components/UserCard.vue`，该目录不会被扫描为页面路由。
- 页面通过 `definePage` 配置路由，无需为其手动维护生成的路由或类型声明。

## 代码规范

Vue 单文件组件采用 template、script、style 顺序，使用二空格缩进、单引号和无分号风格。项目使用 ESLint 和 Prettier。

```bash
pnpm type-check
pnpm lint
pnpm format
```

Husky 提交前钩子通过 `pnpm exec lint-staged` 对暂存的 TS、TSX 和 Vue 文件运行 ESLint 修复。规则位于 `package.json` 的 `lint-staged` 中。

## TypeScript 类型

- API 的请求和响应类型放在 `typings/app/api.d.ts`，使用命名空间组织 DTO、VO 等类型。
- 应用配置类型位于 `typings/app/app.d.ts`。
- Vue Router、Axios 的模块类型扩展位于 `typings/app/modue.d.ts`。
- 环境变量类型位于 `typings/common/env.d.ts`。
- 自动生成的声明文件由相关插件维护。

## 项目维护指南

各项目根目录提供 `AGENTS.md`，涵盖开发约定、自动引入、样式、构建和发布等注意事项。`.agents/skills/` 中还提供接口调用及路由菜单相关技能，便于开发工具复用项目上下文。
