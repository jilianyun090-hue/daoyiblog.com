# NEXUS GUIDE V4.1 — QA、安全与性能最终验收报告

- **验收日期**：2026-12-10
- **验收角色**：NEXUS GUIDE V4.1 QA、安全与性能验收工程师
- **项目版本**：`nexus-guide-v4@4.1.0`
- **工作区路径**：`/Users/macbook/Desktop/daoyiblog.com`
- **总体结论**：**工程构建、数据一致性、静态产物 SEO/死链/JSON-LD、安全隔离与 E2E 交互全部通过当前阶段验收（实验室交付就绪）**；商业外链开放、自主测速结论与搜索引擎真实提交受 [`BLOCKERS.md`](file:///Users/macbook/Desktop/daoyiblog.com/docs/research/BLOCKERS.md)（`B-01` 至 `B-11`）物理锁定与外部待办约束，严格保持锁购与待核验标注状态。

---

## 一、独立复核命令与实测结果汇总

以下所有数据均源自本次独立复核会话的真实命令执行输出，未做任何推断或插值。

| 检查维度 | 执行命令 / 工具 | 实测结果 | 状态 |
| :--- | :--- | :--- | :--- |
| **1. 全量数据强校验** | `./node_modules/.bin/pnpm validate:data` | 11 项强校验全部通过（57 家品牌 / 47 家有套餐 / 10 家草稿 / 2 家风险 / 193 条套餐 / 16 条 Logo 候选 / 0 项未处理冲突） | PASS |
| **2. 类型与模板静态检查** | `./node_modules/.bin/pnpm check` | `svelte-kit sync && svelte-check` 报告 `0 errors and 0 warnings` | PASS |
| **3. 静态构建与索引** | `/usr/bin/time -p ./node_modules/.bin/pnpm build` | SSR `245 modules`、Client `285 modules`，Vite 构建 `2.73s`；Pagefind v1.6.0 索引 `196 pages` / `26568 words` 耗时 `0.445s`；全流程总耗时 `real 4.41s` | PASS |
| **4. SEO 与基线安全审计** | `./node_modules/.bin/pnpm test:seo` | 检查 `196` 个静态 HTML、`144` 条 Sitemap 路由，0 缺失 `lang="zh-CN"`、0 缺失 canonical、0 异常 H1、0 未核验可点击购买外链、0 凭据泄露 | PASS |
| **5. 内部死链与 JSON-LD 深度校验** | `node scripts/check-links.mjs` | 扫描 `196` 个 HTML 共 `10760` 个 `<a href="/...">`（`147` 个去重目标路径），**内部死链 `0`**；解析 `364` 个 `application/ld+json`，**解析失败 `0`**、**`Review` / `AggregateRating` 命中 `0`** | PASS |
| **6. Playwright E2E 自动化测试** | `./node_modules/.bin/pnpm test` | `desktop-chromium`（1440×900）与 `mobile-320`（320×640）双端共 **14 / 14 用例通过**（耗时 `8.5s`） | PASS |
| **7. 375px 视口与键盘焦点补充实测** | Playwright Chromium 375×812 + `Tab` 键实测 | 7 个核心路由 `scrollWidth === 375`（`overflow: false`），每页 `h1 === 1`；首按 `Tab` 精确聚焦 `a.skip-link`（`跳至正文内容`） | PASS |

---

## 二、分项验收明细

### 2.1 全量数据一致性校验（[`scripts/validate-data.mjs`](file:///Users/macbook/Desktop/daoyiblog.com/scripts/validate-data.mjs)）

实测输出 11 项全绿通过，核心约束核验如下：
- **基础体量与全局唯一性**：57 家品牌（`slug` / `id` / `name` / `registrationUrl` 全部 57 条全局唯一），47 家含套餐记录共 193 条套餐，10 家仅链接草稿品牌（`跨界云`、`唯兔云`、`鲤云`、`U1S1`、`浪网`、`微风网络`、`熊猫`、`无忧链接`、`二猫云`、`firefly`），2 家风险品牌（`奈云`、`隐云`）。
- **固定前八席位顺序**：严格锁定 `极连云` → `光年梯` → `快狸` → `大佬云` → `速界` → `瞬云` → `环球梯` → `神行加速`，其余正常与待补充品牌确定性随机顺序可复现。
- **风险品牌物理隔离**：`奈云`、`隐云` 不进入正常排行榜与硬条件选购器。
- **推广链接与套餐原文保真**：全部 57 条 `registrationUrl` 与 193 条套餐原文保持原样无篡改。
- **优惠码大小写与状态**：9 个优惠码（`JLY888`、`GNT80`、`kl888`、`sujie888`、`yt88`、`kxy80`、`yjx888`、`xk808`、`2026-99`）大小写完全一致且保持 `couponStatus = "unverified"`。
- **专项风险与口径校验**：灯塔年度总流量 vs 极连云/不限时包区分、鲲鹏加速与大哥云试用歧义、神行加速条款冲突、无忧链接与 firefly 同域名及 HTTP/裸 IP/非标准端口警告、全库禁开购买按钮与 Logo 未本地化防泄漏均通过。

### 2.2 构建产物、Pagefind 索引与资源体积

- **构建耗时实测**（`/usr/bin/time -p ./node_modules/.bin/pnpm build`）：
  - 数据校验 + `vite build` + `404.html` 拷贝 + `pagefind --site build` 全流程：**`real 4.41s`**（`user 5.99s`、`sys 1.01s`）。
  - `vite v6.4.6` 打包耗时：**`2.73s`**（SSR `245 modules`，Client `285 modules`）。
- **Pagefind 索引统计**（`Pagefind v1.6.0 (Extended)`）：
  - 语言：`zh-cn`（1 种语言）
  - 索引页面数：**`196 pages`**
  - 索引词条数：**`26568 words`**（`0 filters`、`0 sorts`）
  - 索引构建耗时：**`0.445 seconds`**
- **磁盘体积分布**：
  - `build/` 总体积：**`9.4M`**
  - `build/pagefind/`：**`2.4M`**
  - `build/_app/`：**`1.2M`**（JS `chunks/` 合计 `1320K`，`nodes/` 合计 `696K`，CSS `assets/` 合计 `344K`）
  - 关键单文件体积：首页 `build/index.html` **`137K`**；最大共享 JS chunk `BGaBpyDF.js` **`237K`**（其次 `BwF-Kaq2.js` `110K`）、最大路由节点 `8.BR4mhJnn.js` `144K`；最大主 CSS `0.BidwnrF1.css` **`20K`**；`build/sitemap.xml` `16K`、`build/rss.xml` `14K`、`build/robots.txt` `91B`。

### 2.3 SEO、内部死链与结构化数据（JSON-LD）核验

由 [`scripts/audit-seo.mjs`](file:///Users/macbook/Desktop/daoyiblog.com/scripts/audit-seo.mjs) 与新纳入校验工具集的 [`scripts/check-links.mjs`](file:///Users/macbook/Desktop/daoyiblog.com/scripts/check-links.mjs) 联合验证：
- **静态页面覆盖与 Robots 策略**：
  - 共预渲染 **`196` 个静态 HTML 文件**。其中 **`193` 个**页面声明 `robots="index, follow"`，**`3` 个**非索引页面声明 `robots="noindex, nofollow"`（`404/index.html`、`404.html`、`search/index.html`），无漏标页面。
  - 全部非 404 HTML 均正确声明 `<html lang="zh-CN">`、合法 `<link rel="canonical" href="https://...">` 以及严格唯一的 `<h1>`。
- **Sitemap / Robots / RSS**：
  - `build/sitemap.xml` 收录 **`144` 条可索引路由**，已排除 `/search/` 及待核验草稿文章（确认 `articles/jilianyun-order-fields` 未预渲染）。
  - *观测备注*：57 家品牌中除前 8 位外的 49 个 `/field-review/{slug}/` 页面已预渲染且 HTML 为 `index, follow`，但未列入 `sitemap.xml`（见第 2.6 节建议）。
- **内部死链全量扫描**（[`scripts/check-links.mjs`](file:///Users/macbook/Desktop/daoyiblog.com/scripts/check-links.mjs)）：
  - 扫描全部 `196` 个 HTML 文件中的 **`10,760` 个站内 `<a href="/...">` 链接**（对应 `147` 个去重站内路径），**内部死链数量：`0`**。
- **JSON-LD 校验**：
  - 扫描全部 `196` 个 HTML 中的 **`364` 个 `<script type="application/ld+json">` 标签**，`JSON.parse` **解析失败数：`0`**。
  - Schema `@type` 分布：`ListItem`（634）、`Organization`（330）、`BreadcrumbList`（193）、`Article`（164）、`ItemList`（4）、`WebSite`（1）、`SearchAction`（1）。
  - **未经证实评分标记检查**：`Review`、`AggregateRating`、`Rating`、`reviewRating` 等字段命中数 **`0`**。

### 2.4 Playwright E2E、多视口（320px / 375px / 1440px）与无障碍验收

- **官方 E2E 测试套件**（[`tests/e2e.spec.ts`](file:///Users/macbook/Desktop/daoyiblog.com/tests/e2e.spec.ts)）：
  - 在 `desktop-chromium`（1440×900）和 `mobile-320`（320×640）两个项目上执行，**`14 passed (8.5s)`**：
    1. 首页核心结构、固定前八顺序、前三展台切换（极连云 → 光年梯及第三方限制提示）、IPLC/IEPL 线路原理图切换、无横向溢出；
    2. 桌面端机械滑轨导航打开与 `Esc` 关闭 / 移动端导航抽屉打开与关闭；
    3. 硬性条件排除式选购器（预算 `15` + 勾选无通用客户端限制冲突排除光年梯）与对比抽屉（`2/4` 加入及 `Esc` 关闭）；
    4. 极连云主档案、四类同名实体边界澄清、优惠码 `JLY888` 原样展示、`购买入口已锁定` 按钮禁用验证；
    5. 风险品牌物理隔离（`/top/` 排除奈云/隐云、`/service/naiyun/` 禁止购买警示且无购买外链）；
    6. 全站 Pagefind 搜索（检索 `JLY888` 命中 `极连云`）与不存在路由返回 HTTP `404`；
    7. `prefers-reduced-motion: reduce` 媒体查询下 `.nx-reveal-line` 动画时长 `≤ 0.01s`。
- **375px 移动端视口与键盘导航补充实测**：
  - 使用 Playwright Chromium 在 `375×812` 视口实测 `/`、`/top/`、`/catalog/`、`/service/jilianyun/`、`/service/naiyun/`、`/search/`、`/compare/` 共 7 个核心路由，全部 `scrollWidth === 375`（`overflow: false`），`h1 === 1`。
  - 首页首次按下 `Tab` 键焦点准确落入 `<a class="skip-link">跳至正文内容</a>`。
- **视觉截图核验**：
  - 已生成并检视 [`home-hero-desktop-1440.png`](file:///Users/macbook/Desktop/daoyiblog.com/docs/qa/screenshots/home-hero-desktop-1440.png)、[`home-desktop-1440.png`](file:///Users/macbook/Desktop/daoyiblog.com/docs/qa/screenshots/home-desktop-1440.png)、[`home-hero-mobile-320.png`](file:///Users/macbook/Desktop/daoyiblog.com/docs/qa/screenshots/home-hero-mobile-320.png)、[`home-mobile-320.png`](file:///Users/macbook/Desktop/daoyiblog.com/docs/qa/screenshots/home-mobile-320.png)，排版对比度与栅格对齐正常。

### 2.5 安全与秘密扫描

- **源码与静态目录隔离**：
  - 项目不存在 `public/` 目录；[`static/`](file:///Users/macbook/Desktop/daoyiblog.com/static) 仅包含 `_headers`（307B）与 `favicon.svg`（417B），未复制 `sources/` 到静态公开目录。
  - `build/` 根目录下不存在 `sources`、`providers.json`、`product-source.txt`、`BLOCKERS.md`、`dedup-audit.csv`。
- **凭据、订阅令牌与未授权外链扫描**：
  - 对 `src/`、`static/`、`build/` 执行正则扫描，**`0` 处** `BEGIN PRIVATE KEY` / `FIREBASE_TOKEN` / 硬编码密码 / `vmess://` / `vless://` / `trojan://` 真实节点链接 / `ibb.co` 未授权图床外链。
  - 在 `build/articles/v2rayn-backup-sensitive-fields/index.html` 中检出 1 处教学示例字符串 `` `https://domain/api/v1/client/subscribe?token=...` ``，经人工查验为安全科普脱敏示范占位符（`domain` + `...`），非真实订阅令牌。
  - 全站 `0` 个未核验可点击购买外链按钮。
- **HTTP 安全响应头配置**：
  - [`static/_headers`](file:///Users/macbook/Desktop/daoyiblog.com/static/_headers) 与 [`vercel.json`](file:///Users/macbook/Desktop/daoyiblog.com/vercel.json) 均已配置 `X-Content-Type-Options: nosniff`、`X-Frame-Options: SAMEORIGIN`、`Referrer-Policy: strict-origin-when-cross-origin`；`static/_headers` 额外包含 `Permissions-Policy: camera=(), microphone=(), geolocation=()` 及 `/_app/*`、`/assets/*` 不可变强缓存。

### 2.6 验收发现的优化建议（非阻断项）

1. **前端 Bundle 中包含少量内部选题规划字段**：在 `build/_app/immutable/chunks/` 的 `articles-plan` 数据块中检测到 `oldProject`、`oldAuditNote`（如 `"待人工审核搜索意图及正文"`）等编辑规划元字段。该字段不含密钥或敏感凭据，但建议后续构建前通过服务端/构建期裁剪剥离，以进一步减小客户端 JS 体积。
2. **`/field-review/{slug}/` 的索引策略一致性**：非前八品牌的 49 个 `/field-review/{slug}/` 页面当前为 `index, follow` 但未纳入 `sitemap.xml`。在未完成实测前，建议与项目 SEO 策略核对是否统一添加 `noindex` 或保持现状。
3. **测试脚本覆盖率扩充**：建议将本次手工复核的 `375px` 视口与 `scripts/check-links.mjs` 正式纳入 `package.json` 的自动化测试流（`test` / `test:seo`）。

---

## 三、未完成限制项清单（引自 [`docs/research/BLOCKERS.md`](file:///Users/macbook/Desktop/daoyiblog.com/docs/research/BLOCKERS.md)）

以下 11 项外部与调研阻塞在当前纯静态构建验收中**仍未解除**，严禁绕过或伪造数据：

| 编号 | 阻塞项 | 对当前交付的直接限制 |
| :--- | :--- | :--- |
| **B-01** | 无真实本地 Bing SERP 抓取环境 | 无法连续追踪前 20 自然位次；不可断言竞品“长期霸榜” |
| **B-02** | 未执行 RDAP / WHOIS / 历史快照验证 | 无法核实竞品及老牌机场真实上线年限 |
| **B-03** | 缺少旧站正文、DOM 结构与截图（`route-lab` / `signal` / `network-atlas`） | 68 篇待审核选题尚无法完成语义去重终审 |
| **B-04** | Bing Webmaster Tools & IndexNow 业主权限未接入 | 尚无正式上线域名与根目录 `{key}.txt` 验证文件，无法实测提交 |
| **B-05** | 无法执行自主晚高峰多运营商实测测速 | 严禁发布延迟/吞吐/丢包评分；Schema 禁止 `Review` / `AggregateRating` |
| **B-06** | 前八及全部 57 家品牌缺少官方直连 URL 与后台实核 | 维持 `status: "pending_verification"`、`publishLink: false` 与全站锁购 |
| **B-07** | 光年梯客户端兼容性与神行加速套餐缺漏待人工确认 | 冲突未消除前不开放购买按钮，不标注光年梯兼容通用客户端 |
| **B-08** | 10 条仅链接品牌无套餐详情与 5 条异常 URL 待核 | 10 家无套餐品牌不入对比器；HTTP/裸 IP/非标端口外链禁发 |
| **B-09** | 奈云、隐云“同主体”指控缺少司法/技术实锤 | 维持 `status: "risk_hold"` 风险归档，不直接断言“同主体跑路集团” |
| **B-10** | 品牌 Logo 授权与本地化资产缺失（16 条候选均为未授权 `ibb.co`） | 禁止外链加载，前端统一使用纯文字品牌铭牌降级展示 |
| **B-11** | 核心词与 FAQ 映射仍为初稿 | 批量扩写新页面前需人工编辑校准词库与 canonical 冲突 |

---

## 四、真实性能目标与实验室基线边界

> **重要声明**：Core Web Vitals 达标判定必须以**真实用户监控（RUM，Real User Monitoring）**数据为准，**不能**将本地回环预览或单次构建体积等同于线上真实用户达标。

1. **线上真实用户目标（待上线后通过 RUM / CrUX 验收）**：
   - **LCP（最大内容绘制）**：**p75 ≤ 2.5s**
   - **INP（下次绘制交互）**：**p75 ≤ 200ms**
   - **CLS（累计布局偏移）**：**p75 ≤ 0.1**
2. **当前实验室阶段已就绪的静态性能基线**：
   - 全站 196 个页面全部为预渲染静态 HTML，首屏内容不依赖客户端异步 API 瀑布流；
   - 首屏关键 CSS 体量轻量化（主样式表 `20K`），无大型未压缩本地图像资源，Logo 降级为纯文本铭牌实现零图片阻塞；
   - 已通过 `static/_headers` 与 `vercel.json` 配置 `/_app/*` 不可变长缓存，且 `prefers-reduced-motion` 下动效可秒级退化。
3. **上线后重点 RUM 观测风险点**：
   - [`src/app.html`](file:///Users/macbook/Desktop/daoyiblog.com/src/app.html) 中引入了 Google Fonts（`fonts.googleapis.com`）外部样式表，在中国内地网络环境下可能存在建连慢或超时风险；上线后需实测其对字体切换 **CLS** 与首屏渲染时间的影响，必要时改为本地自托管字体或纯系统字体栈回退；
   - 最大共享 JS chunk（`237K`）在低速移动网络下的下载与 Hydration 耗时，需在正式 CDN（开启 Brotli/Gzip 压缩后）结合真实用户 **INP** 指标持续监测。
