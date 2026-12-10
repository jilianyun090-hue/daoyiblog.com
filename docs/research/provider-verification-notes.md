# NEXUS GUIDE V4.1 — 产品资料核验与冲突审计报告

- **核验日期**：2026-12-10
- **核验角色**：NEXUS GUIDE V4.1 Bing 竞品研究与产品资料核验员
- **对照基线**：[`providers.json`](file:///Users/macbook/Desktop/daoyiblog.com/sources/providers.json)（57 条具名记录、193 条套餐行）、[`product-source.txt`](file:///Users/macbook/Desktop/daoyiblog.com/sources/product-source.txt)（47 份整理资料）、[`logo-candidates.json`](file:///Users/macbook/Desktop/daoyiblog.com/sources/logo-candidates.json)（16 条候选）及 `search_web` 公开索引线索

> [!CAUTION]
> **事实与核验原则声明**：
> 1. 所有工作区原始资料（`providers.json`、`product-source.txt`）均标记为 `verification: "user_supplied_unverified"` 或 `"pending"`，且 `status: "pending_verification"`、`publishLink: false`，**属于用户/第三方提供参考，并非官方实测**。
> 2. 下列所有未完成官方后台登录核验或本地实测的宣传参数——包括但不限于 **峰值带宽（如 2.5Gbps / 300Mbps）、99.9% SLA、全原生 IP / 住宅 IP、流媒体与 AI 解锁、不限设备并发、永久有效、退款保障、优惠码当前有效性**——一律标注为**【待核验 / 来源声称】**。
> 3. 本次未在代理官网下单购买订阅，也未对各品牌执行本地三网晚高峰实测测速，不输出任何评分或测速数据。

---

## 一、前八合作推荐席位（固定顺序）逐项核验

| 顺序 | 品牌名称 | `providers.json` 状态 & `publishLink` | `registrationUrl`（返佣中转域名现状） | 套餐行数 | `couponSource` | 核心冲突与待核验重点 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **极连云** | `pending_verification` / `false` | `https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW` | 6 | `JLY888 （长期8折）` | 缺 `officialUrl`；`不限时套餐 ¥399.00/600GB` 与 `JLY888` 是否适用待核验；品牌关联词映射待澄清 |
| 2 | **光年梯** | `pending_verification` / `false` | `https://gnt001.gntvipaff.cc/#/?code=j1ufpE44` | 6 | `GNT80 （8折）` | **重大冲突**：资料声称“不限客户端”，第三方报告已关闭通用订阅转用专用客户端 |
| 3 | **快狸** | `pending_verification` / `false` | `https://yyo649929.kuailiaff.com/#/register?code=G56QwHto` | 5 | `kl888` | 缺 `officialUrl`；优惠码折扣力度未标注；“自研傻瓜式客户端”是否支持通用订阅待核验 |
| 4 | **大佬云** | `pending_verification` / `false` | `https://haozevpn01.dalaoyunaff.com/#/?code=xA9jCleY` | 4 | `无` | 缺 `officialUrl`；公网见第三方优惠码 `dly888`/`dly88` 冲突；99.9% SLA 与 2.5Gbps 待核验 |
| 5 | **速界** | `pending_verification` / `false` | `https://everett7623.speedworldaff.com/#/register?code=r7IOqoY7` | 5 | `sujie888` | 缺 `officialUrl`；优惠码折扣力度未标注；自研客户端与第三方兼容边界待核验 |
| 6 | **瞬云** | `pending_verification` / `false` | `https://ddd.jichang.best/#/register?code=o4I4kToe` | 5 | `无` | 缺 `officialUrl`；注册跳转域为第三方导航域名 `ddd.jichang.best`；“Anycast/无倍率”待核验 |
| 7 | **环球梯** | `pending_verification` / `false` | `https://haozevpn01.huanqiutiaff.com/#/?code=2xpedcFa` | 3 | `无` | 缺 `officialUrl`；流量重置包价格（¥15/¥18/次）与月重置规则待核验；无优惠码 |
| 8 | **神行加速** | `pending_verification` / `false` | `https://haozevpn01.shenxingaff.com/#/?code=c2XNz7jn` | 2（缺1行） | `无（自带多周期阶梯折扣）` | **数据缺漏+折扣冲突**：`providers.json` 漏收 `基础包 ¥24.88/月`；存在“不参与7折优惠”条款冲突 |

### 逐品牌详细核验记录

#### 1. 极连云（displayOrder: 1）
- **本地基线**：[`providers.json`](file:///Users/macbook/Desktop/daoyiblog.com/sources/providers.json) 含 6 条套餐：轻量体验(年付) `¥96.00/年（折合¥8/月）` / `60GB/月`、基础套餐 `¥15.50/月` / `100GB/月`、进阶套餐 `¥30.50/月` / `200GB/月`、旗舰套餐 `¥65.50/月` / `500GB/月`、尊享套餐 `¥120.50/月` / `1000GB/月`、**不限时套餐 `¥399.00` / `600GB`**。`couponSource: "JLY888 （长期8折）"`。
- **公网核验观察（2026-12-10）**：
  - 检索可见 `jiliancloud.org`、`jilianyun.org`、`jilian.app`、`pyjichang.com`、`ygjc.cc`、`jichangbaike.com`、`github.com` 等多个入口与评测引用；`JLY888` 在多个第三方站（如 `ygjc.cc`、`pyjichang.com`、`github.com`）亦被提及为 8 折码（**有效性及适用套餐范围待核验**）。
  - 公网存在多个非同一主域名入口，仿冒与镜像混杂风险高。
- **待核验 / 来源声称项**：IEPL/IPLC 物理内网专线、Trojan/SS 协议、最高 2.5Gbps、原生 IP 解锁（Netflix/YouTube/ChatGPT/Gemini）、1.0 倍率、不限并发设备数、7×24 售后、不限时套餐 `¥399/600GB` 是否长期有效以及 `JLY888` 是否适用于不限时包或特惠年付包。
- **关键词品牌映射注意**：需在品牌主档案明确区分“极连云机场”、“极连云加速VPN”、“极连云加速器”、“极连云IP”在搜索词中的真实指向（VPN 与代理非同义词，不得虚构独立 IP 产品或未证实 `sameAs`）。

#### 2. 光年梯（displayOrder: 2）
- **本地基线**：[`providers.json`](file:///Users/macbook/Desktop/daoyiblog.com/sources/providers.json) 含 6 条套餐：入门版(年付) `¥90.00/年（折合¥7.5/月）` / `50GB/月`、入门版 `¥18.00/月` / `110GB/月`、晋级版 `¥34.00/月` / `220GB/月`、专业版 `¥68.00/月` / `450GB/月`、至尊版 `¥130.00/月` / `900GB/月`、独享私人专线 `¥680.00/月` / `500GB/月`。`couponSource: "GNT80 （8折）"`。
- **公网核验观察与重大冲突（2026-12-10）**：
  - **客户端兼容重大冲突**：本地 `descriptionSource` 与 `入门版(年付)` 声称“不限客户端数量”、“不限速不限客户端”；公网多篇评测（`guangnianti.org`、`guangnianti.app`、`clashx.pro`）亦旧文称支持 Clash/Shadowrocket，但另有第三方评测与公告记录（`jichangtuijian1.com`、`aijichang.blog`、`jichangclash.my`）报告光年梯**已暂时关闭通用订阅链接按钮，常规套餐仅支持其官方专用客户端（Windows/macOS/Android/iOS），不再支持第三方开源客户端**（仅“独享私人专线”等特定业务可能保留 Clash/Shadowrocket 兼容）。
  - 检索可见 `gnianti.app`、`guangnianti.org`、`guangnianti.app`、`guangniantigw.org` 等多个类似官网域名，真实官方渠道待核验。
- **结论**：客户端兼容限制在官方后台核实前，**严禁在产品页直接宣称支持 Clash / Shadowrocket 等第三方客户端**，必须在“适用限制”板块显式标注存在第三方兼容变更报告、待官方确认。

#### 3. 快狸（displayOrder: 3）
- **本地基线**：含 5 条套餐：轻量年付 `¥120.00/年（折合¥10/月）` / `30GB/月`、入门月付 `¥18.00/月` / `100GB/月`、标准月付 `¥32.00/月` / `220GB/月`、旗舰月付 `¥60.00/月` / `500GB/月`、不限时流量包 `¥110.00` / `200GB`。`couponSource: "kl888"`（未写折扣比例）。
- **公网核验观察（2026-12-10）**：
  - `guatizi.com`、`github.com`、`pyjichang.com`、`ermao.net` 等第三方站将其描述为 2026 年前后出现的小众机场，部分文章提及从约 10 元/月起步及支持 VLESS/IPLC。
- **待核验 / 来源声称项**：`kl888` 的具体折扣比例与适用条件；“专属自研傻瓜式一键客户端”是否强制替代 Clash/Shadowrocket 通用订阅；60+ 专线节点、不限设备、流媒体与 AI 解锁。

#### 4. 大佬云（displayOrder: 4）
- **本地基线**：含 4 条套餐：限时福利小包 `¥96.00/年（折合¥8/月）` / `60GB/月`、限时福利大包 `¥180.00/年（折合¥15/月）` / `120GB/月`、财云·福利版 `¥19.99/月` / `100GB/月`、初云·进阶版 `¥25.00/月` / `150GB/月`。`couponSource: "无"`。
- **公网核验观察与冲突（2026-12-10）**：
  - **优惠码与套餐结构冲突**：本地资料 `couponSource` 为 `无`，仅列 4 个套餐；公网检索（`gaotizi.cc`、`shadowrokettizi.com`、`dalaoyungw.com`）显示其月付区间为 `15–73 元/月`（`50GB–600GB`）并包含不限时流量包，且提及月付 7 折优惠码 `dly888` 或 `dly88`（以上第三方信息均**待官网核验**）。
- **待核验 / 来源声称项**：99.9% 高可用 SLA 保障（是否有明确赔付条款）、2.5Gbps 单节点峰值带宽、IEPL/IPLC 专线、原生 IP、60+ 节点、不限设备数量、1.0 倍率。

#### 5. 速界（displayOrder: 5）
- **本地基线**：含 5 条套餐：轻量年付版 `¥90.00/年（折合¥7.5/月）` / `50GB/月`、标准月付版 `¥15.00/月` / `120GB/月`、进阶月付版 `¥28.00/月` / `260GB/月`、旗舰月付版 `¥55.00/月` / `600GB/月`、不限时流量包 `¥99.00` / `200GB`。`couponSource: "sujie888"`（未写折扣比例）。
- **公网核验观察（2026-12-10）**：
  - 检索可见 `sujie168.com`、`wallmama.com`、`tzdaohang.com`、`p6p.org`、`github.com` 提及“速界机场”，同样多为第三方导购描述；另外注册 URL 域名 `everett7623.speedworldaff.com` 带有 `everett7623` 前缀（与 GitHub 项目作者名 `everett7623` 相同，属返佣中转域名，非官方主站域名）。
- **待核验 / 来源声称项**：`sujie888` 具体折扣率与适用条件；“自研客户端一键配置登录”与通用客户端兼容情况；高速大带宽、不限速、不限设备数及流媒体/AI 解锁。

#### 6. 瞬云（displayOrder: 6）
- **本地基线**：含 5 条套餐：轻量年付版 `¥99.00/年（折合¥8.25/月）` / `59GB/月`、基础月付版 `¥15.00/月` / `120GB/月`、进阶月付版 `¥28.00/月` / `260GB/月`、旗舰月付版 `¥55.00/月` / `600GB/月`、不限时流量包 `¥89.00` / `180GB`。`couponSource: "无"`。
- **公网核验观察（2026-12-10）**：
  - 检索命中 `github.com`、`outsideweb.net`、`jichangbest.homes`、`ermao.org` 等对“瞬云（SYCloud）”的介绍；注意到 `providers.json` 中 `registrationUrl` 为 `https://ddd.jichang.best/#/register?code=o4I4kToe`，其中 `jichang.best` 在检索结果中显示为机场聚合导航站，非瞬云独立官方主域。
- **待核验 / 来源声称项**：Anycast 智能多入口专线负载架构、无倍率、无虚标流量、晚高峰无卡顿、流媒体与 ChatGPT 解锁。

#### 7. 环球梯（displayOrder: 7）
- **本地基线**：含 3 条套餐：环球学生套餐 `¥96.00/年（折合¥8/月）` / `60GB/月`（流量重置包 ¥15/次）、环球轻享 `¥19.00/月` / `110GB/月`（流量重置包 ¥18/次）、环球畅享 `¥29.00/月` / `200GB/月`。`couponSource: "无"`。
- **公网核验观察（2026-12-10）**：
  - 检索命中 `ermao.net`、`mofajichang.my`、`wanfengzn.com`、`jiasuqibang.org`、`tzdaohang.com`，其中 `ermao.net` 提及约 22 元/月 120GB 起步的描述，与本地资料（19元/110GB）存在轻微价格/流量差异，需以官网实时面板为准。
- **待核验 / 来源声称项**：原生高速节点、晚高峰 4K/8K 秒开、不限设备并发、流媒体与 AI 解锁、“环球学生套餐”是否需学生认证及流量重置包规则。

#### 8. 神行加速（displayOrder: 8）
- **本地基线冲突（极其重要）**：
  1. **套餐条目缺失**：[`product-source.txt`](file:///Users/macbook/Desktop/daoyiblog.com/sources/product-source.txt#L30-L41) 记录神行加速有 3 个套餐——`年付特惠版 ¥96.00/年（60GB/月）`、`性价比包 ¥19.88/月（100GB/月）`、`基础包 ¥24.88/月（150GB/月）`；但 [`providers.json`](file:///Users/macbook/Desktop/daoyiblog.com/sources/providers.json) **漏掉了 `基础包`**，仅收录 2 个套餐！
  2. **折扣与排除条款冲突**：`年付特惠版` 的 `featuresSource` 明确写着 **“（不参与7折优惠）”**，然而 `couponSource` 却标注 **`无（自带多周期阶梯折扣）`**（季付9折、半年8.5折、年付8折）；同时公网检索（`vpnnew.net`、`ermao.net`）出现过新客折扣码 `sx0077` 或 `HQ66`。这意味着后台可能存在历史或未记录的 7 折优惠码活动，必须向官网/渠道方专项核验后再定稿。
- **待核验 / 来源声称项**：BGP 三网优化专线、VLESS 协议、原生 IP 50+ 节点分布（港20/台10/日10/新10/美10+）、1.0 倍率、不限速、不限设备连接数、多周期阶梯折扣实际结算金额。

---

## 二、专项风险与重点争议核验清单

### 1. 风险品牌：奈云 & 隐云（`status: "risk_hold"`，仅风险归档，严禁上架推荐/购买）
| 品牌 | 本地记录 (`providers.json`) | 公网检索核验结果 (2026-12-10) | 合规与披露处理准则 |
| :--- | :--- | :--- | :--- |
| **奈云** (`displayOrder: 15`) | `status: "risk_hold"`，`publishLink: false`；`2026 年 6 月确诊彻底跑路失联`；`registrationUrl: https://www.anyaff.cc?path=register&code=A612DB2z` | 多个第三方站点（`runtushare.net`、`tuijianvpn.com`、`ermao.net`、`github.com`、`guatizi.com`、`pyjichang.com`）报告奈云于 **2026 年 6 月前后**出现官网无法访问、客服失联、节点瘫痪，标记为已跑路（部分来源提及曾更名“咕嘎云”） | 仅在风险档案展示并注明历史预警来源，**禁止**开放注册按钮、**禁止**进入正常推荐榜或选购器候选 |
| **隐云** (`displayOrder: 30`) | `status: "risk_hold"`，`publishLink: false`；本地简介声称“与已跑路的奈云为同一运营主体”；`registrationUrl: https://wkacc.xyz/?code=711d7afb` | 开源项目（如 GitHub `Paolujichang`）及第三方站点（`cuanmu.com`、`ermao.net`）报告隐云于 **2026 年 7 月前后**出现账户无法登录、订阅失效、链接重定向异常；部分来源亦声称其与奈云、CAC、OKAC 同主体 | 仅作风险归档提示运行异常/失联预警；因缺少工商、域名注册人或收款实体等司法/技术实锤，**不得在公开页面发布未经证实的“同主体”指控** |

### 2. 品牌混淆冲突：无忧链接（#43） vs Firefly（#49）
- **本地数据冲突**：
  - `无忧链接`（`displayOrder: 43`）：`registrationUrl: https://haozevpn.fireflyaff.com/#/?code=XQ4fNPfi`，`plans: []`
  - `firefly`（`displayOrder: 49`）：`registrationUrl: http://haozevpn.fireflyaff.com/#/?code=t1Xo1DdU`（**非 HTTPS**），`plans: []`
  - 两条记录**完全共用同一推广域名 `haozevpn.fireflyaff.com`**，仅邀请码与协议头不同，`reviewNote` 均为“核对品牌身份、HTTPS及跳转；无忧链接与firefly疑似同品牌，暂不合并”。
- **公网核验观察（2026-12-10）**：
  - 检索显示公网同时存在两套品牌实体与主域：
    - **无忧链接（Wuyou Link）**：关联域名如 `wuyoulink.net`，常见套餐名为 MINI 链接、舒心链接、省心链接，侧重兼容 Clash/Shadowrocket 通用订阅；
    - **Firefly（萤火虫 / 飞为）**：关联域名如 `fireflyyun.org`、`fireflyyun.sbs`、`fireflyyun.xyz`，常见套餐如 Firefly Lite（月付约 25 元/150GB）、年付 96 元/60GB/月、优惠码 `firefly`，且部分评测指出其近期推出了专属客户端。
  - **结论**：两者在公网上存在明确的品牌区分，但工作区所提供的推广跳转域名均指向 `haozevpn.fireflyaff.com`。在人工核实该跳转链接实际落地的网站主体前，**必须保持两条记录拆分且均不得发布（保持草稿/待核验）**。

### 3. 其他专项核验条目（依据 V4.1 第 10 节）
1. **免费 / 一元试用歧义**：
   - `product-source.txt` 中**鲲鹏加速**（#11）写为 `试用体验 | ¥1.00 / 免费试用 | 1GB 尝鲜`；**大哥云**（#43）写为 `试用体验包 | 免费/低价试用 | 限量体验`。
   - **风险点**：“免费”与“¥1.00 / 低价”含义互斥，可能存在支付门槛或手机/邮箱验证限制。未核验前不得标注为“完全免费试用”，需拆分为“付费低价试用 / 免费试用（待核验）”。
2. **灯塔机场（#27）年度总流量与月流量区分**：
   - 灯塔机场同时包含 `入门年付套餐：¥199.00/年 | 120GB/月` 与 `1TB独享年付包：¥399.00/年 | 1000GB/年`。
   - **数据结构要求**：前者为按月重置流量（`120GB/月`），后者为**年度总流量池（`1000GB/年`，折合每月约 83.3GB 且不按月重新发放）**，数据模型与对比页必须严格区分 `billingCycle` 与 `reset` 字段，严禁把 `1000GB/年` 误标为每月 1000GB。
   - 此外其“最高 300Mbps 带宽”、“6 台设备”、“24 小时退款保障”均标为【待核验 / 来源声称】。
3. **极连云不限时套餐与一次性流量包**：
   - 全库共有 **32 次**出现“不限时”描述（含极连云 `¥399.00 / 600GB`、快狸 `¥110.00 / 200GB`、速界 `¥99.00 / 200GB`、瞬云 `¥89.00 / 180GB` 等）。
   - “永久有效 / 不过期”属于服务商单方面承诺，受品牌存续期制约，前端展示须明确提示“有效期受服务商实际运营存续影响，优惠码是否适用待核验”。

---

## 三、全局数据异常与安全审计摘要（`providers.json` + `logo-candidates.json`）

对 [`providers.json`](file:///Users/macbook/Desktop/daoyiblog.com/sources/providers.json)（57 条）及 [`logo-candidates.json`](file:///Users/macbook/Desktop/daoyiblog.com/sources/logo-candidates.json)（16 条）的程序化核查结果如下：

1. **无套餐/仅链接记录（10 条，禁止直接开放购买或进入标准对比）**：
   - `跨界云`（#13）、`唯兔云`（#16）、`鲤云`（#25）、`U1S1`（#29）、`浪网`（#31）、`微风网络`（#36）、`熊猫`（#37）、`无忧链接`（#43）、`二猫云`（#48）、`firefly`（#49）。
2. **协议与 URL 安全异常（须人工复核，禁止自动改写）**：
   - **HTTP 非加密链接（2 条）**：
     - `浪网`（#31）：`http://haozevpn.wavenetaff.com/#/?code=DsIhwoFs`
     - `firefly`（#49）：`http://haozevpn.fireflyaff.com/#/?code=t1Xo1DdU`
   - **裸 IP + 非标准端口（1 条）**：
     - `山水云`：`https://47.86.34.254:5210/#/register?code=jkziWeb8`
   - **非标准端口（2 条）**：
     - `鲤云`（#25）：`https://ly888.liydl.com:8888/#/register?code=NQtRyXxd`
     - `熊猫`（#37）：`https://cl888.cailudl.com:9999/#/register?code=kBhb2LlC`
   - **重复域名（1 组 2 条）**：
     - `haozevpn.fireflyaff.com`（`无忧链接` 与 `firefly` 共用）。
3. **优惠码标注不清或状态未核验（11 条）**：
   - 含已标注码但未核验有效性与适用边界的：`极连云 (JLY888)`、`光年梯 (GNT80)`、`快狸 (kl888)`、`速界 (sujie888)`、`云图 (yt88)`、`可信云 (kxy80)`、`云界线 (yjx888)`、`Edge-X (xk808)`、`99吧 (2026-99)`；以及标注阶梯折扣但含排除冲突的 `神行加速`、`榴莲云`。未逐一登录下单验证前，**不得展示“已核验有效”标签，也不得默认全套餐可用**。
4. **Logo 候选资产风险（16 条，全部 `verified: false`）**：
   - [`logo-candidates.json`](file:///Users/macbook/Desktop/daoyiblog.com/sources/logo-candidates.json) 中 16 条记录**全部为 `verified: false`**，均托管于外部图床 `i.ibb.co` 或 `ibb.co` 页面链接（如 `https://ibb.co/dsVwTgx2` 并非图片直链）。
   - 其中 `瞬云` 与 `寰宇云` 文件名包含 `Gemini-Generated-Image-...`，疑似 AI 生成图而非官方品牌标识。在完成品牌逐一匹配、版权授权确认与本地安全转存前，**严禁直接引用外部 URL，缺失品牌统一采用纯文字铭牌降级展示**。
