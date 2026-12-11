<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import { buildArticleSchema } from '$lib/seo/schema';
  import { countArticleVisibleChars, renderArticleParagraph } from '$lib/utils/article-render';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  const plan = $derived(data.plan);
  const content = $derived(data.content);
  const visibleChars = $derived(countArticleVisibleChars(content));
  const readMinutes = $derived(Math.max(1, Math.round(visibleChars / 480)));
</script>

<SeoHead
  title={plan.title}
  description={content.directAnswer}
  canonicalPath={plan.targetRoute}
  ogType="article"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '技术专栏', path: '/articles/' },
    { name: plan.title, path: plan.targetRoute }
  ]}
  schemas={[
    buildArticleSchema({
      headline: plan.title,
      description: content.directAnswer,
      path: plan.targetRoute,
      datePublished: content.publishedAt,
      dateModified: content.updatedAt
    })
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '技术专栏', path: '/articles/' },
      { name: plan.title, path: plan.targetRoute }
    ]}
  />

  <article class="nx-article-layout">
    <header class="nx-article-head">
      <div class="nx-badge-row">
        <span class="nx-badge">{plan.category}</span>
        <span class="nx-badge nx-badge--verified">独立深度专栏</span>
        <span class="nx-badge nx-mono">约 {visibleChars.toLocaleString('zh-CN')} 字 · 预计阅读 {readMinutes} 分钟</span>
        <span class="nx-badge nx-mono">作者：{content.authorTeam}</span>
        <span class="nx-badge nx-mono">更新于 {content.updatedAt}</span>
      </div>

      <h1 class="nx-h1">{plan.title}</h1>

      <div class="nx-direct-answer">
        <span class="nx-badge nx-badge--burgundy">核心结论先行（GEO 引用摘要）</span>
        <p>{content.directAnswer}</p>
      </div>
    </header>

    <section class="nx-facts-table-sec">
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <div class="nx-table-region" tabindex="0" role="region" aria-label="核心事实对照表">
        <table class="nx-table">
          <caption>关键事实与判断依据表（核验基准：{content.updatedAt}）</caption>
          <thead>
            <tr>
              <th scope="col">维度</th>
              <th scope="col">核验事实 / 规律</th>
              <th scope="col">规范依据 / 边界说明</th>
            </tr>
          </thead>
          <tbody>
            {#each content.factsTable as row}
              <tr>
                <th scope="row">{row.dimension}</th>
                <td>{row.fact}</td>
                <td>{row.basis}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </section>

    <!-- 本文章节目录导航 (TOC) -->
    <nav class="nx-toc-box" aria-label="本文章节目录">
      <p class="nx-eyebrow">OUTLINE // 本文共 {content.sections.length} 个核心章节</p>
      <ol class="nx-toc-list">
        {#each content.sections as sec, idx}
          <li>
            <a href={`#sec-${idx + 1}`}>
              <span class="nx-mono">{String(idx + 1).padStart(2, '0')}</span>
              <span>{sec.heading}</span>
            </a>
          </li>
        {/each}
      </ol>
    </nav>

    <div class="nx-prose nx-article-body">
      {#each content.sections as sec, idx}
        <section id={`sec-${idx + 1}`} class="nx-article-sec">
          <h2>{sec.heading}</h2>
          {#each sec.paragraphs as p}
            <p>{@html renderArticleParagraph(p)}</p>
          {/each}
        </section>
      {/each}

      <section class="nx-limit-box">
        <h2>局限性与边界声明</h2>
        <ul>
          {#each content.limitations as lim}
            <li>{@html renderArticleParagraph(lim)}</li>
          {/each}
        </ul>
      </section>

      <section class="nx-ref-box">
        <h2>站内深度内链推荐与参考依据</h2>
        <div class="nx-related-grid">
          {#each content.relatedLinks as link}
            <a href={link.href} class="nx-related-card">
              <span>{link.label}</span>
              <span class="nx-mono" aria-hidden="true">→</span>
            </a>
          {/each}
        </div>
        <ul class="nx-src-list">
          {#each content.sources as src}
            <li><strong>{src.label}：</strong>{src.ref}</li>
          {/each}
        </ul>
      </section>
    </div>
  </article>
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-article-head {
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-hairline-strong);
  }

  .nx-badge-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin-bottom: 0.9rem;
  }

  .nx-direct-answer {
    margin-top: 1.5rem;
    padding: 1.25rem 1.5rem;
    background: var(--bg-surface);
    border: 1px solid var(--border-hairline-strong);
    border-left: 4px solid var(--accent-burgundy);
    max-width: var(--prose-max);
  }

  .nx-direct-answer p {
    margin: 0.65rem 0 0;
    font-size: 1.03rem;
  }

  .nx-facts-table-sec {
    padding-block: 2rem;
  }

  .nx-toc-box {
    margin-bottom: 2.25rem;
    padding: 1.25rem 1.5rem;
    background: var(--bg-surface);
    border: 1px solid var(--border-hairline-strong);
  }

  .nx-toc-list {
    margin: 0.75rem 0 0;
    padding: 0;
    list-style: none;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 0.5rem 1.25rem;
  }

  .nx-toc-list a {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--ink-carbon);
    text-decoration: none;
  }

  .nx-toc-list a:hover {
    color: var(--accent-burgundy);
    text-decoration: underline;
  }

  .nx-toc-list .nx-mono {
    color: var(--accent-burgundy);
    font-size: 0.8rem;
  }

  .nx-article-body {
    max-width: 74ch;
  }

  .nx-article-sec {
    margin-bottom: 2.5rem;
    scroll-margin-top: 5.5rem;
  }

  .nx-article-sec p {
    line-height: 1.85;
    margin-bottom: 1.05rem;
  }

  .nx-article-body :global(.nx-inline-link) {
    color: var(--accent-burgundy);
    font-weight: 600;
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;
  }

  .nx-article-body :global(.nx-inline-link:hover) {
    color: var(--bg-chassis);
    background: var(--accent-burgundy-soft);
  }

  .nx-article-body :global(.nx-inline-code) {
    font-family: var(--font-mono);
    font-size: 0.88em;
    padding: 0.1em 0.35em;
    background: var(--bg-mist);
    border: 1px solid var(--border-hairline);
  }

  .nx-limit-box {
    padding: 1.25rem 1.5rem;
    background: var(--status-pending-bg);
    border-left: 4px solid var(--status-pending);
    margin-bottom: 2.25rem;
  }

  .nx-ref-box {
    padding-top: 1.75rem;
    border-top: 1px solid var(--border-hairline-strong);
  }

  .nx-related-grid {
    margin-top: 1rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 0.65rem;
  }

  .nx-related-card {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
    padding: 0.7rem 0.9rem;
    background: var(--bg-glacier);
    border: 1px solid var(--border-hairline-strong);
    font-size: 0.86rem;
    font-weight: 600;
    text-decoration: none;
    color: var(--ink-carbon);
  }

  .nx-related-card:hover {
    border-color: var(--accent-burgundy);
    color: var(--accent-burgundy);
  }

  .nx-src-list {
    margin-top: 1.25rem;
    font-size: 0.85rem;
    color: var(--ink-secondary);
  }
</style>
