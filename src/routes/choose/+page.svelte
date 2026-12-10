<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import HardExclusionSelector from '$lib/components/HardExclusionSelector.svelte';
  import { CHOOSE_INTENTS } from '$lib/data/choose-intents';
</script>

<SeoHead
  title="按需选购场景中心（VPN / 梯子 / 预算 / AI / 流媒体 / 办公）"
  description="覆盖 8 大核心场景的理性选型路径：从硬性约束条件出发，先排除错配产品，再查对套餐周期与安全注意。"
  canonicalPath="/choose/"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '按需场景选购', path: '/choose/' }
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '按需场景选购', path: '/choose/' }
    ]}
  />

  <header class="nx-choose-head">
    <p class="nx-eyebrow">SCENARIO MATRIX // 场景分流不抢主词</p>
    <h1 class="nx-h1">按需场景选购导航（8 大核心需求场景）</h1>
    <p class="nx-prose nx-lead">
      不同用户的首要限制完全不同：有人只需要不限时应急备用，有人需要纯净出口跑 AI，有人需要澄清 VPN 与代理的区别。请选择与您最贴近的场景专题，或直接使用下方的交互式硬性排除引擎。
    </p>
  </header>

  <section class="nx-intents-grid" aria-label="场景专题列表">
    {#each CHOOSE_INTENTS as item}
      <article class="nx-card nx-intent-card">
        <span class="nx-eyebrow">{item.eyebrow}</span>
        <h2 class="nx-h3"><a href={`/choose/${item.slug}/`}>{item.title}</a></h2>
        <p>{item.directAnswer}</p>
        <a href={`/choose/${item.slug}/`} class="nx-link-arrow">进入场景排除方案 →</a>
      </article>
    {/each}
  </section>

  <section class="nx-section">
    <HardExclusionSelector />
  </section>
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-choose-head {
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-hairline-strong);
  }

  .nx-lead {
    margin-top: 1rem;
    color: var(--ink-secondary);
  }

  .nx-intents-grid {
    padding-block: 2.5rem;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
    gap: 1.25rem;
  }

  .nx-intent-card {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
  }

  .nx-intent-card h2 a {
    text-decoration: none;
  }

  .nx-intent-card h2 a:hover {
    color: var(--accent-burgundy);
    text-decoration: underline;
  }

  .nx-intent-card p {
    margin: 0;
    font-size: 0.875rem;
    color: var(--ink-secondary);
  }

  .nx-link-arrow {
    margin-top: auto;
    font-weight: 700;
    color: var(--accent-burgundy);
    text-decoration: none;
    font-size: 0.88rem;
  }
</style>
