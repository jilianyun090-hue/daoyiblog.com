<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import ProviderLogo from '$lib/components/ProviderLogo.svelte';
  import FaqClusterSection from '$lib/components/FaqClusterSection.svelte';
  import {
    getMinMonthlyEquivalentCNY,
    getMinUnitPricePerGB,
    getNormalProviders,
    getTop8Providers,
    type Provider
  } from '$lib/data/providers';
  import { compareStore } from '$lib/stores/compare.svelte';
  import { buildItemListSchema } from '$lib/seo/schema';

  const top8 = getTop8Providers();
  const normalProviders = getNormalProviders();

  let objectiveSort = $state<'unit_gb' | 'monthly_min'>('unit_gb');

  const objectiveRanked: { provider: Provider; minMonthly: number; minUnitGB: number }[] =
    $derived.by(() => {
      const list = normalProviders
        .map((provider) => ({
          provider,
          minMonthly: getMinMonthlyEquivalentCNY(provider),
          minUnitGB: getMinUnitPricePerGB(provider)
        }))
        .filter(
          (item): item is { provider: Provider; minMonthly: number; minUnitGB: number } =>
            item.minMonthly !== null && item.minUnitGB !== null
        );

      return [...list].sort((a, b) =>
        objectiveSort === 'unit_gb' ? a.minUnitGB - b.minUnitGB : a.minMonthly - b.minMonthly
      );
    });

  const topSchema = buildItemListSchema({
    name: '2026 机场排行榜（合作推荐席位与客观价目独立双榜）',
    path: '/top/',
    items: top8.map((p) => ({ name: p.name, url: `/service/${p.slug}/` }))
  });
</script>

