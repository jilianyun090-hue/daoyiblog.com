<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import FaqClusterSection from '$lib/components/FaqClusterSection.svelte';
  import LongformArticleBody from '$lib/components/LongformArticleBody.svelte';
  import { ANSWER_TOPICS_DEEP } from '$lib/data/answer-topics-deep';
  import { countSectionsVisibleChars, renderArticleParagraph } from '$lib/utils/article-render';
  import { buildArticleSchema } from '$lib/seo/schema';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  const meta = $derived(data.meta);
  const deep = $derived(ANSWER_TOPICS_DEEP[meta.slug] ?? { sections: [], relatedLinks: [] });
  const visibleChars = $derived(
    countSectionsVisibleChars(deep.sections, [
      meta.title,
      meta.directAnswer,
      ...meta.causes,
      ...meta.actions,
      ...meta.whenToContactSupport
    ])
  );
  const readMinutes = $derived(Math.max(1, Math.round(visibleChars / 480)));
</script>

<SeoHead
  title={meta.title}
  description={meta.description}
  canonicalPath={`/answers/${meta.slug}/`}
  ogType="article"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '问题解答中心', path: '/answers/' },
    { name: meta.title.split('、')[0], path: `/answers/${meta.slug}/` }
  ]}
  schemas={[
    buildArticleSchema({
      headline: meta.title,
      description: meta.description,
      path: `/answers/${meta.slug}/`,
      datePublished: '2026-12-10',
      dateModified: '2026-12-11'
    })
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '问题解答中心', path: '/answers/' },
      { name: meta.title.split('、')[0], path: `/answers/${meta.slug}/` }
    ]}
  />

  <header class="nx-ans-topic-head">
    <p class="nx-eyebrow">{meta.eyebrow}</p>
    <h1 class="nx-h1">{meta.title}</h1>
    <div class="nx-meta-pills">
      <span class="nx-badge nx-badge--verified">专题深度手册</span>
      <span class="nx-badge nx-mono">约 {visibleChars.toLocaleString('zh-CN')} 字 · 预计阅读 {readMinutes} 分钟</span>
      <span class="nx-badge nx-mono">更新于 2026-12-11</span>
    </div>
    <div class="nx-direct-box">
      <span class="nx-badge nx-badge--burgundy">直接答案</span>
      <p>{@html renderArticleParagraph(meta.directAnswer)}</p>
    </div>
  </header>

  <section class="nx-guide-blocks">
    <article class="nx-card">
      <h2 class="nx-h3">一、核心原因拆解</h2>
      <ul>
        {#each meta.causes as c}
          <li>{@html renderArticleParagraph(c)}</li>
        {/each}
      </ul>
    </article>

    <article class="nx-card">
      <h2 class="nx-h3">二、标准排查与操作步骤</h2>
      <ol>
        {#each meta.actions as a}
          <li>{@html renderArticleParagraph(a)}</li>
        {/each}
      </ol>
    </article>

    <article class="nx-card">
      <h2 class="nx-h3">三、何时联系官方或提交纠错</h2>
      <ul>
        {#each meta.whenToContactSupport as w}
          <li>{@html renderArticleParagraph(w)}</li>
        {/each}
      </ul>
      <a href="/corrections/" class="nx-link-arrow">查看纠错反馈通道 →</a>
    </article>
  </section>

  <LongformArticleBody
    sections={deep.sections}
    relatedLinks={deep.relatedLinks}
    eyebrow="DEEP GUIDE // 专题全维解析与排查工程指南"
    relatedTitle="关联技术专题与机场选型直达内链"
  />

  <FaqClusterSection
    routeFilter={meta.routeFilter}
    title="本主题映射聚类问题明细"
    eyebrow="CLUSTERED QUESTIONS"
  />
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-ans-topic-head {
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-hairline-strong);
  }

  .nx-meta-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin-top: 0.75rem;
  }

  .nx-guide-blocks :global(.nx-inline-code) {
    font-family: var(--font-mono);
    font-size: 0.88em;
    padding: 0.1em 0.35em;
    background: var(--bg-mist);
    border: 1px solid var(--border-hairline);
  }

  .nx-direct-box {
    margin-top: 1.5rem;
    padding: 1.5rem;
    background: var(--bg-surface);
    border: 1px solid var(--border-hairline-strong);
    border-left: 4px solid var(--accent-burgundy);
    max-width: var(--prose-max);
  }

  .nx-direct-box p {
    margin: 0.75rem 0 0;
    font-size: 1.02rem;
    color: var(--ink-carbon);
  }

  .nx-guide-blocks {
    padding-block: 2rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.25rem;
  }

  .nx-guide-blocks ul,
  .nx-guide-blocks ol {
    margin: 0.75rem 0 0;
    padding-left: 1.15rem;
    display: grid;
    gap: 0.5rem;
    color: var(--ink-secondary);
    font-size: 0.92rem;
  }

  .nx-link-arrow {
    display: inline-block;
    margin-top: 0.9rem;
    font-weight: 700;
    color: var(--accent-burgundy);
    text-decoration: none;
  }
</style>
