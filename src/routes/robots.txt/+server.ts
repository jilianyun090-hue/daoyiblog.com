import { SITE_URL } from '$lib/seo/schema';

export const prerender = true;

export function GET() {
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  const isPreview = proc?.env?.PREVIEW_NOINDEX === 'true';

  const body = isPreview
    ? `User-agent: *
Disallow: /
`
    : `# DAOYIBLOG (${SITE_URL}) 搜索引擎与 AI Search 抓取策略
# 更新日期: 2026-12-10

User-agent: Bingbot
Allow: /
Disallow: /search/

User-agent: OAI-SearchBot
Allow: /
Disallow: /search/

User-agent: ChatGPT-User
Allow: /
Disallow: /search/

User-agent: PerplexityBot
Allow: /
Disallow: /search/

User-agent: ClaudeBot
Allow: /
Disallow: /search/

User-agent: Applebot
Allow: /
Disallow: /search/

User-agent: *
Allow: /
Disallow: /search/

Sitemap: ${SITE_URL}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8'
    }
  });
}
