<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import LineDiagram from '$lib/components/LineDiagram.svelte';
  import FaqClusterSection from '$lib/components/FaqClusterSection.svelte';
  import LongformArticleBody from '$lib/components/LongformArticleBody.svelte';
  import { NETWORK_TOPICS_DEEP } from '$lib/data/network-topics-deep';
  import { countSectionsVisibleChars, renderArticleParagraph } from '$lib/utils/article-render';
  import { buildArticleSchema } from '$lib/seo/schema';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  const topic = $derived(data.topic);
  const deep = $derived(NETWORK_TOPICS_DEEP[topic.slug] ?? { sections: [], relatedLinks: [] });
  const visibleChars = $derived(
    countSectionsVisibleChars(deep.sections, [
      topic.title,
      topic.summary,
      topic.definition,
      ...topic.technicalBoundaries,
      ...topic.practicalCases,
      topic.relatedProviderNote
    ])
  );
  const readMinutes = $derived(Math.max(1, Math.round(visibleChars / 480)));
</script>

<SeoHead
  title={topic.title}
  description={topic.summary}
  canonicalPath={`/network/${topic.slug}/`}
  ogType="article"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '线路与协议科普', path: '/network/' },
    { name: topic.title.split('：')[0], path: `/network/${topic.slug}/` }
  ]}
  schemas={[
    buildArticleSchema({
      headline: topic.title,
      description: topic.summary,
      path: `/network/${topic.slug}/`,
      datePublished: topic.verifiedAt,
      dateModified: '2026-12-11'
    })
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '线路与协议科普', path: '/network/' },
      { name: topic.title.split('：')[0], path: `/network/${topic.slug}/` }
    ]}
  />

  <article>
    <header class="nx-topic-head">
      <p class="nx-eyebrow">{topic.eyebrow}</p>
      <h1 class="nx-h1">{topic.title}</h1>
      <div class="nx-meta-pills">
        <span class="nx-badge nx-badge--verified">线路技术白皮书</span>
        <span class="nx-badge nx-mono">约 {visibleChars.toLocaleString('zh-CN')} 字 · 预计阅读 {readMinutes} 分钟</span>
        <span class="nx-badge nx-mono">更新于 2026-12-11</span>
      </div>
      <p class="nx-prose nx-lead">{topic.summary}</p>
    </header>

    <section class="nx-topic-body nx-prose">
      <h2>自包含技术定义</h2>
      <p>{@html renderArticleParagraph(topic.definition)}</p>
    </section>

    <section class="nx-facts-block">
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <div class="nx-table-region" tabindex="0" role="region" aria-label="核心技术对照事实表">
        <table class="nx-table">
          <caption>技术特征与适用条件事实对照（更新日期：{topic.verifiedAt}）</caption>
          <thead>
            <tr>
              <th scope="col">技术维度</th>
              <th scope="col">核心特征</th>
              <th scope="col">边界与实际影响</th>
            </tr>
          </thead>
          <tbody>
            {#each topic.keyFacts as row}
              <tr>
                <th scope="row">{row.label}</th>
                <td>{row.value}</td>
                <td>{row.note}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </section>

    <section class="nx-topic-diagram">
      <LineDiagram />
    </section>

    <section class="nx-two-panels">
      <div class="nx-card">
        <h2 class="nx-h3">技术边界与常见误区</h2>
        <ul>
          {#each topic.technicalBoundaries as b}
            <li>{@html renderArticleParagraph(b)}</li>
          {/each}
        </ul>
      </div>

      <div class="nx-card">
        <h2 class="nx-h3">建档实例与选购建议</h2>
        <ul>
          {#each topic.practicalCases as p}
            <li>{@html renderArticleParagraph(p)}</li>
          {/each}
        </ul>
        <p class="nx-note">{@html renderArticleParagraph(topic.relatedProviderNote)}</p>
      </div>
    </section>

    <LongformArticleBody
      sections={deep.sections}
      relatedLinks={deep.relatedLinks}
      eyebrow="ENGINEERING WHITEPAPER // 深度传输工程原理与选型规范"
      relatedTitle="延伸技术文章、客户端与推荐机场台账"
    />
  </article>

  <FaqClusterSection
    routeFilter={`/network/${topic.slug}/`}
    title="本专题关联疑问聚类"
    eyebrow="TOPIC FAQ"
  />
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-topic-head {
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-hairline-strong);
  }

  .nx-meta-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin-top: 0.75rem;
  }

  .nx-lead {
    margin-top: 1rem;
    color: var(--ink-secondary);
    font-size: 1.05rem;
  }

  .nx-topic-body {
    padding-block: 2rem 1rem;
  }

  .nx-facts-block,
  .nx-topic-diagram {
    padding-block: 1.5rem;
  }

  .nx-two-panels {
    padding-block: 1.5rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
    gap: 1.25rem;
  }

  .nx-two-panels ul {
    margin: 0.75rem 0 0;
    padding-left: 1.15rem;
    display: grid;
    gap: 0.5rem;
    color: var(--ink-secondary);
    font-size: 0.92rem;
  }

  .nx-note {
    margin: 0.85rem 0 0;
    font-size: 0.85rem;
    color: var(--accent-burgundy);
    font-weight: 600;
  }
</style>
