# NEXUS GUIDE V4.1 字段级数据溯源说明 (`field-provenance`)

> **摄入与核对基线日期 (`ingestedAt`)**：`2026-12-10`  
> **独立核验状态 (`verifiedAt`)**：全库 57 家均为 `null`（所有原始资料均未完成独立购买、节点实测、优惠码结账与商标授权核验）  
> **私有源目录**：`sources/`（严禁复制到 `static/` 或 `public/`）  
> **统一数据出口**：`src/lib/data/providers.ts`

---

## 一、证据类型分级定义 (`evidenceType`)

| 证据类型枚举 | 含义与可信边界 | UI 展示与筛选约束 |
| :--- | :--- | :--- |
| `user_supplied_unverified` | 业主/整理方提供的参考文本与推广链接清单（`providers.json`、`product-source.txt`、`logo-candidates.json`）。 | 必须明确标注“待核验/参考资料”，不得渲染已核验购买按钮或官方认证评分。 |
| `third_party_directory_reference` | 原始字段 `source` 所指第三方目录站（`https://clash-jichang.com/airport/`）或仅具名待补充链接项。 | 仅作为出处溯源存档，不作为真实性背书。 |
| `deterministic_derived` | 由构建期/工程脚本依据严格规则从原始字段确定性派生（如 `slug`、`monthlyEquivalentCNY`、`unitPricePerGB`、`directoryOrder`、`urlSecurityWarnings`）。 | 原文字段（`priceRaw`、`trafficRaw`、`registrationUrl`、`couponSource`）始终一字不改同步保留，供人工与前端对照。 |
| `manual_risk_flag` | 针对风险线索（跑路公告、高危关联、HTTP、裸 IP、非标准端口、跨品牌同域名）添加的人工复核警示标记。 | 风险归档品牌永远排除出正常排行榜；警告项强制提示人工核查。 |

---

## 二、品牌级 (`Provider`) 字段溯源表

