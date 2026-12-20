import { defineConfig } from "vitepress";

const base = "/doc/";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "rengar-admin文档",
  lastUpdated: true,
  description: "rengar-admin 多 UI 版本开发文档",
  base,
  markdown: {
    lineNumbers: true,
  },
  lang: "zh-CN",
  head: [["link", { rel: "icon", href: `${base}favicon.ico` }]],
  themeConfig: {
    lastUpdated: {
      text: "最后更新时间",
    },
    editLink: {
      text: "在GitHub上编辑此页面",
      pattern: "https://github.com/RengarJS/rengar-admin-doc/blob/main/:path",
    },
    search: {
      provider: "local",
    },
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "首页", link: "/" },
      { text: "文档", link: "/start/introduction" },
      {
        text: "UI 版本",
        items: [
          { text: "Naive UI", link: "/action/naive-ui" },
          { text: "Element Plus", link: "/action/element-plus" },
          { text: "Antdv Next", link: "/action/antdv-next" },
          { text: "shadcn-vue", link: "/action/shadcn-vue" },
        ],
      },
      { text: "在线预览", link: "https://www.rengar.site" },
    ],

    sidebar: [
      {
        text: "开始",
        items: [
          { text: "简介", link: "/start/introduction" },
          { text: "快速开始", link: "/start/quik-start" },
          { text: "Monorepo", link: "/start/monorepo" },
          { text: "项目规范", link: "/start/rule" },
          { text: "同步代码", link: "/start/sync" },
          { text: "从 v2 升级至 v3", link: "/start/migration" },
          { text: "一杯咖啡", link: "/start/coffee" },
          { text: "交流群", link: "/start/chat" },
        ],
      },

      {
        text: "功能说明",
        items: [
          { text: "版本日志", link: "/action/changelog" },
          { text: "目录结构", link: "/action/directory" },
          { text: "颜色与主题", link: "/action/color" },
          { text: "图标", link: "/action/icon" },
          { text: "请求", link: "/action/request" },
          { text: "路由系统", link: "/action/router" },
          { text: "权限系统", link: "/action/auth" },
          { text: "菜单", link: "/action/menu" },
          { text: "布局", link: "/action/layout" },
          { text: "环境变量", link: "/action/env" },
          { text: "自动更新", link: "/action/update" },
          { text: "部署与发版", link: "/action/deploy" },
        ],
      },
      {
        text: "UI 组件库",
        items: [
          { text: "版本介绍", link: "/action/ui" },
          { text: "Naive UI", link: "/action/naive-ui" },
          { text: "Element Plus", link: "/action/element-plus" },
          { text: "Antdv Next", link: "/action/antdv-next" },
          { text: "shadcn-vue", link: "/action/shadcn-vue" },
        ],
      },
    ],

    socialLinks: [
      {
        icon: "github",
        ariaLabel: "github",
        link: "https://github.com/RengarJS/rengar-admin",
      },
    ],
  },
});
