import { ARTICLES_PLAN } from '$lib/data/articles-plan';
import { CHOOSE_INTENTS } from '$lib/data/choose-intents';
import { CLIENT_GUIDES } from '$lib/data/clients';
import { NETWORK_TOPICS } from '$lib/data/network-topics';
import { PROVIDERS } from '$lib/data/providers';
import { SITE_URL } from '$lib/seo/schema';
import { ANSWER_TOPICS } from '$lib/data/answer-topics';

export const prerender = true;

export function GET() {
  const lastmod = '2026-12-10';

  const staticPaths = [
    '/',
    '/catalog/',
    '/top/',
    '/compare/',
    '/deals/',
    '/field-review/',
    '/choose/',
    '/software/',
    '/network/',
    '/answers/',
    '/articles/',
    '/world/',
    '/world/ai/',
    '/world/sites/',
    '/world/apps/',
    '/world/tools/',
    '/standards/',
    '/disclosure/',
    '/corrections/',
    '/about/',
    '/privacy/'
  ];

  const dynamicPaths = [
    ...PROVIDERS.map((p) => `/service/${p.slug}/`),
    ...PROVIDERS.filter((p) => p.isTop8).map((p) => `/field-review/${p.slug}/`),
    ...CHOOSE_INTENTS.map((i) => `/choose/${i.slug}/`),
    ...CLIENT_GUIDES.map((c) => `/software/${c.slug}/`),
    ...NETWORK_TOPICS.map((n) => `/network/${n.slug}/`),
    ...ANSWER_TOPICS.map((a) => `/answers/${a.slug}/`),
    // 严格遵守：只纳入 tier === 'phase1_core' 且 includeInSitemap === true 的文章；43 篇草稿严禁入 sitemap
    ...ARTICLES_PLAN.filter((art) => art.includeInSitemap && art.tier === 'phase1_core').map(
      (art) => art.targetRoute
    )
  ];

  const uniquePaths = Array.from(new Set([...staticPaths, ...dynamicPaths]));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniquePaths
  .map(
    (path) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8'
    }
  });
}
