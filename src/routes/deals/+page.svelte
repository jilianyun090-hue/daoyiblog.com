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
  title="机场优惠码、折扣条件与免费/一元试用核查中心"
  description="汇总 9 家带公开优惠码品牌的原样大小写代码、多周期阶梯折扣条件及免费/一元试用歧义专项核查；未核验优惠码不贴有效绿标，以结账页为准。"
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
    <p class="nx-eyebrow">DEALS & TRIAL AUDIT // 第四优先级转化词核查</p>
    <h1 class="nx-h1">机场优惠码与试用活动核查台账</h1>
    <p class="nx-prose nx-lead">
      市面导航站常将“首单 8 折”或“限时试用”渲染成醒目的绿色可用标签，导致用户在特惠年付包结算时发现无法抵扣。
      本页原样保留底稿中的 <strong>9 个优惠码（精确区分大小写）</strong>，一律标明「状态未核验 · 不默认全套餐通用」。
    </p>
  </header>

  <section class="nx-deals-section" aria-labelledby="coupon-list-title">
    <h2 id="coupon-list-title" class="nx-h2">一、已记录优惠码清单（原样保留大小写 · 未核验）</h2>
    <div class="nx-coupon-grid">
      {#each withCoupons as item}
        <article class="nx-card nx-deal-card">
          <div class="nx-deal-top">
            <a href={`/service/${item.slug}/`}><strong>{item.name}</strong></a>
            <span class="nx-badge nx-badge--pending">状态未核验</span>
          </div>
          <div class="nx-deal-code-row">
            <code class="nx-mono nx-deal-code">{item.couponCode}</code>
            <button type="button" class="nx-btn" onclick={() => copyCode(item)}>
              {copiedSlug === item.slug ? '已复制 ✓' : '复制原码'}
            </button>
          </div>
          <p class="nx-deal-source">底稿原文：{item.couponSource}</p>
          <p class="nx-deal-warn">
            核查提醒：{item.couponScopeNote ?? '未核验适用套餐范围，部分特惠年付包可能排除。'}
          </p>
        </article>
      {/each}
    </div>
  </section>

  <section id="trial-verification" class="nx-deals-section" aria-labelledby="trial-audit-title">
    <h2 id="trial-audit-title" class="nx-h2">二、免费试用、一元试用与阶梯折扣冲突核查</h2>

    <div class="nx-audit-cards">
      <article class="nx-card">
        <span class="nx-badge nx-badge--pending">试用价格歧义核查</span>
        <h3>鲲鹏加速 & 大哥云</h3>
        <p>
          参考资料分别将试用档标注为「<code>¥1.00 / 免费试用（1GB 尝鲜）</code>」与「<code>免费/低价试用（限量体验）</code>」。
          究竟为完全免费、绑定邮箱/Telegram 领取还是收取 ¥1.00 防滥用验证费，当前未直接登录注册面板核验，故不作“零元白嫖”误导宣传。
        </p>
        <div class="nx-audit-links">
          {#each withTrials as t}
            <a href={`/service/${t.slug}/`}>{t.name}档案 →</a>
          {/each}
        </div>
      </article>

      <article class="nx-card">
        <span class="nx-badge nx-badge--pending">折扣与排除条款冲突</span>
        <h3>神行加速</h3>
        <p>
          底稿中「年付特惠版（¥96.00/年）」标注“<strong>不参与 7 折优惠</strong>”，但简介描述“支持季付 9 折、半年 8.5 折、年付 8 折阶梯优惠”且优惠码栏记录为无；另有公网第三方线索提及额外折扣码。存在多源口径差异，下单前需在订单结算页核实最终实付金额。
        </p>
        <a href="/service/shenxingjiasu/">查看神行加速核查档案 →</a>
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
