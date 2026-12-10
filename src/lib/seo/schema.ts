export const SITE_URL = 'https://daoyiblog.com';
export const SITE_NAME = 'DAOYIBLOG · 机场与梯子推荐导览';
export const SITE_ORG_NAME = 'DAOYIBLOG 网络工程编辑组';
export const SITE_UPDATED_DATE = '2026-12-10';
export const SITE_UPDATED_YM = '2026年12月';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface SeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  noindex?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  publishedAt?: string;
  updatedAt?: string;
  schemas?: Record<string, unknown>[];
}

export function buildCanonicalUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean}`;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path)
    }))
  };
}

export function buildWebSiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: ['daoyiblog', 'NEXUS GUIDE V4.1'],
    url: `${SITE_URL}/`,
    inLanguage: 'zh-CN',
    description:
      '2026年12月更新：收录57家建档机场与47家完整套餐台账，专注机场推荐、梯子推荐、梯子排行、VPN选型与专线机场科普。',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/search/?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };
}

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_ORG_NAME,
    url: `${SITE_URL}/about/`,
    logo: `${SITE_URL}/icon-512.png`,
    description: '专注于跨境网络基础设施科普、57家机场套餐资料核验、代理客户端安全审查与佣金透明披露的独立编辑团队。'
  };
}

export function buildFaqPageSchema(
  items: { question: string; answer: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  };
}

export function buildArticleSchema(opts: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.headline,
    description: opts.description,
    mainEntityOfPage: buildCanonicalUrl(opts.path),
    inLanguage: 'zh-CN',
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    author: {
      '@type': 'Organization',
      name: SITE_ORG_NAME
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_ORG_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/icon-512.png`
      }
    }
  };
}

export function buildItemListSchema(opts: {
  name: string;
  path: string;
  items: { name: string; url: string }[];
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: opts.name,
    url: buildCanonicalUrl(opts.path),
    numberOfItems: opts.items.length,
    itemListElement: opts.items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      url: buildCanonicalUrl(item.url)
    }))
  };
}

export function safeJsonLd(obj: Record<string, unknown>): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}