| 字段名 | 类型 | 原始来源 | 派生/校验规则 | 证据类型 | 核验日期 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | `providers.json[].displayOrder` + `slug` | `provider-{两位数displayOrder}-{slug}` | `deterministic_derived` | `null`（基线 `2026-12-10`） |
| `slug` | `string` | `providers.json[].name` | 人工映射为全局唯一小写 ASCII 标识符，供 `/service/{slug}/` 路由使用 | `deterministic_derived` | `null`（基线 `2026-12-10`） |
| `name` | `string` | `providers.json[].name` | 原样保留，不改写大小写或括号 | `user_supplied_unverified` | `null` |
| `sourceName` | `string \| null` | `providers.json[].sourceName` & `product-source.txt` 标题 | 原样保留；10 家仅链接品牌原始缺失，置为 `null` | `user_supplied_unverified` | `null` |
| `registrationUrl` | `string` | `providers.json[].registrationUrl` & `product-source.txt` 注册链接 | **一字不改**（禁止修改邀请码参数、域名、端口或将 `http://` 自动改为 `https://`） | `user_supplied_unverified` | `null` |
| `officialUrl` | `string \| null` | 无 | 尚未独立核验独立官网，统一置 `null` | `null`（待核验） | `null` |
| `status` | `'pending_verification' \| 'draft' \| 'risk_hold'` | `providers.json[].status` + `plans.length` | 奈云、隐云为 `'risk_hold'`；`plans=[]` 的 10 家置为 `'draft'`；其余 45 家为 `'pending_verification'` | `deterministic_derived` | `null` |
| `detailStatus` | `'has_plans' \| 'pending_details' \| 'risk_archived'` | `providers.json[].plans` + `status` | 区分有资料、仅链接待补充（`pending_details`）与风险归档 | `deterministic_derived` | `null` |
| `sourceStatus` / `verification` / `publishLink` | 原始枚举 | `providers.json[]` | 保留源 JSON 状态，`publishLink` 固定 `false` | `user_supplied_unverified` | `null` |
| `isPurchaseEnabled` | `false` | 业务安全策略 | 未独立核验前全部禁止开放公开购买按钮 | `deterministic_derived` | `null` |
| `isTop8` / `top8Rank` | `boolean` / `1..8 \| null` | `product-source.txt` 顶部顺序 & `providers.json` 前 8 项 | 严格锁定 1.极连云 2.光年梯 3.快狸 4.大佬云 5.速界 6.瞬云 7.环球梯 8.神行加速 | `user_supplied_unverified` | `null` |
| `sourceDisplayOrder` | `number` | `providers.json[].displayOrder` | 保留原始 1–57 顺序编号 | `user_supplied_unverified` | `null` |
| `directoryOrder` | `number \| null` | `TOP8_ORDER` + 种子 `NEXUS_GUIDE_V4_1_20261210` | 前 8 为 `1..8`；其余 37 家有资料正常品牌按 FNV-1a + Mulberry32 洗牌赋 `9..45`；10 家草稿与 2 家风险品牌为 `null` | `deterministic_derived` | `null` |
| `pendingDetailsOrder` | `number \| null` | 种子 `NEXUS_GUIDE_V4_1_20261210:PENDING_DETAILS` | 10 家仅链接草稿品牌按确定性随机顺序赋 `1..10` | `deterministic_derived` | `null` |
| `placement` | `'sponsored' \| 'directory'` | `providers.json[].placement` | 前 8 为 `sponsored`，其余为 `directory` | `user_supplied_unverified` | `null` |
| `riskArchive` / `riskReason` | `boolean` / `string \| null` | `providers.json[]` + `product-source.txt` #38/#39 + `DATA-NOTES.md` | 仅奈云、隐云为 `true`，记录待独立复核原因 | `manual_risk_flag` | `null` |
| `couponSource` | `string` | `providers.json[].couponSource` & `product-source.txt` 优惠码 | **原样保留大小写与括号说明**（10 家缺失置空串 `""`） | `user_supplied_unverified` | `null` |
| `couponCode` | `string \| null` | `couponSource` | 仅提取确定优惠码字符（9 家），严格保持原始大小写；`无` 或多周期自带折扣置 `null` | `deterministic_derived` | `null` |
| `couponStatus` | `'unverified'` | 核验状态策略 | 全部优惠码未经结账实测，恒为 `'unverified'` | `deterministic_derived` | `null` |
| `couponScopeNote` | `string \| null` | `couponSource` + `descriptionSource` + `plans` | 记录排除条款或适用条件（如神行加速冲突、云界线首单） | `deterministic_derived` | `null` |
| `descriptionSource` | `string \| null` | `providers.json[].descriptionSource` & `product-source.txt` 简介 | 原文保留（仅链接品牌为 `null`） | `user_supplied_unverified` | `null` |
| `claimedSpecs` | `{ regions, lineTypes, protocols, clients, deviceLimit, refundPolicy }` | `descriptionSource` + `plans[].featuresSource` | 正则抽取“宣传声称项”，全部带 `verified: false`，未提及置 `null`，禁止当作实测事实 | `deterministic_derived` | `null` |
| `limitations` | `string[]` | 核验边界规则 | 声明带宽/SLA/解锁/不限设备/永久有效/退款均未经独立实测，优惠码未验证适用范围 | `deterministic_derived` | `null` |
| `reviewNotes` | `string[]` | `providers.json[].reviewNote` + 专项核验规则 | 保留“核验后发布”及特殊套餐、折扣冲突、安全 URL、光年梯客户端兼容提示等 | `manual_risk_flag` | `null` |
| `conflicts` | `ConflictRecord[]` | 跨源逐条比对 (`providers.json` vs `product-source.txt`) | 记录神行加速缺失套餐与折扣冲突、鲲鹏/大哥云试用歧义、同域名交叉等 | `deterministic_derived` | `null` |
| `missingOrConflictingPlans` | `MissingOrConflictingPlan[]` | `product-source.txt` vs `providers.json` | 专门存档神行加速在 `product-source.txt` 存在但 `providers.json` 缺失的“基础包” | `user_supplied_unverified` | `null` |
| `urlSecurityWarnings` | `UrlSecurityWarning[]` | `new URL(registrationUrl)` + 全库域名聚合 | 自动检测 `http_plaintext`、`bare_ip`、`non_standard_port`、`duplicate_domain_cross_brand` | `manual_risk_flag` | `null` |
| `logo` | `LogoCandidateRef` | `sources/logo-candidates.json` | 匹配 `name`，保留 `candidateUrl` 与 `verified: false`，检测直链格式及 `Gemini-Generated-Image` AI 图风险，未本地化统一用 `fallbackText` | `user_supplied_unverified` | `null` |
| `sources` | `SourceProvenance[]` | 本地 3 份源文件 + `providers.json[].source` | 精确标注源文件锚点（`displayOrder`、`section`、`logo-candidates` 与外部目录 URL） | `deterministic_derived` | `null` |
| `verifiedAt` / `ingestedAt` | `string \| null` / `string` | 核验流程状态 | `verifiedAt` 恒为 `null`；`ingestedAt` 为 `'2026-12-10'` | `deterministic_derived` | `null` |

