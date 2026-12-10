<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import LineDiagram from '$lib/components/LineDiagram.svelte';
  import FaqClusterSection from '$lib/components/FaqClusterSection.svelte';
  import { NETWORK_TOPICS } from '$lib/data/network-topics';
</script>

<SeoHead
  title="专线机场推荐 2026（12月更新·IPLC/IEPL专线与BGP中转57家剖析）| DAOYIBLOG"
  description="2026年12月专线机场推荐与线路技术解析：深入对比 IPLC、IEPL 物理内网专线、BGP 多线中转、CN2 GIA 直连与原生 IP 出口边界。"
  canonicalPath="/network/"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '线路与协议科普', path: '/network/' }
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '跨境线路与协议科普', path: '/network/' }
    ]}
  />

  <header class="nx-net-head">
    <p class="nx-eyebrow">NETWORK ARCHITECTURE // P1 专线与 P5 技术词主阵地</p>
    <h1 class="nx-h1">专线机场、BGP 中转与代理协议工程科普</h1>
    <p class="nx-prose nx-lead">
      决定晚高峰稳定性与风控通过率的核心是「境内接入路由 + 跨境传输通道 + 落地出口 IP」三段协同机制。通过下方交互剖面图与各专题档案，可快速区分真实技术边界与营销话术。
    </p>
  </header>

  <section class="nx-net-diagram">
    <LineDiagram />
  </section>

  <section class="nx-net-grid" aria-label="线路技术专题">
    {#each NETWORK_TOPICS as t}
      <article class="nx-card nx-net-card">
        <p class="nx-eyebrow">{t.eyebrow}</p>
        <h2 class="nx-h3"><a href={`/network/${t.slug}/`}>{t.title}</a></h2>
        <p>{t.summary}</p>
        <a href={`/network/${t.slug}/`} class="nx-link-arrow">阅读剖面解析与实例 →</a>
      </article>
    {/each}
  </section>

  <FaqClusterSection routeFilter="/network/" title="关于专线、中转与直连的高频问答" eyebrow="NETWORK FAQ" />
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-net-head {
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-hairline-strong);
  }

  .nx-lead {
    margin-top: 1rem;
    color: var(--ink-secondary);
  }

  .nx-net-diagram {
    padding-block: 2rem;
  }

  .nx-net-grid {
    padding-block: 1rem 2.5rem;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 1.25rem;
  }

  .nx-net-card {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
  }

  .nx-net-card h2 a {
    text-decoration: none;
  }

  .nx-net-card h2 a:hover {
    color: var(--accent-burgundy);
    text-decoration: underline;
  }

  .nx-net-card p {
    margin: 0;
    font-size: 0.875rem;
    color: var(--ink-secondary);
  }

  .nx-link-arrow {
    margin-top: auto;
    font-weight: 700;
    color: var(--accent-burgundy);
    text-decoration: none;
    font-size: 0.875rem;
  }
</style>
