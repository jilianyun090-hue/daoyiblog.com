# NEXUS GUIDE V4.1

中文机场 VPN 推荐、代理客户端安全边界、跨境线路原理科普与全球数字资源导航平台（SvelteKit + TypeScript + `adapter-static` + Pagefind）。

## 核心技术栈与差异化设计
- **框架**：SvelteKit 2 + Svelte 5 + TypeScript + `@sveltejs/adapter-static` + `mdsvex` + 原生 CSS
- **视觉体系**：冰川白 `#F4F5F7`、钛银 `#C5CBD2`、碳黑 `#24272D`、深酒红 `#791F38`、玫瑰金属红 `#AD5269`、冷雾灰 `#E8EBEF`；字体 `Manrope` / `Noto Sans SC` + `IBM Plex Mono`
- **交互系统**：机械滑轨式三组导航与菜单遮罩揭幕、动态文字揭幕、磁吸交互按钮、前三展台切换、硬性条件排除式选购器、最多 4 家横向对比抽屉、交互式线路剖面图与共享元素视图转场

## 常用指令
```bash
# 安装依赖
pnpm install

# 校验 57 家统一品牌数据库、前八顺序、推广参数与风险隔离
pnpm validate:data

# 本地开发预览
pnpm dev

# 类型与 Svelte 语法检查
pnpm check

# 全量数据校验 + 静态 HTML 预渲染 + Pagefind 本地索引生成
pnpm build

# SEO、Canonical、Sitemap 与敏感信息扫描审计
pnpm test:seo

# Playwright 桌面 (1440px) 与移动端 (320px) 端到端测试
pnpm test
```

## 目录规范
- `sources/`：私有原始输入文件（禁止复制到 `static/` 或 `build/`）
- `src/lib/data/`：统一标准化数据库（`providers.ts`、`clients.ts`、`network-topics.ts`、`faqs.ts`、`articles-plan.ts`、`articles-content.ts`、`world.ts`）
- `docs/research/`：Bing 竞品调研、品牌核验冲突与阻塞项（`BLOCKERS.md`）
- `docs/seo/`：关键词五级映射、意图冲突审计、189 问聚类与跨项目去重限制报告
- `docs/data/`：字段级溯源文档与冲突缺失报告
- `docs/qa/`：自动化测试报告与实测截图
- `docs/deploy/`：静态部署、Bing Webmaster / IndexNow 与编辑更新指南
