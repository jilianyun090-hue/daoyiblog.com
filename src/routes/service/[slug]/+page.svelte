<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import ProviderLogo from '$lib/components/ProviderLogo.svelte';
  import { compareStore } from '$lib/stores/compare.svelte';
  import { buildArticleSchema } from '$lib/seo/schema';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  const provider = $derived(data.provider);
  const isJilianyun = $derived(provider.slug === 'jilianyun');

  let copiedCoupon = $state(false);
  let lastClickEventLog = $state<string | null>(null);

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

  function recordAffiliateTelemetry(slot: string) {
    // 严格遵守：仅记录品牌ID、位置与页面类型，绝不记录或传输敏感推广URL或用户隐私
    const payload = {
      brandId: provider.id,
      slot,
      pageType: 'service_detail'
    };
    lastClickEventLog = JSON.stringify(payload);
  }

  function cycleLabel(cycle: string): string {
    switch (cycle) {
      case 'monthly':
        return '按月付';
      case 'yearly':
        return '按年付';
      case 'one_time':
        return '一次性不限时';
      case 'trial_ambiguous':
        return '试用（条件歧义待核验）';
      case 'historical_monthly':
        return '历史归档（禁购）';
      default:
        return cycle;
    }
  }

  function resetLabel(reset: string): string {
    switch (reset) {
      case 'monthly':
        return '每月重置';
      case 'yearly':
        return '年度总流量包（非月重置）';
      case 'one_time_never_reset':
        return '一次性总量（无月重置）';
      case 'trial_limited':
        return '限量体验';
      case 'historical_monthly':
        return '历史记录';
      default:
        return reset;
    }
  }

  const pageTitle = $derived(
    provider.riskArchive
      ? `${provider.name} 风险归档警示档案（停止推荐）`
      : isJilianyun
        ? `极连云机场档案：套餐价格、优惠码 JLY888 与品牌词核对`
        : `${provider.name} 机场档案：套餐价目、优惠码与核验边界`
  );

  const pageDesc = $derived(
    provider.riskArchive
      ? `${provider.name} 风险警示档案：存在跑路或通道严重异常线索，已从正常榜单移除，切勿充值。`
      : `${provider.name} 服务档案：汇总参考套餐周期、月均折算、单位 GB 成本、优惠码及待独立核验条款声明。`
  );
</script>

