import { ARTICLES_PLAN } from '$lib/data/articles-plan';
import { SITE_NAME, SITE_URL } from '$lib/seo/schema';

export const prerender = true;

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function GET() {
  const pubDate = 'Thu, 10 Dec 2026 08:00:00 +0800';
  const coreArticles = ARTICLES_PLAN.filter((a) => a.tier === 'phase1_core' && a.includeInSitemap);

  const itemsXml = coreArticles
    .map(
      (art) => `    <item>
      <title>${escapeXml(art.title)}</title>
      <link>${SITE_URL}${art.targetRoute}</link>
      <guid isPermaLink="true">${SITE_URL}${art.targetRoute}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(art.differentiatedAngle)}</description>
    </item>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)} — 技术与核验专栏</title>
    <link>${SITE_URL}/</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <description>机场VPN资料核验、代理客户端机制与跨境网络原理专栏订阅</description>
    <language>zh-CN</language>
    <lastBuildDate>${pubDate}</lastBuildDate>
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8'
    }
  });
}
