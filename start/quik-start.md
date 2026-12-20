# 快速开始

## 环境要求

- [Node.js](https://nodejs.org/) 建议使用 24 LTS（项目使用 Vite 8 和 Node 24 类型配置）。
- [pnpm](https://pnpm.io/) 用于安装 workspace 依赖及运行项目命令。
- [Git](https://git-scm.com/)

## 创建项目

四个 UI 版本分别维护在独立的 GitHub 仓库，请根据项目需求选择其中一个克隆。

::: code-group

```bash [Naive UI]
git clone https://github.com/RengarJS/rengar-admin.git your-project-name
```

```bash [Element Plus]
git clone https://github.com/RengarJS/rengar-admin-element.git your-project-name
```

```bash [Antdv Next]
git clone https://github.com/RengarJS/rengar-admin-antv-next.git your-project-name
```

```bash [shadcn-vue]
git clone https://github.com/RengarJS/rengar-admin-shadcn.git your-project-name
```

:::

也可以使用 SSH 地址，例如 `git@github.com:RengarJS/rengar-admin.git`，或者在对应仓库下载 ZIP。各版本组件使用方式见 [UI 版本](/action/ui)。

## 安装依赖

```bash
cd your-project-name
pnpm install
```

项目使用 pnpm workspace 本地包，安装时会校验包管理器。

## 配置环境

各环境的配置文件都位于 `env/` 目录。参考 `env/.env`，新建 `env/.env.development`，最少配置自己的后端地址。

```dotenv
VITE_API_URL=https://api.example.com
VITE_HTTP_PROXY=N
```

更多配置及代理开关见 [环境变量](/action/env) 和 [请求](/action/request)。

## 启动项目

```bash
pnpm dev
```

默认端口为 7788，具体地址以终端输出为准。登录需要可访问的后端接口。

## 常用命令

| 命令 | 用途 |
| --- | --- |
| `pnpm dev` | 启动开发服务器 |
| `pnpm dev:prod` | 使用 production 模式启动开发服务器 |
| `pnpm build` | 构建生产环境，产物在 `dist/` |
| `pnpm build:test` | 构建测试环境 |
| `pnpm preview` | 本地预览构建产物 |
| `pnpm type-check` | Vue / TypeScript 类型检查 |
| `pnpm lint` | ESLint 检查并修复 |
| `pnpm format` | Prettier 格式化 |
| `pnpm run deploy` | 部署生产环境并发布版本（见 [部署与发版](/action/deploy)） |

## VSCode 扩展

使用 VSCode 打开项目时，会提示安装推荐扩展。

- [Vue Official](https://marketplace.visualstudio.com/items?itemName=Vue.volar)
- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)
- [UnoCSS](https://marketplace.visualstudio.com/items?itemName=antfu.unocss)（UnoCSS 版本）
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)（shadcn-vue 版）
- [Iconify IntelliSense](https://marketplace.visualstudio.com/items?itemName=antfu.iconify)
- [EditorConfig](https://marketplace.visualstudio.com/items?itemName=EditorConfig.EditorConfig)

## 最佳实践

1. 修改 `env/.env.development` 的 `VITE_API_URL` 为自己的后端 API。
2. 根据后端约定修改 `src/api/request.ts` 的请求拦截器和响应拦截器。
3. 修改 `src/api/common/auth.ts`、`src/views/login/index.vue` 及 `src/stores/modules/auth.ts` 的登录、退出接口和参数。
4. 打通 `authDetailAction`，从后端获取用户信息及权限码数组 `codes`，写入 `roleMap`。

```ts
async function authDetailAction() {
  const [err, data] = await to(authDetailApi())
  if (err) return Promise.reject(err)
  user.value.id = data.id
  user.value.username = data.username
  data.codes.forEach((item) => {
    roleMap.set(item, item)
  })
  return true
}
```

5. 替换 `public/favicon.ico`、`src/assets/svg-icons/logo.svg`。
6. 根据业务保留或调整系统设置下的菜单、用户、角色和权限页面。
7. 在 `src/views` 中创建业务页面，使用 `definePage` 配置标题、权限及菜单等信息。详细规则见 [路由系统](/action/router)。

参考 [请求](/action/request) 中的后端接口及请求处理说明。
