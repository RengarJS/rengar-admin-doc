# 部署与发版

## 静态部署

在 `env/.env.production` 中配置生产环境的 `VITE_API_URL`、`VITE_BASE_URL` 等变量，执行构建。

```bash
pnpm build
```

将 `dist/` 中的文件发布到静态服务器。项目使用 `createWebHistory`，Web 服务器需要将前端路由的请求回退到 `index.html`。默认 Nginx 配置见 `deploy/nginx.conf`。

## Docker 部署

各版本提供 `deploy/deploy.mjs`、`deploy/deploy.sh`、`Dockerfile` 和 `nginx.conf`，支持本地构建前端和镜像，再通过 SSH 部署到服务器。

本地需安装 Node.js、pnpm、Git、Bash、Docker（含 buildx）、SSH 客户端和 gzip，并具有 GitHub 仓库推送权限。服务器需安装 Docker、Bash 和 gzip。

在本地的 `env/.env.production` 中填写生产环境和 SSH 配置。

```dotenv
VITE_API_URL=https://api.example.com
VITE_BASE_URL=/

DEPLOY_SSH_HOST=your-server-ip
DEPLOY_SSH_USER=your-ssh-username
DEPLOY_SSH_PORT=22
DEPLOY_SSH_PASSWORD=your-ssh-password
```

`env/.env.production` 被 Git 忽略。请勿提交真实凭据。

## 执行发版

确保工作区干净、当前分支与 GitHub 远程仓库已配置，并且待发布的版本标签尚不存在，然后在项目根目录执行

```bash
pnpm run deploy
```

1. 选择补丁、次版本或主版本。
2. 脚本根据上一个版本标签以来的提交生成 Release Notes，输入 `y` 确认、`e` 用 Vim 编辑，或 `n` 取消。
3. 本地构建前端和 `linux/amd64` 镜像，将镜像压缩传输到服务器并更新容器。
4. 容器健康检查通过后，将版本号及 `.github/release-notes/vX.Y.Z.md` 提交到 Git，创建版本标签并原子推送分支和标签。
5. `.github/workflows/release.yml` 在标签推送后用已提交的更新日志创建 GitHub Release。

模板中的 Docker 脚本默认使用容器名 `rengar-admin-web`、主机端口 `8080`（映射容器端口 80）。如需在同一台服务器部署多个版本，应为各版本配置独立的容器名、镜像名和宿主机端口。

部署失败时脚本会尝试恢复旧容器和本地版本；若部署已成功但 Git 推送失败，按终端提示检查 Git 状态及保留的更新日志。GitHub Actions 的 Release 创建结果可在仓库 Actions 中查看。

::: warning
`pnpm run deploy` 会更新生产环境并推送 Git 分支和版本标签。仅需要本地构建时执行 `pnpm build`。
:::
