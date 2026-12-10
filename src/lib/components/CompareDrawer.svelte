<script lang="ts">
  import { compareStore } from '$lib/stores/compare.svelte';
  import {
    getMinMonthlyEquivalentCNY,
    getMinUnitPricePerGB,
    getProviderBySlug,
    type Provider
  } from '$lib/data/providers';

  let dialogEl = $state<HTMLDialogElement | null>(null);

  const selectedProviders = $derived(
    compareStore.slugs
      .map((slug) => getProviderBySlug(slug))
      .filter((p): p is Provider => Boolean(p))
  );

  $effect(() => {
    if (!dialogEl) return;
    if (compareStore.drawerOpen && !dialogEl.open) {
      dialogEl.showModal();
    } else if (!compareStore.drawerOpen && dialogEl.open) {
      dialogEl.close();
    }
  });

  function handleBackdrop(event: MouseEvent) {
    if (event.target === dialogEl) {
      compareStore.closeDrawer();
    }
  }
</script>

<!-- 无障碍实时状态播报区域 -->
<div class="visually-hidden" aria-live="polite" aria-atomic="true">
  {compareStore.lastAnnouncement}
</div>

<dialog
  class="nx-compare-dialog"
  bind:this={dialogEl}
  aria-label="多品牌套餐对比抽屉"
  onclick={handleBackdrop}
  onclose={() => compareStore.closeDrawer()}
>
  <div class="nx-compare-sheet">
    <div class="nx-compare-head">
      <div>
        <p class="nx-eyebrow">COMPARISON DRAWER // 最多 4 家</p>
        <h2 class="nx-h3">横向参数对照抽屉</h2>
      </div>
      <div class="nx-compare-head-actions">
        {#if selectedProviders.length > 0}
          <button type="button" class="nx-btn" onclick={() => compareStore.clear()}>清空已选</button>
        {/if}
        <button type="button" class="nx-btn nx-btn--dark" onclick={() => compareStore.closeDrawer()}>
          关闭 [ESC]
        </button>
      </div>
    </div>

    <div class="nx-compare-body">
      {#if selectedProviders.length === 0}
        <div class="nx-compare-empty">
          <p>当前未选择任何服务商。你可以在排行榜、全量目录或筛选器中点击「加入对比」（最多同时对比 4 家）。</p>
          <a href="/top/" class="nx-btn nx-btn--primary" onclick={() => compareStore.closeDrawer()}>
            前往机场排行榜挑选
          </a>
        </div>
      {:else}
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <div class="nx-table-region" tabindex="0" role="region" aria-label="已选机场对比表">
          <table class="nx-table">
            <caption>对比金额均依据各品牌参考套餐资料折算，非风险品牌均可直达官网注册</caption>
            <thead>
              <tr>
                <th scope="col">维度</th>
                {#each selectedProviders as item}
                  <th scope="col">
                    <div class="nx-col-head">
                      <a href={`/service/${item.slug}/`} onclick={() => compareStore.closeDrawer()}>
                        {item.name}
                      </a>
                      <button
                        type="button"
                        class="nx-remove-col"
                        aria-label={`移除 ${item.name}`}
                        onclick={() => compareStore.remove(item.slug)}
                      >
                        移除
                      </button>
                    </div>
                  </th>
                {/each}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">合作席位</th>
                {#each selectedProviders as item}
                  <td>
                    {#if item.isTop8}
                      <span class="nx-badge nx-badge--sponsored">固定推广位 #{item.top8Rank}</span>
                    {:else}
                      <span class="nx-badge">目录 #{item.directoryOrder ?? '待补'}</span>
                    {/if}
                  </td>
                {/each}
              </tr>
              <tr>
                <th scope="row">官网注册</th>
                {#each selectedProviders as item}
                  <td>
                    {#if item.riskArchive}
                      <span class="nx-badge nx-badge--risk">风险归档 · 禁止跳转</span>
                    {:else if item.publishLink}
                      <a
                        href={item.registrationUrl}
                        target="_blank"
                        rel="sponsored nofollow noopener"
                        class="nx-btn nx-btn--primary"
                      >
                        官网注册 →
                      </a>
                    {:else}
                      <span>暂未提供</span>
                    {/if}
                  </td>
                {/each}
              </tr>
              <tr>
                <th scope="row">最低月均折算</th>
                {#each selectedProviders as item}
                  <td class="nx-mono">
                    {getMinMonthlyEquivalentCNY(item) !== null
                      ? `¥${getMinMonthlyEquivalentCNY(item)?.toFixed(2)}/月`
                      : '暂无标准化月价'}
                  </td>
                {/each}
              </tr>
              <tr>
                <th scope="row">最低单位流量</th>
                {#each selectedProviders as item}
                  <td class="nx-mono">
                    {getMinUnitPricePerGB(item) !== null
                      ? `¥${getMinUnitPricePerGB(item)?.toFixed(3)}/GB`
                      : '待补充'}
                  </td>
                {/each}
              </tr>
              <tr>
                <th scope="row">优惠码记录</th>
                {#each selectedProviders as item}
                  <td>
                    {#if item.couponCode}
                      <code class="nx-mono">{item.couponCode}</code>
                    {:else}
                      <span>无</span>
                    {/if}
                  </td>
                {/each}
              </tr>
              <tr>
                <th scope="row">套餐数量</th>
                {#each selectedProviders as item}
                  <td class="nx-mono">{item.plans.length} 档</td>
                {/each}
              </tr>
            </tbody>
          </table>
        </div>

        <div class="nx-compare-footer">
          <a href="/compare/" class="nx-btn nx-btn--primary" onclick={() => compareStore.closeDrawer()}>
            进入完整对比工作台 →
          </a>
        </div>
      {/if}
    </div>
  </div>
</dialog>

<style>
  .nx-compare-dialog {
    inset: auto 0 0 0;
    margin: 0;
    padding: 0;
    border: 0;
    border-top: 3px solid var(--accent-burgundy);
    max-width: 100%;
    width: 100%;
    max-height: 85dvh;
    background: var(--bg-glacier);
    color: var(--ink-carbon);
    box-shadow: 0 -16px 40px rgba(36, 39, 45, 0.25);
  }

  .nx-compare-dialog::backdrop {
    background: rgba(36, 39, 45, 0.55);
  }

  .nx-compare-sheet {
    max-width: var(--container-max);
    margin-inline: auto;
    padding: 1.5rem var(--gutter-inline) 2rem;
    display: grid;
    gap: 1.25rem;
  }

  .nx-compare-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
  }

  .nx-compare-head-actions {
    display: flex;
    gap: 0.625rem;
  }

  .nx-compare-empty {
    background: var(--bg-surface);
    border: 1px solid var(--border-hairline-strong);
    padding: 2rem;
    display: grid;
    gap: 1rem;
    justify-items: start;
  }

  .nx-col-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }

  .nx-remove-col {
    font-size: 0.72rem;
    padding: 0.15rem 0.45rem;
    border: 1px solid var(--border-hairline-strong);
    background: var(--bg-glacier);
    cursor: pointer;
  }

  .nx-compare-footer {
    display: flex;
    justify-content: flex-end;
  }
</style>
