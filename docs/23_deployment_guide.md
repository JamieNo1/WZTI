# 23 Deployment Guide

## 目标

将 WZTI 第一版 H5 MVP 部署到 Vercel 或 Netlify。

本阶段只做部署准备，不接真实后端，不接数据库，不接 Supabase，不接微信 JS-SDK，不实现登录、排行榜或保存图片。

## 部署前检查清单

| 检查项 | 标准 |
|---|---|
| 依赖安装 | `npm install` 成功 |
| 构建 | `npm run build` 成功 |
| 本地预览 | `npm run preview` 可访问 |
| 输出目录 | `dist/` |
| favicon | `/favicon.ico` 和 `/favicon.svg` 可访问 |
| 首页元信息 | `index.html` 包含 title、description、viewport、favicon |
| 内容冻结 | 不改题库、英雄映射、结果卡核心文案 |
| 合规提示 | 页面保留娱乐测试 / 非官方提示 |
| 官方素材 | 不使用官方 Logo、英雄原画、技能图标、游戏截图 |
| 隐私 | 不读取游戏账号，不采集姓名、手机号、微信号、QQ 号、真实姓名、精确位置 |

## 本地构建与预览

```bash
npm install
npm run build
npm run preview
```

如果端口冲突：

```bash
npm run preview -- --host 127.0.0.1 --port 4173
```

浏览器打开：

```text
http://127.0.0.1:4173/
```

## 部署到 Vercel

### 方式一：Vercel Web 控制台

1. 将代码推送到 GitHub / GitLab / Bitbucket。
2. 打开 Vercel Dashboard。
3. 选择 Import Project。
4. 选择当前仓库。
5. 使用以下配置：

| 配置项 | 值 |
|---|---|
| Framework Preset | Vite |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

6. 环境变量第一版可以不填。
7. 点击 Deploy。

### 方式二：Vercel CLI

本项目当前未要求实际部署。如后续使用 CLI：

```bash
npm install -g vercel
vercel
```

上线前仍需确认不提交真实密钥。

## 部署到 Netlify

### 方式一：Netlify Web 控制台

1. 将代码推送到 GitHub / GitLab / Bitbucket。
2. 打开 Netlify Dashboard。
3. 选择 Add new site。
4. 选择 Import an existing project。
5. 选择当前仓库。
6. 使用以下配置：

| 配置项 | 值 |
|---|---|
| Build Command | `npm run build` |
| Publish Directory | `dist` |

7. 环境变量第一版可以不填。
8. 点击 Deploy。

### 方式二：Netlify CLI

本项目当前未要求实际部署。如后续使用 CLI：

```bash
npm install -g netlify-cli
netlify deploy
```

正式发布前需确认部署目标和站点配置。

## 环境变量说明

示例文件：`.env.example`

当前 MVP 可以不填写：

```text
VITE_ANALYTICS_PROVIDER=
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

注意：

- 当前统计是 console/no-op adapter。
- 后续如接 Supabase 或其他真实统计服务，再填写对应变量。
- 不要提交真实密钥。
- 不要在统计 payload 中加入个人身份信息。

## 部署后检查清单

| 检查项 | 检查方式 |
|---|---|
| 首页可访问 | 打开线上首页，确认没有白屏 |
| favicon 可访问 | 打开 `/favicon.ico` 和 `/favicon.svg` |
| 页面标题正确 | 浏览器标签显示 `WZTI 王者玩家人格测试` |
| description 合规 | 不出现官方授权暗示 |
| 首页第一屏正常 | 手机宽度下标题、按钮、非官方提示可见 |
| 完整测试流程 | 首页 → 说明页 → 20 题 → 计算页 → 结果页 |
| 上一题 | 返回上一题后保留已选答案 |
| 复制分享文案 | 点击后出现成功提示；如权限受限，应出现手动复制提示 |
| 再测一次 | 点击后回到首页并清空状态 |
| 移动端无横向滚动 | iPhone / Android 常见宽度检查 |
| 结果卡适合截图 | 分享卡内容完整，不溢出 |
| 内部计分逻辑不暴露 | 用户页面不显示维度、A/B 倾向、分数 |
| 统计事件 | console 可看到匿名事件 |
| 合规 | 无官方素材，无账号读取，无隐私采集 |

## 如何验证移动端体验

建议至少检查：

- iPhone 390px 宽度
- Android 360px 宽度
- 微信内置浏览器，如果后续有条件
- Safari / Chrome 移动端

重点看：

- 不横向滚动
- 长题目不溢出
- A/B 选项点击区域足够大
- 底部按钮没有被遮挡
- 结果页长文案正常换行
- 分享卡截图完整

## 如何验证完整测试流程

1. 打开首页。
2. 点击“开始匹配我的峡谷人格”。
3. 点击“开始答题”。
4. 连续作答到 Q3。
5. 点击“上一题”，确认回到 Q2。
6. 修改 Q2 答案。
7. 继续答完 Q20。
8. 确认进入计算页。
9. 确认进入结果页。
10. 点击“复制分享文案”。
11. 点击“再测一次”。
12. 确认回到首页。

## 如何验证复制分享文案

正常路径：

1. 进入结果页。
2. 点击“复制分享文案”。
3. 看到“已复制，可以发给队友了”。
4. 粘贴内容，确认是当前结果的分享文案。

权限受限路径：

1. 在不允许剪贴板写入的浏览器环境中点击复制。
2. 页面应显示“复制失败，可以手动长按复制”。
3. 页面不应白屏。

## 如何检查 console 事件

打开浏览器控制台，完整走一遍流程。

应看到：

- `page_view`
- `start_test`
- `answer_question`
- `complete_test`
- `view_result`
- `copy_share_text`
- `restart_test`

检查点：

- `answer_question` 完整流程应为 20 次。
- `complete_test` 不应重复触发。
- `view_result` 不应异常重复触发。
- `sessionId` 是匿名字符串，不包含个人身份信息。
- payload 不包含姓名、手机号、微信号、QQ 号、游戏账号、真实姓名、精确位置。

## 如何确认没有暴露内部计分逻辑

用户页面中不应出现：

- 测量维度
- A 对应
- B 对应
- E/I、S/N、T/F、J/P 分数
- 内部计分规则
- MBTI-英雄映射表

题目页只展示：

- 题号
- 题目
- A 选项
- B 选项

结果页只展示用户结果和分享文案。

## 如何确认没有使用官方素材

检查：

- `public/`
- `src/assets/`
- `src/components/`
- `src/index.css`
- `index.html`

不应出现：

- 王者荣耀官方 Logo
- 英雄原画
- 技能图标
- 游戏截图
- 官方授权口吻

当前 favicon 是原创抽象 W 图形，不使用官方素材。

## 后续接真实统计服务的注意事项

第一版暂时不接真实统计服务。

如果后续接入 Supabase、Vercel Analytics 或 Umami：

1. 只记录匿名事件。
2. 不记录姓名、手机号、微信号、QQ 号、游戏账号、真实姓名、精确位置。
3. 不记录用户输入的私人信息。
4. 不把完整答题明细和个人身份绑定。
5. 前端统计失败不能阻塞答题流程。
6. 保留 console/no-op fallback。
7. 更新 `.env.example` 和 README。
8. 上线前重新做隐私与合规检查。

## 当前建议

当前项目已具备部署准备条件。

正式部署前建议人工检查：

1. README 和部署指南是否符合预期。
2. favicon 视觉是否可接受。
3. 首页和分享卡是否保留非官方提示。
4. 是否确认本次只部署 MVP，不接真实后端。
5. 是否选择 Vercel 或 Netlify 作为首发平台。
