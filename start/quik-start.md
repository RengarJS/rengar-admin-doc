# 快速开始

## 环境要求

- [Node.js](https://nodejs.org/) 22.18 或更高版本，推荐使用 24 LTS。
- [pnpm](https://pnpm.io/) 用于运行脚手架、安装前端依赖和启动项目。
- 确保终端能访问 npm 和 GitHub。

## 创建项目

在准备存放项目的目录中运行 [Rengar Admin 脚手架](https://www.npmjs.com/package/@rengarjs/create-rengar-admin)，无需全局安装。

```bash
pnpm create @rengarjs/rengar-admin@latest .
```

末尾的 `.` 表示用当前目录作为根目录。每个模板仍会生成独立的子目录。

1. 用 **↑ / ↓** 移动光标，按 **空格** 勾选或取消，可跨组多选。按 **回车** 确认。
2. 依次确认每个项目的目录名。默认使用 GitHub 仓库名，直接回车即可保留，也可以输入新名称。若目录已存在，请换一个名称。
3. 等待下载完成，终端会分别显示各项目的启动命令。

| 分组 | 可选模板 |
| --- | --- |
| 前端 | Naive UI、Element Plus、Ant Design Vue Next、Shadcn Vue |
| 后端 | NestJS、FastAPI、Spring Boot |

已有后端服务时，只需选择前端模板。各版本的组件和主题差异见 [UI 版本](/action/ui)。

例如，同时勾选 **Naive UI** 和 **FastAPI**，保留默认名称后会得到以下目录。

```text
./
├── rengar-admin/         # Naive UI 前端
└── rengar-admin-python/  # FastAPI 后端
```

如果希望脚手架再创建一层根目录，运行时省略 `.`。选择多个模板后会提示输入根目录名，默认值为 `rengar-admin`。只选一个模板时，仅询问项目名称。

```bash
pnpm create @rengarjs/rengar-admin@latest
```

::: tip
脚手架下载各仓库默认分支的源码，移除模板的 `.git`，保留 `.gitignore` 和当前目录已有的 Git 仓库。若需要完整提交历史，可从[仓库列表](/start/introduction)选择对应前端仓库自行克隆。
:::

## 安装依赖

以下命令沿用上面的 `.` 示例。若选择了其他模板或修改了目录名，请进入实际生成的前端目录。

```bash
cd rengar-admin
pnpm install
```

前端项目使用 pnpm workspace 本地包，安装时会校验包管理器。若同时下载了后端，请另开终端进入后端目录，按其中的 `README.md` 配置数据库、完成初始化并启动服务。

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
