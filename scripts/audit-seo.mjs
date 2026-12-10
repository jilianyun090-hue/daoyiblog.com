#!/usr/bin/env node
/**
 * NEXUS GUIDE V4.1 静态构建产物安全、SEO 与规范全量审计脚本
 */
import fs from 'node:fs';
import path from 'node:path';

const BUILD_DIR = path.resolve(process.cwd(), 'build');
let failures = 0;

function assert(cond, msg) {
  if (!cond) {
    console.error(`❌ [AUDIT FAIL] ${msg}`);
    failures++;
  } else {
    console.log(`✅ [AUDIT PASS] ${msg}`);
  }
}

assert(fs.existsSync(BUILD_DIR), '静态输出目录 build/ 存在');

// 1. 确保私有原始资料未泄露到公开 build/
const forbiddenFiles = ['sources', 'providers.json', 'product-source.txt', 'BLOCKERS.md', 'dedup-audit.csv'];
for (const name of forbiddenFiles) {
  const existsInBuild = fs.existsSync(path.join(BUILD_DIR, name));
  assert(!existsInBuild, `公开产物 build/ 中不存在敏感原始文件/目录: ${name}`);
}

// 2. 校验 sitemap.xml / robots.txt / rss.xml
const sitemapPath = path.join(BUILD_DIR, 'sitemap.xml');
const robotsPath = path.join(BUILD_DIR, 'robots.txt');
const rssPath = path.join(BUILD_DIR, 'rss.xml');
const llmsPath = path.join(BUILD_DIR, 'llms.txt');
const manifestPath = path.join(BUILD_DIR, 'site.webmanifest');

assert(fs.existsSync(sitemapPath), 'build/sitemap.xml 已生成');
assert(fs.existsSync(robotsPath), 'build/robots.txt 已生成');
assert(fs.existsSync(rssPath), 'build/rss.xml 已生成');
assert(fs.existsSync(llmsPath), 'build/llms.txt (AI Search GEO 导览) 已生成');
assert(fs.existsSync(manifestPath), 'build/site.webmanifest 已生成');
assert(fs.existsSync(path.join(BUILD_DIR, 'favicon-32x32.png')), 'build/favicon-32x32.png 图标已生成');
assert(fs.existsSync(path.join(BUILD_DIR, 'apple-touch-icon.png')), 'build/apple-touch-icon.png 图标已生成');

const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
const locs = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
assert(locs.length >= 100, `sitemap.xml 包含 ${locs.length} 个可索引路由 (>= 100)`);
assert(locs.every((u) => u.startsWith('https://daoyiblog.com/')), 'sitemap.xml 全部 <loc> 均使用正式域名 https://daoyiblog.com/');
assert(!sitemapXml.includes('nexusguide.example'), 'sitemap.xml 不残留占位域名');
assert(!sitemapXml.includes('/search/'), 'sitemap.xml 不包含 /search/ 非索引页');
assert(!sitemapXml.includes('jilianyun-order-fields'), 'sitemap.xml 不包含待核验草稿文章路由');

const robotsTxt = fs.readFileSync(robotsPath, 'utf8');
assert(robotsTxt.includes('Sitemap: https://daoyiblog.com/sitemap.xml'), 'robots.txt 声明正式域名 Sitemap');
assert(robotsTxt.includes('Bingbot') && robotsTxt.includes('OAI-SearchBot'), 'robots.txt 显式欢迎搜索引擎与 AI Search 抓取');

// 3. 递归扫描全部生成的 HTML 文件（检查 lang="zh-CN"、唯一 H1、canonical、无敏感凭据、无未核验购买按钮）
const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
walk(BUILD_DIR);

assert(htmlFiles.length >= 100, `已预渲染静态 HTML 文件数: ${htmlFiles.length}`);

let missingCanonical = 0;
let badH1Count = 0;
let missingLang = 0;
let leakedSecret = 0;
let forbiddenTextCount = 0;
let riskLeakCount = 0;
let missingSponsoredAttr = 0;

for (const file of htmlFiles) {
  const rel = path.relative(BUILD_DIR, file);
  const html = fs.readFileSync(file, 'utf8');
  if (rel === '404.html') continue;

  if (!html.includes('<html lang="zh-CN">')) missingLang++;
  if (!/<link rel="canonical" href="https:\/\/daoyiblog\.com\/[^"]*"/.test(html)) missingCanonical++;

  const h1Matches = html.match(/<h1\b/g) || [];
  if (h1Matches.length !== 1) badH1Count++;

  // 1) 禁止页面出现用户要求移除的待核验/锁购/冲突列字眼
  if (/购买入口已锁定|参考资料待核验|待独立测速验证|状态未核验|复制（未核验）/.test(html)) {
    forbiddenTextCount++;
  }

  // 2) 风险品牌页（naiyun / yinyun）绝不可出现官网注册跳转按钮
  if ((rel === 'service/naiyun/index.html' || rel === 'service/yinyun/index.html') && /官网注册/.test(html)) {
    riskLeakCount++;
  }

  // 3) 检查正常品牌详情页官网注册外链必须声明 rel="sponsored nofollow noopener"
  if (rel === 'service/jilianyun/index.html') {
    const hasRegAnchor = /<a[^>]*href="https:\/\/haozevpn02\.jlyvipaff\.com\/#\/\?code=6aTAi9bW"[^>]*rel="sponsored nofollow noopener"/.test(html);
    if (!hasRegAnchor) missingSponsoredAttr++;
  }

  if (/BEGIN PRIVATE KEY|FIREBASE_TOKEN|password\s*[:=]\s*['"][^'"]+['"]/i.test(html)) {
    leakedSecret++;
  }
}

assert(missingLang === 0, `全部 HTML 均声明 lang="zh-CN" (缺失: ${missingLang})`);
assert(missingCanonical === 0, `全部 HTML 均包含 Canonical 标签 (缺失: ${missingCanonical})`);
assert(badH1Count === 0, `全部静态页面严格保持唯一 <h1> (异常页数: ${badH1Count})`);
assert(forbiddenTextCount === 0, `全站已清理待核验与锁购冗余文案 (残余页数: ${forbiddenTextCount})`);
assert(riskLeakCount === 0, `风险品牌页绝不渲染官网注册跳转按钮 (违规页数: ${riskLeakCount})`);
assert(missingSponsoredAttr === 0, `正常品牌详情页官网注册外链正确携带 rel="sponsored nofollow noopener" (异常: ${missingSponsoredAttr})`);
assert(leakedSecret === 0, `无密码或私钥凭据泄露 (命中数: ${leakedSecret})`);

if (failures > 0) {
  console.error(`\n❌ 审计失败：发现 ${failures} 项异常。`);
  process.exit(1);
}
console.log(`\n🎉 全量静态产物 SEO 与安全审计全部通过（共检查 ${htmlFiles.length} 个 HTML 页面）。`);
