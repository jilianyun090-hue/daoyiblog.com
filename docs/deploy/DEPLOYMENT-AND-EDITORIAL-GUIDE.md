# NEXUS GUIDE V4.1 部署与持续编辑更新指南

## 一、静态托管部署（Vercel / Cloudflare Pages / Netlify）
1. **构建命令**：`pnpm build`（自动串联 `validate-data.mjs` 数据校验 → `vite build` 静态预渲染 → `pagefind` 索引生成）。
2. **输出目录**：`build/`（纯静态 HTML/CSS/JS/XML 资源，无服务端运行密钥）。
3. **预览环境防索引保护**：在非生产预览分支构建时设置环境变量 `PREVIEW_NOINDEX=true`，使 `build/robots.txt` 自动输出 `Disallow: /`；正式域名上线时取消该变量。
4. **安全与爬虫策略**：`static/_headers` 与 `vercel.json` 仅设置基础安全响应头，不封锁 `Bingbot` 或常规搜索引擎爬虫。

## 二、Bing Webmaster Tools 与 IndexNow 上线步骤（由业主操作）
1. 在 [Bing Webmaster Tools](https://www.bing.com/webmasters) 完成域名 DNS TXT 或根文件所有权验证，并提交 `https://<正式域名>/sitemap.xml`。
2. 在 [IndexNow](https://www.indexnow.org/) 生成 8–128 位字符密钥，并将 `<KEY>.txt` 放置于 `static/<KEY>.txt` 重新构建部署。
3. 当发生**真实新增页面、实质套餐价格修订或删除品牌**时，运行定向推送脚本（禁止每次全站重倒全量 URL）：
   ```bash
   INDEXNOW_KEY=<你的密钥> SITE_HOST=<你的域名> node scripts/indexnow-submit.mjs /service/jilianyun/ /top/
   ```

## 三、数据更新与风控操作规范
1. **更新品牌套餐或核验状态**：只修改统一源 `src/lib/data/providers.ts`（并同步更新 `verifiedAt` 与 `sources`）。严禁在页面模板中硬编码套餐价格。
2. **开放购买直链的条件**：仅当某品牌完成实际购买流程核验、确认优惠码适用规则并经过业主审批后，才可将该记录的 `publishLink` 与 `isPurchaseEnabled` 设为 `true`（同时界面将自动渲染带 `rel="sponsored nofollow noopener"` 的推广入口）。
3. **风控降级**：若发现某机场失联或支付异常，立即将其 `status` 改为 `'risk_hold'`、`riskArchive` 设为 `true`、`directoryOrder` 设为 `null`，并运行 `pnpm validate:data` 验证已从正常榜彻底移除。
4. **新文章转正流程**：43 篇 `draft_needs_evidence` 草稿只有补齐一手面板截图/条款依据，且与 Network Atlas / SIGNAL / ROUTE LAB 正文对比确认无语义重复后，方可在 `src/lib/data/articles-plan.ts` 将 `tier` 升为 `'phase1_core'` 并纳入 `sitemap.xml`。
