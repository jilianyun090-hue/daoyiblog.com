<script lang="ts">
  import {
    getMinMonthlyEquivalentCNY,
    getMinUnitPricePerGB,
    getNormalProviders,
    getPendingDetailProviders,
    type BillingCycle,
    type Provider
  } from '$lib/data/providers';
  import { compareStore } from '$lib/stores/compare.svelte';
  import ProviderLogo from '$lib/components/ProviderLogo.svelte';

  let maxBudget = $state<number | null>(null);
  let minTraffic = $state<number | null>(null);
  let billingFilter = $state<BillingCycle | 'all'>('all');
  let lineFilter = $state<'all' | 'iplc' | 'bgp' | 'direct'>('all');
  let requireUniversalClient = $state(false);
  let showPendingCandidates = $state(false);

  const normalList = getNormalProviders();
  const pendingList = getPendingDetailProviders();

  interface ExclusionResult {
    matched: Provider[];
    excluded: { provider: Provider; reasons: string[] }[];
  }

  const evaluation: ExclusionResult = $derived.by(() => {
    const matched: Provider[] = [];
    const excluded: { provider: Provider; reasons: string[] }[] = [];

    for (const p of normalList) {
      const reasons: string[] = [];

      // 1. 计费周期硬排除
      const candidatePlans =
        billingFilter === 'all'
          ? p.plans
          : p.plans.filter((pl) => pl.billingCycle === billingFilter);

      if (billingFilter !== 'all' && candidatePlans.length === 0) {
        reasons.push(`无符合“${billingFilter === 'monthly' ? '月付' : billingFilter === 'yearly' ? '年付' : '一次性不限时'}”周期的套餐`);
      }

      // 2. 月均预算硬排除（未知值不冒充符合）
      if (maxBudget !== null) {
        const budgetPlans = candidatePlans.filter(
          (pl) => pl.monthlyEquivalentCNY !== null && pl.monthlyEquivalentCNY <= maxBudget!
        );
        const oneTimeAffordable =
          billingFilter === 'one_time'
            ? candidatePlans.filter((pl) => pl.amountCNY !== null && pl.amountCNY <= maxBudget! * 12)
            : [];
        if (budgetPlans.length === 0 && oneTimeAffordable.length === 0) {
          reasons.push(`月均预算超出 ¥${maxBudget}/月 上限（或缺少标准化月均金额）`);
        }
      }

      // 3. 月均流量硬排除（注意区分年度总流量如灯塔 1000GB/年 的 monthlyTrafficEquivalentGB）
      if (minTraffic !== null) {
        const trafficPlans = candidatePlans.filter((pl) => {
          const effectiveMonthlyGB = pl.monthlyTrafficEquivalentGB ?? pl.trafficGB;
          if (pl.billingCycle === 'one_time') {
            return pl.trafficGB !== null && pl.trafficGB >= minTraffic!;
          }
          return effectiveMonthlyGB !== null && effectiveMonthlyGB >= minTraffic!;
        });
        if (trafficPlans.length === 0) {
          reasons.push(`不满足最低 ${minTraffic}GB 流量需求`);
        }
      }

      // 4. 线路架构声称过滤（未知不纳入，标注为资料来源声称）
      if (lineFilter !== 'all') {
        const lines = Array.isArray(p.claimedSpecs.lineTypes.value)
          ? p.claimedSpecs.lineTypes.value.join(' ').toUpperCase()
          : '';
        const desc = (p.descriptionSource ?? '').toUpperCase();
        const combined = `${lines} ${desc}`;
        if (lineFilter === 'iplc' && !combined.includes('IPLC') && !combined.includes('IEPL')) {
          reasons.push('资料未提及 IPLC/IEPL 专线架构');
        } else if (lineFilter === 'bgp' && !combined.includes('BGP') && !combined.includes('中转')) {
          reasons.push('资料未提及 BGP/中转架构');
        } else if (lineFilter === 'direct' && !combined.includes('直连')) {
          reasons.push('资料未提及直连架构');
        }
      }

      // 5. 通用客户端兼容性核查（基于第三方冲突报告）
      if (requireUniversalClient) {
        const hasClientConflict = p.conflicts.some(
          (c) => c.code.includes('CLIENT') || c.summary.includes('客户端')
        );
        if (hasClientConflict || p.slug === 'guangnianti') {
          reasons.push('存在第三方报告限制通用订阅/需专用客户端，按硬条件排除');
        }
      }

      if (reasons.length === 0) {
        matched.push(p);
      } else {
        excluded.push({ provider: p, reasons });
      }
    }

    return { matched, excluded };
  });

  function resetAll() {
    maxBudget = null;
    minTraffic = null;
    billingFilter = 'all';
    lineFilter = 'all';
    requireUniversalClient = false;
    showPendingCandidates = false;
  }
