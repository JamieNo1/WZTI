# 24 Deployment Record

## 部署状态

- 状态：未成功部署
- 目标平台：Vercel
- 记录时间：2026-06-19 15:20 CST
- 线上 URL：暂无

## 本次部署前检查

| 检查项 | 结果 | 说明 |
|---|---|---|
| `npm run build` | 通过 | TypeScript 与 Vite 构建均通过。 |
| `package.json` scripts | 通过 | 已包含 `dev`、`build`、`preview`。 |
| `dist/` 产物 | 通过 | 已生成 `index.html`、`assets/`、`favicon.ico`、`favicon.svg`。 |
| `.env.example` | 通过 | 没有真实密钥，变量为空。 |
| `docs/` 和 `AGENTS.md` | 通过 | 均保留。 |
| 官方素材 | 通过 | 未使用王者荣耀官方 Logo、英雄原画、技能图标或游戏截图。 |
| 隐私采集 | 通过 | 未采集姓名、手机号、微信号、QQ 号、游戏账号、真实姓名、精确位置。 |
| 后端服务 | 通过 | 未接 Supabase、数据库或微信 JS-SDK。 |
| 部署文档 | 通过 | README 和 `docs/23_deployment_guide.md` 已包含部署说明。 |

## 未成功原因

当前本机未检测到 Vercel CLI：

```bash
command -v vercel
```

返回为空。

根据本次任务要求，Vercel CLI 不可用时不要强行安装或登录，因此本次没有继续执行 CLI 部署。

## 卡在哪一步

卡在“检查当前是否可以使用 Vercel CLI”这一步。

- Vercel CLI 不在当前 PATH 中。
- 未尝试安装 Vercel CLI。
- 未尝试登录 Vercel。
- 未创建任何线上部署。
- 未填写任何环境变量。

## 需要用户手动做什么

推荐使用 Vercel 网页导入项目：

1. 将当前项目推送到 GitHub / GitLab / Bitbucket。
2. 打开 Vercel Dashboard。
3. 选择 Import Project。
4. 选择当前 WZTI 仓库。
5. 使用以下配置：

| 配置项 | 值 |
|---|---|
| Framework Preset | Vite |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

6. Environment Variables 第一版可以不填写。
7. 点击 Deploy。
8. 部署完成后复制线上 URL。

## 部署后人工检查

部署完成后，请检查：

1. 线上首页能打开，不白屏。
2. 浏览器标题为 `WZTI 王者玩家人格测试`。
3. `/favicon.ico` 和 `/favicon.svg` 返回正常。
4. 首页显示“粉丝向娱乐测试 / 非官方”提示。
5. 能从首页进入说明页。
6. 能完整答完 20 道题。
7. 上一题能返回并保留已选答案。
8. 结果页能展示完整结果。
9. 复制分享文案可用；若权限受限，能显示手动复制提示。
10. 再测一次能回到首页。
11. 360px / 390px 手机宽度无横向滚动。
12. Console 中能看到匿名事件，但不包含个人隐私字段。
13. 页面不展示内部计分逻辑。
14. 页面不使用官方 Logo、英雄原画、技能图标或游戏截图。

## 已知限制

1. 当前统计仍是 console/no-op adapter，未接真实后端统计。
2. 当前未接 Supabase、数据库或微信 JS-SDK。
3. 当前未实现保存结果图片。
4. 当前未做登录、排行榜或全英雄系统。
5. 当前没有线上 URL，需要用户通过 Vercel 网页导入后生成。

## 下一步建议

1. 用户通过 Vercel 网页导入项目并完成部署。
2. 将线上 URL 补充到本文件。
3. 进入阶段 11：部署后真机 QA。
