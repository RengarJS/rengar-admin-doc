# 权限系统

## 登录与用户权限

`src/stores/modules/auth.ts` 中的 `roleMap` 保存后端返回的权限码。`authLoginAction` 保存 token，`authDetailAction` 将用户信息及 `codes` 写入 Store；token 的存储方式通过 `VITE_APP_TOKEN_STORAGE` 配置。

## 页面权限

文件路由已在创建路由实例时注册。`src/router/guard.ts` 在导航时校验登录状态与权限，取得用户信息后生成授权菜单、初始化标签及缓存。普通页面未登录时跳转至 `/login`，无访问权限时跳转至 `/404`。存在重定向时，守卫还会校验重定向来源的权限。

在页面或分组的 `definePage()` 中配置权限。

```ts
definePage({
  meta: {
    title: '用户管理',
    roles: 'menu0004',
  },
})
```

`roles` 可以是单个字符串，也可以是字符串数组，数组中任意一个权限码匹配即可。未配置权限码的普通页面仍需登录。公开页面可设置 `constant: true`，并按需设置 `layout: false`。

## 组件、按钮权限

### v-role

自定义指令 `v-role` 支持字符串及字符串数组，在挂载时移除无权限的元素。

```vue
<template>
  <button v-role="'user:add'">新增</button>
  <button v-role="['user:edit', 'user:admin']">编辑</button>
</template>
```

### useAuth

`src/hooks/auth.ts` 中的 `useAuth` 返回布尔值，可以直接在模板或函数中校验。若要在 script 中保存随权限变化的结果，可用计算属性。

```vue
<template>
  <button v-if="canEdit">编辑</button>
</template>

<script setup lang="ts">
import { useAuth } from '@/hooks/auth'

const canEdit = computed(() => useAuth('user:edit'))
</script>
```

后端接口仍须独立校验用户权限。
