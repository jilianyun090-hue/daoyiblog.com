<script lang="ts">
  import {
    SITE_NAME,
    SITE_URL,
    SITE_UPDATED_DATE,
    buildBreadcrumbSchema,
    buildCanonicalUrl,
    safeJsonLd,
    type BreadcrumbItem
  } from '$lib/seo/schema';

  interface Props {
    title: string;
    description: string;
    canonicalPath: string;
    ogType?: 'website' | 'article';
    noindex?: boolean;
    updatedAt?: string;
    breadcrumbs?: BreadcrumbItem[];
    schemas?: Record<string, unknown>[];
  }

  let {
    title,
    description,
    canonicalPath,
    ogType = 'website',
    noindex = false,
    updatedAt = SITE_UPDATED_DATE,
    breadcrumbs = [],
    schemas = []
  }: Props = $props();

  const canonicalUrl = $derived(buildCanonicalUrl(canonicalPath));
  const fullTitle = $derived(
    title.includes('DAOYIBLOG') || title.includes('NEXUS GUIDE') ? title : `${title} | DAOYIBLOG`
  );
  const allSchemas = $derived([
    ...(breadcrumbs.length > 0 ? [buildBreadcrumbSchema(breadcrumbs)] : []),
    ...schemas
  ]);
</script>

<svelte:head>
  <title>{fullTitle}</title>
  <meta name="description" content={description} />
  <meta name="author" content="DAOYIBLOG 网络工程编辑组" />
  <meta name="date" content={updatedAt} />
  <link rel="canonical" href={canonicalUrl} />
  {#if noindex}
    <meta name="robots" content="noindex, nofollow" />
  {:else}
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
  {/if}

  <meta property="og:locale" content="zh_CN" />
  <meta property="og:site_name" content={SITE_NAME} />
  <meta property="og:type" content={ogType} />
  <meta property="og:title" content={fullTitle} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:image" content={`${SITE_URL}/icon-512.png`} />
  <meta property="og:updated_time" content={`${updatedAt}T08:00:00+08:00`} />

  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content={fullTitle} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={`${SITE_URL}/icon-512.png`} />

  {#each allSchemas as schema}
    {@html `<script type="application/ld+json">${safeJsonLd(schema)}</script>`}
  {/each}
</svelte:head>
