<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import { PROVIDERS } from '$lib/data/providers';
  import { CLIENT_GUIDES } from '$lib/data/clients';
  import { NETWORK_TOPICS } from '$lib/data/network-topics';
  import { FAQ_ITEMS } from '$lib/data/faqs';
  import { ARTICLES_PLAN } from '$lib/data/articles-plan';
  import { WORLD_RESOURCES } from '$lib/data/world';

  interface SearchHit {
    title: string;
    url: string;
    kind: string;
    snippet: string;
  }

  let query = $state('');
  let pagefindReady = $state(false);
  let pagefindResults = $state<SearchHit[]>([]);
  let isSearchingPagefind = $state(false);

  // 本地全库兜底索引（保证 dev/无 JS 首屏前与实时过滤绝对可用）
  const fallbackIndex: SearchHit[] = [
    ...PROVIDERS.map((p) => ({
      title: `${p.name}（${p.riskArchive ? '风险归档' : p.isTop8 ? `合作前八 #${p.top8Rank}` : '品牌档案'}）`,
      url: `/service/${p.slug}/`,
      kind: '机场品牌',
      snippet: `${p.descriptionSource ?? '待补充资料'} ${p.couponCode ? `优惠码：${p.couponCode}` : ''}`
    })),
    ...CLIENT_GUIDES.map((c) => ({
      title: c.name,
      url: `/software/${c.slug}/`,
      kind: '客户端',
      snippet: `${c.platforms.join('/')} · ${c.summary}`
    })),
    ...NETWORK_TOPICS.map((n) => ({
      title: n.title,
      url: `/network/${n.slug}/`,
      kind: '线路协议',
      snippet: n.summary
    })),
    ...ARTICLES_PLAN.filter((a) => a.tier === 'phase1_core').map((a) => ({
      title: a.title,
      url: a.targetRoute,
      kind: '专栏长文',
      snippet: a.differentiatedAngle
    })),
    ...WORLD_RESOURCES.map((w) => ({
      title: w.name,
      url: `/world/${w.category}/`,
      kind: '数字资源',
      snippet: `${w.subCategory} · ${w.purpose}`
    })),
    ...FAQ_ITEMS.map((f) => ({
      title: f.question,
      url: `${f.targetRoute}#${f.anchorId}`,
      kind: `FAQ #${f.id}`,
      snippet: f.directAnswer
    }))
  ];

  // 初始化 Pagefind 本地索引（生产静态构建产物可用）
  let pfInstance: { search: (q: string) => Promise<{ results: { data: () => Promise<{ meta?: { title?: string }; url: string; excerpt?: string }> }[] }> } | null = null;

  $effect(() => {
    if (typeof window === 'undefined') return;
    const path = '/pagefind/' + 'pagefind.js';
    import(/* @vite-ignore */ path)
      .then(async (mod) => {
        if (mod && typeof mod.init === 'function') {
          await mod.init();
          pfInstance = mod;
          pagefindReady = true;
        }
      })
      .catch(() => {
        pagefindReady = false;
      });
  });

  $effect(() => {
    const q = query.trim();
    if (!q || !pfInstance) {
      pagefindResults = [];
      return;
    }
    let cancelled = false;
    isSearchingPagefind = true;
    pfInstance
      .search(q)
      .then(async (res) => {
        const sliced = res.results.slice(0, 15);
        const items = await Promise.all(sliced.map((r) => r.data()));
        if (!cancelled) {
          pagefindResults = items.map((d) => ({
            title: d.meta?.title || d.url,
            url: d.url,
            kind: 'Pagefind 全文命中',
            snippet: (d.excerpt || '').replace(/<[^>]+>/g, '')
          }));
        }
      })
      .catch(() => {
        if (!cancelled) pagefindResults = [];
      })
      .finally(() => {
        if (!cancelled) isSearchingPagefind = false;
      });
    return () => {
      cancelled = true;
    };
  });

  const localHits = $derived.by(() => {
    const q = query.trim().toLowerCase();
    if (!q) return fallbackIndex.slice(0, 12);
    return fallbackIndex
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.snippet.toLowerCase().includes(q) ||
          item.kind.toLowerCase().includes(q)
      )
      .slice(0, 30);
  });

  const displayHits = $derived(
    pagefindReady && pagefindResults.length > 0 ? pagefindResults : localHits
  );
