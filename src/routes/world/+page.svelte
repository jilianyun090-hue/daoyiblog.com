<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import { WORLD_CATEGORY_META, WORLD_RESOURCES } from '$lib/data/world';

  const categories = Object.values(WORLD_CATEGORY_META);
</script>

<SeoHead
  title="全球数字资源与 AI 工具合规导航总览"
  description="按 AI 工具、海外精选网站、跨平台 APP 与开发者工具四大目录呈现，逐项标明官方链接、地区访问政策、费用模型与账号合规边界。"
  canonicalPath="/world/"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '全球数字世界', path: '/world/' }
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '全球数字世界', path: '/world/' }
    ]}
  />

  <header class="nx-world-head">
    <p class="nx-eyebrow">GLOBAL DIGITAL RESOURCES // 合法合规导航</p>
    <h1 class="nx-h1">探索全球数字世界：AI · 网站 · APP · 开发者工具</h1>
    <p class="nx-prose nx-lead">
      本目录整理常用国际数字基础设施与 AI 效率工具的真实官方通道。所有条目标注适用平台、地区限制、费用模型及账号安全边界；遵守当地法律与各平台服务条款，不保证跨境可访问性，不提供任何盗版或绕过付费墙渠道。
    </p>
  </header>

  <section class="nx-cat-cards">
    {#each categories as cat}
      <article class="nx-card">
        <p class="nx-eyebrow">{cat.eyebrow}</p>
        <h2 class="nx-h3"><a href={`/world/${cat.slug}/`}>{cat.title}</a></h2>
        <p style="font-size: 0.875rem; color: var(--ink-secondary);">{cat.description}</p>
        <a href={`/world/${cat.slug}/`} class="nx-link-arrow">
          浏览分类 ({WORLD_RESOURCES.filter((r) => r.category === cat.slug).length} 项) →
        </a>
      </article>
    {/each}
  </section>
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-world-head {
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-hairline-strong);
  }

  .nx-lead {
    margin-top: 1rem;
    color: var(--ink-secondary);
  }

  .nx-cat-cards {
    padding-block: 2.5rem;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.25rem;
  }

  .nx-cat-cards h2 a {
    text-decoration: none;
  }

  .nx-cat-cards h2 a:hover {
    color: var(--accent-burgundy);
    text-decoration: underline;
  }

  .nx-link-arrow {
    font-weight: 700;
    color: var(--accent-burgundy);
    text-decoration: none;
    font-size: 0.875rem;
  }
</style>
