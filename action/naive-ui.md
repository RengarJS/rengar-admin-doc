# Naive UI

对应仓库为 [rengar-admin](https://github.com/RengarJS/rengar-admin)，基于 [Naive UI](https://www.naiveui.com/) 和 UnoCSS。

## 组件及全局服务

项目通过 `NaiveUiResolver` 自动解析模板中的组件。`useDialog`、`useMessage`、`useNotification`、`useLoadingBar` 已配置自动导入。

`src/components/AppProvider/index.vue` 集成 `NConfigProvider` 和消息、弹窗、通知及进度条 Provider，并初始化 `window.$message`、`window.$dialog`、`window.$notification`、`window.$loadingBar`。

```ts
window.$message.success('操作成功')
window.$dialog.warning({
  title: '提示',
  content: '确认操作？',
  positiveText: '确定',
  negativeText: '取消',
})
```

## 受控和非受控

非受控模式中，组件内部维护自己的值，外部可以监听变化。

```vue
<NInput @update:value="handleUpdateValue" />
```

受控模式中，外部提供值并处理更新事件。

```vue
<NInput :value="value" @update:value="handleUpdateValue" />
```

使用 `v-model:value` 可以简化受控模式的写法。

```vue
<template>
  <NInput v-model:value="value" />
</template>

<script setup lang="ts">
const value = ref('')
</script>
```

在 Naive UI 中，如果组件 Props 有标记为受控的字段，可以参考该字段对应的更新事件使用 `v-model:xxx`。

## @update:xxx 和 on-update:xxx

如果未同时使用 `v-model:xxx`，`@update:xxx` 和事件类型的 `on-update:xxx` 都可用于监听更新。使用 `v-model:xxx` 时，建议通过 `@update:xxx` 附加监听器。

```vue
<NInput v-model:value="value" @update:value="handleUpdateValue" />
```

Vue 会将 v-model 和事件监听器合并为更新事件的多个处理函数。使用 `:on-update:value` 时可能产生属性覆盖问题。

## 结合 Naive UI 使用 JSX

例如在 `NDataTable` 的列配置中使用 JSX 自定义状态标签。

```vue
<template>
  <NDataTable :columns="columns" :data="rows" />
</template>

<script setup lang="tsx">
import { NTag, type DataTableColumns } from 'naive-ui'

interface Row {
  name: string
  status: 1 | 2
}

const rows: Row[] = [{ name: '用户', status: 1 }]

const columns: DataTableColumns<Row> = [
  {
    title: '名称',
    key: 'name',
  },
  {
    title: '状态',
    key: 'status',
    render(row) {
      return <NTag>{row.status === 1 ? '已启用' : '已禁用'}</NTag>
    },
  },
]
</script>
```

使用 JSX 时需要设置 `lang="tsx"`，并在脚本中显式导入所用组件。

## 重置表单值

`NForm` 的表单模型由业务代码维护。通常可将表单还原为初始值，再调用 `restoreValidation()` 清理校验状态。

```vue
<template>
  <NForm ref="formRef" :model="form">
    <NFormItem label="名称" path="name">
      <NInput v-model:value="form.name" />
    </NFormItem>
  </NForm>
  <NButton @click="resetForm">重置</NButton>
</template>

<script setup lang="ts">
import type { FormInst } from 'naive-ui'

const formRef = ref<FormInst | null>(null)
const form = reactive({ name: '' })

function resetForm() {
  Object.assign(form, { name: '' })
  formRef.value?.restoreValidation()
}
</script>
```

Naive UI 主题通过 `NConfigProvider` 和 `src/utils/theme.ts` 同步，详见 [颜色与主题](/action/color)。
