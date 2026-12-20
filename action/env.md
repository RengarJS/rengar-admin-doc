# 环境变量

从当前版本开始，Vite 的 `envDir` 指向项目的 `env/` 目录。

| 文件 | 用途 |
| --- | --- |
| `env/.env` | 公共环境配置及配置模板 |
| `env/.env.development` | 开发环境 |
| `env/.env.production` | 生产环境 |
| `env/.env.test` | 测试环境 |

除公共模板外，其余文件需根据自身环境创建。

## 配置项

| 变量 | 说明 |
| --- | --- |
| `VITE_APP_TITLE` | 应用标题 |
| `VITE_APP_PORT` | 开发服务器端口 |
| `VITE_API_URL` | 后端接口地址 |
| `VITE_HTTP_PROXY` | 开发服务器代理开关，`Y` 启用，`N` 关闭 |
| `VITE_BASE_URL` | Vite 和 Vue Router 的基础路径，默认 `/` |
| `VITE_APP_TOKEN_STORAGE` | token 存储位置，`sessionStorage` 或 `localStorage` |

例如开发环境中启用代理。

```dotenv
VITE_API_URL=https://api.example.com
VITE_HTTP_PROXY=Y
```

## 新增变量

需要在浏览器端访问的变量请使用 `VITE_` 前缀，在 `typings/common/env.d.ts` 的 `ImportMetaEnv` 中补充类型。通过 `import.meta.env.VITE_XXX` 获取配置。修改环境文件后需重新启动开发服务器或重新打包。

Docker 部署使用 `DEPLOY_SSH_*` 配置，详见 [部署与发版](/action/deploy)。部署凭据仅保存在本地的 `env/.env.production` 中。
