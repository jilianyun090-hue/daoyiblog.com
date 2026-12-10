<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import FaqClusterSection from '$lib/components/FaqClusterSection.svelte';
</script>

<SeoHead
  title="核验标准与评测方法论（无独立实测不打分）"
  description="说明 NEXUS GUIDE V4.1 的数据采集、字段级来源溯源、测试样本准入门槛与内容更新周期规范。"
  canonicalPath="/standards/"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '评测与核验标准', path: '/standards/' }
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '评测与核验标准', path: '/standards/' }
    ]}
  />

  <article class="nx-prose">
    <p class="nx-eyebrow">STANDARDS // METHODOLOGY</p>
    <h1 class="nx-h1">评测方法论、数据核验等级与评分红线</h1>

    <p>
      绝大多数机场推荐网站存在三大结构性失真：一是不标注测试时段与宽带运营商基线而直接给出虚构“满分 9.9”；二是将商家宣传的峰值带宽（如 2.5Gbps）、SLA 与解锁能力写作客观既成事实；三是隐藏推广佣金影响客观排序。
    </p>

    <h2>一、数据真实性三级分级</h2>
    <ul>
      <li><strong>参考资料声称（<code>user_supplied_unverified</code>）：</strong> 来自投稿底稿或公开导航页面，未经我方付费测试验证，仅作建档展示并明确标注“待核验”。</li>
      <li><strong>多方第三方交叉线索：</strong> 如第三方社区报告光年梯通用客户端受限、公网提及神行加速额外折扣码等，列入冲突记录提醒，不擅自覆盖原文。</li>
      <li><strong>自主实测证据（待采集）：</strong> 需同时覆盖本地直连基线、电信/联通/移动晚高峰样本、真实结账页截图与客户端配置校验，未达成前严禁发布评分与 Review 结构化标记。</li>
    </ul>

    <h2>二、年度与月度标签更新准则</h2>
    <p>
      所有核心路由采用稳定 URL（如 <code>/</code>、<code>/top/</code>、<code>/choose/ladder/</code>），仅在真实更新数据核验日期与套餐明细后才更新页面的时间标注，拒绝无实质更新的“刷年份”操作。
    </p>
  </article>

  <FaqClusterSection routeFilter="/standards/" title="关于榜单可信度与更新频率的常见问题" eyebrow="STANDARDS FAQ" />
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  article h2 {
    margin-top: 2rem;
  }
</style>
