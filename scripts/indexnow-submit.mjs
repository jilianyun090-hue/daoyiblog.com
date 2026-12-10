#!/usr/bin/env node
/**
 * IndexNow 精准推送脚本（遵守 Bing 规范）：
 * 仅提交本次真实新增、实质更新或删除的 URL 列表，禁止每次全站重倒 Sitemap。
 * 用法：INDEXNOW_KEY=xxxx SITE_HOST=example.com node scripts/indexnow-submit.mjs /top/ /service/jilianyun/
 */
const key = process.env.INDEXNOW_KEY;
const host = process.env.SITE_HOST;
const urls = process.argv.slice(2);

if (!key || !host || urls.length === 0) {
  console.log('用法示例：INDEXNOW_KEY=<your-key> SITE_HOST=<your-domain> node scripts/indexnow-submit.mjs /path1/ /path2/');
  console.log('注意：请先在生产站根目录托管 /<your-key>.txt 文件，且仅提交真实变更 URL。');
  process.exit(0);
}

const fullUrls = urls.map((u) => (u.startsWith('http') ? u : `https://${host}${u.startsWith('/') ? u : '/' + u}`));

const payload = {
  host,
  key,
  keyLocation: `https://${host}/${key}.txt`,
  urlList: fullUrls
};

console.log('IndexNow 请求载荷预览：', JSON.stringify(payload, null, 2));

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload)
});

console.log(`IndexNow 响应状态码: ${res.status} (200/202 仅代表收到请求，不保证收录)`);
