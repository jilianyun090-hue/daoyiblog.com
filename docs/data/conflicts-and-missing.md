# NEXUS GUIDE V4.1 数据冲突、缺失资料与专项核查报告

> **核验基线日期**：`2026-12-10`  
> **数据来源**：`sources/providers.json`、`sources/product-source.txt`、`sources/logo-candidates.json`、`sources/DATA-NOTES.md`  
> **安全边界**：当前全部 57 条品牌资料、193 条套餐行与 16 条 Logo 候选均处于**未独立核验状态（`verifiedAt = null`）**，所有“已确认事实”仅指原始文档记录之核对结果，严禁将品牌宣传口径当作已证实实测结论。

---

## 一、全量数据核对总览

| 核对维度 | 原始文件统计 | 标准化数据库 (`src/lib/data/providers.ts`) | 核对结论 |
| :--- | :--- | :--- | :--- |
| 具名品牌记录总数 | `providers.json` 共 57 条 | 57 条（`PROVIDERS.length === 57`） | 数量一致，无重名、无重复 `registrationUrl` |
| 品牌详细资料（含套餐） | `providers.json` 47 条 / `product-source.txt` 47 节 | 47 家（45 家正常待核验 + 2 家风险归档） | 47 家均在两份资料中一对一匹配 |
| 仅链接待补充记录 | `providers.json` 中 `plans: []` 共 10 条 | 10 家 `status: 'draft'` / `detailStatus: 'pending_details'` | 不伪造套餐，默认不纳入硬筛选，不开放购买 |
| 套餐行总计 | `providers.json` 193 条 / `product-source.txt` 194 条 | 193 条主套餐 + 1 条冲突缺失套餐记录 | 差异 1 条为**神行加速缺失“基础包”** |
| 固定前八席位 | `providers.json` `displayOrder` 1–8 | `top8Rank` 1–8 严格锁定 | 1.极连云 2.光年梯 3.快狸 4.大佬云 5.速界 6.瞬云 7.环球梯 8.神行加速 |
| 其余正常品牌排序 | 37 家有资料非前八正常品牌 | 使用种子 `NEXUS_GUIDE_V4_1_20261210` 固定随机排序（9–45） | 可 100% 确定性复现 |
| 风险警示归档品牌 | 2 家（`奈云`、`隐云`） | `status: 'risk_hold'`, `riskArchive: true`, `directoryOrder: null` | 永久排除出正常排行榜与公开购买推荐 |
| 优惠码记录 | 9 家含具体优惠码 | 9 家原样保留大小写，`couponStatus: 'unverified'` | 未实测结账，不显示有效标签 |
| Logo 候选 | `logo-candidates.json` 共 16 条（全部 `verified: false`） | 16 家关联候选，其余 41 家为 `null` | 均未授权与本地化，界面暂用文字占位 |

---

## 二、核心冲突清单（必须人工复核后方可使用）

