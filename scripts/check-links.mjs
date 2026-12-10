#!/usr/bin/env node
/**
 * NEXUS GUIDE V4.1 静态产物内部链接、JSON-LD 结构化数据与安全扫描脚本
 */
import fs from 'node:fs';
import path from 'node:path';

const BUILD_DIR = path.resolve(process.cwd(), 'build');

if (!fs.existsSync(BUILD_DIR)) {
  console.error('❌ build/ 目录不存在');
  process.exit(1);
}

const htmlFiles = [];
function walkHtml(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
walkHtml(BUILD_DIR);

// 1. 内部站内链接扫描
let totalInternalLinks = 0;
const uniqueTargets = new Set();
const brokenLinks = [];

function resolveBuildTarget(cleanPath) {
  if (cleanPath === '/') {
    return fs.existsSync(path.join(BUILD_DIR, 'index.html'));
  }
  const rel = cleanPath.replace(/^\/+/, '');
  const candidates = [
    path.join(BUILD_DIR, rel),
    path.join(BUILD_DIR, rel, 'index.html'),
    path.join(BUILD_DIR, `${rel.replace(/\/$/, '')}.html`)
  ];
  return candidates.some((c) => fs.existsSync(c) && fs.statSync(c).isFile());
}

for (const file of htmlFiles) {
  const relFile = path.relative(BUILD_DIR, file);
  const html = fs.readFileSync(file, 'utf8');
  const aHrefRegex = /<a\b[^>]*\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
  let match;
  while ((match = aHrefRegex.exec(html)) !== null) {
    const href = (match[1] ?? match[2] ?? '').trim();
    if (!href || !href.startsWith('/') || href.startsWith('//')) continue;

    totalInternalLinks++;
    const cleanPath = href.split('#')[0].split('?')[0] || '/';
    uniqueTargets.add(cleanPath);

    if (!resolveBuildTarget(cleanPath)) {
      brokenLinks.push({ source: relFile, href, cleanPath });
    }
  }
}

// 2. JSON-LD 扫描与评分标记审查
let totalJsonLdScripts = 0;
const jsonLdErrors = [];
const forbiddenSchemaTypes = [];
const schemaTypeCounts = new Map();

function inspectJsonLdNode(node, sourceFile) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    for (const item of node) inspectJsonLdNode(item, sourceFile);
    return;
  }
  if (typeof node['@type'] === 'string') {
    const t = node['@type'];
    schemaTypeCounts.set(t, (schemaTypeCounts.get(t) || 0) + 1);
    if (/^(Review|AggregateRating|Rating|UserReview|CriticReview)$/i.test(t)) {
      forbiddenSchemaTypes.push({ source: sourceFile, type: t });
    }
  } else if (Array.isArray(node['@type'])) {
    for (const t of node['@type']) {
      schemaTypeCounts.set(t, (schemaTypeCounts.get(t) || 0) + 1);
      if (/^(Review|AggregateRating|Rating|UserReview|CriticReview)$/i.test(String(t))) {
        forbiddenSchemaTypes.push({ source: sourceFile, type: String(t) });
      }
    }
  }
  for (const [k, v] of Object.entries(node)) {
    if (/^(review|aggregateRating|reviewRating)$/i.test(k)) {
      forbiddenSchemaTypes.push({ source: sourceFile, type: `property:${k}` });
    }
    inspectJsonLdNode(v, sourceFile);
  }
}

for (const file of htmlFiles) {
  const relFile = path.relative(BUILD_DIR, file);
  const html = fs.readFileSync(file, 'utf8');
  const ldRegex = /<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = ldRegex.exec(html)) !== null) {
    totalJsonLdScripts++;
    const raw = match[1].trim();
    try {
      const parsed = JSON.parse(raw);
      inspectJsonLdNode(parsed, relFile);
    } catch (err) {
      jsonLdErrors.push({ source: relFile, error: err.message });
    }
  }
}

// 3. 敏感信息、订阅令牌与未授权外链图床扫描
const securityHits = [];
const secretPatterns = [
  { name: 'ibb.co_image_host', regex: /https?:\/\/(?:i\.)?ibb\.co\//i },
  { name: 'private_key', regex: /BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY/ },
  { name: 'firebase_token', regex: /FIREBASE_TOKEN/ },
  { name: 'subscription_uri', regex: /\b(?:vmess|vless|trojan|ss|ssr|hysteria2?):\/\/[A-Za-z0-9+/=_-]{8,}/i },
  { name: 'subscribe_token_param', regex: /https?:\/\/(?!domain\b)[^\s"'<>]+\/subscribe\?token=[A-Za-z0-9_-]{8,}/i },
  { name: 'hardcoded_password', regex: /\b(?:password|passwd|secret_key|api_secret)\s*[:=]\s*['"][^'"]{4,}['"]/i }
];

for (const file of htmlFiles) {
  const relFile = path.relative(BUILD_DIR, file);
  const html = fs.readFileSync(file, 'utf8');
  for (const pat of secretPatterns) {
    if (pat.regex.test(html)) {
      securityHits.push({ source: relFile, pattern: pat.name });
    }
  }
}

console.log('=== NEXUS GUIDE V4.1 静态产物深度复核报告 ===');
console.log(`扫描 HTML 文件总数: ${htmlFiles.length}`);
console.log(`站内 <a href="/..."> 链接总数: ${totalInternalLinks} (去重目标路径数: ${uniqueTargets.size})`);
console.log(`内部死链数量: ${brokenLinks.length}`);
if (brokenLinks.length > 0) {
  console.error('发现内部死链 (最多显示 20 条):', brokenLinks.slice(0, 20));
}

console.log(`JSON-LD <script> 总数: ${totalJsonLdScripts}`);
console.log(`JSON-LD 解析失败数: ${jsonLdErrors.length}`);
console.log(`未经证实评分标记 (Review/AggregateRating) 命中数: ${forbiddenSchemaTypes.length}`);
console.log('JSON-LD @type 分布:', Object.fromEntries([...schemaTypeCounts.entries()].sort((a, b) => b[1] - a[1])));
if (jsonLdErrors.length > 0) console.error('JSON-LD 解析错误:', jsonLdErrors);
if (forbiddenSchemaTypes.length > 0) console.error('禁止的评分 Schema 命中:', forbiddenSchemaTypes);

console.log(`敏感凭据/订阅令牌/未授权外链图床扫描命中数: ${securityHits.length}`);
if (securityHits.length > 0) console.error('安全扫描命中:', securityHits);

if (brokenLinks.length > 0 || jsonLdErrors.length > 0 || forbiddenSchemaTypes.length > 0 || securityHits.length > 0) {
  process.exit(1);
}
console.log('✅ 全部内部链接、JSON-LD 及安全扫描检查通过。');