---

## 三、套餐级 (`Plan`) 字段溯源表

| 字段名 | 类型 | 原始来源 | 标准化与计算规则 | 证据类型 |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | `provider.slug` + 序号 | `{slug}-plan-{1..N}` | `deterministic_derived` |
| `name` | `string` | `plans[].name` | 原样保留 | `user_supplied_unverified` |
| `priceRaw` | `string` | `plans[].priceRaw` | **原文一字不改** | `user_supplied_unverified` |
| `trafficRaw` | `string` | `plans[].trafficRaw` | **原文一字不改** | `user_supplied_unverified` |
| `featuresSource` | `string` | `plans[].featuresSource` | **原文一字不改** | `user_supplied_unverified` |
| `amountCNY` | `number \| null` | `priceRaw` | 提取当前计费周期主金额（月付/年付/一次性实付人民币金额）；试用价格歧义（鲲鹏加速、大哥云）置 `null` | `deterministic_derived` |
| `currency` | `'CNY'` | `priceRaw` (`¥`) | 全库均为人民币计价 | `user_supplied_unverified` |
| `billingCycle` | `BillingCycle` | `priceRaw` + `provider.riskArchive` | 识别为 `monthly` (133)、`yearly` (26)、`one_time` (30)、`trial_ambiguous` (2)、`historical_monthly` (2) | `deterministic_derived` |
| `monthlyEquivalentCNY` | `number \| null` | `amountCNY` & `billingCycle` | `monthly` 取 `amountCNY`；`yearly` 取 `round(amountCNY / 12, 2)`；`one_time` 与 `trial_ambiguous` 置 `null` | `deterministic_derived` |
| `annualPaymentCNY` / `annualMonthlyEquivalentCNY` | `number \| null` | `priceRaw` | 记录年付套餐实付额，以及神行加速/榴莲云在月付备注里给出的“年付¥X折合¥Y/月”阶梯选项 | `deterministic_derived` |
| `promoPriceCNY` | `number \| null` | `priceRaw` | 记录云界线标注的`（用码首单¥X）`金额，不影响 `amountCNY` 原价基准 | `deterministic_derived` |
| `trafficGB` | `number \| null` | `trafficRaw` | 提取 GB 数值（如 `60`、`1000`、`600`、`1`）；`限量体验` 置 `null` | `deterministic_derived` |
| `trafficResetCycle` | `TrafficResetCycle` | `trafficRaw` + `billingCycle` | 严格区分：`monthly` (158，含月付及按月重置的年付)、`yearly` (1，仅灯塔机场 `1000GB/年`)、`one_time_never_reset` (30)、`trial_limited` (2)、`historical_monthly` (2) | `deterministic_derived` |
| `monthlyTrafficEquivalentGB` | `number \| null` | `trafficGB` & `trafficResetCycle` | `monthly` 等于 `trafficGB`；`yearly` 取 `round(1000/12, 2) = 83.33`；一次性与试用置 `null` | `deterministic_derived` |
| `unitPricePerGB` | `number \| null` | `amountCNY` / `monthlyEquivalentCNY` / `trafficGB` | 月重置：`monthlyEquivalentCNY / trafficGB`；年度总流量 (`yearly`) 与一次性包 (`one_time_never_reset`)：`amountCNY / trafficGB`（精确至 4 位小数） | `deterministic_derived` |
| `discountCondition` | `string \| null` | `priceRaw` + `featuresSource` | 记录折扣排除（神行加速）、四舍五入差异（灯塔/花云/寰宇云）、首单用码条件（云界线）、流量重置包（环球梯）及一次性宣称提示 | `deterministic_derived` |
| `priceAmbiguous` | `boolean` | `priceRaw` | 仅鲲鹏加速 `试用体验` 与大哥云 `试用体验包` 为 `true` | `deterministic_derived` |
| `isHistorical` | `boolean` | `provider.riskArchive` | 奈云、隐云历史参考套餐为 `true` | `deterministic_derived` |
| `verificationStatus` / `isPurchaseAllowed` | `'unverified' \| 'risk_archived'` / `false` | 核验边界规则 | 全库禁止开放购买按钮 | `deterministic_derived` |