<SeoHead
  title="2026 机场排行榜与梯子排行（12月更新·45家实价单价榜+前8推荐）| DAOYIBLOG"
  description="2026年12月机场排行榜与梯子排行：45家含套餐机场按最低¥/GB与月均折算独立排名（不受佣金影响），明确披露前8固定合作席位、完整套餐与官网直达注册链接。"
  canonicalPath="/top/"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '机场排行榜', path: '/top/' }
  ]}
  schemas={[topSchema]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '机场排行榜', path: '/top/' }
    ]}
  />

  <header class="nx-top-head">
    <p class="nx-eyebrow">RANKING METHODOLOGY // 双榜隔离机制</p>
    <h1 class="nx-h1">2026 机场排行榜：合作推荐席位与客观价目双榜</h1>
    <p class="nx-prose nx-lead">
      市面常见的“机场天梯榜”常将推广排名与客观指标混为一谈。在本站榜单中，<strong>第一部分（#1–#8）为固定合作推荐席位披露</strong>；
      <strong>第二部分为完全不受佣金影响的纯客观数据排序表</strong>，仅按结构化套餐中的最低单位流量成本或最低月均折算排序，并均附官网注册直达链接。
    </p>
  </header>

  <!-- 1. 固定前八席位披露表 -->
  <section class="nx-rank-section" aria-labelledby="sponsored-rank-title">
    <div class="nx-rank-subhead">
      <div>
        <h2 id="sponsored-rank-title" class="nx-h2">一、固定合作推荐席位（#1 – #8）</h2>
        <p>顺序依据合作席位规则固定展示，可直接查看详情、对比参数或点击官网注册超链接。</p>
      </div>
      <span class="nx-badge nx-badge--sponsored">合作推荐席位披露</span>
    </div>

    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <div class="nx-table-region" tabindex="0" role="region" aria-labelledby="sponsored-table-cap">
      <table class="nx-table">
        <caption id="sponsored-table-cap">固定前八推荐席位基础信息对照（单位：人民币 CNY / GB）</caption>
        <thead>
          <tr>
            <th scope="col">席位</th>
            <th scope="col">品牌</th>
            <th scope="col">最低月均折算</th>
            <th scope="col">最低单位成本</th>
            <th scope="col">优惠码</th>
            <th scope="col">线路特色 / 简介</th>
            <th scope="col">官网注册</th>
            <th scope="col">对比</th>
          </tr>
        </thead>
        <tbody>
          {#each top8 as item}
            {@const minM = getMinMonthlyEquivalentCNY(item)}
            {@const minGb = getMinUnitPricePerGB(item)}
            {@const lineTypes = Array.isArray(item.claimedSpecs.lineTypes.value) ? item.claimedSpecs.lineTypes.value : []}
            {@const protocols = Array.isArray(item.claimedSpecs.protocols.value) ? item.claimedSpecs.protocols.value : []}
            <tr>
              <th scope="row" class="nx-mono">#{item.top8Rank}</th>
              <td>
                <div class="nx-table-brand">
                  <ProviderLogo provider={item} size="sm" />
                  <div>
                    <a href={`/service/${item.slug}/`}><strong>{item.name}</strong></a>
                    <small>{item.plans.length} 档套餐</small>
                  </div>
                </div>
              </td>
              <td class="nx-mono">{minM !== null ? `¥${minM.toFixed(2)}/月` : '--'}</td>
              <td class="nx-mono">{minGb !== null ? `¥${minGb.toFixed(3)}/GB` : '--'}</td>
              <td class="nx-mono">{item.couponCode ?? '无'}</td>
              <td class="nx-note-cell">
                {#if lineTypes.length > 0 || protocols.length > 0}
                  <div class="nx-cell-tags nx-mono">
                    {[...lineTypes, ...protocols].join(' · ')}
                  </div>
                {/if}
                <p class="nx-cell-desc">{item.descriptionSource ?? '暂无详细介绍，点击详情查看套餐。'}</p>
              </td>
              <td>
                {#if !item.riskArchive && item.publishLink}
                  <a
                    href={item.registrationUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener"
                    class="nx-mini-reg"
                  >
                    官网注册 →
                  </a>
                {:else}
                  <span class="nx-badge nx-badge--risk">暂不开放</span>
                {/if}
              </td>
              <td>
                <div class="nx-row-actions">
                  <button
                    type="button"
                    class="nx-mini-btn"
                    onclick={() => compareStore.toggle(item.slug, item.name)}
                  >
                    {compareStore.has(item.slug) ? '已选' : '+对比'}
                  </button>
                  <a href={`/service/${item.slug}/`} class="nx-mini-link">详情</a>
                </div>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>

  <!-- 2. 完全不受佣金影响的客观价格排序榜 -->
  <section class="nx-rank-section" aria-labelledby="objective-rank-title">
    <div class="nx-rank-subhead">
      <div>
        <h2 id="objective-rank-title" class="nx-h2">二、客观可验证参考价目排序榜（不受佣金影响）</h2>
        <p>
          基于 45 家已录套餐正常品牌（风险品牌奈云、隐云已排除；10 家无套餐品牌不参与排序）。注：最低单价常来自大流量包，选购仍需结合预算与周期。
        </p>
      </div>
      <div class="nx-sort-switch" role="group" aria-label="切换客观排序维度">
        <button
          type="button"
          class={`nx-btn ${objectiveSort === 'unit_gb' ? 'nx-btn--dark' : ''}`}
          onclick={() => (objectiveSort = 'unit_gb')}
        >
          按最低 ¥/GB 排序
        </button>
        <button
          type="button"
          class={`nx-btn ${objectiveSort === 'monthly_min' ? 'nx-btn--dark' : ''}`}
          onclick={() => (objectiveSort = 'monthly_min')}
        >
          按最低月均折算排序
        </button>
      </div>
    </div>

    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <div class="nx-table-region" tabindex="0" role="region" aria-labelledby="objective-table-cap">
      <table class="nx-table">
        <caption id="objective-table-cap">
          客观价目独立排序（当前排序基准：{objectiveSort === 'unit_gb' ? '最低单位流量成本 ¥/GB' : '最低月均折算价格 ¥/月'}）
        </caption>
        <thead>
          <tr>
            <th scope="col">客观位次</th>
            <th scope="col">品牌</th>
            <th scope="col">最低单位成本</th>
            <th scope="col">最低月均折算</th>
            <th scope="col">线路特色 / 简介</th>
            <th scope="col">官网注册</th>
            <th scope="col">对比</th>
          </tr>
        </thead>
        <tbody>
          {#each objectiveRanked as entry, idx}
            {@const lineTypes = Array.isArray(entry.provider.claimedSpecs.lineTypes.value)
              ? entry.provider.claimedSpecs.lineTypes.value
              : []}
            {@const protocols = Array.isArray(entry.provider.claimedSpecs.protocols.value)
              ? entry.provider.claimedSpecs.protocols.value
              : []}
            <tr>
              <th scope="row" class="nx-mono">{String(idx + 1).padStart(2, '0')}</th>
              <td>
                <div class="nx-obj-brand">
                  <a href={`/service/${entry.provider.slug}/`}><strong>{entry.provider.name}</strong></a>
                  {#if entry.provider.isTop8}
                    <span class="nx-badge nx-badge--sponsored">推荐 #{entry.provider.top8Rank}</span>
                  {/if}
                </div>
              </td>
              <td class="nx-mono">¥{entry.minUnitGB.toFixed(3)}/GB</td>
              <td class="nx-mono">¥{entry.minMonthly.toFixed(2)}/月</td>
              <td class="nx-note-cell">
                {#if lineTypes.length > 0 || protocols.length > 0}
                  <div class="nx-cell-tags nx-mono">
                    {[...lineTypes, ...protocols].join(' · ')}
                  </div>
                {/if}
                <p class="nx-cell-desc">
                  {entry.provider.descriptionSource ?? '暂无详细介绍，点击详情查看套餐。'}
                </p>
              </td>
              <td>
                {#if !entry.provider.riskArchive && entry.provider.publishLink}
                  <a
                    href={entry.provider.registrationUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener"
                    class="nx-mini-reg"
                  >
                    官网注册 →
                  </a>
                {:else}
                  <span class="nx-badge nx-badge--risk">暂不开放</span>
                {/if}
              </td>
              <td>
                <div class="nx-row-actions">
                  <button
                    type="button"
                    class="nx-mini-btn"
                    onclick={() => compareStore.toggle(entry.provider.slug, entry.provider.name)}
                  >
                    {compareStore.has(entry.provider.slug) ? '已选 ✓' : '+ 对比'}
                  </button>
                  <a href={`/service/${entry.provider.slug}/`} class="nx-mini-link">详情</a>
                </div>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>

  <FaqClusterSection routeFilter="/top/" title="关于机场排行榜与天梯榜的常见疑问" eyebrow="TOP FAQ" />
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-top-head {
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-hairline-strong);
  }

  .nx-lead {
    margin-top: 1rem;
    color: var(--ink-secondary);
  }

  .nx-rank-section {
    padding-block: 2.5rem;
    border-bottom: 1px solid var(--border-hairline);
  }

  .nx-rank-subhead {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  .nx-rank-subhead p {
    margin: 0.45rem 0 0;
    font-size: 0.9rem;
    color: var(--ink-secondary);
    max-width: 66ch;
  }

  .nx-sort-switch {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .nx-table-brand {
    display: flex;
    align-items: center;
    gap: 0.65rem;
  }

  .nx-table-brand small {
    display: block;
    font-size: 0.75rem;
    color: var(--ink-muted);
  }

  .nx-note-cell {
    max-width: 300px;
    min-width: 210px;
    font-size: 0.82rem;
    color: var(--ink-secondary);
  }

  .nx-obj-brand {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }

  .nx-cell-tags {
    font-size: 0.72rem;
    font-weight: 700;
    color: var(--accent-burgundy);
    margin-bottom: 0.2rem;
  }

  .nx-cell-desc {
    margin: 0;
    font-size: 0.8rem;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .nx-row-actions {
    display: flex;
    align-items: center;
    gap: 0.45rem;
  }

  .nx-mini-btn {
    min-block-size: 30px;
    padding: 0.15rem 0.55rem;
    border: 1px solid var(--border-hairline-strong);
    background: var(--bg-glacier);
    font-size: 0.75rem;
    font-weight: 600;
    cursor: pointer;
  }

  .nx-mini-link {
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--ink-secondary);
    text-decoration: none;
  }

  .nx-mini-reg {
    display: inline-flex;
    align-items: center;
    min-block-size: 30px;
    padding: 0.15rem 0.65rem;
    background: var(--accent-burgundy);
    color: var(--ink-on-dark);
    font-size: 0.78rem;
    font-weight: 700;
    text-decoration: none;
    white-space: nowrap;
  }

  .nx-mini-reg:hover {
    background: var(--bg-chassis);
  }
</style>
