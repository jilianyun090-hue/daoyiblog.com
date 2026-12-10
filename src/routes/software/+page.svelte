<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import FaqClusterSection from '$lib/components/FaqClusterSection.svelte';
  import { CLIENT_GUIDES } from '$lib/data/clients';
  import { buildItemListSchema } from '$lib/seo/schema';

  const schema = buildItemListSchema({
    name: '2026 主流代理客户端推荐与安全核查矩阵',
    path: '/software/',
    items: CLIENT_GUIDES.map((c) => ({ name: c.name, url: `/software/${c.slug}/` }))
  });
</script>

<SeoHead
  title="代理客户端推荐中心：Clash Verge / Mihomo / Shadowrocket / v2rayN / sing-box"
  description="覆盖 Windows、macOS、iOS、Android 与 Linux 代理客户端官方源核对、支持协议对比、权限安全审计及常见导入故障排查。"
  canonicalPath="/software/"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '客户端推荐', path: '/software/' }
  ]}
  schemas={[schema]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '客户端推荐矩阵', path: '/software/' }
    ]}
  />

  <header class="nx-soft-head">
    <p class="nx-eyebrow">CLIENT MATRIX // 第三优先级绑定词专题</p>
    <h1 class="nx-h1">全平台代理客户端推荐与官方渠道核验</h1>
    <p class="nx-prose nx-lead">
      搜索「Clash 机场推荐」「Shadowrocket 机场推荐」「v2rayN 机场推荐」前，先确认您手头软件是否来自真实官方发布渠道，以及内核是否支持目标服务商的协议版本。
    </p>
  </header>

  <section class="nx-soft-grid" aria-label="客户端详细列表">
    {#each CLIENT_GUIDES as c}
      <article class="nx-card nx-soft-card">
        <div class="nx-soft-top">
          <span class={`nx-badge ${c.openSource ? 'nx-badge--verified' : ''}`}>
            {c.openSource ? '开源透明' : '商业闭源'}
          </span>
          <span class="nx-mono nx-soft-date">核验 {c.verifiedAt}</span>
        </div>

        <h2 class="nx-h3"><a href={`/software/${c.slug}/`}>{c.name}</a></h2>
        <p class="nx-mono nx-platforms">{c.platforms.join(' / ')}</p>
        <p class="nx-sum">{c.summary}</p>
        <p class="nx-protos">
          <strong>核心支持：</strong>
          {c.protocolsSupported.join(' · ')}
        </p>

        <div class="nx-soft-foot">
          <a href={`/software/${c.slug}/`} class="nx-link-arrow">查看官方仓库、权限与故障排查 →</a>
        </div>
      </article>
    {/each}
  </section>

  <FaqClusterSection routeFilter="/software/" title="跨平台客户端选型高频问答" eyebrow="CLIENT HUB FAQ" />
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-soft-head {
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-hairline-strong);
  }

  .nx-lead {
    margin-top: 1rem;
    color: var(--ink-secondary);
  }

  .nx-soft-grid {
    padding-block: 2.5rem;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
    gap: 1.25rem;
  }

  .nx-soft-card {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
  }

  .nx-soft-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .nx-soft-date {
    font-size: 0.74rem;
    color: var(--ink-muted);
  }

  .nx-soft-card h2 a {
    text-decoration: none;
  }

  .nx-soft-card h2 a:hover {
    color: var(--accent-burgundy);
    text-decoration: underline;
  }

  .nx-platforms {
    margin: 0;
    font-size: 0.78rem;
    color: var(--accent-burgundy);
  }

  .nx-sum,
  .nx-protos {
    margin: 0;
    font-size: 0.875rem;
    color: var(--ink-secondary);
  }

  .nx-soft-foot {
    margin-top: auto;
    padding-top: 0.5rem;
  }

  .nx-link-arrow {
    font-size: 0.875rem;
    font-weight: 700;
    color: var(--accent-burgundy);
    text-decoration: none;
  }
</style>
