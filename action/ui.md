# UI 版本

rengar-admin 提供四个独立的后台管理模板。各版本共用文件路由、鉴权、标签、菜单、请求等基础机制，页面组件和 UI 服务依赖所选的组件库。

## 选择版本

| 版本 | 仓库 | 组件与样式 |
| --- | --- | --- |
| Naive UI | [rengar-admin](https://github.com/RengarJS/rengar-admin) | `NButton`、`NForm` 等，UnoCSS |
| Element Plus | [rengar-admin-element](https://github.com/RengarJS/rengar-admin-element) | `ElButton`、`ElForm` 等，UnoCSS |
| Antdv Next | [rengar-admin-antv-next](https://github.com/RengarJS/rengar-admin-antv-next) | `AButton`、`AForm` 等，UnoCSS |
| shadcn-vue | [rengar-admin-shadcn](https://github.com/RengarJS/rengar-admin-shadcn) | 本地 UI 组件、Reka UI，Tailwind CSS 4 |

各版本的样式、组件和全局服务请参考对应说明。Vue、Pinia 和 Vue Router API 的自动导入见 [项目规范](/start/rule)。

## 全局消息与反馈

各版本都提供 `window.$message`（如 `window.$message.success('操作成功')`）和 `window.$loadingBar`。确认框、通知的接口存在差异，实际类型以 `typings/app/global.d.ts` 为准。

| 版本 | 消息 | 确认框 | 通知 |
| --- | --- | --- | --- |
| Naive UI | `$message` | `$dialog.warning()` | `$notification` |
| Element Plus | `$message` | `$dialog.confirm()` | `$notification` |
| Antdv Next | `$message` | `$modal.confirm()` | `$notification` |
| shadcn-vue | `$message`（vue-sonner） | `$dialog.warning()` | 使用 toast |

## 版本使用说明

- [Naive UI](/action/naive-ui)
- [Element Plus](/action/element-plus)
- [Antdv Next](/action/antdv-next)
- [shadcn-vue](/action/shadcn-vue)

项目的主题色、深色模式和共享布局组件说明见 [颜色与主题](/action/color) 和 [布局](/action/layout)。
