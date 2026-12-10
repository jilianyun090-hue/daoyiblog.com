<script lang="ts">
  import {
    getMinMonthlyEquivalentCNY,
    getMinUnitPricePerGB,
    type Provider
  } from '$lib/data/providers';
  import { compareStore } from '$lib/stores/compare.svelte';
  import ProviderLogo from '$lib/components/ProviderLogo.svelte';

  interface Props {
    provider: Provider;
    slotContext?: string;
    compact?: boolean;
  }

  let { provider, slotContext = 'catalog_card', compact = false }: Props = $props();

  const minMonthly = $derived(getMinMonthlyEquivalentCNY(provider));
  const minUnit = $derived(getMinUnitPricePerGB(provider));
  const inCompare = $derived(compareStore.has(provider.slug));
  let copiedCoupon = $state(false);

  async function copyCoupon() {
    if (!provider.couponCode || typeof navigator === 'undefined') return;
    try {
      await navigator.clipboard.writeText(provider.couponCode);
      copiedCoupon = true;
      setTimeout(() => (copiedCoupon = false), 2000);
    } catch {
      copiedCoupon = false;
    }
  }
</script>

<article
  class={`nx-card nx-provider-card ${provider.isTop8 ? 'is-top8' : ''} ${provider.riskArchive ? 'is-risk' : ''}`}
  data-brand-id={provider.id}
  data-slot={slotContext}
  style={`view-transition-name: card-${provider.slug};`}
