<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import { buildArticleSchema } from '$lib/seo/schema';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  const plan = $derived(data.plan);
  const content = $derived(data.content);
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
        <span class="nx-badge nx-badge--verified">独立架构首发</span>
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

    <div class="nx-prose nx-article-body">
      {#each content.sections as sec}
        <section>
          <h2>{sec.heading}</h2>
          {#each sec.paragraphs as p}
            <p>{p}</p>
          {/each}
        </section>
      {/each}

      <section class="nx-limit-box">
        <h2>局限性与未覆盖边界</h2>
        <ul>
          {#each content.limitations as lim}
            <li>{lim}</li>
          {/each}
        </ul>
      </section>

      <section class="nx-ref-box">
        <h2>参考依据与关联延展</h2>
        <ul>
          {#each content.sources as src}
            <li><strong>{src.label}：</strong>{src.ref}</li>
          {/each}
        </ul>
        <div class="nx-related-links">
          {#each content.relatedLinks as link}
            <a href={link.href} class="nx-btn">{link.label} →</a>
          {/each}
        </div>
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

  .nx-article-body section {
    margin-bottom: 2rem;
  }

  .nx-limit-box {
    padding: 1.25rem 1.5rem;
    background: var(--status-pending-bg);
    border-left: 4px solid var(--status-pending);
  }

  .nx-ref-box {
    padding-top: 1.5rem;
    border-top: 1px solid var(--border-hairline-strong);
  }

  .nx-related-links {
    margin-top: 1.25rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.65rem;
  }
</style>
