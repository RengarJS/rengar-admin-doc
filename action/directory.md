# 目录结构

以下以使用 UnoCSS 的版本为例，展示核心目录和文件。

```text
├── .agents/                      # 项目技能
├── .github/
│   ├── release-notes/            # 版本发布说明
│   └── workflows/                # GitHub Actions 工作流
├── .husky/                       # 提交校验
├── .vscode/                      # 编辑器推荐配置
├── AGENTS.md                     # 项目维护指南
├── build/
│   ├── plugins/                  # 路由、布局、自动导入等 Vite 插件
│   └── proxy/                    # 开发环境代理
├── deploy/                       # Dockerfile、Nginx 配置和部署脚本
├── env/
│   ├── .env                      # 通用配置模板
│   ├── .env.development           # 本地创建，开发环境
│   ├── .env.production            # 本地创建，生产环境
│   └── .env.test                  # 本地创建，测试环境
├── packages/                     # workspace 子包
│   ├── axios/
│   ├── color/
│   ├── rengar-admin-layout/
│   ├── unocss/
│   ├── vite-plugin-version/
│   └── vite-plugin-vue-inject-name/
├── public/                       # 公共静态资源
├── src/
│   ├── api/                       # 接口和请求封装
│   ├── assets/                    # 样式与 SVG
│   ├── components/                # 公共组件和 AppProvider
│   ├── config/                    # 默认用户配置等
│   ├── hooks/                     # 权限、导航、版本更新等
│   ├── layouts/
│   │   ├── default.vue             # 默认路由布局
│   │   ├── components/             # 布局组件
│   │   └── strategies/             # 四种布局策略
│   ├── plugins/                   # 自定义指令等
│   ├── router/
│   │   ├── config.ts               # 扩展路由配置
│   │   ├── guard.ts                # 导航守卫
│   │   ├── index.ts                # 路由实例及自动布局
│   │   ├── route-tree.ts           # 业务路由树
│   │   └── utils.ts                # 路径、页面记录等工具
│   ├── stores/                    # 应用、权限、菜单、标签、缓存
│   ├── utils/                     # 通用工具
│   ├── views/                     # 文件路由页面
│   │   ├── index/                  # 首页（/）
│   │   ├── login/
│   │   ├── 404/
│   │   ├── docs/
│   │   ├── example/
│   │   └── setting/
│   ├── App.vue
│   └── main.ts
├── typings/
│   ├── app/                       # 应用类型及插件生成的声明
│   │   └── typed-router.d.ts      # 自动生成的类型化路由
│   ├── common/                    # 环境变量及通用类型
│   └── node/
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── eslint.config.ts
├── prettier.config.js
├── tsconfig.json
├── uno.config.ts
└── vite.config.ts
```

## shadcn-vue 版的差异

shadcn-vue 版使用 Tailwind CSS 4，包含 `components.json`、`src/components/ui/` 和 `src/lib/utils.ts`，样式入口为 `src/assets/styles/main.css`。该版本没有 `uno.config.ts` 和 `packages/unocss/`。
