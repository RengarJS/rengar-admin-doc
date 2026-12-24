# 简介

## 介绍

`rengar-admin` 是一个基于 Vue 3 + TypeScript 开发的轻量级后台管理模板，开源且免费，遵循 MIT 协议。目前提供四个独立的 UI 版本，拥有共同的路由、权限、标签页、布局等基础功能。

| UI 版本 | GitHub 仓库 | CSS 方案 |
| --- | --- | --- |
| Naive UI | [rengar-admin](https://github.com/RengarJS/rengar-admin) | UnoCSS |
| Element Plus | [rengar-admin-element](https://github.com/RengarJS/rengar-admin-element) | UnoCSS |
| Antdv Next | [rengar-admin-antv-next](https://github.com/RengarJS/rengar-admin-antv-next) | UnoCSS |
| shadcn-vue | [rengar-admin-shadcn](https://github.com/RengarJS/rengar-admin-shadcn) | Tailwind CSS 4 |

可通过[脚手架创建项目](/start/quik-start#创建项目)，一次选择多个 UI 版本，也可以同时下载 NestJS、FastAPI 或 Spring Boot 后端。组件使用、全局消息和主题的差异见 [UI 版本](/action/ui)。

## 为什么开发 rengar-admin

目前市面上的很多后台模版存在臃肿、过度封装的问题，实际开发中可能并不需要那么多功能，去改源码是一件很痛苦的事情。于是，决定自己实现一个轻量的后台模版，于是 `rengar-admin` 就诞生了。

`rengar-admin` 的初心是只提供后台模板的基本功能，如登录、权限、菜单、路由、布局、标签页、面包屑、主题切换、移动端适配等。跟业务相关的功能需自行开发。

`rengar` 一词来源于 LOL 的英雄**雷恩加尔**的英文名称，以前很喜欢玩这个英雄。

## 不适合使用 rengar-admin 的情况

- 不需要 TypeScript 的项目，目前没有纯 JS 版本计划。
- 需要内置国际化方案的项目。可以参考 [soybean-admin](https://admin-docs.soybeanjs.cn/)。
- 需要内置大量复杂业务功能的项目。rengar-admin 主打轻量、简洁，业务功能需自行扩展。

## 技术栈

- [Vue 3.5](https://cn.vuejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite 8](https://vitejs.dev/)
- [Vue Router 5](https://router.vuejs.org/)
- [Pinia](https://pinia.vuejs.org/)
- [pnpm](https://pnpm.io/zh) workspace
- [UnoCSS](https://unocss.dev/)（Naive UI、Element Plus、Antdv Next）或 [Tailwind CSS 4](https://tailwindcss.com/)（shadcn-vue）

## 特性

- 四个 UI 版本，共享基础功能和开发约定。
- Vue Router 官方文件路由，自动生成路由及类型，通过 `definePage` 声明页面元数据。
- 支持多级路由分组、动态参数、菜单高亮和路由缓存。
- 支持页面和按钮权限、菜单搜索、标签页和面包屑。
- 内置四种布局、浅色/深色/跟随系统主题、主题色、全局水印及移动端适配。
- 自定义请求封装、开发环境代理、发布后版本更新提醒。
- 支持 Docker 部署和 GitHub Actions 自动发版。

开始开发请阅读 [快速开始](/start/quik-start)，升级旧版本请阅读 [从 v2 升级至 v3](/start/migration)。