</script>

<section class="nx-selector-box" aria-labelledby="hard-selector-title">
  <div class="nx-selector-head">
    <div>
      <p class="nx-eyebrow">EXCLUSION ENGINE // 硬性条件排除式选购器</p>
      <h2 id="hard-selector-title" class="nx-h2">先排除不符合硬条件的机场，再看证据边界</h2>
      <p class="nx-selector-sub">
        所有筛选严格基于底稿与结构化套餐表中的可验证字段；未知值（如待补充资料记录）绝不伪造标签混入推荐。风险归档品牌已被系统永久隔离。
      </p>
    </div>
    <button type="button" class="nx-btn" onclick={resetAll}>重置全部约束</button>
  </div>

  <!-- 控制面板 -->
  <div class="nx-controls-grid" role="group" aria-label="硬性筛选条件">
    <div class="nx-control-group">
      <label for="sel-budget">月均预算上限</label>
      <select id="sel-budget" bind:value={maxBudget}>
        <option value={null}>不限预算</option>
        <option value={10}>≤ ¥10 / 月</option>
        <option value={15}>≤ ¥15 / 月</option>
        <option value={20}>≤ ¥20 / 月</option>
        <option value={30}>≤ ¥30 / 月</option>
        <option value={60}>≤ ¥60 / 月</option>
      </select>
    </div>

    <div class="nx-control-group">
      <label for="sel-traffic">最低流量要求</label>
      <select id="sel-traffic" bind:value={minTraffic}>
        <option value={null}>不限流量</option>
        <option value={50}>≥ 50 GB/月</option>
        <option value={100}>≥ 100 GB/月</option>
        <option value={200}>≥ 200 GB/月</option>
        <option value={500}>≥ 500 GB/月</option>
      </select>
    </div>

    <div class="nx-control-group">
      <label for="sel-billing">支付与流量周期</label>
      <select id="sel-billing" bind:value={billingFilter}>
        <option value="all">全部周期</option>
        <option value="monthly">按月订阅 (Monthly)</option>
        <option value="yearly">年付订阅 (Yearly)</option>
        <option value="one_time">一次性不限时包 (One-time)</option>
      </select>
    </div>

    <div class="nx-control-group">
      <label for="sel-line">资料声称线路架构</label>
      <select id="sel-line" bind:value={lineFilter}>
        <option value="all">不限架构（全部展示）</option>
        <option value="iplc">资料声称 IPLC / IEPL 专线</option>
        <option value="bgp">资料声称 BGP / 中转架构</option>
        <option value="direct">资料声称含直连</option>
      </select>
    </div>
  </div>

  <div class="nx-toggle-row">
    <label class="nx-check">
      <input type="checkbox" bind:checked={requireUniversalClient} />
      <span>仅保留支持通用第三方客户端（Clash / Mihomo / Sing-box）导入的品牌</span>
    </label>
    <label class="nx-check">
      <input type="checkbox" bind:checked={showPendingCandidates} />
      <span>额外显示 10 家「仅官网链接」候选品牌（不参与套餐条件排序）</span>
    </label>
  </div>

  <!-- 筛选统计栏 -->
  <div class="nx-status-bar" aria-live="polite">
    <div>
      <span class="nx-mono nx-stat-num">{evaluation.matched.length}</span>
      <span>家符合当前硬性约束</span>
    </div>
    <div class="nx-stat-excluded">
      <span class="nx-mono">已排除 {evaluation.excluded.length} 家</span>
      <span>· 风险归档 2 家已默认隔离</span>
    </div>
  </div>

  <!-- 匹配列表 -->
  {#if evaluation.matched.length === 0}
    <div class="nx-empty-result">
      <p>当前硬性约束组合过严，没有完全匹配的可用建档服务商。请放宽预算或流量限制后再试。</p>
    </div>
  {:else}
    <div class="nx-matched-grid">
      {#each evaluation.matched as item (item.id)}
        {@const minM = getMinMonthlyEquivalentCNY(item)}
        {@const minGb = getMinUnitPricePerGB(item)}
        {@const inCompare = compareStore.has(item.slug)}
        <article class="nx-matched-card">
          <div class="nx-matched-head">
            <div class="nx-matched-title">
              <ProviderLogo provider={item} size="sm" />
              <div>
                <div class="nx-badge-row">
                  {#if item.isTop8}
                    <span class="nx-badge nx-badge--sponsored">合作推荐位 #{item.top8Rank}</span>
                  {:else}
                    <span class="nx-badge">目录 #{item.directoryOrder}</span>
                  {/if}
                </div>
                <h3>
                  <a href={`/service/${item.slug}/`}>{item.name}</a>
                </h3>
              </div>
            </div>
            <button
              type="button"
              class={`nx-compare-mini ${inCompare ? 'is-active' : ''}`}
              aria-pressed={inCompare}
              onclick={() => compareStore.toggle(item.slug, item.name)}
            >
              {inCompare ? '已选 ✓' : '+ 对比'}
            </button>
          </div>

          <dl class="nx-matched-nums">
            <div>
              <dt>参考月均起</dt>
              <dd class="nx-mono">{minM !== null ? `¥${minM.toFixed(2)}` : '--'}</dd>
            </div>
            <div>
              <dt>最低单价</dt>
              <dd class="nx-mono">{minGb !== null ? `¥${minGb.toFixed(3)}/GB` : '--'}</dd>
            </div>
            <div>
              <dt>优惠码</dt>
              <dd class="nx-mono">{item.couponCode ?? '无'}</dd>
            </div>
          </dl>

          <div class="nx-matched-foot">
            <a href={`/service/${item.slug}/`} class="nx-link-arrow">查看完整套餐 →</a>
            {#if !item.riskArchive && item.publishLink}
              <a
                href={item.registrationUrl}
                target="_blank"
                rel="sponsored nofollow noopener"
                class="nx-btn nx-btn--primary"
              >
                官网注册 →
              </a>
            {/if}
          </div>
        </article>
      {/each}
    </div>
  {/if}

  <!-- 透明化排除日志 -->
  {#if evaluation.excluded.length > 0}
    <details class="nx-excluded-details">
      <summary>查看被当前条件排除的 {evaluation.excluded.length} 家品牌及排除依据</summary>
      <ul class="nx-excluded-list">
        {#each evaluation.excluded as entry}
          <li>
            <a href={`/service/${entry.provider.slug}/`}><strong>{entry.provider.name}</strong></a>
            <span>：{entry.reasons.join('；')}</span>
          </li>
        {/each}
      </ul>
    </details>
  {/if}

  <!-- 可选查看：待补充资料候选 -->
  {#if showPendingCandidates}
    <div class="nx-pending-box">
      <h3>仅链接待补充资料候选（共 {pendingList.length} 家，未录入套餐不可参与硬筛选）</h3>
      <div class="nx-pending-tags">
        {#each pendingList as p}
          <a href={`/service/${p.slug}/`} class="nx-pending-chip">
            <span>{p.name}</span>
            <small class="nx-mono">待补</small>
          </a>
        {/each}
      </div>
    </div>
  {/if}
</section>

<style>
  .nx-selector-box {
    background: var(--bg-surface);
    border: 1px solid var(--border-hairline-strong);
    padding: clamp(1.25rem, 3vw, 2.5rem);
  }

  .nx-selector-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1.5rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid var(--border-hairline);
  }

  .nx-selector-sub {
    margin: 0.75rem 0 0;
    color: var(--ink-secondary);
    max-width: var(--prose-max);
    font-size: 0.9375rem;
  }

  .nx-controls-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 1rem;
    margin-top: 1.5rem;
  }

  .nx-control-group {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .nx-control-group label {
    font-size: 0.8125rem;
    font-weight: 700;
    color: var(--ink-carbon);
  }

  .nx-control-group select {
    min-block-size: 42px;
    padding: 0.5rem 0.75rem;
    border: 1px solid var(--border-hairline-strong);
    background: var(--bg-glacier);
    border-radius: var(--radius-xs);
    font-size: 0.9rem;
  }

  .nx-toggle-row {
    margin-top: 1.25rem;
    display: flex;
    flex-wrap: wrap;
    gap: 1rem 2rem;
  }

  .nx-check {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    color: var(--ink-secondary);
    cursor: pointer;
  }

  .nx-check input {
    width: 18px;
    height: 18px;
    accent-color: var(--accent-burgundy);
  }

  .nx-status-bar {
    margin-top: 1.5rem;
    padding: 0.9rem 1.2rem;
    background: var(--bg-chassis);
    color: var(--ink-on-dark);
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
  }

  .nx-stat-num {
    font-size: 1.35rem;
    font-weight: 700;
    color: var(--accent-rose-metal);
    margin-right: 0.4rem;
  }

  .nx-stat-excluded {
    font-size: 0.82rem;
    color: var(--ink-on-dark-muted);
  }

  .nx-empty-result {
    margin-top: 1.5rem;
    padding: 2rem;
    border: 1px dashed var(--border-hairline-strong);
    background: var(--bg-glacier);
  }

  .nx-matched-grid {
    margin-top: 1.5rem;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
    gap: 1rem;
  }

  .nx-matched-card {
    border: 1px solid var(--border-hairline-strong);
    background: var(--bg-glacier);
    padding: 1.125rem;
    display: flex;
    flex-direction: column;
    gap: 0.875rem;
    transition: border-color var(--dur-fast), transform var(--dur-fast);
  }

  .nx-matched-card:hover {
    border-color: var(--accent-burgundy);
    background: var(--bg-surface);
  }

  .nx-matched-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 0.5rem;
  }

  .nx-matched-title {
    display: flex;
    align-items: center;
    gap: 0.65rem;
  }

  .nx-matched-title h3 {
    margin: 0.25rem 0 0;
    font-size: 1.05rem;
  }

  .nx-matched-title a {
    text-decoration: none;
  }

  .nx-matched-title a:hover {
    color: var(--accent-burgundy);
    text-decoration: underline;
  }

  .nx-badge-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem;
  }

  .nx-compare-mini {
    min-block-size: 32px;
    padding: 0.2rem 0.55rem;
    border: 1px solid var(--border-hairline-strong);
    background: var(--bg-surface);
    font-size: 0.75rem;
    font-weight: 600;
    cursor: pointer;
  }

  .nx-compare-mini.is-active {
    background: var(--accent-burgundy);
    border-color: var(--accent-burgundy);
    color: var(--ink-on-dark);
  }

  .nx-matched-nums {
    margin: 0;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.5rem;
    padding-block: 0.6rem;
    border-top: 1px solid var(--border-hairline);
    border-bottom: 1px solid var(--border-hairline);
  }

  .nx-matched-nums dt {
    font-size: 0.7rem;
    color: var(--ink-muted);
  }

  .nx-matched-nums dd {
    margin: 0.1rem 0 0;
    font-size: 0.875rem;
    font-weight: 600;
  }

  .nx-matched-foot {
    margin-top: auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.65rem;
  }

  .nx-link-arrow {
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--accent-burgundy);
    text-decoration: none;
  }

  .nx-excluded-details {
    margin-top: 1.5rem;
    border: 1px solid var(--border-hairline);
    background: var(--bg-glacier);
    padding: 0.85rem 1.1rem;
  }

  .nx-excluded-details summary {
    font-weight: 600;
    font-size: 0.875rem;
    cursor: pointer;
  }

  .nx-excluded-list {
    margin: 0.75rem 0 0;
    padding-left: 1.25rem;
    display: grid;
    gap: 0.35rem;
    font-size: 0.85rem;
    color: var(--ink-secondary);
  }

  .nx-pending-box {
    margin-top: 1.5rem;
    padding: 1.25rem;
    background: var(--status-pending-bg);
    border: 1px solid rgba(122, 84, 18, 0.25);
  }

  .nx-pending-box h3 {
    margin: 0 0 0.75rem;
    font-size: 0.95rem;
  }

  .nx-pending-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .nx-pending-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.35rem 0.7rem;
    background: var(--bg-surface);
    border: 1px solid var(--border-hairline-strong);
    text-decoration: none;
    font-size: 0.85rem;
    font-weight: 600;
  }

  .nx-pending-chip small {
    color: var(--status-pending);
    font-size: 0.7rem;
  }
</style>