| 冲突编号 | 涉及品牌 | 冲突类型 | 具体差异与原文证据 | 数据工程处理方式 |
| :--- | :--- | :--- | :--- | :--- |
| `SHENXING_MISSING_PLAN_IN_JSON` | **神行加速** (`#8`) | 跨源套餐缺失 | `sources/product-source.txt` 第 2 节包含 3 条套餐，第 3 条为 `基础包 \| ¥24.88/月（年付¥238.88折合¥19.90/月） \| 150GB/月 \| 平衡价格与流量的核心主推... [cite: 2, 6]`（含 `[cite: 2, 6]` 残留引用标记）；但 `sources/providers.json` 第 8 项仅收录 2 条套餐，缺少“基础包”。 | 主数组保留 `providers.json` 原有 2 条套餐（保证 193 条基数一致），在 `missingOrConflictingPlans` 与 `conflicts` 中完整存档该缺失套餐与 `[cite: 2, 6]` 证据，等待官网复核。 |
| `SHENXING_DISCOUNT_CONFLICT` | **神行加速** (`#8`) | 折扣规则与排除条款冲突 | `年付特惠版` `featuresSource` 明确写明`（不参与7折优惠）`，而品牌 `descriptionSource` 写明`支持季付9折、半年8.5折、年付8折阶梯优惠`，全文未出现任何“7折优惠”来源或说明。 | 在 `couponScopeNote`、`plan.discountCondition`、`conflicts` 与 `reviewNotes` 中同时标注冲突，禁止展示未核验折扣标签。 |
| `KUNPENG_TRIAL_PRICE_AMBIGUOUS` | **鲲鹏加速** (`#56`) | 试用价格歧义 | 套餐 `试用体验` `priceRaw` 为 `¥1.00 / 免费试用`（`trafficRaw: "1GB 尝鲜"`），同时 `descriptionSource` 写“提供免费/低价试用体验”。无法判断是免费还是 ¥1.00，及各自触发条件。 | 置 `priceAmbiguous: true`、`amountCNY: null`、`monthlyEquivalentCNY: null`、`billingCycle: 'trial_ambiguous'`，排除出最低价排序与硬筛选。 |
| `DAGEYUN_TRIAL_PRICE_AMBIGUOUS` | **大哥云** (`#14`) | 试用价格与流量缺失 | 套餐 `试用体验包` `priceRaw` 为 `免费/低价试用`、`trafficRaw` 为 `限量体验`，无明确金额与流量数值。 | 置 `priceAmbiguous: true`、`amountCNY: null`、`trafficGB: null`、`billingCycle: 'trial_ambiguous'`，不参与价格/流量硬筛选。 |
| `DUPLICATE_DOMAIN_HAOZEVPN_FIREFLY` | **无忧链接** (`#43`) & **firefly** (`#49`) | 同域名跨品牌疑似同源 + 协议冲突 | 两者主域名均为 `haozevpn.fireflyaff.com`：无忧链接为 `https://haozevpn.fireflyaff.com/#/?code=XQ4fNPfi`，firefly 为 `http://haozevpn.fireflyaff.com/#/?code=t1Xo1DdU`。 | 暂不合并，各自独立保留为 `draft / pending_details`，保留原始协议与参数，并在双方 `urlSecurityWarnings` 与 `conflicts` 中标注交叉核查。 |
| `ANNUAL_MONTHLY_ROUNDING_DIFF` | **灯塔机场** (`#27`) / **花云** (`#40`) / **寰宇云** (`#41`) | 年付折合月价四舍五入微小偏差 | 1) 灯塔机场 `入门年付套餐`：`¥199.00/年` 原文写 `折合¥16.6/月`，精确计算 `199/12 = ¥16.58/月`；2) 花云 `轻量年付版`：`¥128.00/年` 原文写 `折合¥10.6/月`，精确计算 `128/12 = ¥10.67/月`；3) 寰宇云 `特惠年付版`：`¥89.00/年` 原文写 `折合¥7.4/月`，精确计算 `89/12 = ¥7.42/月`。 | 保留 `priceRaw` 原文不动，`monthlyEquivalentCNY` 采用精确除法四舍五入至 2 位小数，并在 `discountCondition` 记录原文差异。 |
| `PINHAOLIAN_MISSING_SOURCE_FIELDS` | **拼好连 (Runway Cloud)** (`#35`) | JSON 源字段缺失 | `providers.json` 中第 35 项缺少 `source` 与 `reviewNote` 字段（其余 56 项均有）。 | 在 `sources` 中关联 `product-source.txt#section=29` 并在 `conflicts` 中如实注记。 |
| `BRAND_NAME_ALIAS_DIFF` | 12 家品牌 | `name` 与 `sourceName` 命名不一致 | 如 `瞬云`/`瞬云机场`、`边界云加速器`/`边界云 (边界云加速器)`、`云图`/`云图机场`、`灵猫`/`灵猫网络`、`lizione`/`LiZione`、`NICE加速`/`Nice加速`、`Edge-X`/`Edge-X机场`、`极速云`/`极速云机场`、`9云`/`九云机场`、`影子vpn`/`影子 (影子VPN)`、`奈云`/`奈云 (⚠️ 已跑路)`、`隐云`/`隐云 (⚠️ 高危预警)`。 | 统一保留 `name` 与 `sourceName` 两字段，仅将可确认的来源别名作为参考展示，未证实外部别名不写 `sameAs`。 |

---

## 三、特殊套餐核查清单

### 3.1 年度总流量 vs 年付月重置流量（严禁混淆）

| 品牌 | 套餐名 | 原文价格 | 原文流量 | 流量重置周期 (`trafficResetCycle`) | 月均可用流量 (`monthlyTrafficEquivalentGB`) | 折合月价 (`monthlyEquivalentCNY`) | 单位流量成本 (`unitPricePerGB`) | 核验要点 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **灯塔机场** (`#27`) | `1TB独享年付包` | `¥399.00/年` | `1000GB/年` | `yearly`（年度总流量池） | `83.33 GB/月` | `¥33.25/月` | `¥0.399/GB` | **唯一明确标注“年度总流量”的年付套餐**，不可误当作 1000GB/月；与同品牌 `入门年付套餐`（`120GB/月`，年度共 1440GB）形成鲜明对比。 |
| 其余 25 个年付套餐 | 如极连云 `轻量体验(年付)` 等 | `¥84.00/年`–`¥199.00/年` | `20GB/月`–`800GB/月` | `monthly`（按月重置） | 等于 `trafficGB` | `amountCNY / 12` | `(amountCNY / 12) / trafficGB` | 虽为年付账单，但流量按月重置；已全部标记 `billingCycle: 'yearly'` + `trafficResetCycle: 'monthly'`。 |

