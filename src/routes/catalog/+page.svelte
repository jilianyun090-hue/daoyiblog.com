<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import ProviderCard from '$lib/components/ProviderCard.svelte';
  import {
    DIRECTORY_SHUFFLE_SEED,
    getNormalProviders,
    getPendingDetailProviders,
    getRiskArchiveProviders,
    getTop8Providers
  } from '$lib/data/providers';
  import { buildItemListSchema } from '$lib/seo/schema';

  const top8 = getTop8Providers();
  const normalAll = getNormalProviders();
  const remainingNormal = normalAll.filter((p) => !p.isTop8);
  const pendingProviders = getPendingDetailProviders();
  const riskProviders = getRiskArchiveProviders();

  let searchTerm = $state('');
  let filterMode = $state<'all' | 'top8' | 'has_coupon' | 'one_time'>('all');

  const filteredRemaining = $derived.by(() => {
    const q = searchTerm.trim().toLowerCase();
    return remainingNormal.filter((p) => {
      if (filterMode === 'top8') return false;
      if (filterMode === 'has_coupon' && !p.couponCode) return false;
      if (filterMode === 'one_time' && !p.plans.some((pl) => pl.billingCycle === 'one_time')) {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        (p.descriptionSource ?? '').toLowerCase().includes(q) ||
        (p.couponCode ?? '').toLowerCase().includes(q)
      );
    });
  });

  const filteredTop8 = $derived.by(() => {
    const q = searchTerm.trim().toLowerCase();
    return top8.filter((p) => {
      if (filterMode === 'has_coupon' && !p.couponCode) return false;
      if (filterMode === 'one_time' && !p.plans.some((pl) => pl.billingCycle === 'one_time')) {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        (p.descriptionSource ?? '').toLowerCase().includes(q) ||
        (p.couponCode ?? '').toLowerCase().includes(q)
      );
    });
  });

  const catalogSchema = buildItemListSchema({
    name: '全量机场品牌建档目录',
    path: '/catalog/',
    items: normalAll.map((p) => ({ name: p.name, url: `/service/${p.slug}/` }))
  });
</script>

