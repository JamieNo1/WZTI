# 10 Risk And Compliance

## 来源

本文件整理自 `docs/source/wzti_v0方案.md` 的“风险与合规清单”和参考来源列表。

## 合规定位

从合规上看，WZTI 最安全的定位是“非官方、粉丝向、娱乐测试”。

腾讯游戏服务协议明确要求用户不得侵犯腾讯游戏知识产权；腾讯知识产权平台也明确要求传播内容应有合法来源；围绕《王者荣耀》名称、画面和素材，公开又确有商标在先权益保护及著作权侵权判例。

因此，第一版应默认“只借英雄名与公共认知，不借官方视觉资产”，并且在文案里明确写清“娱乐向，不代表官方，不代表真实人格，不收集账号信息”。[7]

## 风险与合规清单

| 风险类型 | 具体风险 | 严重度 | 缓解建议 |
| --- | --- | --- | --- |
| 版权 | 直接使用英雄原画、UI 图标、技能图示、游戏截图、整段录像做首页或结果卡 | 高 | 第一版全部改为：英雄名 + 原创剪影/原创图形 + 自制结果卡样式；内部测试可用低保真占位，不上线官方资产。[30] |
| 商标/官方误导 | 页面标题、封面、传播文案让人误以为是腾讯官方活动 | 高 | 禁用王者荣耀官方 Logo；标题建议写“WZTI 峡谷玩家人格测试（粉丝向娱乐测试）”；落地页加“非官方”提示。[31] |
| 冒犯性 | 结果把某些英雄、位置或玩家群体写成“菜”“废”“混子”等 | 高 | 只允许“轻度自嘲”，不允许职业羞辱、性别羞辱、段位羞辱；特别慎用瑶、辅助、女英雄相关老梗。 |
| 误导性 | 把 продукта 说成“精准测出真实 MBTI”或“看穿你的性格” | 中高 | 明确写“娱乐向峡谷风格测试”；不要暗示心理学准确性。[32] |
| 数据/隐私 | 为了“更准”收集微信号、QQ、游戏账号、战绩链接 | 高 | 第一版匿名测试即可；只记录题目选择、完成时间、结果类型；不要求账号登录。腾讯隐私指引与健康系统信息都说明游戏身份相关信息是敏感事项。[33] |
| 未成年人 | 项目天然会触达未成年玩家，若引导过度留资、付费或诱导分享，风险上升 | 中高 | 不接商业付费，不要求实名认证，不设置沉迷式循环奖励；保持轻量。[34] |
| 平台舆情 | 题目如果过于攻击性，评论区会迅速滑向“职业互骂”“英雄鄙视链” | 中 | 题干优先吐槽“情境”，少骂“人”；结果卡多写“你容易怎样”，少写“你就是怎样的垃圾队友”。 |
| 结果失真 | 大量玩家反馈“英雄不对”“我明明更像另一个” | 中 | 允许结果卡下方加一句“你更像哪个英雄？欢迎二刷/投票”；第二版据投票修正映射。 |
| 梗过时 | 某些平台热梗生命周期很短，过分依赖当下流行语会迅速过时 | 中 | 题目重“长期共性冲突”，热梗只做点缀，不做主骨架。 |
| 传播受限 | 小红书/抖音评论抓取和公开可见性不稳定 | 中 | 官方/攻略站做基础依据，社区热评做补充；被反爬平台由 Codex 做人工摘录而非完全自动化。 |

## 正式素材原则

项目可以作为粉丝向娱乐测试进行产品设计，但正式上线时不能造成官方授权误解。

正式视觉素材应优先使用原创设计、抽象化角色卡、自制图标和非官方素材。

## 源文件参考来源总表

[1] [29] 王者荣耀官网-腾讯游戏

https://pvp.qq.com/?utm_source=chatgpt.com

[2] [6] [28] 模因视阈下青年群体的标签化社交:以MBTI 测试为例

https://pdf.hanspub.org/ap_1135779.pdf?utm_source=chatgpt.com

[3] [9] “SBTI”人格测试刷屏！一场测试如何戳中年轻人的“精神状态”？

https://finance.sina.com.cn/wm/2026-04-10/doc-inhtznzw0209076.shtml?froms=ggmp&utm_source=chatgpt.com

[4] 如何看待游戏中各个位置蹭中路线的情况 - 王者荣耀官网-腾讯游戏

https://pvp.qq.com/web201605/newsDetail.shtml?tid=514869&utm_source=chatgpt.com

[5] [10] [11] 新英雄-公孙离- 王者荣耀爆料站- 王者荣耀官方网站- 腾讯游戏

