# NEXUS GUIDE V4.1 关键词映射与搜索意图冲突审计报告

- **文档版本**：V4.1（SEO/GEO 架构定稿）
- **核对基准**：`sources/keywords.txt`、`sources/keyword-map.csv`、`sources/MASTER-PROMPT.md`、`sources/DATA-NOTES.md`、`sources/providers.json`
- **输出数据表**：[`keyword-map-verified.csv`](file:///Users/macbook/Desktop/daoyiblog.com/docs/seo/keyword-map-verified.csv)

---

## 1. 全量核对结论（无遗漏校验）

1. **原始关键词表校验**：`sources/keyword-map.csv` 共计 **86 条**词记录，经逐行比对，已完整覆盖 `sources/keywords.txt` 中第一至第五优先级（P1–P5）全部独立检索词（0 遗漏）。
   - 注：`keywords.txt` 中另含 6 条示例文章标题（如「Clash 机场推荐：2026 年适合 Clash 使用的稳定机场整理」等）及分组导语，它们属于文章/区块写法示范，而非独立底层词条，已分别归入对应 `/software/` 与 `/network/`、`/choose/` 内容架构中。
2. **系统架构补齐词**：`sources/MASTER-PROMPT.md` 与 `sources/ARTICLE-BACKLOG.md` 明确要求 `/choose/vpn/` 主攻 **「VPN推荐」**，但该词未出现在 `keyword-map.csv` 的 86 条中。本次在 [`keyword-map-verified.csv`](file:///Users/macbook/Desktop/daoyiblog.com/docs/seo/keyword-map-verified.csv) 中新增第 **87 条** `VPN推荐`（标注 `sourceOrigin=master_prompt_supplement`），确保路由与关键词表 100% 对齐。
3. **品牌资料现状约束**：依据 `DATA-NOTES.md` 与 `providers.json`，当前 57 条具名记录及 193 条套餐行均为外部参考待核验状态（`verification: user_supplied_unverified`）。因此 SEO 页面不得在标题或结构化数据中虚构已证实的测速评分、`Review` / `AggregateRating` 或实测结论。

---

## 2. Canonical 归属矩阵（绝不互抢排名）

| 规范路由 (Canonical) | 核心主攻词（Primary） | 合并同义/长尾词簇（不建薄页） | 搜索意图边界与页面职责 |
|---|---|---|---|
| `/`（首页） | 机场推荐、机场推荐 2026、稳定机场推荐 | 2026 机场推荐、高速机场推荐、好用机场推荐、靠谱机场推荐、老牌机场推荐 | 综合选型中枢：Hero 展厅、前八固定推荐席位、硬性条件排除式选购器、方法论与外部渠道可信度摘要专节。**不抢**预算/专线/排行榜/客户端专题词的 canonical。 |
| `/top/` | 机场排行榜、机场天梯榜 | 2026 机场排行榜、2026 机场天梯榜、2026 最优质机场排行榜、2026 机场推荐排行榜、梯子排行榜、2026 梯子排行榜 | 榜单对比页：明确区分「商业固定推荐席位」与「独立客观排序/筛选视图」，公开排序维度与待核验状态。 |
| `/choose/ladder/` | 梯子推荐、科学上网工具 | 2026 梯子推荐、好用的梯子推荐、稳定梯子推荐、手机/电脑梯子推荐、梯子软件/工具推荐、梯子导航、翻墙梯子推荐、科学上网梯子/软件/机场推荐、魔法上网工具 | 泛工具与新手语境入口：把「梯子/科学上网/魔法上网」等宽泛俗称转化为客户端与订阅服务的清晰认知，并将低价分流至 `/choose/budget/`、排行榜分流至 `/top/`。 |
| `/choose/vpn/` | VPN推荐 | 企业远程接入 VPN 与个人代理订阅选型对比 | 概念纠偏与分流场景页：明确区分 VPN（全流量隧道、企业内网接入）与机场代理订阅（规则分流、SS/Trojan/VMess），绝不将 VPN 与代理混为一谈。 |
| `/choose/budget/` | 便宜机场推荐、按量计费机场 | 便宜梯子推荐、低价机场推荐、高性价比机场推荐、不限时机场推荐、流量包机场推荐、月付/年付机场推荐、便宜稳定机场、学生党机场推荐、小流量/大流量机场推荐 | 价格与计费周期专题：展示实际支付总额、折算月均成本、单位流量单价（元/GB）、不限时有效期约束与低价超售风险提示。 |
| `/choose/ai/` | ChatGPT 机场推荐 | Gemini / Claude 访问支持与节点 IP 洁净度选型 | AI 工具访问专题：强调出口 IP 风控、国家/地区资格与会话稳定性，不承诺 100% 永不封号或长期免验证。 |
| `/choose/streaming/` | 流媒体解锁机场、Netflix 机场推荐、Disney+ 机场推荐、TikTok 机场推荐 | 短视频与流媒体地区库差异 | 影音与风控专题：区分原生 IP / 住宅 IP / 解锁宣称与动态风控风险，对 TikTok 单独说明本地 SIM/DNS/时区要求。 |
| `/software/` 及 `/software/{slug}/` | 客户端目录及 11 个客户端绑定词 | `/software/clash/`（Clash 四词）、`/software/clash-verge-rev/`、`/software/mihomo/`（Clash Meta）、`/software/shadowrocket/`（Shadowrocket+小火箭）、`/software/quantumult-x/`（Quantumult X+圈 X）、`/software/surge/`、`/software/stash/`、`/software/v2rayn/`、`/software/v2rayng/`、`/software/sing-box/`、`/software/hiddify/` | `/software/` 作为 OS 与客户端总目录承接设备选型；11 个 `{slug}` 实体页各自独占对应客户端推荐与订阅导入词，同义俗称（如小火箭/圈 X）在同一页内自然覆盖。 |
| `/network/` 及 `/network/{slug}/` | 专线机场推荐、IPLC/IEPL/中转/原生IP | `/network/`（专线、低延迟、晚高峰稳定）、`/network/iplc-iepl/`（IPLC/IEPL）、`/network/transit/`（中转）、`/network/direct-bgp-cn2/`（直连/BGP/CN2）、`/network/native-ip/`（原生 IP） | 技术与路由架构专题：将原 `keyword-map.csv` 中散落在 `/` 的技术延迟词收回 `/network/`，把 IPLC 与 IEPL 合并为对照专页避免双页同质化。 |
| `/deals/` | 机场优惠码、免费试用机场 | 机场折扣码、机场优惠活动、机场试用、一元试用机场 | 优惠与试用核查页：原样保留优惠码大小写并标注「待核验/适用限制」，专项拆解「一元试用/免费试用」的真实前提条件。 |
| `/answers/source-credibility/` | 机场推荐知乎、机场推荐 GitHub、机场推荐 Reddit | 知乎/GitHub/Reddit/评测文章可信度对照与防踩坑 | 来源可信度评价专题（详见第 4 节）。 |
| `/service/{slug}/` | 品牌档案主页面（如极连云 `/service/jilianyun/`） | 品牌名称、套餐核查记录、优惠限制、实体关系澄清 | 品牌客观档案（详见第 5 节）。 |

---

## 3. 八类潜在关键词互抢（Cannibalization）冲突与解决方案

1. **冲突一：`keywords.txt` 首页重点词列表与 `/choose/budget/`、`/network/`、`/top/` 冲突**
   - **现象**：`keywords.txt` 第 23–29 行将「便宜机场推荐」「专线机场推荐」「机场排行榜」列为「主站首页重点吃词」，而 `keyword-map.csv` 与架构规范要求它们分别归属 `/choose/budget/`、`/network/`、`/top/`。
   - **裁决**：严格执行专题页面 canonical 归属——`/` 仅保留「机场推荐」「机场推荐 2026」「2026 机场推荐」「稳定机场推荐」「高速/好用/靠谱/老牌机场推荐」；首页内部通过排除式选购器标签、区块摘要和锚文本链接向 `/choose/budget/`、`/network/`、`/top/` 传递权重，但不在首页 H1/Title/Meta Description 中与上述三页争夺精确主词。

2. **冲突二：2026 / 2027 年度词跨年分叉风险**
   - **现象**：「机场推荐 2026」「2026 机场推荐」「2026 机场排行榜」「2026 梯子推荐」存在多个年份与词序变体。
   - **裁决**：采用**无年份永久稳定 URL**（`/`、`/top/`、`/choose/ladder/`），禁止生成 `/2026/` 或 `/2027/` 平行目录。仅当页面价格、套餐或核验记录发生实质更新时，才同步更新标题及结构化数据中的年份与 `dateModified`。

3. **冲突三：`/`（首页）与 `/top/`（排行榜）意图重叠**
   - **现象**：用户搜「机场推荐」和「机场排行榜」均有买前比较需求。
   - **裁决**：`/` 聚焦「我的购买条件适合哪一类（排除法选购 + 展厅概览）」；`/top/` 聚焦「多维横评矩阵 + 榜单排序规则（明确区分固定合作席位与客观排序条件）」。两者通过面包屑与互相导流形成互补而非竞争。

4. **冲突四：「机场推荐」「梯子推荐」「VPN推荐」三者术语混用**
   - **现象**：普通用户常把三者混用，但技术语义与搜索预期不同。
   - **裁决**：`/` 主打「机场推荐」（代理节点订阅服务）；`/choose/ladder/` 主打「梯子推荐 / 科学上网工具」（新手泛称与全设备科普）；`/choose/vpn/` 主打「VPN推荐」（先判断需要企业远程接入 VPN 还是个人代理订阅，再分流）。

5. **冲突五：套餐流量词与延迟技术词误落入首页**
   - **现象**：原 `keyword-map.csv` 第 72、73、86、87 行将「小流量机场推荐」「大流量机场推荐」「低延迟机场推荐」「晚高峰稳定机场」全部标为 `/`（首页）。
   - **裁决**：将「小流量/大流量机场推荐」（P4 套餐规格词）正式迁至 `/choose/budget/`；将「低延迟机场推荐」「晚高峰稳定机场」（P5 线路质量词）正式迁至 `/network/`。首页不再背负过多细分长尾。

6. **冲突六：18 个客户端绑定词全部堆在 `/software/` 目录页**
   - **现象**：原 `keyword-map.csv` 第 39–56 行把 18 个客户端词全指向 `/software/`，导致单一目录页难以同时针对 Clash Verge Rev、Shadowrocket、v2rayNG、sing-box 建立深度的 H1 与导入排障内容。
   - **裁决**：拆分至 `/software/`（OS 入口索引）+ **11 个具体客户端页** `/software/{slug}/`。同时对中文俗称与泛词做严格合并（如 Shadowrocket + 小火箭 -> `/software/shadowrocket/`；Quantumult X + 圈 X -> `/software/quantumult-x/`；4 个泛 Clash 词 -> `/software/clash/`），杜绝为俗称建重复薄页。

7. **冲突七：IPLC 与 IEPL、直连与 BGP/CN2 易产生双胞胎薄页**
   - **现象**：原 `keyword-map.csv` 中 IPLC、IEPL、直连、BGP、CN2 均指向 `/network/`；若逐一拆成 7 个单页则内容高度重合。
   - **裁决**：在 `/network/` 主索引下收敛为 **4 个不可替代的技术实体页**：`/network/iplc-iepl/`、`/network/transit/`、`/network/direct-bgp-cn2/`、`/network/native-ip/`。每个页面聚焦机制差异、适用边界与宣传口径辨别。

8. **冲突八：「便宜梯子推荐」归属 `/choose/ladder/` 还是 `/choose/budget/`**
   - **现象**：该词既有「梯子」又有「便宜」。
   - **裁决**：预算约束优先（commercial_budget），canonical 归属 `/choose/budget/`；`/choose/ladder/` 中仅在「预算分支」提供内链，避免两页互抢。

---

## 4. 「机场推荐知乎」「机场推荐 GitHub」「机场推荐 Reddit」承接方案（严禁冒充平台）

1. **红线原则**：
   - **绝不冒充平台身份**：禁止使用「知乎高赞精选」「GitHub 官方榜单」「Reddit 原帖镜像」等误导性 Title/H1 或仿冒第三方平台界面排版。
   - **单 Canonical 收口**：将「机场推荐知乎」「机场推荐 GitHub」「机场推荐 Reddit」及 FAQ 中对应可信度问题（Q117–Q120）统一归属至 **`/answers/source-credibility/`**；同时在首页 `/` 设置一个精炼的**「第三方推荐来源可信度评价专节」**（`/#source-credibility`），总结三大社区的信息特征并链向专题页，既覆盖首页读者疑虑，又不与专题页抢排名。
2. **三类平台评价维度设计**：
   - **知乎（商业推广密度评估）**：分析图文软文、带参数返佣链接、评论区控评与匿名推荐的利益披露缺失问题；指导读者核查是否给出单位流量单价、失败条款与实测日期。
   - **GitHub（开源伪装与引流仓库鉴别）**：区分真正的客户端开源项目（如 Mihomo、sing-box、Clash Verge Rev 的 Release 与源码签名）与仅用 README 挂推广链接的「假开源导航仓库」；核查提交历史与 Issue 真实反馈。
   - **Reddit（语境差异与时效性判断）**：指出海外社区（如 r/VPN 等）讨论多围绕国际商业 VPN（WireGuard/OpenVPN 隐私与流媒体合规），与中国大陆跨境代理节点（「机场」）网络拓扑与链路需求存在显著语境错位，不可直接套用结论。

---

## 5. 极连云主档案与衍生词边界（Schema & 内容规范）

针对检索与历史审计中出现的「极连云机场」「极连云加速VPN」「极连云加速器」「极连云IP」：
1. **唯一品牌主档案**：`/service/jilianyun/` 主档案对象明确为 `providers.json` 中具名的 **「极连云」**（`clash-jichang.com/airport/` 参考来源下的代理节点订阅服务，协议为 Trojan / Shadowsocks，当前状态 `pending_verification`）。
2. **衍生词真实关系澄清专节**：在 `/service/jilianyun/` 正文设置清晰的关系说明，逐一界定：
   - **极连云机场**：指其代理订阅服务本身（与核心档案实体对应）；
   - **极连云加速VPN**：属于外部渠道或用户习惯中把代理服务称作「VPN」的混用称呼，**VPN 协议与代理订阅并非同义词**，在未获取官方独立企业/隧道 VPN 产品证明前，不将此名视为已证实的独立 VPN 产品；
   - **极连云加速器**：若无官方客户端二进制包、版本日志与数字签名证据，仅记录为常见检索变体或待核验客户端称呼；
   - **极连云IP**：极连云套餐资料中提及「原生IP」节点特性，但目前**无证据表明存在独立售卖的「极连云IP」产品线**，严禁虚构独立 IP 产品页。
3. **Schema `sameAs` 严格限制**：在 `Organization` / `Product` / `Service` JSON-LD 中，**仅允许写入已由品牌方官方渠道证实的 URL**；未证实的「极连云加速VPN / 加速器 / IP」别名及第三方镜像域名**一律不得写入 `sameAs` 或 `alternateName` 的官方背书字段**。
