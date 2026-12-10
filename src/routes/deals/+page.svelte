<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import FaqClusterSection from '$lib/components/FaqClusterSection.svelte';
  import { getNormalProviders, type Provider } from '$lib/data/providers';

  const normal = getNormalProviders();
  const withCoupons = normal.filter((p) => p.couponCode !== null);
  const withTrials = normal.filter((p) =>
    p.plans.some(
      (pl) =>
        pl.billingCycle === 'trial_ambiguous' ||
        pl.name.includes('试用') ||
        pl.priceRaw.includes('试用')
    )
  );

  let copiedSlug = $state<string | null>(null);

  async function copyCode(p: Provider) {
    if (!p.couponCode || typeof navigator === 'undefined') return;
    try {
      await navigator.clipboard.writeText(p.couponCode);
      copiedSlug = p.slug;
      setTimeout(() => (copiedSlug = null), 2000);
    } catch {
      copiedSlug = null;
    }
  }
</script>

<SeoHead
  title="机场优惠码、折扣条件与试用活动中心 | DAOYIBLOG"
  description="汇总 9 家带公开优惠码品牌的原样大小写代码、多周期阶梯折扣条件及试用活动说明，提供官网直达注册链接。"
  canonicalPath="/deals/"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '优惠码与试用核查', path: '/deals/' }
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '优惠码与试用核查', path: '/deals/' }
    ]}
  />

  <header class="nx-deals-head">
    <p class="nx-eyebrow">DEALS & COUPONS // 官方优惠码汇总</p>
    <h1 class="nx-h1">机场优惠码与试用活动台账</h1>
    <p class="nx-prose nx-lead">
      本页原样保留参考资料中的 <strong>9 个优惠码（精确区分大小写）</strong> 及阶梯折扣条件，方便在结账时一键复制并直达官网注册。具体适用套餐请以官网结账页为准（部分特惠年付包可能不叠加）。
    </p>
  </header>

  <section class="nx-deals-section" aria-labelledby="coupon-list-title">
    <h2 id="coupon-list-title" class="nx-h2">一、已收录优惠码清单（原样保留大小写）</h2>
    <div class="nx-coupon-grid">
      {#each withCoupons as item}
        <article class="nx-card nx-deal-card">
          <div class="nx-deal-top">
            <a href={`/service/${item.slug}/`}><strong>{item.name}</strong></a>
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
          <div class="nx-deal-code-row">
            <code class="nx-mono nx-deal-code">{item.couponCode}</code>
            <button type="button" class="nx-btn" onclick={() => copyCode(item)}>
              {copiedSlug === item.slug ? '已复制 ✓' : '复制原码'}
            </button>
          </div>
          <p class="nx-deal-source">优惠说明：{item.couponSource}</p>
          <p class="nx-deal-warn">
            适用范围：{item.couponScopeNote ?? '部分特惠年付包可能不叠加，以官网结账页为准。'}
          </p>
        </article>
      {/each}
    </div>
  </section>

  <section id="trial-verification" class="nx-deals-section" aria-labelledby="trial-audit-title">
    <h2 id="trial-audit-title" class="nx-h2">二、试用档与多周期阶梯折扣说明</h2>

    <div class="nx-audit-cards">
      <article class="nx-card">
        <span class="nx-badge">试用/体验档位</span>
        <h3>鲲鹏加速 & 大哥云</h3>
        <p>
          资料记录试用档分别为「<code>¥1.00 / 免费试用（1GB 尝鲜）</code>」与「<code>免费/低价试用（限量体验）</code>」，具体领取方式及余额限制请点击对应官网注册页查看实时规则。
        </p>
        <div class="nx-audit-links">
          {#each withTrials as t}
            <a href={`/service/${t.slug}/`}>{t.name}完整套餐 →</a>
          {/each}
        </div>
      </article>

      <article class="nx-card">
        <span class="nx-badge">阶梯周期折扣</span>
        <h3>神行加速</h3>
        <p>
          「年付特惠版（¥96.00/年）」标注不参与额外折扣；常规月付套餐（「性价比包」及「基础包」）支持季付 9 折、半年 8.5 折、年付 8 折阶梯优惠，实际实付金额以结算页为准。
        </p>
        <a href="/service/shenxingjiasu/">查看神行加速完整套餐与官网链接 →</a>
      </article>
    </div>
  </section>

  <FaqClusterSection routeFilter="/deals/" title="机场优惠码与试用常见问题解答" eyebrow="DEALS FAQ" />
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-deals-head {
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-hairline-strong);
  }

  .nx-lead {
    margin-top: 1rem;
    color: var(--ink-secondary);
  }

  .nx-deals-section {
    padding-block: 2.25rem;
    border-bottom: 1px solid var(--border-hairline);
  }

  .nx-coupon-grid {
    margin-top: 1.5rem;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
    gap: 1.25rem;
  }

  .nx-deal-card {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .nx-deal-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .nx-deal-top a {
    font-size: 1.1rem;
    text-decoration: none;
  }

  .nx-deal-code-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
    padding: 0.6rem 0.75rem;
    background: var(--bg-glacier);
    border: 1px dashed var(--accent-burgundy);
  }

  .nx-deal-code {
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--accent-burgundy);
  }

  .nx-deal-source,
  .nx-deal-warn {
    margin: 0;
    font-size: 0.84rem;
    color: var(--ink-secondary);
  }

  .nx-audit-cards {
    margin-top: 1.5rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.25rem;
  }

  .nx-audit-cards h3 {
    margin: 0.65rem 0 0.5rem;
  }

  .nx-audit-cards p {
    color: var(--ink-secondary);
    font-size: 0.92rem;
  }

  .nx-audit-links {
    display: flex;
    gap: 1rem;
  }

  .nx-audit-links a,
  .nx-audit-cards > article > a {
    font-weight: 700;
    color: var(--accent-burgundy);
    text-decoration: none;
  }
</style>