https://pvp.qq.com/coming/v2/heros/gongsunli.shtml?utm_source=chatgpt.com

[7] [30] 腾讯游戏许可及服务协议 - QQ.com

https://game.qq.com/contract.shtml?utm_source=chatgpt.com

[8] [27] MBTI人格测试热背后： 青年心态与社会结构调适

https://www.rmlt.com.cn/2024/0401/699212.shtml?utm_source=chatgpt.com

[12] 诸葛亮五杀流玩法大剖析！萌妹牛年拿五杀！ - 王者荣耀

https://pvp.qq.com/web201605/newsDetail.shtml?G_biz=18&tid=503201&utm_source=chatgpt.com

[13] 1月7日体验服停机更新公告

https://pvp.qq.com/webplat/info/news_version3/15592/26739/26740/27273/m16928/201701/542640.shtml?utm_source=chatgpt.com

[14] 武则天即将限免，这里有一份女帝攻略请查收 - 王者荣耀

https://pvp.qq.com/web201605/newsDetail.shtml?G_biz=18&tid=280059&utm_source=chatgpt.com

[15] 后期点爆发强力的射手-孙尚香玩法解析

https://pvp.qq.com/web201605/newsDetail.shtml?G_Biz=18&tid=536885&utm_source=chatgpt.com

[16] 韩信为什么叫韩跳跳?如何才能玩好韩信 - 王者荣耀官网-腾讯游戏

https://pvp.qq.com/web201605/newsDetail.shtml?tid=324272&utm_source=chatgpt.com

[17] 【深度解析】蔡文姬技能分析及打法详解

https://pvp.qq.com/webplat/info/news_version3/15592/18024/18031/18032/m13041/201607/485497.shtml?utm_source=chatgpt.com

[18] 王者荣耀：狄仁杰进阶教学，动图+解析，小白轻松学会

https://pvp.qq.com/m/m201606/newCont.shtml?G_Biz=18&tid=434608&utm_source=chatgpt.com

[19] 王者荣耀：阿瑶怎么样才稳上分？

https://pvp.qq.com/m/m201606/newCont.shtml?G_Biz=18&tid=424442&utm_source=chatgpt.com

[20] 怎么才能玩好辅助庄周？吃透排位上分非难事 - 王者荣耀

https://pvp.qq.com/web201605/newsDetail.shtml?tid=505235&utm_source=chatgpt.com

[21] 意识流、技巧、细节解析，巅峰王者教你玩王昭君，细到你想不到

https://pvp.qq.com/m/m201606/newCont.shtml?G_Biz=18&tid=467545&utm_source=chatgpt.com

[22] 通过张良技能特性解析克制关系 - 王者荣耀官网-腾讯游戏

https://pvp.qq.com/web201605/newsDetail.shtml?G_Biz=18&tid=468675&utm_source=chatgpt.com

[23] 貂蝉零基础教学，从输出手法到实战教你如何打出高伤害

https://pvp.qq.com/web201605/newsDetail.shtml?G_Biz=18&tid=566052&utm_source=chatgpt.com

[24] 学会他你也能像暖阳一样秀！进阶教学：深度剖析镜玩法

https://pvp.qq.com/gicp/news/600/478248.html?utm_source=chatgpt.com

[25] 《王者荣耀》全面剖析坦克界元老——牛魔

https://pvp.qq.com/m/m201606/newCont.shtml?tid=452685&utm_source=chatgpt.com

[26] 5月12日战火燃天全服停机更新公告

https://pvp.qq.com/webplat/info/news_version3/15592/18024/18025/18028/m13207/201605/463125.shtml?utm_source=chatgpt.com

[31] “王者荣耀”被注册成白酒类商标？法院：不成

https://ipr.mofcom.gov.cn/article/gnxw/sf/zz/zzsb/202006/1952151.html?utm_source=chatgpt.com

[32] 火遍全网的MBTI测试：不是伪科学，但认真你就输了

https://finance.people.com.cn/n1/2022/0414/c1004-32398918.html?utm_source=chatgpt.com

[33] 王者荣耀隐私保护指引

https://rule.tencent.com/rule/d277ee20-2709-4cd5-882b-cbd485753346?utm_source=chatgpt.com

[34] 腾讯游戏健康系统

https://jkyx.qq.com/?utm_source=chatgpt.com

## 待讨论

- 正式上线前需要再次确认“非官方”提示的具体页面位置和措辞。
- 正式素材方案需要在视觉设计阶段单独确认，不能默认使用官方视觉资产。
