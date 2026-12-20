# Changelog

## v3.0.0 之后的更新（当前开发版本）

- 提供 [Naive UI](/action/naive-ui)、[Element Plus](/action/element-plus)、[Antdv Next](/action/antdv-next) 和 [shadcn-vue](/action/shadcn-vue) 四种独立版本。
- 新增共享布局包 `@rengar-admin/layout`，四个版本复用布局基础组件并各自适配主题。
- 优化菜单、浮动子菜单、侧边栏及布局切换动画，修复顶部布局的折叠按钮显示问题。
- 统一使用 pnpm 作为项目工具，安装时校验包管理器。

## [3.0.0] - 2026-12-18

### 路由、菜单与缓存

- 接入 Vue Router 官方文件路由与类型化路由，通过 `definePage` 配置页面元数据。
- 重构业务路由树、布局接入和守卫；支持纯路由分组、重定向和动态参数。
- 改进菜单生成、权限过滤、菜单搜索、面包屑、菜单高亮和标签页管理。
- 更新 Vue 组件名称自动注入方案及 KeepAlive 缓存，移除旧自定义路由插件。

### 界面与布局

- 调整四种布局策略与相关组件，引入文件布局插件。
- 新增欢迎信息、待办事项及数据展示等首页示例。

### 部署与维护

- 增加 Docker 部署支持、健康检查与失败回滚。
- 整理环境变量、部署脚本及 GitHub Actions 发布流程。
- 更新 Vite、Vue Router、Vue 等依赖，增加项目维护指南和技能文档。

升级步骤见 [从 v2 升级至 v3](/start/migration)。

## [2.5.4] - 2026-12-18

- 新增 GitHub Actions 自动发布版本工作流并增强部署脚本、更新日志生成。
- 将发布脚本命令更改为 `deploy`，调整环境变量文件路径与规范。

## [2.5.3] - 2026-12-17

- 增加前端部署工作流，优化标签动画、菜单选中逻辑及样式。
- 调整依赖及 pnpm 配置。

## [2.5.2] - 2026-04-10

- 修复代理问题，增加本地 SVG 图标 safelist 生成工具。

## [2.5.1] - 2026-04-03

- 修复本地打包 Iconify 图标问题。

## [2.5.0] - 2026-04-02

### ✨ Features

- 新增路由自定义配置，位于`src/router/config.ts`
- 新增iconify图标自动引入
- 新增iconify本地渲染，支持离线使用
- 系统图标采用本地打包形式，不依赖外网

## [2.4.1] - 2026-03-20

### 🐛 Bug Fixes

- 修复布局问题

## [2.4.0] - 2026-03-20

### ✨ Features

- 添加`左侧双菜单`布局

### 🐛 Bug Fixes

- 修复`tsconfig.app.json`lib错误问题

## [2.1.0] - 2026-01-05

### ✨ Features

- 路由插件生成[类型化路由](https://router.vuejs.org/zh/guide/advanced/typed-routes.html)，路由导航的时候有类型提示

### 🐛 Bug Fixes

- 修复`pnpm type-check`类型报错问题

### ⚠️ BREAKING CHANGES

- 现在使用useRoute()获取路由参数params的时候需要明确加上泛型，例如：`useRoute<'home'>().params`，ts会自动校验参数是否存在

## 2.0.1

### ✨ Features

- 新增搜索功能
- 新增全局水印功能
- 新增色弱模式、灰色模式

## 2.0.0

### ✨ Features

- 路由 meta 新增`multipleTab`、`showBack`参数
- 后端 api 由原来的`apifox`mock 改为真实线上接口，[后端项目](https://github.com/RengarJS/rengar-admin-python)
- 新增 vite proxy 代理功能
- 新增多种路由动画

### 🐛 Bug Fixes

- 优化暗黑模式切换闪屏
- 修复菜单折叠问题
- axios 请求代码重构，修复 token 失效不能取消 api 的问题
- 修复登录成功后无法跳转到之前的页面

## 1.4.0

### 🐛 Bug Fixes

- 修复eslint在使用`unocss`的文件中报错的问题，该问题产生的原因是`unocss`各个依赖的版本不一致的问题。
