# 01 Project Brief

## 来源

本文件整理自 `docs/source/wzti_v0方案.md` 和项目规则 `AGENTS.md`。

## 项目名称

WZTI 王者玩家人格测试

## 项目定位

WZTI 是一个王者荣耀玩家娱乐人格测试 H5。

用户完成 20 道有王者荣耀真实玩家梗和场景感的测试题后，系统根据 MBTI 四个维度计算结果，并输出：

【MBTI 类型】 - 【王者荣耀英雄】

例如：ENFP - 公孙离。

## 产品不是

- 产品不是严肃心理测评。
- 产品不是普通 MBTI 换皮。
- 产品不是职业比赛战术问卷。

## 产品应该是

产品应该有王者荣耀玩家专属语感、峡谷梗、队友吐槽、破防现场、五排社交传播感。

用户看到题目时要觉得：

- “这不就是我？”
- “这题我朋友一定会这么选。”
- “这结果可以发给队友看看。”

## 交付物分层

源文件将交付物分成三层：

| 层级 | 内容 | 目的 |
| --- | --- | --- |
| 第一层 | 16 型与英雄映射 | 保证结果好懂 |
| 第二层 | 20 道题库草案 | 保证题目有梗 |
| 第三层 | 结果卡模板 | 保证分享层成立 |

## 源文件建议文档

| 建议文件名 | 内容 | 备注 |
| --- | --- | --- |
| docs/04_mbti_hero_mapping.md | 16 型映射表 | 可直接扩为最终 titles.ts / results.json 数据源 |
| docs/05_question_bank.md | 20 题题库草案表 | 可直接做纸面测试或 Figma 原型 |
| docs/06_result_cards.md | 16 个结果卡模板 | 可直接交给文案与设计 |
| docs/07_validation_plan.md | 小样本验证计划 | 用于 20 人测试 |
| docs/08_research_sources.md | 调研来源优先级与关键词 | 给 Codex 的联网抓取任务清单 |
| docs/09_risk_compliance.md | 风险与合规清单 | 开发前必须确认 |

## 当前文档体系

本次建立的项目文档体系调整为：

| 文件 | 作用 |
| --- | --- |
| docs/00_idea.md | 项目想法与核心判断 |
| docs/01_project_brief.md | 项目简报与边界 |
| docs/02_wzti_model.md | WZTI 模型与计分原则 |
| docs/03_mbti_hero_mapping.md | MBTI 16 型与英雄映射 |
| docs/04_question_bank.md | 20 道题库 |
| docs/05_result_system.md | 结果页与结果卡系统 |
| docs/06_mvp_validation.md | MVP 验证计划 |
| docs/07_growth_plan.md | 增长与传播目标 |
| docs/08_prd.md | PRD 框架 |
| docs/09_launch_plan.md | 上线准备计划 |
| docs/10_risk_and_compliance.md | 风险与合规 |

## 当前禁止事项

- 不要写代码
- 不要创建前端项目
- 不要进入技术实现
- 不要接数据库
- 不要做登录
- 不要做排行榜
- 不要擅自修改 MBTI 与英雄映射
- 不要擅自重写 20 道题
- 不要直接使用王者荣耀官方 Logo、英雄原画、技能图标、游戏截图作为正式素材