>
  <div class="nx-card-head">
    <div class="nx-card-title-group">
      <ProviderLogo {provider} size={compact ? 'sm' : 'md'} />
      <div>
        <div class="nx-badge-row">
          {#if provider.isTop8}
            <span class="nx-badge nx-badge--sponsored">合作推荐席位 #{provider.top8Rank}</span>
          {:else if provider.riskArchive}
            <span class="nx-badge nx-badge--risk">风险归档 · 禁止购买</span>
          {:else if provider.detailStatus === 'pending_details'}
            <span class="nx-badge nx-badge--pending">仅官网链接</span>
          {:else}
            <span class="nx-badge">目录 #{provider.directoryOrder}</span>
          {/if}
        </div>
        <h3 class="nx-h3 nx-card-name">
          <a href={`/service/${provider.slug}/`}>{provider.name}</a>
        </h3>
      </div>
    </div>

    {#if !provider.riskArchive}
      <button
        type="button"
        class={`nx-compare-btn ${inCompare ? 'is-selected' : ''}`}
        aria-pressed={inCompare}
        onclick={() => compareStore.toggle(provider.slug, provider.name)}
      >
        {inCompare ? '已入对比 ✓' : '+ 对比'}
      </button>
    {/if}
  </div>

  {#if !compact}
    <p class="nx-card-desc">
      {provider.descriptionSource ?? '暂未收录详细简介与公开套餐阶梯，请通过官网注册页查看实时套餐。'}
    </p>
  {/if}

  {#if provider.urlSecurityWarnings.length > 0}
    <div class="nx-card-alerts">
      {#each provider.urlSecurityWarnings.slice(0, 1) as w}
        <p class="nx-alert-line">
          <span class="nx-mono">[链接安全]</span>
          {w.detail}
        </p>
      {/each}
    </div>
  {/if}

  <dl class="nx-card-metrics">
    <div>
      <dt>参考最低月均</dt>
      <dd class="nx-mono">
        {minMonthly !== null ? `¥${minMonthly.toFixed(2)}/月` : '暂缺'}
      </dd>
    </div>
    <div>
      <dt>最低单位成本</dt>
      <dd class="nx-mono">
        {minUnit !== null ? `¥${minUnit.toFixed(3)}/GB` : '暂缺'}
      </dd>
    </div>
    <div>
      <dt>已收录档位</dt>
      <dd class="nx-mono">{provider.plans.length} 档</dd>
    </div>
  </dl>

  <div class="nx-card-footer">
    {#if provider.couponCode}
      <button
        type="button"
        class="nx-coupon-copy"
        onclick={copyCoupon}
        title="点击复制优惠码"
      >
        <span class="nx-mono">{provider.couponCode}</span>
        <span>{copiedCoupon ? '已复制' : '复制优惠码'}</span>
      </button>
    {:else}
      <span class="nx-no-coupon">无公开优惠码</span>
    {/if}

    <div class="nx-card-links">
      <a href={`/service/${provider.slug}/`} class="nx-detail-link">
        完整套餐 →
      </a>
      {#if !provider.riskArchive && provider.publishLink}
        <a
          href={provider.registrationUrl}
          target="_blank"
          rel="sponsored nofollow noopener"
          class="nx-register-link"
        >
          官网注册 →
        </a>
      {/if}
    </div>
  </div>
</article>

<style>
  .nx-provider-card {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .nx-provider-card.is-top8 {
    border-top: 3px solid var(--accent-burgundy);
  }

  .nx-provider-card.is-risk {
    border-color: rgba(153, 27, 27, 0.45);
    background: #fdf9f9;
  }

  .nx-card-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .nx-card-title-group {
    display: flex;
    gap: 0.875rem;
    align-items: center;
  }

  .nx-badge-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.375rem;
    margin-bottom: 0.35rem;
  }

  .nx-card-name a {
    text-decoration: none;
  }

  .nx-card-name a:hover {
    color: var(--accent-burgundy);
    text-decoration: underline;
  }

  .nx-compare-btn {
    min-block-size: 36px;
    padding: 0.25rem 0.65rem;
    border: 1px solid var(--border-hairline-strong);
    background: var(--bg-glacier);
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    flex-shrink: 0;
  }

  .nx-compare-btn.is-selected {
    background: var(--bg-chassis);
    border-color: var(--bg-chassis);
    color: var(--ink-on-dark);
  }

  .nx-card-desc {
    margin: 0;
    font-size: 0.875rem;
    color: var(--ink-secondary);
    display: -webkit-box;
    -webkit-line-clamp: 3;
    line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .nx-card-alerts {
    background: var(--bg-mist);
    border-left: 2px solid var(--status-pending);
    padding: 0.5rem 0.75rem;
    display: grid;
    gap: 0.25rem;
  }

  .nx-alert-line {
    margin: 0;
    font-size: 0.78rem;
    color: var(--ink-secondary);
  }

  .nx-card-metrics {
    margin: 0;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.5rem;
    padding: 0.75rem 0;
    border-top: 1px solid var(--border-hairline);
    border-bottom: 1px solid var(--border-hairline);
  }

  .nx-card-metrics dt {
    font-size: 0.72rem;
    color: var(--ink-muted);
  }

  .nx-card-metrics dd {
    margin: 0.15rem 0 0;
    font-size: 0.9rem;
    font-weight: 600;
  }

  .nx-card-footer {
    margin-top: auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
  }

  .nx-coupon-copy {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    min-block-size: 34px;
    padding: 0.25rem 0.6rem;
    border: 1px dashed var(--accent-burgundy-border);
    background: var(--accent-burgundy-soft);
    color: var(--accent-burgundy);
    font-size: 0.75rem;
    font-weight: 600;
    cursor: pointer;
  }

  .nx-no-coupon {
    font-size: 0.78rem;
    color: var(--ink-muted);
  }

  .nx-card-links {
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
    flex-wrap: wrap;
  }

  .nx-detail-link {
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--ink-secondary);
    text-decoration: none;
  }

  .nx-detail-link:hover {
    color: var(--accent-burgundy);
    text-decoration: underline;
  }

  .nx-register-link {
    display: inline-flex;
    align-items: center;
    min-block-size: 34px;
    padding: 0.25rem 0.7rem;
    background: var(--accent-burgundy);
    color: var(--ink-on-dark);
    font-size: 0.8rem;
    font-weight: 700;
    text-decoration: none;
  }

  .nx-register-link:hover {
    background: var(--bg-chassis);
  }
</style>
