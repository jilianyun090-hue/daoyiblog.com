<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import ProviderLogo from '$lib/components/ProviderLogo.svelte';
  import { compareStore } from '$lib/stores/compare.svelte';
  import {
    getMinMonthlyEquivalentCNY,
    getMinUnitPricePerGB,
    getNormalProviders,
    getProviderBySlug,
    type Provider
  } from '$lib/data/providers';

  const allNormal = getNormalProviders();

  // 如果用户尚未手动勾选任何品牌，默认提供前3家作演示预选按钮（不强锁，可一键清空或自由勾选）
  const activeProviders = $derived(
    compareStore.slugs
      .map((s) => getProviderBySlug(s))
      .filter((p): p is Provider => Boolean(p))
  );

  function loadTop3Demo() {
    compareStore.clear();
    for (const p of allNormal.slice(0, 3)) {
      compareStore.add(p.slug, p.name);
    }
  }
</script>

<SeoHead
  title="多维机场套餐对比工作台（最多 4 家并排对照）"
  description="并排比较最多 4 家机场的实际支付金额、月均折算成本、单位 GB 流量价格、重置周期、优惠码状态及跨源冲突风险。"
  canonicalPath="/compare/"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '套餐对比', path: '/compare/' }
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '套餐对比工作台', path: '/compare/' }
    ]}
  />

  <header class="nx-compare-head">
    <div>
      <p class="nx-eyebrow">COMPARISON WORKBENCH // 最多 4 家</p>
      <h1 class="nx-h1">机场套餐实际总价与单位成本对比台</h1>
      <p class="nx-prose nx-lead">
        将任意最多 4 家建档服务商置于同一横轴对照：重点拆解“年付折合月价 vs 实际一次性支付总额”、“月重置流量 vs 年度/一次性流量包”以及第三方资料冲突。
      </p>
    </div>

    <div class="nx-compare-ctrl">
      <button type="button" class="nx-btn nx-btn--primary" onclick={loadTop3Demo}>
        一键载入前三席位对照
      </button>
      {#if activeProviders.length > 0}
        <button type="button" class="nx-btn" onclick={() => compareStore.clear()}>
          清空已选 ({activeProviders.length}/4)
        </button>
      {/if}
    </div>
  </header>

  <!-- 快速选择池 -->
  <section class="nx-picker-section" aria-label="选择参与对比的机场（最多4家）">
    <h2 class="nx-h3">选择或切换对比对象（已选 {compareStore.slugs.length}/4）</h2>
    <div class="nx-picker-grid">
      {#each allNormal as item}
        {@const selected = compareStore.has(item.slug)}
        <button
          type="button"
          class={`nx-picker-chip ${selected ? 'is-selected' : ''}`}
          aria-pressed={selected}
          onclick={() => compareStore.toggle(item.slug, item.name)}
        >
          <span>{item.name}</span>
          {#if item.isTop8}
            <small class="nx-mono">#{item.top8Rank}</small>
          {/if}
        </button>
      {/each}
    </div>
  </section>

  <!-- 对比表 -->
  <section class="nx-matrix-section" aria-label="横向详细对照矩阵">
    {#if activeProviders.length === 0}
      <div class="nx-empty-matrix">
        <p>请从上方列表勾选 1 至 4 家机场（或点击「一键载入前三席位对照」），即可实时展开并排对比表。</p>
      </div>
    {:else}
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <div class="nx-table-region" tabindex="0" role="region" aria-label="多品牌并排套餐矩阵">
        <table class="nx-table">
          <caption>所有数据取自统一数据库，未完成付费实测前不标真实评分且不开放直连购买</caption>
          <thead>
            <tr>
              <th scope="col">核验维度</th>
              {#each activeProviders as p}
                <th scope="col">
                  <div class="nx-col-header">
                    <ProviderLogo provider={p} size="sm" />
                    <div>
                      <a href={`/service/${p.slug}/`}>{p.name}</a>
                      <button
                        type="button"
                        class="nx-col-del"
                        onclick={() => compareStore.remove(p.slug)}
                      >
                        移除
                      </button>
                    </div>
                  </div>
                </th>
              {/each}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">席位与披露</th>
              {#each activeProviders as p}
                <td>
                  {#if p.isTop8}
                    <span class="nx-badge nx-badge--sponsored">合作推荐 #{p.top8Rank}</span>
                  {:else}
                    <span class="nx-badge">常规目录 #{p.directoryOrder}</span>
                  {/if}
                </td>
              {/each}
            </tr>
            <tr>
              <th scope="row">最低折算月均</th>
              {#each activeProviders as p}
                <td class="nx-mono">
                  {getMinMonthlyEquivalentCNY(p) !== null
                    ? `¥${getMinMonthlyEquivalentCNY(p)?.toFixed(2)}/月`
                    : '暂无'}
                </td>
              {/each}
            </tr>
            <tr>
              <th scope="row">最低单位流量</th>
              {#each activeProviders as p}
                <td class="nx-mono">
                  {getMinUnitPricePerGB(p) !== null
                    ? `¥${getMinUnitPricePerGB(p)?.toFixed(3)}/GB`
                    : '暂无'}
                </td>
              {/each}
            </tr>
            <tr>
              <th scope="row">优惠码（未核验）</th>
              {#each activeProviders as p}
                <td>
                  {#if p.couponCode}
                    <code class="nx-mono">{p.couponCode}</code>
                    <div class="nx-subnote">{p.couponSource}</div>
                  {:else}
                    <span>无</span>
                  {/if}
                </td>
              {/each}
            </tr>
            <tr>
              <th scope="row">声称线路与协议</th>
              {#each activeProviders as p}
                <td>
                  <div>
                    线路：{Array.isArray(p.claimedSpecs.lineTypes.value) && p.claimedSpecs.lineTypes.value.length > 0
                      ? p.claimedSpecs.lineTypes.value.join(' / ')
                      : '未注明'}
                  </div>
                  <div class="nx-subnote">
                    协议：{Array.isArray(p.claimedSpecs.protocols.value) && p.claimedSpecs.protocols.value.length > 0
                      ? p.claimedSpecs.protocols.value.join(' / ')
                      : '未注明'}
                  </div>
                </td>
              {/each}
            </tr>
            <tr>
              <th scope="row">全量套餐对照</th>
              {#each activeProviders as p}
                <td>
                  {#if p.plans.length === 0}
                    <span class="nx-subnote">待补充套餐</span>
                  {:else}
                    <ul class="nx-plan-mini-list">
                      {#each p.plans as pl}
                        <li>
                          <strong>{pl.name}</strong>：
                          <span class="nx-mono">{pl.priceRaw}</span> /
                          <span class="nx-mono">{pl.trafficRaw}</span>
                        </li>
                      {/each}
                    </ul>
                  {/if}
                </td>
              {/each}
            </tr>
            <tr>
              <th scope="row">冲突与警示记录</th>
              {#each activeProviders as p}
                <td>
                  {#if p.conflicts.length === 0 && p.urlSecurityWarnings.length === 0}
                    <span class="nx-subnote">暂无跨源结构冲突（仍待独立实测）</span>
                  {:else}
                    <ul class="nx-plan-mini-list">
                      {#each p.conflicts as c}
                        <li>{c.summary}</li>
                      {/each}
                      {#each p.urlSecurityWarnings as w}
                        <li>{w.detail}</li>
                      {/each}
                    </ul>
                  {/if}
                </td>
              {/each}
            </tr>
          </tbody>
        </table>
      </div>
    {/if}
  </section>
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-compare-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1.5rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-hairline-strong);
  }

  .nx-lead {
    margin-top: 1rem;
    color: var(--ink-secondary);
  }

  .nx-compare-ctrl {
    display: flex;
    flex-wrap: wrap;
    gap: 0.65rem;
  }

  .nx-picker-section {
    padding-block: 1.75rem;
    border-bottom: 1px solid var(--border-hairline);
  }

  .nx-picker-grid {
    margin-top: 1rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .nx-picker-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    min-block-size: 36px;
    padding: 0.25rem 0.7rem;
    border: 1px solid var(--border-hairline-strong);
    background: var(--bg-surface);
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
  }

  .nx-picker-chip.is-selected {
    background: var(--accent-burgundy);
    border-color: var(--accent-burgundy);
    color: var(--ink-on-dark);
  }

  .nx-matrix-section {
    padding-block: 2rem;
  }

  .nx-empty-matrix {
    padding: 2.5rem;
    background: var(--bg-surface);
    border: 1px dashed var(--border-hairline-strong);
    text-align: center;
  }

  .nx-col-header {
    display: flex;
    align-items: center;
    gap: 0.6rem;
  }

  .nx-col-del {
    display: block;
    margin-top: 0.25rem;
    font-size: 0.72rem;
    padding: 0.1rem 0.4rem;
    border: 1px solid var(--border-hairline-strong);
    background: var(--bg-glacier);
    cursor: pointer;
  }

  .nx-subnote {
    font-size: 0.78rem;
    color: var(--ink-muted);
    margin-top: 0.25rem;
  }

  .nx-plan-mini-list {
    margin: 0;
    padding-left: 1rem;
    display: grid;
    gap: 0.35rem;
    font-size: 0.82rem;
  }
</style>