</script>

<SeoHead
  title="全站本地索引检索（Pagefind + 统一数据库）"
  description="快速检索 57 家机场品牌档案、优惠码、代理客户端、线路协议原理、全球资源与 189 个常见问题。"
  canonicalPath="/search/"
  noindex={true}
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '全站搜索', path: '/search/' }
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '全站搜索', path: '/search/' }
    ]}
  />

  <header class="nx-search-head">
    <p class="nx-eyebrow">LOCAL SEARCH ENGINE // {pagefindReady ? 'PAGEFIND ACTIVE' : 'STRUCTURED INDEX'}</p>
    <h1 class="nx-h1">全站内容与数据库索引检索</h1>
    <div class="nx-search-box">
      <label for="site-search-input" class="visually-hidden">搜索机场、优惠码、客户端或技术问题</label>
      <input
        id="site-search-input"
        type="search"
        bind:value={query}
        placeholder="输入关键词：如 极连云、JLY888、Clash Verge、IPLC、ChatGPT、奈云..."
      />
      {#if query}
        <button type="button" class="nx-btn" onclick={() => (query = '')}>清空</button>
      {/if}
    </div>
    <p class="nx-search-meta" aria-live="polite">
      {#if isSearchingPagefind}
        正在检索静态全文索引...
      {:else if query.trim()}
        共匹配到 {displayHits.length} 条结果（检索引擎：{pagefindReady && pagefindResults.length > 0 ? 'Pagefind 静态全文索引' : '统一结构化库实时索引'}）
      {:else}
        输入关键词开始检索，或直接查看以下推荐建档条目（共索引 {fallbackIndex.length} 条实体与问答）。
      {/if}
    </p>
  </header>

  <section class="nx-results-list" aria-label="搜索结果列表">
    {#if displayHits.length === 0}
      <div class="nx-empty-hit">
        <p>未找到与「{query}」直接匹配的条目。请尝试缩短关键词（例如仅搜品牌名、协议名或问题核心词）。</p>
      </div>
    {:else}
      {#each displayHits as hit}
        <article class="nx-card nx-hit-card">
          <div class="nx-hit-head">
            <span class="nx-badge">{hit.kind}</span>
            <span class="nx-mono nx-hit-url">{hit.url}</span>
          </div>
          <h2 class="nx-h3"><a href={hit.url}>{hit.title}</a></h2>
          <p>{hit.snippet}</p>
        </article>
      {/each}
    {/if}
  </section>
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-search-head {
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-hairline-strong);
  }

  .nx-search-box {
    margin-top: 1.5rem;
    display: flex;
    gap: 0.75rem;
    max-width: 760px;
  }

  .nx-search-box input {
    flex: 1;
    min-block-size: 48px;
    padding: 0.65rem 1rem;
    border: 2px solid var(--ink-carbon);
    background: var(--bg-surface);
    font-size: 1rem;
  }

  .nx-search-meta {
    margin: 0.75rem 0 0;
    font-size: 0.875rem;
    color: var(--ink-muted);
  }

  .nx-results-list {
    padding-block: 2rem;
    display: grid;
    gap: 1rem;
  }

  .nx-hit-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.45rem;
  }

  .nx-hit-url {
    font-size: 0.76rem;
    color: var(--ink-muted);
  }

  .nx-hit-card h2 a {
    text-decoration: none;
  }

  .nx-hit-card h2 a:hover {
    color: var(--accent-burgundy);
    text-decoration: underline;
  }

  .nx-hit-card p {
    margin: 0.5rem 0 0;
    font-size: 0.9rem;
    color: var(--ink-secondary);
  }

  .nx-empty-hit {
    padding: 2rem;
    background: var(--bg-surface);
    border: 1px dashed var(--border-hairline-strong);
  }
</style>