<SeoHead
  title="全量57家机场与梯子品牌目录（2026年12月·含2家风险避雷归档）| DAOYIBLOG"
  description="2026年12月完整收录57家机场与VPN代理建档记录：固定前八推荐席位、37家确定性随机目录、10家仅链接待补充草稿及2家独立风险归档警示。"
  canonicalPath="/catalog/"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '全量品牌目录', path: '/catalog/' }
  ]}
  schemas={[catalogSchema]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '全量品牌目录', path: '/catalog/' }
    ]}
  />

  <header class="nx-page-header">
    <p class="nx-eyebrow">FULL DIRECTORY // 57 条建档记录</p>
    <h1 class="nx-h1">全量机场品牌与核验状态目录</h1>
    <p class="nx-prose nx-page-lead">
      本目录将前八合作推荐席位、37 家已收套餐服务商（按确定性固定随机种子
      <code class="nx-mono">{DIRECTORY_SHUFFLE_SEED}</code> 排序）、10 家仅链接待补充资料记录及
      2 家风险警示品牌清晰分区呈现，筛选交互仅在当前页面执行，不生成重复参数索引页。
    </p>

    <div class="nx-filter-bar">
      <div class="nx-search-input-wrap">
        <label for="catalog-search" class="visually-hidden">按品牌名、简介或优惠码筛选</label>
        <input
          id="catalog-search"
          type="search"
          bind:value={searchTerm}
          placeholder="输入品牌名、IPLC/BGP、优惠码实时过滤..."
        />
      </div>

      <div class="nx-mode-buttons" role="group" aria-label="目录筛选类别">
        <button
          type="button"
          class={`nx-btn ${filterMode === 'all' ? 'nx-btn--dark' : ''}`}
          onclick={() => (filterMode = 'all')}
        >
          全部正常 ({normalAll.length})
        </button>
        <button
          type="button"
          class={`nx-btn ${filterMode === 'top8' ? 'nx-btn--dark' : ''}`}
          onclick={() => (filterMode = 'top8')}
        >
          固定前八 ({top8.length})
        </button>
        <button
          type="button"
          class={`nx-btn ${filterMode === 'has_coupon' ? 'nx-btn--dark' : ''}`}
          onclick={() => (filterMode = 'has_coupon')}
        >
          含公开优惠码
        </button>
        <button
          type="button"
          class={`nx-btn ${filterMode === 'one_time' ? 'nx-btn--dark' : ''}`}
          onclick={() => (filterMode = 'one_time')}
        >
          含不限时流量包
        </button>
      </div>
    </div>
  </header>

  <section class="nx-catalog-section" aria-labelledby="cat-top8-title">
    <div class="nx-cat-subhead">
      <h2 id="cat-top8-title" class="nx-h2">一、固定合作推荐前八席位（#1 – #8）</h2>
      <span class="nx-badge nx-badge--sponsored">合作推荐披露</span>
    </div>
    <div class="nx-grid">
      {#each filteredTop8 as item (item.id)}
        <ProviderCard provider={item} slotContext="catalog_top8" />
      {/each}
    </div>
  </section>

  {#if filterMode !== 'top8'}
    <section class="nx-catalog-section" aria-labelledby="cat-rest-title">
      <div class="nx-cat-subhead">
        <h2 id="cat-rest-title" class="nx-h2">二、其余已收录套餐品牌（确定性随机顺序 #{9}–#{45}）</h2>
        <span class="nx-badge nx-mono">共 {filteredRemaining.length} 家</span>
      </div>
      <div class="nx-grid">
        {#each filteredRemaining as item (item.id)}
          <ProviderCard provider={item} slotContext="catalog_directory" />
        {/each}
      </div>
    </section>
  {/if}

  <section class="nx-catalog-section" aria-labelledby="cat-pending-title">
    <div class="nx-cat-subhead">
      <h2 id="cat-pending-title" class="nx-h2">三、仅链接待补充资料草稿（10 家）</h2>
      <span class="nx-badge nx-badge--pending">暂缺套餐明细 · 不参与硬筛选</span>
    </div>
    <div class="nx-grid">
      {#each pendingProviders as item (item.id)}
        <ProviderCard provider={item} slotContext="catalog_pending" />
      {/each}
    </div>
  </section>

  <section id="risk-archive" class="nx-catalog-section nx-risk-zone" aria-labelledby="cat-risk-title">
    <div class="nx-cat-subhead">
      <h2 id="cat-risk-title" class="nx-h2">四、独立风险归档与避雷记录（禁止纳入正常榜）</h2>
      <span class="nx-badge nx-badge--risk">高危预警 · 切勿购买</span>
    </div>
    <div class="nx-grid">
      {#each riskProviders as item (item.id)}
        <ProviderCard provider={item} slotContext="catalog_risk" />
      {/each}
    </div>
  </section>
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-page-header {
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-hairline-strong);
  }

  .nx-page-lead {
    margin-top: 1rem;
    color: var(--ink-secondary);
  }

  .nx-filter-bar {
    margin-top: 1.5rem;
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    align-items: center;
    justify-content: space-between;
  }

  .nx-search-input-wrap {
    flex: 1 1 280px;
    max-width: 420px;
  }

  .nx-search-input-wrap input {
    width: 100%;
    min-block-size: 42px;
    padding: 0.5rem 0.9rem;
    border: 1px solid var(--border-hairline-strong);
    background: var(--bg-surface);
  }

  .nx-mode-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .nx-catalog-section {
    padding-block: 2.5rem;
    border-bottom: 1px solid var(--border-hairline);
  }

  .nx-cat-subhead {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1.5rem;
  }

  .nx-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
    gap: 1.25rem;
  }

  .nx-risk-zone {
    background: #fdf6f6;
    padding: 2rem;
    margin-top: 2rem;
    border: 1px solid rgba(153, 27, 27, 0.35);
  }
</style>
