<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import { buildArticleSchema } from '$lib/seo/schema';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  const provider = $derived(data.provider);
  const title = $derived(`${provider.name} 资料介绍与待验证项档案（非实测报告）`);
  const desc = $derived(
    `${provider.name} 资料核查档案：说明参考底稿收录参数、未核实宣传边界以及正式实测前必须采集的晚高峰环境样本。`
  );
</script>

<SeoHead
  {title}
  description={desc}
  canonicalPath={`/field-review/${provider.slug}/`}
  ogType="article"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '资料核查档案', path: '/field-review/' },
    { name: provider.name, path: `/field-review/${provider.slug}/` }
  ]}
  schemas={[
    buildArticleSchema({
      headline: title,
      description: desc,
      path: `/field-review/${provider.slug}/`,
      datePublished: provider.ingestedAt,
      dateModified: provider.ingestedAt
    })
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '资料核查档案', path: '/field-review/' },
      { name: provider.name, path: `/field-review/${provider.slug}/` }
    ]}
  />

  <article class="nx-prose">
    <p class="nx-eyebrow">VERIFICATION DOSSIER // 资料介绍（未独立实测）</p>
    <h1 class="nx-h1">{provider.name} 资料介绍与核查清单</h1>

    <div class="nx-notice">
      <strong>状态声明：</strong>
      当前暂无自主采购订阅与本地晚高峰多运营商样本记录，因此本页属于「资料介绍」而非「独立实测测评」，不公布任何测速分数。
    </div>

    <h2>一、需要通过后续实测回答的核心问题</h2>
    <ul>
      <li>参考资料中标称的线路与解锁能力（如流媒体、AI 服务）在 20:00–23:30 晚高峰是否稳定复现？</li>
      <li>真实下单结算页中的优惠码、支付通道及流量重置日是否与底稿一致？</li>
      <li>通用客户端（Clash Verge Rev / Shadowrocket / v2rayN）导入订阅的真实兼容性如何？</li>
    </ul>

    <h2>二、当前环境与样本状态</h2>
    <p>
      已收集渠道：<code>sources/providers.json</code> 与 <code>sources/product-source.txt</code>（采集时间：{provider.ingestedAt}）。
      待补充：真实付费账号、电信/联通/移动三网基准测试样本、客户端订阅格式快照。
    </p>

    <h2>三、当前已知局限与冲突点</h2>
    <ul>
      {#each provider.limitations as lim}
        <li>{lim}</li>
      {/each}
      {#each provider.conflicts as c}
        <li><strong>冲突项：</strong>{c.summary} — {c.evidence}</li>
      {/each}
    </ul>

    <h2>四、现阶段参考结论</h2>
    <p>
      建议优先比对 <a href={`/service/${provider.slug}/`}>{provider.name} 品牌台账档案</a> 中的具体套餐价格、重置机制与限制条款；
      切勿在未确认真实售后通道及客户端支持前一次性购买长期大额套餐。
    </p>
  </article>
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-notice {
    margin: 1.5rem 0;
    padding: 1rem 1.25rem;
    background: var(--status-pending-bg);
    border-left: 4px solid var(--status-pending);
    font-size: 0.92rem;
  }

  article h2 {
    margin-top: 2rem;
    font-size: 1.35rem;
  }
</style>
