# WZTI 王者玩家人格测试

WZTI 是一个王者荣耀玩家娱乐人格测试 H5。用户完成 20 道峡谷场景选择题后，会得到一个「MBTI 类型 - 王者英雄」结果，并可以复制分享文案或截图分享结果卡。

本项目是粉丝向娱乐测试，不代表官方，不使用王者荣耀官方 Logo、英雄原画、技能图标或游戏截图。

## 当前阶段

第一版 H5 MVP 开发阶段：阶段 9，部署准备。

已完成：

- 阶段 1：Vite + React + TypeScript + Tailwind CSS 项目骨架
- 阶段 2：题库、MBTI-英雄映射、结果卡数据迁移
- 阶段 3：WZTI 计分逻辑
- 阶段 4：完整答题流程
- 阶段 5：结果页和分享卡优化
- 阶段 6：整体视觉和移动端体验优化
- 阶段 7：匿名事件统计 adapter
- 阶段 8：MVP QA、构建和修复
- 阶段 9：Vercel / Netlify 部署准备

当前仍未实现：

- 保存结果图片
- 微信 JS-SDK 分享
- 真实后端统计
- 数据库
- 登录
- 排行榜

## 技术栈

- Vite
- React
- TypeScript
- Tailwind CSS

第一版使用前端静态数据完成 MVP 闭环，不接复杂后端。

## 本地启动

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

构建产物输出到 `dist/`。

## 本地预览

```bash
npm run preview
```

如果默认端口被占用，可以指定端口：

```bash
npm run preview -- --host 127.0.0.1 --port 4173
```

## 项目目录说明

```text
src/
├── App.tsx
├── main.tsx
├── index.css
├── types/
│   └── wzti.ts
├── data/
│   ├── questions.ts
│   ├── heroMapping.ts
│   └── results.ts
├── utils/
│   ├── calculateResult.ts
│   ├── validateData.ts
│   └── analytics.ts
├── components/
│   ├── StartPage.tsx
│   ├── IntroPage.tsx
│   ├── QuestionPage.tsx
│   ├── ProgressBar.tsx
│   ├── OptionButton.tsx
│   ├── CalculatingPage.tsx
│   ├── ResultPage.tsx
│   ├── ShareCard.tsx
│   ├── PrimaryButton.tsx
│   └── MobileContainer.tsx
└── assets/

public/
├── favicon.ico
└── favicon.svg
```

## 内容来源

第一版开发必须忠实迁移以下文档内容：

- 题库来源：`docs/04_question_bank.md`
- 英雄映射来源：`docs/03_mbti_hero_mapping.md`
- 结果文案来源：`docs/05_result_system.md`

前端数据文件：

- 题库数据：`src/data/questions.ts`
- 英雄映射：`src/data/heroMapping.ts`
- 结果文案：`src/data/results.ts`

开发时不得擅自改写 20 道题、16 型英雄映射或 16 个结果卡核心文案。如发现内容问题，先标注“待讨论”，不要在代码中顺手修改。

## 如何修改题库

1. 先修改 `docs/04_question_bank.md`。
2. 确认题目总数仍为 20 道。
3. 确认 EI / SN / TF / JP 四个维度仍各 5 道，除非产品侧明确调整。
4. 再同步更新 `src/data/questions.ts`。
5. 运行 `npm run build`，并重新做完整答题流程 QA。

不要直接只改 `src/data/questions.ts`，否则文档和代码数据会不一致。

## 如何修改 MBTI-英雄映射

1. 先修改 `docs/03_mbti_hero_mapping.md`。
2. 确认 16 个 MBTI 类型全部覆盖。
3. 确认每个 MBTI 类型只出现一次。
4. 再同步更新 `src/data/heroMapping.ts`。
5. 确认 `src/data/results.ts` 中对应英雄一致。
6. 运行 `npm run build`，并检查 16 型结果是否都能生成。

## 如何修改结果文案

1. 先修改 `docs/05_result_system.md`。
2. 确认每个结果卡仍包含：
   - MBTI 类型
   - 对应英雄
   - 峡谷人格称号
   - 核心关键词
   - 你在峡谷里的样子
   - 高光时刻
   - 隐藏短板
   - 适合队友
   - 最怕队友
   - 分享文案
3. 再同步更新 `src/data/results.ts`。
4. 运行 `npm run build`，并检查结果页和分享卡。

## 匿名统计说明

统计入口：`src/utils/analytics.ts`

当前统计方式：

- 默认输出到 console
- 不接真实后端
- 不接 Supabase
- 不接微信 JS-SDK
- 使用匿名 `sessionId` 串联本次测试流程

已埋点事件：

- `page_view`
- `start_test`
- `answer_question`
- `complete_test`
- `view_result`
- `copy_share_text`
- `restart_test`

当前不会采集：

- 姓名
- 手机号
- 微信号
- QQ 号
- 游戏账号
- 真实姓名
- 精确位置

后续如接入真实统计服务，可以考虑 Supabase、Vercel Analytics 或 Umami。接入前必须确认不采集个人隐私。

## 环境变量

示例文件：`.env.example`

当前 MVP 可以不填写任何环境变量。后续接入真实统计服务时，再按实际需要配置。

不要提交真实密钥。

## 合规提醒

- 本项目是粉丝向娱乐测试，不代表官方。
- 不使用王者荣耀官方 Logo、英雄原画、技能图标或游戏截图作为正式素材。
- 不读取用户游戏账号。
- 不采集手机号、微信号、QQ 号、真实姓名、游戏账号、精确位置等个人隐私。
- 正式上线前，页面文案和分享卡必须保留非官方 / 娱乐测试提示。

## 部署说明

详细部署说明见：

- `docs/23_deployment_guide.md`

### Vercel 建议配置

- Framework Preset：Vite
- Build Command：`npm run build`
- Output Directory：`dist`
- Install Command：`npm install`

### Netlify 建议配置

- Build Command：`npm run build`
- Publish Directory：`dist`
- Node 版本：建议使用当前项目兼容的 LTS / 稳定版本

## QA 状态

阶段 8 QA 报告：

- `docs/22_mvp_qa_report.md`

已通过：

- 完整用户流程 QA
- 数据 QA
- 360px / 390px 移动端 QA
- 统计事件 QA
- 合规 QA
- `npm run build`

## 后续计划

1. 正式部署到 Vercel 或 Netlify。
2. 部署后用真实手机复查首页、答题、结果、复制分享文案和截图体验。
3. 进行小范围种子用户测试。
4. 根据数据决定是否接入真实匿名统计服务。
5. 根据测试反馈优化题目和结果页内容。