<SeoHead
  title={pageTitle}
  description={pageDesc}
  canonicalPath={`/service/${provider.slug}/`}
  ogType="article"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '全量目录', path: '/catalog/' },
    { name: provider.name, path: `/service/${provider.slug}/` }
  ]}
  schemas={[
    buildArticleSchema({
      headline: pageTitle,
      description: pageDesc,
      path: `/service/${provider.slug}/`,
      datePublished: provider.ingestedAt,
      dateModified: provider.ingestedAt
    })
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '全量品牌目录', path: '/catalog/' },
      { name: provider.name, path: `/service/${provider.slug}/` }
    ]}
  />

  <!-- 1. 风险归档红色横幅 -->
  {#if provider.riskArchive}
    <div class="nx-risk-alert" role="alert">
      <span class="nx-badge nx-badge--risk">高危风险归档 // 禁止购买</span>
      <p>
        <strong>警示：</strong>
        {provider.riskReason ?? '该品牌存在公开跑路或严重异常线索，已移出所有推荐与对比列表，切勿向其任何通道充值。'}
      </p>
    </div>
  {/if}

  <!-- 2. 错层产品铭牌 -->
  <section class="nx-nameplate" aria-labelledby="service-title">
    <div class="nx-nameplate-main">
      <ProviderLogo {provider} size="lg" />
      <div>
        <div class="nx-badge-row">
          {#if provider.isTop8}
            <span class="nx-badge nx-badge--sponsored">合作推荐席位 #{provider.top8Rank}</span>
          {:else if provider.riskArchive}
            <span class="nx-badge nx-badge--risk">风险归档</span>
          {:else if provider.detailStatus === 'pending_details'}
            <span class="nx-badge nx-badge--pending">仅链接待补充资料</span>
          {:else}
            <span class="nx-badge">目录排序 #{provider.directoryOrder}</span>
          {/if}
          <span class="nx-badge nx-badge--pending">核验状态：待独立付费实测</span>
          <span class="nx-badge nx-mono">建档日期 {provider.ingestedAt}</span>
        </div>

        <h1 id="service-title" class="nx-h1">{provider.name}</h1>
        <p class="nx-nameplate-desc">
          {provider.descriptionSource ?? '暂无完整官方简介与套餐描述，本档案仅作链接与名称保留。'}
        </p>
      </div>
    </div>

    <div class="nx-nameplate-actions">
      {#if !provider.riskArchive}
        <button
          type="button"
          class="nx-btn"
          onclick={() => compareStore.toggle(provider.slug, provider.name)}
        >
          {compareStore.has(provider.slug) ? '已加入对比 ✓' : '+ 加入横向对比'}
        </button>
      {/if}
      <a href="/field-review/" class="nx-btn">查看实测核查进度</a>
      <a href="/corrections/" class="nx-btn">提交纠错信息</a>
    </div>
  </section>

  <!-- 极连云专项品牌实体关系澄清（按 SEO/GEO 与极连云规范要求） -->
  {#if isJilianyun}
    <section class="nx-jly-clarity" aria-labelledby="jly-clarity-title">
      <p class="nx-eyebrow">ENTITY CLARIFICATION // 极连云品牌语义对应关系</p>
      <h2 id="jly-clarity-title" class="nx-h2">「极连云机场 / 极连云加速VPN / 极连云加速器 / 极连云IP」真实边界说明</h2>
      <p>
        搜索结果中常出现极连云相关的多种组合词，为避免概念混淆与误导，本主档案严格界定其真实对应关系（未证实别名不写入结构化数据 <code>sameAs</code>）：
      </p>
      <div class="nx-clarity-grid">
        <article class="nx-clarity-card">
          <h3>极连云机场（本档案主体）</h3>
          <p>指基于订阅链接与 Shadowsocks / Trojan 协议提供跨境代理节点接入的订阅服务，按月/年或一次性流量包计费。</p>
        </article>
        <article class="nx-clarity-card">
          <h3>极连云加速VPN（检索习惯词）</h3>
          <p>用户常习惯将代理机场统称为“加速VPN”，但代理协议与传统企业加密隧道 VPN（如 IPsec/WireGuard）在路由与安全语义上并非同义词。</p>
        </article>
        <article class="nx-clarity-card">
          <h3>极连云加速器（客户端检索词）</h3>
          <p>当前参考底稿未提供经过独立签名的官方桌面/移动自研“极连云加速器”安装包，日常接入主要依赖第三方通用客户端（如 Clash Verge Rev、Shadowrocket）。</p>
        </article>
        <article class="nx-clarity-card">
          <h3>极连云IP（节点出口属性，非独立产品）</h3>
          <p>资料中提及“原生 IP”节点特性，指代理服务器落地出口的地理归属属性，<strong>并非独立售卖的静态独享住宅 IP 商品</strong>，切勿混淆购买。</p>
        </article>
      </div>
    </section>
  {/if}

  <!-- 3. 适用限制、冲突与未证实声称边界 -->
  <section class="nx-detail-section" aria-labelledby="limits-title">
    <h2 id="limits-title" class="nx-h2">一、适用限制与冲突核查记录</h2>

    <div class="nx-two-col">
      <div class="nx-panel">
        <h3>硬性边界与未核验宣传提示</h3>
        <ul>
          {#each provider.limitations as lim}
            <li>{lim}</li>
          {/each}
          {#each provider.reviewNotes as note}
            <li>{note}</li>
          {/each}
        </ul>
      </div>

      <div class="nx-panel">
        <h3>参考资料声称参数（均标为未核实）</h3>
        <dl class="nx-claimed-dl">
          <div>
            <dt>声称线路类型</dt>
            <dd>
              {Array.isArray(provider.claimedSpecs.lineTypes.value) && provider.claimedSpecs.lineTypes.value.length > 0
                ? provider.claimedSpecs.lineTypes.value.join('、')
                : '未标明'}
              <small>（来源声称 · 未实测）</small>
            </dd>
          </div>
          <div>
            <dt>声称支持协议</dt>
            <dd>
              {Array.isArray(provider.claimedSpecs.protocols.value) && provider.claimedSpecs.protocols.value.length > 0
                ? provider.claimedSpecs.protocols.value.join('、')
                : '未标明'}
              <small>（来源声称 · 未实测）</small>
            </dd>
          </div>
          <div>
            <dt>声称设备限制</dt>
            <dd>{provider.claimedSpecs.deviceLimit.value ?? '未标明'}</dd>
          </div>
          <div>
            <dt>声称退款/试用政策</dt>
            <dd>{provider.claimedSpecs.refundPolicy.value ?? '未标明'}</dd>
          </div>
        </dl>
      </div>
    </div>

    {#if provider.conflicts.length > 0 || provider.urlSecurityWarnings.length > 0}
      <div class="nx-conflict-box">
        <h3>跨数据源冲突与 URL 安全核查明细</h3>
        <ul>
          {#each provider.conflicts as c}
            <li>
              <span class="nx-badge nx-badge--pending">{c.code}</span>
              <strong>{c.summary}</strong> — {c.evidence}
            </li>
          {/each}
          {#each provider.urlSecurityWarnings as w}
            <li>
              <span class="nx-badge nx-badge--risk">{w.type}</span>
              {w.detail}
            </li>
          {/each}
        </ul>
      </div>
    {/if}
  </section>

  <!-- 4. 已收录套餐价格台账 -->
  <section class="nx-detail-section" aria-labelledby="plans-title">
    <h2 id="plans-title" class="nx-h2">二、参考套餐价格与流量周期明细</h2>

    {#if provider.plans.length === 0}
      <div class="nx-empty-plans">
        <p>该品牌目前仅收录登记链接，尚未录入具体套餐价格与流量档位（不制造虚拟套餐行）。</p>
      </div>
    {:else}
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <div class="nx-table-region" tabindex="0" role="region" aria-labelledby="plans-caption">
        <table class="nx-table">
          <caption id="plans-caption">
            {provider.name} 参考套餐台账（保留原始表述并同步展示实际支付额与月均折算；所有档位尚未核验下单）
          </caption>
          <thead>
            <tr>
              <th scope="col">套餐名称</th>
              <th scope="col">原始价格标注</th>
              <th scope="col">支付周期</th>
              <th scope="col">实际支付额</th>
              <th scope="col">折算月均</th>
              <th scope="col">原始流量标注</th>
              <th scope="col">流量重置机制</th>
              <th scope="col">参考单价</th>
              <th scope="col">说明与适用条件</th>
            </tr>
          </thead>
          <tbody>
            {#each provider.plans as plan}
              <tr>
                <th scope="row">{plan.name}</th>
                <td class="nx-mono">{plan.priceRaw}</td>
                <td>{cycleLabel(plan.billingCycle)}</td>
                <td class="nx-mono">{plan.amountCNY !== null ? `¥${plan.amountCNY.toFixed(2)}` : '歧义/待核'}</td>
                <td class="nx-mono">
                  {plan.monthlyEquivalentCNY !== null ? `¥${plan.monthlyEquivalentCNY.toFixed(2)}/月` : '--'}
                </td>
                <td class="nx-mono">{plan.trafficRaw}</td>
                <td>{resetLabel(plan.trafficResetCycle)}</td>
                <td class="nx-mono">{plan.unitPricePerGB !== null ? `¥${plan.unitPricePerGB.toFixed(3)}/GB` : '--'}</td>
                <td class="nx-plan-feat">
                  {plan.featuresSource}
                  {#if plan.discountCondition}
                    <div class="nx-discount-cond">优惠限制：{plan.discountCondition}</div>
                  {/if}
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}

    {#if provider.missingOrConflictingPlans.length > 0}
      <div class="nx-conflict-box" style="margin-top: 1.25rem;">
        <h3>跨文件补充/冲突套餐记录（来自 product-source.txt）</h3>
        <ul>
          {#each provider.missingOrConflictingPlans as mp}
            <li>
              <strong>{mp.name}</strong> · <code class="nx-mono">{mp.priceRaw}</code> ·
              <code class="nx-mono">{mp.trafficRaw}</code> — {mp.note}
            </li>
          {/each}
        </ul>
      </div>
    {/if}
  </section>

  <!-- 5. 优惠码与注册入口披露（核验前不开放购买按钮） -->
  <section class="nx-detail-section" aria-labelledby="terms-title">
    <h2 id="terms-title" class="nx-h2">三、优惠码记录、推广披露与注册入口状态</h2>

    <div class="nx-two-col">
      <div class="nx-panel">
        <h3>优惠码原样备案</h3>
        {#if provider.couponCode}
          <div class="nx-coupon-box">
            <code class="nx-mono nx-coupon-code">{provider.couponCode}</code>
            <button type="button" class="nx-btn" onclick={copyCoupon}>
              {copiedCoupon ? '已复制原始代码 ✓' : '复制优惠码'}
            </button>
          </div>
          <p class="nx-muted-note">
            原文记录：{provider.couponSource}。<strong>当前未核验有效性，不默认适用全套餐（尤其是特惠年付包）</strong>，请以官网结账页为准。
          </p>
        {:else}
          <p>参考资料记录为「{provider.couponSource || '无'}」，或仅包含多周期阶梯折扣。</p>
        {/if}
      </div>

      <div class="nx-panel">
        <h3>推广注册链接备案与合规控制</h3>
        {#if provider.riskArchive}
          <p class="nx-risk-text">该品牌处于风险归档状态（risk_hold），已永久关闭所有对外跳转与推荐按钮。</p>
        {:else}
          <p class="nx-muted-note">
            推广合作关系披露：若本站后续通过合作链接引导注册，将遵循 <code>rel="sponsored nofollow noopener"</code>，并仅记录品牌 ID、展位与页面类型，绝不记录用户敏感参数。
          </p>
          <div class="nx-reg-record">
            <span class="nx-mono nx-reg-label">原样推广参数备案（禁止修改参数）：</span>
            <code class="nx-mono nx-reg-url">{provider.registrationUrl}</code>
          </div>
          <div class="nx-purchase-gate">
            {#if provider.isPurchaseEnabled && provider.publishLink}
              <a
                href={provider.registrationUrl}
                target="_blank"
                rel="sponsored nofollow noopener"
                class="nx-btn nx-btn--primary"
                onclick={() => recordAffiliateTelemetry('service_detail_primary')}
              >
                前往官方注册（含合作披露）
              </a>
            {:else}
              <button
                type="button"
                class="nx-btn"
                aria-disabled="true"
                disabled
                title="依据 V4.1 核验规范：未完成官方通道与独立实测核验前，暂不开放购买直链按钮"
              >
                购买入口已锁定（待独立核验后开放）
              </button>
              <button
                type="button"
                class="nx-btn"
                onclick={() => recordAffiliateTelemetry('service_detail_audit_preview')}
              >
                检查遥测上报格式（仅含品牌ID）
              </button>
            {/if}
          </div>
          {#if lastClickEventLog}
            <p class="nx-mono nx-telemetry-preview">脱敏遥测示例：{lastClickEventLog}</p>
          {/if}
        {/if}
      </div>
    </div>
  </section>

  <!-- 6. 字段级来源与核验日期 -->
  <section class="nx-detail-section" aria-labelledby="sources-title">
    <h2 id="sources-title" class="nx-h2">四、资料来源与核验日志</h2>
    <ul class="nx-source-list">
      {#each provider.sources as src}
        <li>
          <span class="nx-badge">{src.evidenceType}</span>
          <span class="nx-mono">{src.ref}</span>
          <span class="nx-mono">采集于 {src.ingestedAt}</span>
          {#if src.note}
            <span>— {src.note}</span>
          {/if}
        </li>
      {/each}
    </ul>
    <p class="nx-muted-note">
      若您发现本档案套餐价格、客户端支持或域名状态发生变更，请前往 <a href="/corrections/">纠错机制页面</a> 查看复核与更正流程。
    </p>
  </section>
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-risk-alert {
    padding: 1.25rem 1.5rem;
    background: var(--status-risk-bg);
    border: 2px solid var(--status-risk);
    margin-bottom: 1.75rem;
  }

  .nx-risk-alert p {
    margin: 0.6rem 0 0;
    color: var(--status-risk);
  }

  .nx-nameplate {
    background: var(--bg-surface);
    border: 1px solid var(--border-hairline-strong);
    border-top: 4px solid var(--accent-burgundy);
    padding: clamp(1.5rem, 3.5vw, 2.5rem);
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1.5rem;
  }

  .nx-nameplate-main {
    display: flex;
    gap: 1.25rem;
    align-items: flex-start;
    max-width: 760px;
  }

  .nx-badge-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin-bottom: 0.65rem;
  }

  .nx-nameplate-desc {
    margin: 0.85rem 0 0;
    color: var(--ink-secondary);
  }

  .nx-nameplate-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.625rem;
  }

  .nx-jly-clarity {
    margin-top: 2rem;
    padding: 2rem;
    background: var(--bg-mist);
    border: 1px solid var(--border-titanium);
  }

  .nx-clarity-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
    gap: 1rem;
    margin-top: 1.25rem;
  }

  .nx-clarity-card {
    background: var(--bg-surface);
    border: 1px solid var(--border-hairline-strong);
    padding: 1.15rem;
  }

  .nx-clarity-card h3 {
    margin: 0 0 0.5rem;
    font-size: 1rem;
    color: var(--accent-burgundy);
  }

  .nx-clarity-card p {
    margin: 0;
    font-size: 0.875rem;
    color: var(--ink-secondary);
  }

  .nx-detail-section {
    padding-block: 2.25rem;
    border-bottom: 1px solid var(--border-hairline);
  }

  .nx-detail-section h2 {
    margin-bottom: 1.25rem;
  }

  .nx-two-col {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.25rem;
  }

  .nx-panel {
    background: var(--bg-surface);
    border: 1px solid var(--border-hairline-strong);
    padding: 1.5rem;
  }

  .nx-panel h3 {
    margin: 0 0 0.9rem;
    font-size: 1.05rem;
  }

  .nx-panel ul {
    margin: 0;
    padding-left: 1.15rem;
    display: grid;
    gap: 0.5rem;
    color: var(--ink-secondary);
    font-size: 0.92rem;
  }

  .nx-claimed-dl {
    margin: 0;
    display: grid;
    gap: 0.65rem;
  }

  .nx-claimed-dl div {
    padding-bottom: 0.55rem;
    border-bottom: 1px solid var(--border-hairline);
  }

  .nx-claimed-dl dt {
    font-size: 0.78rem;
    color: var(--ink-muted);
  }

  .nx-claimed-dl dd {
    margin: 0.15rem 0 0;
    font-weight: 600;
    font-size: 0.92rem;
  }

  .nx-claimed-dl small {
    font-weight: 400;
    color: var(--status-pending);
  }

  .nx-conflict-box {
    margin-top: 1.25rem;
    padding: 1.25rem;
    background: var(--status-pending-bg);
    border-left: 4px solid var(--status-pending);
  }

  .nx-conflict-box h3 {
    margin: 0 0 0.6rem;
    font-size: 1rem;
  }

  .nx-conflict-box ul {
    margin: 0;
    padding-left: 1.1rem;
    display: grid;
    gap: 0.5rem;
    font-size: 0.9rem;
  }

  .nx-empty-plans {
    padding: 1.75rem;
    background: var(--bg-surface);
    border: 1px dashed var(--border-hairline-strong);
  }

  .nx-plan-feat {
    min-width: 200px;
    font-size: 0.85rem;
  }

  .nx-discount-cond {
    margin-top: 0.25rem;
    color: var(--status-pending);
    font-size: 0.78rem;
  }

  .nx-coupon-box {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 0.75rem;
  }

  .nx-coupon-code {
    padding: 0.5rem 0.9rem;
    background: var(--accent-burgundy-soft);
    border: 1px dashed var(--accent-burgundy);
    color: var(--accent-burgundy);
    font-weight: 700;
    font-size: 1.1rem;
  }

  .nx-muted-note {
    font-size: 0.85rem;
    color: var(--ink-secondary);
    margin: 0.5rem 0 0;
  }

  .nx-reg-record {
    margin-top: 0.85rem;
    padding: 0.75rem;
    background: var(--bg-glacier);
    border: 1px solid var(--border-hairline);
    word-break: break-all;
  }

  .nx-reg-label {
    display: block;
    font-size: 0.75rem;
    color: var(--ink-muted);
    margin-bottom: 0.25rem;
  }

  .nx-reg-url {
    font-size: 0.82rem;
    color: var(--ink-carbon);
  }

  .nx-purchase-gate {
    margin-top: 1rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.65rem;
  }

  .nx-telemetry-preview {
    margin-top: 0.65rem;
    font-size: 0.78rem;
    color: var(--status-verified);
  }

  .nx-risk-text {
    color: var(--status-risk);
    font-weight: 700;
  }

  .nx-source-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.55rem;
    font-size: 0.88rem;
  }

  .nx-source-list li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem;
    padding: 0.65rem 0.9rem;
    background: var(--bg-surface);
    border: 1px solid var(--border-hairline);
  }

  @media (max-width: 600px) {
    .nx-nameplate-main {
      flex-direction: column;
    }
  }
</style>