### 3.2 一次性不限时流量包（共 30 个）

- **典型专项核验 — 极连云 (`#1`) `不限时套餐`**：`priceRaw: "¥399.00"`, `trafficRaw: "600GB"`, `featuresSource: "一次性流量，永久有效，不限时间"`。标准化为 `billingCycle: 'one_time'`、`trafficResetCycle: 'one_time_never_reset'`、`monthlyEquivalentCNY: null`、`monthlyTrafficEquivalentGB: null`、`unitPricePerGB: 0.665`。
- **全库统计**：共有 **30 条**此类不限时流量包（涵盖极连云、快狸、速界、瞬云、边界云加速器、云图、可信云、灵猫、青云梯、NICE加速、光速云、飞鸟、Edge-X、龙猫云、灯塔机场、极速cloud、99吧、山水云、飞猫云、拼好连、秒秒云、寰宇云、极速云、山海机场、9云、哆啦A梦、全球云、边缘节点、星岛梦、鲲鹏加速各 1 条）。
- **风险与口径说明**：全库均未独立核验服务商存续期与服务条款，“永久有效”仅代表当前宣传口径（已在 `discountCondition` 与 `limitations` 中提示）。

### 3.3 优惠码与多周期/首单条件（严禁篡改大小写）

| `displayOrder` | 品牌 | `couponSource` 原文 | 提取 `couponCode`（精确大小写） | `couponStatus` | 适用条件与核验提示 |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | 极连云 | `JLY888 （长期8折）` | `JLY888` | `unverified` | 宣称长期8折，未实测结账与排除套餐 |
| 2 | 光年梯 | `GNT80 （8折）` | `GNT80` | `unverified` | 宣称8折，未实测结账与排除套餐 |
| 3 | 快狸 | `kl888` | `kl888` | `unverified` | 原文未标注折扣幅度与有效期 |
| 5 | 速界 | `sujie888` | `sujie888` | `unverified` | 原文未标注折扣幅度与有效期 |
| 10 | 云图 | `yt88 （8折）` | `yt88` | `unverified` | 宣称8折，未实测结账 |
| 11 | 可信云 | `kxy80 （8折）` | `kxy80` | `unverified` | 宣称8折，未实测结账 |
| 12 | 云界线 | `yjx888 （首单8折专享折扣）` | `yjx888` | `unverified` | 仅性价包/基础包/进阶包标注用码首单价（¥15.91/¥19.90/¥31.10），常规月价仍按原价录入 |
| 24 | Edge-X | `xk808 （8折）` | `xk808` | `unverified` | 宣称8折，未实测结账 |
| 32 | 99吧 | `2026-99` | `2026-99` | `unverified` | 原文未标注折扣幅度与适用范围 |

> 注：另有 `神行加速`（#8）与 `榴莲云`（#57）标注 `无（自带多周期阶梯折扣）`，均不设 `couponCode`；其月付套餐备注中的“年付折合价”已保留至 `annualPaymentCNY` / `annualMonthlyEquivalentCNY` 字段，常规 `amountCNY` 仍以主计费周期（月付原价）为准。

---

## 四、URL 安全与人工复核清单（禁止自动改写）

