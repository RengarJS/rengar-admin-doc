# 同步代码

如果你已经使用 rengar-admin 开发项目，可以将所选 UI 版本的原始仓库加入 Git 远程地址，以同步模板最新代码。

## 添加模板仓库

::: code-group

```bash [Naive UI]
git remote add template https://github.com/RengarJS/rengar-admin.git
```

```bash [Element Plus]
git remote add template https://github.com/RengarJS/rengar-admin-element.git
```

```bash [Antdv Next]
git remote add template https://github.com/RengarJS/rengar-admin-antv-next.git
```

```bash [shadcn-vue]
git remote add template https://github.com/RengarJS/rengar-admin-shadcn.git
```

:::

## 获取更新

可以合并最新的模板代码。

```bash
git pull template main
```

也可以先获取提交记录，再选择某次提交进行合并。

```bash
git fetch template
git log --oneline template/main
git cherry-pick <commit-id>
```

出现冲突时，根据业务实际情况解决冲突并继续合并。如果是 cherry-pick 冲突，可在解决后执行 `git cherry-pick --continue`。

从 v2 升级至 v3 时，路由、布局和缓存等有较大调整，请参考 [迁移指南](/start/migration)。
