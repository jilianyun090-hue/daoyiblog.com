<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import ProviderCard from '$lib/components/ProviderCard.svelte';
  import FaqClusterSection from '$lib/components/FaqClusterSection.svelte';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  const spec = $derived(data.spec);
  const candidates = $derived(data.candidates);
</script>

<SeoHead
  title={spec.seoTitle}
  description={spec.description}
  canonicalPath={`/choose/${spec.slug}/`}
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '按需场景选购', path: '/choose/' },
    { name: spec.title.split('：')[0], path: `/choose/${spec.slug}/` }
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '按需场景选购', path: '/choose/' },
      { name: spec.title.split('：')[0], path: `/choose/${spec.slug}/` }
    ]}
  />

  <header class="nx-intent-head">
    <p class="nx-eyebrow">{spec.eyebrow}</p>
    <h1 class="nx-h1">{spec.title}</h1>
    <p class="nx-prose nx-direct-answer">{spec.directAnswer}</p>
  </header>

  <section class="nx-logic-grid" aria-label="硬性条件与排除逻辑">
    <article class="nx-card">
      <h2 class="nx-h3">一、本场景硬性条件门槛</h2>
      <ul>
        {#each spec.hardConditions as cond}
          <li>{cond}</li>
        {/each}
      </ul>
    </article>

    <article class="nx-card">
      <h2 class="nx-h3">二、系统排除逻辑</h2>
      <ul>
        {#each spec.exclusionLogic as rule}
          <li>{rule}</li>
        {/each}
      </ul>
    </article>

    <article class="nx-card nx-card--caution">
      <h2 class="nx-h3">三、购买前注意事项</h2>
      <ul>
        {#each spec.cautions as warn}
          <li>{warn}</li>
        {/each}
      </ul>
    </article>
  </section>

  <section class="nx-candidates-section" aria-labelledby="candidates-heading">
    <div class="nx-sec-top">
      <div>
        <h2 id="candidates-heading" class="nx-h2">符合条件筛选的候选品牌（{candidates.length} 家）</h2>
        <p class="nx-muted">
          提示：固定前八按推荐席位展示在前，其余正常品牌按固定顺序展示，均附完整套餐及官网注册超链接。
        </p>
      </div>
      <a href="/compare/" class="nx-btn">前往多维对比台</a>
    </div>

    <div class="nx-candidates-grid">
      {#each candidates as item (item.id)}
        <ProviderCard provider={item} slotContext={`choose_${spec.slug}`} />
      {/each}
    </div>
  </section>

  <FaqClusterSection
    routeFilter={spec.faqRoute}
    title={`${spec.title.split('：')[0]} 专题高频问答`}
    eyebrow="SCENARIO FAQ"
  />
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-intent-head {
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-hairline-strong);
  }

  .nx-direct-answer {
    margin-top: 1.25rem;
    font-size: 1.05rem;
    color: var(--ink-secondary);
  }

  .nx-logic-grid {
    padding-block: 2.25rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.25rem;
  }

  .nx-logic-grid ul {
    margin: 0.75rem 0 0;
    padding-left: 1.15rem;
    display: grid;
    gap: 0.5rem;
    color: var(--ink-secondary);
    font-size: 0.9rem;
  }

  .nx-card--caution {
    background: var(--status-pending-bg);
    border-color: rgba(122, 84, 18, 0.3);
  }

  .nx-candidates-section {
    padding-block: 2rem;
    border-top: 1px solid var(--border-hairline);
  }

  .nx-sec-top {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  .nx-muted {
    margin: 0.4rem 0 0;
    color: var(--ink-muted);
    font-size: 0.9rem;
  }

  .nx-candidates-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
    gap: 1.25rem;
  }
</style>
