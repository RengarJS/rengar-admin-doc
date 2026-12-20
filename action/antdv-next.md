# Antdv Next

对应仓库为 [rengar-admin-antv-next](https://github.com/RengarJS/rengar-admin-antv-next)，基于 [Antdv Next](https://www.antdv-next.cn/index-cn)（依赖包 `antdv-next`）和 UnoCSS。

## 组件使用

`build/plugins/auto-import.ts` 使用 `AntdvNextResolver` 自动解析组件。模板可直接使用 `AButton`、`AInput`、`AForm` 等组件，脚本和 TSX 中直接使用的组件及类型按需从 `antdv-next` 导入。

```vue
<template>
  <AInput v-model:value="keyword" placeholder="请输入关键词" />
  <AButton type="primary" @click="submit">查询</AButton>
</template>

<script setup lang="ts">
const keyword = ref('')

function submit() {
  window.$message.success('查询成功')
}
</script>
```

## 全局服务

`src/components/AppProvider/index.vue` 在 `AApp` 内通过 `App.useApp()` 初始化 `window.$message`、`window.$modal` 和 `window.$notification`，同时提供自定义路由进度条。

```ts
window.$modal.confirm({
  title: '确认删除？',
  content: '删除后无法恢复',
  async onOk() {
    // 在此 await 实际删除请求
  },
})
```

## 主题

`AConfigProvider` 根据 App Store 的主题选择 `theme.defaultAlgorithm` 或 `theme.darkAlgorithm`，并将 `userConfig.primaryColor` 传给 `token.colorPrimary`。共享布局的 CSS 变量映射位于 `src/assets/styles/layout-theme.css`。
