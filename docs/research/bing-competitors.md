# NEXUS GUIDE V4.1 — Bing 竞品研究与官方规范调研报告

- **调研日期**：2026-12-10
- **调研角色**：NEXUS GUIDE V4.1 Bing 竞品研究与产品资料核验员
- **数据来源**：`search_web` 实时网页检索结果、工作区 [`RESEARCH.md`](file:///Users/macbook/Desktop/daoyiblog.com/sources/RESEARCH.md) 与 [`MASTER-PROMPT.md`](file:///Users/macbook/Desktop/daoyiblog.com/sources/MASTER-PROMPT.md)

> [!IMPORTANT]
> **检索口径与事实边界声明**：
> 1. 本次调研通过 `search_web` 网页索引检索完成，**不是**在真实本地 Bing（CN/Global 地区、桌面/移动设备）执行的前 20 自然 SERP 抓包记录，也**未**执行 RDAP 域名注册查询、Wayback/历史快照抓取或连续周度排名追踪。
> 2. 严禁依据本次结果声称任何竞品在 Bing“长期霸榜”或断言精确实时排名位次；所有涉及未直接访问的页面细节、竞品自述测速或“独立评测”方法论均标注为“来源声称/未独立验证”。
> 3. 对于直接检索未返回收录结果的域名（如 `tizidaren.com`、`tiziboke.cc`、`jichangdaquan.org`），报告中明确标注“`site:` 未直接检索到/索引受限”，同时补充品牌词及同源镜像域名的检索观察。

---

## 一、`RESEARCH.md` 竞品站点核查分析

| 竞品目标 | `site:` 直接收录状态 (2026-12-10) | 品牌/跨站检索状态 | 页面类型 | 内容结构 | 更新方式线索 | 缺失维度与可观测局限 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`tizidaren.com`**（含 `/jichang-tuijian/`） | 未检索到直接结果 | 检索“tizidaren / 梯子达人”命中多条 `tizidaren.com` 页面 | 导航 + 测评聚合博客 | 设机场推荐、梯子推荐、性价比/便宜/免费/专线梯子、梯子对比表、优惠码、客户端教程（如 v2rayN）、FAQ、广告披露、隐私与服务条款、`tizidaren.com/sitemap` | 页面显示常态化更新日期（检索摘要见 `2026-11-30`）；站内提供独立 HTML Sitemap | 含返佣推广（Affiliate）；缺少可复核的晚高峰分运营商（电信/联通/移动）原始测试样本与基线日志；本次未完成 RDAP/历史快照核验 |
| **`tiziboke.cc`** | 未检索到直接结果 | 检索“tiziboke / 梯子博客”命中 `tiziboke.cc` 与 `tiziboke.blog` | 专题集群型知识库与导航站 | 机场推荐排行榜、按预算分档（10-20/20-30/30-50+元）、ChatGPT/AI 与流媒体垂直专题、品牌档案（如光速云、一翻云、唯兔云）、客户端教程、排障指南（DNS/TUN/规则） | 主域名 `.cc` 与 `.blog` 并行出现（疑似多域名/迁移备份）；声称采用多维加权评分与不接受付费上榜原则 | 商业独立性及加权评分原始数据未独立验证；未获取 `tiziboke.cc` 与 `tiziboke.blog` 的 canonical 主从关系与历史快照 |
| **`jichangdaquan.org`**（含 `/ranking/`） | 未检索到直接结果（搜索提示在当前索引库无匹配） | 泛词“机场大全”命中第三方排行榜、GitHub 列表及同类导航站（如 `gate-rank.com`） | 大规模目录/排行榜站（来源 `RESEARCH.md` 标注） | 行业常见结构为大规模服务商名录、分类推荐（高端专线/中端中转/入门）、避坑建议 | 域名可访问性/索引收录波动大（索引受限或域名迁移） | 当前无法从公开索引读取 `jichangdaquan.org/ranking/` 实时 DOM 与正文；目录型站点普遍缺乏单品牌条款深度核验 |
| **`jichangku.cc`** | 仅返回域名文本，无完整摘要 | 检索“机场库”命中 `jichangku.net` 及同名介绍 | 独立评测、对比与导航站 | 主打线路识别（直连/中转/BGP/IPLC）、流媒体与 AI 解锁、客户端兼容、避坑预警与跑路黑名单 | `.cc` 索引信号较弱，活跃索引可见于 `jichangku.net`（待核验是否同一主体或仿冒） | 官网自述测试与评分方法**未独立验证**；缺少公开的原始测速数据集与样本时间戳 |
| **`jichangit.blog`**（机场IT研究所） | 直接命中 6 条以上站内结果 | 内容丰富、结构化程度高 | 技术科普 + 结构化套餐数据库博客 | 1）20 家主流机场统一核验数据库（标注核验日期如 2026-12，缺失标注“暂无核验数据”）；2）最多 3 家并排对比与硬性筛选；3）品牌深度专题（如唯兔云，公开披露 Affiliate）；4）IEPL/IPLC、BGP、原生/家宽/广播 IP（APNIC/RIPE/WHOIS）科普；5）开源客户端 GitHub 版本核验中心 | 有明确核验日期标注（`2026-12`），拒绝虚假测速 | 覆盖品牌数量仅 20 家（深度集中在主推合作品牌）；未获取后台源码及全部页面结构化数据校验情况 |
| **`github.com/jichangyyds-net/jichang-tuijian-shice`** | 直接命中仓库与对应官网 `jichangyyds.com` / `.net` | 命中 GitHub 文档与多篇评测引用 | 开源 Markdown 仓库 + 配套站点 | 收录具名可核实官网服务商、晚高峰（20:30–22:30 连续三天）实测记录、每 GB 成本对照、公开编辑评分算法、明示合作与纯价格对照表、189 条选购问答、风险名单 | 依托 GitHub 提交历史更新，通过域名注册时间交叉判断运营年限 | 仓库内测试记录为项目方自述（`RESEARCH.md` 标注“未独立验证”）；GitHub Markdown 在普通用户端的交互式硬性排除筛选体验有限 |
| **`clash-jichang.com/airport/`** | 直接命中多条 `clash-jichang.com` 页面（部分关联 `clashjichang.cc` / GitHub 镜像） | 与本次核心品牌样本高度关联 | 聚合导航与评测博客 | 机场推荐与评测、优惠码与避坑指南、Clash/Shadowrocket/sing-box 教程、流媒体/AI 账号合租（如 Netflix/ChatGPT Plus 合租）、协议科普（VLESS/Hysteria2/AnyTLS） | 依托博客与配套 GitHub 仓库更新 | 工作区 `providers.json` 的 57 条记录均标注 `source: https://clash-jichang.com/airport/`，但其中包含宣传参数（2.5Gbps、99.9% SLA、原生IP、无限制设备等）与疑似冲突信息，**必须逐项官方核验** |

---

## 二、核心词公网检索特征与内容缺口分析（2026-12-10）

通过 `search_web` 分别检索以下 15 个核心关键词及组合：
- **通用核心词**：`"机场推荐"`、`"机场排行榜"`、`"梯子推荐"`、`"VPN推荐"`、`"便宜机场"`、`"专线机场"`、`"Clash机场"`
- **前八合作品牌词**：`"极连云"`、`"光年梯"`、`"快狸"`、`"大佬云"`、`"速界"`、`"瞬云"`、`"环球梯"`、`"神行加速"`

### 1. 通用核心词 SERP 生态观察
1. **主导页面形态**：
   - **GitHub 开源清单类**（如 `jichangyyds-net/jichang-tuijian-shice`、`everett7623/airport-recommendations-2026`、`jichangtuijian2/airport-recommendation`、`jichangx/2026-jichangcha-tuijian`、`OpenNetCN/clash`）在索引中占据极强存在感，优势在于更新频繁、Markdown 表格清晰、明确区分合作位与纯价格表。
   - **独立评测博客与导航站**（如 `jichangit.blog`、`tizidaren.com`、`tiziboke.cc/.blog`、`clash-jichang.com`、`ermao.net`、`clashx.pro`、`wallmama.com`）通常围绕“预算分档 + 专线/中转科普 + 客户端教程 + 防跑路月付建议”组织专题。
2. **传统 VPN 与“机场”的意图分化**：
   - 检索 `"VPN推荐" "梯子推荐" 2026` 时，海外商业 VPN（NordVPN、ExpressVPN、Proton VPN、Surfshark）与国内订阅制“机场”同时出现；两类用户在隐私合规、客户端形态、网络抗封锁、支付方式和价格预期上存在本质差异，需要独立专题边界说明，不可混淆概念。
3. **品牌词长尾生态**：
   - 前八品牌（极连云、光年梯、快狸、大佬云、速界、瞬云、环球梯、神行加速）在公网普遍存在**大量仿冒/返利镜像站**（如极连云同时出现 `jiliancloud.org`、`jilianyun.org`、`jilian.app`、`haozevpn02.jlyvipaff.com`；神行加速出现 `shenxingjc.my`、`shenxingjc.homes`；光年梯出现 `gnianti.app`、`guangnianti.org`、`guangnianti.app`、`guangniantigw.org`）。普通用户极难辨别哪一个是真正官方入口、哪一个是返佣落地页。

### 2. 现有竞品的共性缺失维度（NEXUS GUIDE V4.1 差异化机会）
1. **宣传与实证未严格分离**：绝大多数导航站直接复制服务商宣传文案（如“2.5Gbps”、“99.9% SLA”、“全原生 IP”、“无限设备”、“晚高峰不限速”），缺少“来源声称 vs 实测/条款核验状态”标注。
2. **缺乏硬性条件排除式筛选**：多数站点直接按佣金或主观推荐排序，没有先按用户硬性约束（预算上限、设备系统、所需客户端协议、付款周期偏好、单月流量下限、是否接受专用客户端）排除不匹配选项。
3. **计费口径混淆**：普遍存在“年付折合月价 vs 实际一次性支付总额”、“月重置流量 vs 年度总流量（如 1000GB/年）”、“流量重置日 vs 自然月”、“优惠码适用限制（如排除特惠年付包）”混写问题。
4. **品牌仿冒与风险档案不透明**：对已停服/跑路项目（如奈云）与高危异常项目（如隐云）缺少克制、可溯源的风险状态档案；对品牌多词映射（如极连云机场 / 极连云加速VPN / 极连云加速器 / 极连云IP）缺少严谨的概念区分。
5. **客户端兼容限制滞后**：如光年梯“关闭通用订阅、常规套餐转向专用客户端”的第三方变更报告，与大量导航站仍照抄“不限客户端、全面支持 Clash”的陈旧资料严重矛盾。

---

## 三、Bing Webmaster Guidelines (`webmaster-guidelines-30fba23a`) 与 IndexNow 官方规范要点

根据 `search_web` 检索到的 Microsoft Bing 官方文档（`bing.com/webmasters/help/webmaster-guidelines-30fba23a`、`bing.com` IndexNow 指南及 `indexnow.org` 规范）整理如下：

### 1. Bing Webmaster Guidelines 核心要点（含 Copilot / AI Grounding 适配）
1. **传统 SEO 与 AI Grounding 统一基础**：清晰的抓取效率、索引准确性、页面结构化语义和权威信号同时决定传统搜索排名以及 Microsoft Copilot、AI Grounding API 的引用资格。
2. **内容发现与抓取机制**：
   - 使用 XML Sitemap（仅包含返回 `200` 且可索引的规范 URL，提供真实 `lastmod` 时间戳）向 Bing 传递重要性和新鲜度信号。
   - 合理配置 `robots.txt` 管理抓取预算，避免 CDN/WAF 误拦截 Bingbot。
   - URL 变更时使用规范的 `301` 重定向（**至少保留 3 个月**）并结合 `canonical` 标签消除重复内容。
3. **内容质量与结构化表达（GEO 友好）**：
   - 原创、透明、直接回答用户核心意图，事实陈述与主观观点分离。
   - 表格、定义、实体关系清晰自包含，便于搜索引擎及大语言模型抽取；结构化数据（Schema.org）必须严格匹配页面可见事实，禁止虚构评分或滥用标记。
4. **严禁违规与滥用行为**：
   - 禁止门页（Doorway pages）、关键词堆砌、隐藏文本、伪装（Cloaking）、链接操纵/站群互链、买垃圾外链、刷点击、恶意软件/钓鱼跳转以及误导性结构化数据。违规将导致降权甚至从 Bing 索引彻底移除（Delisting）。
5. **Bing Webmaster Tools (BWT) 实操**：由站点业主验证所有权后，提交 Sitemap、使用 URL Inspection 检查抓取/索引状态、运行 Site Scan 排查技术错误并跟踪 Recommendations。

### 2. IndexNow 官方协议与 Bing 提交规范
1. **核心机制**：由 Microsoft Bing 与 Yandex 联合发起的开放推式（Push）索引协议。向任一支持端点（如共享全局端点 `https://api.indexnow.org/indexnow` 或 Bing 直连端点 `https://www.bing.com/indexnow`）提交变更通知，会自动同步至参与网络。
2. **密钥与校验**：
   - 生成 `8` 至 `128` 位字符的密钥（合法字符集：`a-z`、`A-Z`、`0-9`、`-`）。
   - 在网站根目录托管 `{your-key}.txt`（例如 `https://example.com/{key}.txt`），文件内容仅包含密钥本身以验证域名所有权；批量 POST 时可显式携带 `keyLocation`。
3. **提交格式与响应码**：
   - 单条变更可使用 URL 编码后的 `HTTP GET`；批量变更使用 `HTTP POST`（`Content-Type: application/json; charset=utf-8`，包含 `host`、`key`、`keyLocation`、`urlList`）。
   - 响应码：`200 OK` / `202 Accepted` 表示已接收（**不保证立即抓取或索引**）；`400` 格式错误；`403` 密钥校验失败；`422` URL 与 Host 不匹配；`429` 触发速率/频次限制。
4. **官方最佳实践约束**：
   - **仅提交真实新增、修改或删除的 URL**，禁止在接入后把未变更的全站历史 URL 重复倾倒至 IndexNow。
   - **不能替代 XML Sitemap**：Sitemap 负责全站结构存档与深度发现，IndexNow 负责实时增量变更通知，两者需协同使用。
   - 可在 Bing Webmaster Tools 的 IndexNow 面板持续监控提交量与日志。

---

## 四、检索来源链接清单（2026-12-10）

- `tizidaren.com` 相关检索来源：`https://tizidaren.com`、`https://tizidaren.com/sitemap`、`https://who.is`、`https://name.com`、`https://clashx.pro`
- `tiziboke.cc` 相关检索来源：`https://tiziboke.cc`、`https://tiziboke.blog`、`https://teapotium.com`
- `jichangdaquan.org` 与泛词相关来源：`https://gate-rank.com`、`https://passwalla.com`、`https://tiziwiki.com`、`https://gptvpnhelper.com`、`https://wallmama.com`、`https://clashx.pro`
- `jichangku.cc` 相关检索来源：`https://jichangku.cc`、`https://jichangku.net`、`https://runtushare.net`、`https://clashios.com`、`https://gfwoff.org`
- `jichangit.blog` 相关检索来源：`https://jichangit.blog`
- GitHub 竞品与开源项目来源：`https://github.com/jichangyyds-net/jichang-tuijian-shice`、`https://jichangyyds.com`、`https://jichangyyds.net`、`https://github.com/everett7623/airport-recommendations-2026`
- `clash-jichang.com` 相关检索来源：`https://clash-jichang.com`、`https://clashjichang.cc`
- 品牌与规范相关检索来源：`https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a`、`https://indexnow.org`、`https://www.bing.com/indexnow`、`https://api.indexnow.org/indexnow`
- 风险与品牌核查补充来源：`https://jiliancloud.org`、`https://jilianyun.org`、`https://jilian.app`、`https://guangnianti.org`、`https://guangnianti.app`、`https://guangniantigw.org`、`https://jichangtuijian1.com`、`https://aijichang.blog`、`https://jichangclash.my`、`https://dalaoyungw.com`、`https://sujie168.com`、`https://jichangbest.homes`、`https://shenxingjc.my`、`https://shenxingjc.homes`、`https://fireflyyun.org`、`https://wuyoulink.net`、`https://ermao.net`、`https://pyjichang.com`、`https://cuanmu.com`、`https://tuijianvpn.com`、`https://guatizi.com`
