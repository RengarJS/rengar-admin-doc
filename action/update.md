# 自动更新

rengar-admin 内置部署后提醒用户刷新页面的功能。

- 每次构建时，`packages/vite-plugin-version` 根据构建时间生成版本文件 `version.json`，写入构建目录（通常是 `dist/`）。
- `src/App.vue` 在生产构建中加载 `src/hooks/update.tsx` 的 `useUpdateChecker`，默认每 5 分钟请求一次 `version.json`，并比较版本信息。
- 检测到版本变化后，使用对应 UI 库的消息或通知提示用户刷新。

版本文件中的版本来源为构建时间戳，因此即使 `package.json` 的版本相同，重新构建也会产生新的更新标识。部署时应连同其他构建产物一起更新该文件。

如果无需此功能，可移除 `src/App.vue` 中加载 `useUpdateChecker` 的逻辑。
