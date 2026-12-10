<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  const meta = $derived(data.meta);
  const items = $derived(data.items);
</script>

<SeoHead
  title={meta.title}
  description={meta.description}
  canonicalPath={`/world/${meta.slug}/`}
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '全球数字世界', path: '/world/' },
    { name: meta.title, path: `/world/${meta.slug}/` }
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '全球数字世界', path: '/world/' },
      { name: meta.title, path: `/world/${meta.slug}/` }
    ]}
  />

  <header class="nx-wcat-head">
    <p class="nx-eyebrow">{meta.eyebrow}</p>
    <h1 class="nx-h1">{meta.title}</h1>
    <p class="nx-prose nx-lead">{meta.description}</p>
  </header>

  <section class="nx-wcat-list" aria-label="资源明细目录">
    {#each items as item}
      <article class="nx-card nx-res-card">
        <div class="nx-res-top">
          <span class="nx-badge">{item.subCategory}</span>
          <span class="nx-mono nx-res-date">核验日期 {item.verifiedAt}</span>
        </div>

        <h2 class="nx-h3">{item.name}</h2>
        <p class="nx-res-purpose">{item.purpose}</p>

        <dl class="nx-res-dl">
          <div>
            <dt>官方入口</dt>
            <dd>
              <a href={item.officialUrl} target="_blank" rel="nofollow noopener noreferrer">
                {item.officialUrl}
              </a>
            </dd>
          </div>
          <div>
            <dt>支持平台</dt>
            <dd class="nx-mono">{item.platforms.join(' · ')}</dd>
          </div>
          <div>
            <dt>地区与可用性政策</dt>
            <dd>{item.regionPolicy}</dd>
          </div>
          <div>
            <dt>费用模型</dt>
            <dd>{item.pricingModel}</dd>
          </div>
          <div>
            <dt>账号与安全提示</dt>
            <dd>{item.accountRequirement}；{item.complianceNote}</dd>
          </div>
        </dl>
      </article>
    {/each}
  </section>
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-wcat-head {
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-hairline-strong);
  }

  .nx-lead {
    margin-top: 1rem;
    color: var(--ink-secondary);
  }

  .nx-wcat-list {
    padding-block: 2.5rem;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 1.25rem;
  }

  .nx-res-card {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .nx-res-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .nx-res-date {
    font-size: 0.74rem;
    color: var(--ink-muted);
  }

  .nx-res-purpose {
    margin: 0;
    font-size: 0.92rem;
    color: var(--ink-secondary);
  }

  .nx-res-dl {
    margin: 0.25rem 0 0;
    display: grid;
    gap: 0.55rem;
    font-size: 0.85rem;
    border-top: 1px solid var(--border-hairline);
    padding-top: 0.75rem;
  }

  .nx-res-dl div {
    display: grid;
    gap: 0.15rem;
  }

  .nx-res-dl dt {
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--ink-muted);
  }

  .nx-res-dl dd {
    margin: 0;
    word-break: break-word;
  }

  .nx-res-dl a {
    color: var(--accent-burgundy);
    font-weight: 600;
  }
</style>