| `displayOrder` | 品牌 | 原始 `registrationUrl` | 风险类型 | 复核要求 |
| :---: | :--- | :--- | :--- | :--- |
| 25 | 鲤云 | `https://ly888.liydl.com:8888/#/register?code=NQtRyXxd` | `non_standard_port` (`:8888`) | 仅链接记录，需复核非常规端口服务稳定性与证书 |
| 31 | 浪网 | `http://haozevpn.wavenetaff.com/#/?code=DsIhwoFs` | `http_plaintext` | 仅链接记录且使用明文 HTTP，存在传输劫持风险 |
| 33 | 山水云 | `https://47.86.34.254:5210/#/register?code=jkziWeb8` | `bare_ip` + `non_standard_port` (`:5210`) | 裸 IP 加非标准端口，需核查证书合法性与域名可用性 |
| 37 | 熊猫 | `https://cl888.cailudl.com:9999/#/register?code=kBhb2LlC` | `non_standard_port` (`:9999`) | 仅链接记录，需复核非常规端口访问可达性 |
| 38 | 秒秒云 | `https://141.11.77.26/#/register?code=g3bq7bpK` | `bare_ip` | 裸 IP 访问，需核查 TLS 证书与跳转风险 |
| 39 | 锦云 | `https://216.236.63.115/#/register?code=BIGc8qrQ` | `bare_ip` | 裸 IP 访问，需核查 TLS 证书与跳转风险 |
| 43 | 无忧链接 | `https://haozevpn.fireflyaff.com/#/?code=XQ4fNPfi` | `duplicate_domain_cross_brand` | 与 firefly 共用域名 `haozevpn.fireflyaff.com`，仅链接记录，待辨别主体 |
| 49 | firefly | `http://haozevpn.fireflyaff.com/#/?code=t1Xo1DdU` | `http_plaintext` + `duplicate_domain_cross_brand` | 明文 HTTP 且与无忧链接共用域名，待辨别主体及 TLS 风险 |

---

## 五、缺失资料清单

### 5.1 仅链接待补充资料品牌（共 10 家，`status: 'draft'`, `detailStatus: 'pending_details'`）

以下 10 家品牌目前仅在 `sources/providers.json` 中存有名称与待核验注册链接，`plans` 为空、`descriptionSource` 缺失、`couponSource` 缺失：

1. **跨界云** (`#13`, `https://haozevpn.kuajieaff.com/#/?code=dp4EdOAa`)
2. **唯兔云** (`#16`, `https://haoze.v2yunvipaff.com/#/?code=trJG2874`)
3. **鲤云** (`#25`, `https://ly888.liydl.com:8888/#/register?code=NQtRyXxd` — 非标准端口 `:8888`)
4. **U1S1** (`#29`, `https://haoze.vipaff.cc/#/?code=TV9ROgLG`)
5. **浪网** (`#31`, `http://haozevpn.wavenetaff.com/#/?code=DsIhwoFs` — 明文 HTTP)
6. **微风网络** (`#36`, `https://vip01.breezenetaff.com/#/?code=JxFsshSn`)
7. **熊猫** (`#37`, `https://cl888.cailudl.com:9999/#/register?code=kBhb2LlC` — 非标准端口 `:9999`)
8. **无忧链接** (`#43`, `https://haozevpn.fireflyaff.com/#/?code=XQ4fNPfi` — 与 firefly 同域名)
9. **二猫云** (`#48`, `https://august.ermaoaff.com/#/register?code=EDo6hBTI`)
10. **firefly** (`#49`, `http://haozevpn.fireflyaff.com/#/?code=t1Xo1DdU` — 明文 HTTP + 与无忧链接同域名)

### 5.2 风险归档品牌（共 2 家，`status: 'risk_hold'`, `riskArchive: true`）

1. **奈云** (`#15`, `https://www.anyaff.cc?path=register&code=A612DB2z`)：资料报告 2026 年 6 月跑路失联，留存 1 条历史参考套餐（`¥10.60/月 / 168GB/月`），仅存档警示，待独立核查后定稿。
2. **隐云** (`#30`, `https://wkacc.xyz/?code=711d7afb`)：资料报告“与奈云同运营主体且官网及支付通道严重异常”，留存 1 条历史参考套餐（`¥25.00/月 / 150GB/月`），仅存档警示；**同主体指控在未取得独立客观证据前不得在公开正文断言**。

### 5.3 全库通用缺失字段（全 57 家均待补充）

- `officialUrl`：57 家均缺独立官网核验记录（仅有推广注册链接 `registrationUrl`）。
- `verifiedAt` / 实测报告：57 家均未开展真实购买、节点延迟、晚高峰吞吐、解锁实测与退款实测。
- `clients` 兼容限制核验：如 **光年梯**（`#2`）存在第三方报告的客户端兼容限制提示，需人工下单与客户端实测验证。
- 退款条款与 TOS 细节：全库仅少数品牌在简介中提及“3天无理由退款”“24小时退款”，缺少完整服务条款文本与实际退款周期记录。

---

## 六、Logo 候选人工审查表（16 条候选 + 41 家缺失）

`sources/logo-candidates.json` 中的 16 条候选目前 `verified` 全部为 `false`，**在完成官方授权核验、安全检查（防恶意文件/SVG）并本地化前，界面统一以文字铭牌/首字徽章渲染，严禁直接引用未核验图床链接或显示为官方认证图标**。

