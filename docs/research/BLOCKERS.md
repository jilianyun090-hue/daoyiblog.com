# NEXUS GUIDE V4.1 — 项目调研与核验阻塞项清单（BLOCKERS）

- **记录日期**：2026-12-10
- **记录人**：NEXUS GUIDE V4.1 Bing 竞品研究与产品资料核验员
- **作用说明**：客观列明当前环境下无法独立完成、或必须由站点业主/人工授权后方可解除的阻塞项，严禁通过推断、模拟或编造数据绕过阻塞。

---

## 一、Bing 竞品与 SEO/GEO 调研阻塞项

| 编号 | 阻塞项 | 现状与原因 | 影响范围 | 解除条件 / 责任方 |
| :--- | :--- | :--- | :--- | :--- |
| **B-01** | **无真实本地 Bing SERP 抓取环境** | 当前仅具备 `search_web` 通用网页索引检索能力，无法模拟真实本地 Bing（CN / Global、桌面端 / 移动端）直接抓取前 20 条自然搜索结果及实时排名位次 | 无法生成周度连续排名追踪表；不得声称竞品“长期霸榜”或基于一次检索断言实时位次 | 由项目方在目标地区网络环境下使用真实 Bing 搜索或合规 SERP 监测工具定期采集前 20 名记录 |
| **B-02** | **未执行 RDAP / WHOIS / 历史快照验证** | 未调用 RDAP 协议查询各竞品及机场域名注册日期，也未抓取 Wayback Machine / 历史快照与 GitHub 全量提交记录对比内容年龄；部分竞品域名（`tizidaren.com`、`tiziboke.cc`、`jichangdaquan.org`）在 `site:` 直查中无索引返回 | 无法核实竞品或老牌机场真实上线年限与域名更迭史；无法验证 `jichangdaquan.org/ranking/` 当前 DOM 结构 | 补充 RDAP 实时查询与快照核验；对无法访问/无索引的竞品保留“索引受限/未核验”标注 |
| **B-03** | **缺少旧站正文、DOM 结构与视觉截图** | 工作区仅包含 [`dedup-audit.csv`](file:///Users/macbook/Desktop/daoyiblog.com/sources/dedup-audit.csv)（68 篇标题的字符相似度匹配表，语义审核列均为“待人工审核搜索意图及正文”），缺少 `route-lab`、`signal`、`network-atlas` 三个旧项目的源码、正文、DOM 结构及截图 | 无法对 68 篇待审核选题完成“搜索意图、段落语义、原创证据与排版结构”实质性去重对比 | 由业主/总架构师提供旧站归档源码、正文导出或页面截图后，方可解除高风险重合文章的发布限制 |
| **B-04** | **Bing Webmaster Tools & IndexNow 业主权限未接入** | 本阶段无正式上线域名、无 Bing Webmaster Tools 验证凭据，也未生成生产环境根目录 `{key}.txt` 验证文件 | 无法完成 BWT 所有权验证、Sitemap 提交、URL Inspection 实测及 IndexNow 真实推式上报验证 | 待生产域名与部署平台确定后，由业主完成 BWT 验证并配置 IndexNow 密钥 |

---

## 二、产品资料核验与测试数据阻塞项

| 编号 | 阻塞项 | 现状与原因 | 影响范围 | 解除条件 / 责任方 |
| :--- | :--- | :--- | :--- | :--- |
| **B-05** | **无法执行自主晚高峰多运营商实测测速** | 当前工作区无真实付费订阅账号/节点凭据，也无三网（中国电信、联通、移动）本地测试探针环境 | 严禁输出任何延迟、吞吐量、丢包率评分或虚构测速榜单；`field-review/{slug}/` 无真实测试样本前不可标注为“实测报告”，Structed Data 不可标注 `Review` / `AggregateRating` | 由业主提供自购测试账户及跨运营商/多时段实测原始日志（覆盖时段、运营商、地区、基线、设备样本） |
| **B-06** | **前八及全部 57 家品牌缺少官方直连 URL 与后台实核** | [`providers.json`](file:///Users/macbook/Desktop/daoyiblog.com/sources/providers.json) 仅提供返佣跳转 `registrationUrl`，全部记录 `officialUrl` 为空且 `status: "pending_verification"`、`publishLink: false`；公网存在大量仿冒与备用域 | 无法确认官网当前有效套餐价格、退款条款（如灯塔 24h / 边界云 3 天退款）、设备并发上限、实际流量重置规则及优惠码有效性（如极连云 `JLY888`、光年梯 `GNT80`、快狸 `kl888`、速界 `sujie888`、大佬云第三方码 `dly888`/`dly88`、神行加速排除7折条款） | 人工登录各服务商官网后台核验完整条款与结算页优惠码规则，并由业主确认正式合作推广参数 |
| **B-07** | **光年梯客户端兼容性与神行加速套餐缺漏待人工确认** | 1）光年梯第三方报告已关闭通用订阅转用专用客户端，与工作区资料“不限客户端”矛盾；2）神行加速在 `product-source.txt` 有 `基础包 ¥24.88/月` 但 `providers.json` 遗漏；3）`无忧链接` 与 `firefly` 在 `providers.json` 共用 `haozevpn.fireflyaff.com` 且 `firefly` 为 `http://` | 上述品牌在冲突未消除前无法开放购买按钮；光年梯无法在通用客户端筛选器中标注兼容 Clash/Shadowrocket | 登录对应官方后台验证实际订阅导出功能、补全套餐字段并人工拆解跳转链接落地实体 |
| **B-08** | **10 条仅链接品牌无套餐详情与 5 条异常 URL 待核** | `providers.json` 中 10 家记录 `plans: []`；`浪网` 与 `firefly` 为 `http://` 非加密链接；`山水云` 为裸 IP + 非标准端口；`鲤云` 与 `熊猫` 使用非标准端口 | 10 家无套餐品牌无法进入对比器与完整档案发布（须保留草稿/信息待补状态）；异常 URL 禁止自动改写或直接发布购买外链 | 补充官方套餐来源，并对 HTTP/裸 IP/非标准端口链接进行人工安全复核与合法跳转确认 |
| **B-09** | **奈云、隐云“同主体”指控缺少司法/技术实锤** | 公网多家第三方及 `product-source.txt` 声称隐云与已跑路的奈云同主体，但缺少域名注册人、收款实体、面板指纹等可公开背书的独立技术证据 | 可在风险归档标注官方访问/订阅异常预警，但**不可**在公开页面直接断言“同主体跑路集团” | 保持 `status: "risk_hold"` 仅风险归档；如获可公开验证的一手技术/官方证据再行补充 |
| **B-10** | **品牌 Logo 授权与本地化资产缺失** | [`logo-candidates.json`](file:///Users/macbook/Desktop/daoyiblog.com/sources/logo-candidates.json) 的 16 条候选全部 `verified: false`，托管于外部图床 `ibb.co` 且含疑似 AI 生成文件名，非前八品牌大多无候选 | 不可直接外链加载未核验图像或展示未经授权的标识；前端暂需以纯文字品牌铭牌降级呈现 | 人工逐品牌核对官方图标来源、获取使用授权并安全转存至本地静态资源目录 |
| **B-11** | **核心词与 FAQ 映射仍为初稿，需编辑人工复核** | [`DATA-NOTES.md`](file:///Users/macbook/Desktop/daoyiblog.com/sources/DATA-NOTES.md) 说明 86 条关键词映射为自动提取候选、189 个问题仅初步映射 | 在完成同义词合并与 canonical 冲突复核前，批量生成页面存在意图碰撞风险 | 结合 [`keyword-map.csv`](file:///Users/macbook/Desktop/daoyiblog.com/sources/keyword-map.csv) 与 [`faq-map.csv`](file:///Users/macbook/Desktop/daoyiblog.com/sources/faq-map.csv) 进行人工编辑校准 |

---

## 三、开发阶段不阻塞事项说明

依据 [`MASTER-PROMPT.md`](file:///Users/macbook/Desktop/daoyiblog.com/sources/MASTER-PROMPT.md) 要求，**上述资料核验与商务阻塞不影响站点前端架构、设计系统、数据契约、硬性筛选/对比交互组件、技术科普（客户端/线路/协议/术语）及透明披露框架的开发工作**：
- 未核验品牌与缺失字段在数据契约中通过 `status: "pending_verification"`、`publishLink: false` 及 `null` 字段显式表达；
- 选购器先按已结构化的硬性约束筛选并明确标示未知项与风险项；
- 缺乏独立测试数据的页面严格遵循“资料整理介绍”口径，不伪造评分、测速或优惠有效标签。
