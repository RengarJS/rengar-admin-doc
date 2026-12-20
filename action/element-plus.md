# Element Plus

对应仓库为 [rengar-admin-element](https://github.com/RengarJS/rengar-admin-element)，基于 [Element Plus](https://element-plus.org/zh-CN/) 和 UnoCSS。

## 组件使用

`build/plugins/auto-import.ts` 使用 `ElementPlusResolver({ importStyle: false })` 解析组件，入口 `src/main.ts` 已引入组件库全量样式及暗色变量。模板中的组件通常无需手动导入，脚本中的 API 和类型按需从 `element-plus` 导入。

```vue
<template>
  <ElInput v-model="keyword" placeholder="请输入关键词" />
  <ElButton type="primary" @click="submit">查询</ElButton>
</template>

<script setup lang="ts">
const keyword = ref('')

function submit() {
  window.$message.success('查询成功')
}
</script>
```

## 全局服务

`src/utils/ui.ts` 初始化 `window.$message`（ElMessage）、`window.$dialog`（ElMessageBox）、`window.$notification`（ElNotification）及路由进度条。

```ts
async function confirmDelete() {
  try {
    await window.$dialog.confirm('确定删除该记录吗？', '提示', {
      type: 'warning',
    })
  } catch {
    return
  }
  // 执行删除请求
}
```

对于异步确认操作，也可使用该文件提供的 `confirmAction(message, action)`，它会处理按钮 loading 并等待回调完成。

## 主题

`src/components/AppProvider/index.vue` 使用 `ElConfigProvider` 设置简体中文。暗色主题使用根元素上的 `dark` 类，主色在 `src/utils/theme.ts` 中同步至 `--el-color-primary` 等变量。共享布局映射见 `src/assets/styles/layout-theme.css`。