| 序号 | 候选名称 | 匹配数据库品牌 (`displayOrder`) | 候选 URL | `verified` | 直链格式检查 | 专项风险与人工审查意见 |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| 1 | 瞬云 | 瞬云 (`#6`, 前八) | `https://i.ibb.co/DHLgNf1d/Gemini-Generated-Image-7oufv07oufv07ouf-1.png` | `false` | `.png` 直链 | **文件名含 `Gemini-Generated-Image`，疑似 AI 生成图而非品牌官方 Logo**，须核实官方品牌标识后替换或确认授权 |
| 2 | 寰宇云 | 寰宇云 (`#41`) | `https://i.ibb.co/wrhvStSP/Gemini-Generated-Image-8su9c18su9c18su9-1.png` | `false` | `.png` 直链 | **文件名含 `Gemini-Generated-Image`，疑似 AI 生成图**，须核实官方商标授权 |
| 3 | 极连云 | 极连云 (`#1`, 前八) | `https://i.ibb.co/5XvXTMxR/photo-2025-12-14-16-40-25.jpg` | `false` | `.jpg` 直链 | 待与官方官网/面板图标比对确认后本地化 |
| 4 | 光年梯 | 光年梯 (`#2`, 前八) | `https://i.ibb.co/Gv8rp8rk/photo-2026-04-15-13-24-38.jpg` | `false` | `.jpg` 直链 | 待与官方官网/面板图标比对确认后本地化 |
| 5 | 极速云 | 极速云 (`#42`) | `https://i.ibb.co/qF3fTyK4/jisu-LOGO.png` | `false` | `.png` 直链 | 注意区分 `极速云` (`#42`) 与 `极速cloud` (`#28`)，须核实归属后本地化 |
| 6 | 全球云 | 全球云 (`#51`) | `https://i.ibb.co/4Zzh2Qk6/image.png` | `false` | `.png` 直链 | 待核验官方授权后本地化 |
| 7 | 光速云 | 光速云 (`#22`) | `https://i.ibb.co/FkYmVdyN/logo.jpg` | `false` | `.jpg` 直链 | 待核验官方授权后本地化 |
| 8 | 山海机场 | 山海机场 (`#44`) | `https://ibb.co/dsVwTgx2` | `false` | **非图片直链（HTML 网页）** | **必须人工提取真实图片直链并检查源文件格式与授权，不可直接嵌入 `<img>`** |
| 9 | 奈云 | 奈云 (`#15`, **风险归档**) | `https://i.ibb.co/RTB2cqwW/image.png` | `false` | `.png` 直链 | **属 `risk_hold` 风险品牌**，不进入正常推荐展示，仅存档备查 |
| 10 | 隐云 | 隐云 (`#30`, **风险归档**) | `https://i.ibb.co/FCC7ptp/logo.webp` | `false` | `.webp` 直链 | **属 `risk_hold` 风险品牌**，不进入正常推荐展示，仅存档备查 |
| 11 | Edge-X | Edge-X (`#24`) | `https://i.ibb.co/F4VvFN55/edge.jpg` | `false` | `.jpg` 直链 | 待核验官方授权后本地化 |
| 12 | lizione | lizione (`#19`) | `https://i.ibb.co/PGkmP1rg/lizione.jpg` | `false` | `.jpg` 直链 | 待核验官方授权后本地化 |
| 13 | 山水云 | 山水云 (`#33`) | `https://i.ibb.co/LD8J8vN2/image.jpg` | `false` | `.jpg` 直链 | 品牌注册链接为裸 IP+非标准端口，Logo 待官方核验 |
| 14 | 可达加速器 | 可达加速器 (`#21`) | `https://i.ibb.co/DBnJmbc/image.jpg` | `false` | `.jpg` 直链 | 待核验官方授权后本地化 |
| 15 | 迅达VPN | 迅达VPN (`#50`) | `https://i.ibb.co/Sw0nyMS8/image.jpg` | `false` | `.jpg` 直链 | 待核验官方授权后本地化 |
| 16 | 边界云加速器 | 边界云加速器 (`#9`) | `https://i.ibb.co/RpffcYng/image.jpg` | `false` | `.jpg` 直链 | 待核验官方授权后本地化 |

- **缺失 Logo 候选的品牌（共 41 家）**：包含前八席位中的 **5 家**（快狸、大佬云、速界、环球梯、神行加速）、其余 26 家有资料正常品牌，以及全部 10 家仅链接待补充资料品牌。在获得授权图标前，统一通过 `logo.fallbackText` 渲染纯文字/编码徽章。
