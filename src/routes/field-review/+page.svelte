<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import { getTop8Providers } from '$lib/data/providers';

  const top8 = getTop8Providers();
</script>

<SeoHead
  title="资料核查与实测档案中心（无测试不虚构评分）"
  description="坚持测试证据先行原则：说明当前 57 家机场的核验进度、待采集的三网晚高峰测试环境指标，并提供前八品牌的资料介绍入口。"
  canonicalPath="/field-review/"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '资料核查与实测档案', path: '/field-review/' }
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '实测与核查档案', path: '/field-review/' }
    ]}
  />

  <header class="nx-rev-head">
    <p class="nx-eyebrow">FIELD REVIEW STANDARDS // 证据不足不出评分</p>
    <h1 class="nx-h1">机场资料核查与实测准备档案</h1>
    <p class="nx-prose nx-lead">
      依据 NEXUS GUIDE V4.1 规范：真正的评测必须包含时段、三大运营商本地基线、样本文件与实测设备记录。
      在尚未完成实际付费订阅并部署本地晚高峰探针前，本栏目严格称为<strong>「资料介绍与待测项清单」</strong>，绝不输出任何虚构测速条或伪造星级评分。
    </p>
  </header>

  <section class="nx-rev-method">
    <h2 class="nx-h2">实测放行标准（未满足前仅标待核验）</h2>
    <div class="nx-method-grid">
      <div class="nx-card">
        <h3>1. 样本与基线</h3>
        <p>记录电信、联通、移动宽带在无代理时的直连基线延迟与吞吐，避免将本地宽带抖动归咎于节点。</p>
      </div>
      <div class="nx-card">
        <h3>2. 晚高峰窗口覆盖</h3>
        <p>连续采样 20:00–23:30 晚高峰时段 TCP/TLS 握手耗时与下载并发稳定度，而非仅截取凌晨闲时测速图。</p>
      </div>
      <div class="nx-card">
        <h3>3. 冲突项专项验证</h3>
        <p>针对性验证光年梯通用客户端限制、神行加速套餐差异与优惠码结账页真实折扣限制。</p>
      </div>
    </div>
  </section>

  <section class="nx-rev-list">
    <h2 class="nx-h2">前八核心品牌待测档案入口</h2>
    <div class="nx-rev-grid">
      {#each top8 as item}
        <article class="nx-card">
          <span class="nx-badge nx-badge--pending">资料介绍阶段 · 暂未出评分</span>
          <h3 class="nx-h3" style="margin-top: 0.65rem;">
            <a href={`/field-review/${item.slug}/`}>{item.name} 资料介绍与待验证项</a>
          </h3>
          <p style="font-size: 0.875rem; color: var(--ink-secondary);">
            包含该品牌已收录套餐、跨源冲突点及计划实测验证清单。
          </p>
          <a href={`/field-review/${item.slug}/`} class="nx-link-arrow">查看待验证档案 →</a>
        </article>
      {/each}
    </div>
  </section>
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-rev-head {
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-hairline-strong);
  }

  .nx-lead {
    margin-top: 1rem;
    color: var(--ink-secondary);
  }

  .nx-rev-method,
  .nx-rev-list {
    padding-block: 2.25rem;
    border-bottom: 1px solid var(--border-hairline);
  }

  .nx-method-grid,
  .nx-rev-grid {
    margin-top: 1.5rem;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
    gap: 1.25rem;
  }

  .nx-link-arrow {
    font-weight: 700;
    color: var(--accent-burgundy);
    text-decoration: none;
  }
</style>
