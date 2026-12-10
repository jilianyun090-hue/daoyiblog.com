<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
</script>

<SeoHead
  title="数据纠错与风险预警提交机制"
  description="发现机场套餐价格变更、优惠码失效、客户端兼容变化或跑路跑路失联预警时的核查复核流程与纠错指引。"
  canonicalPath="/corrections/"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '纠错机制', path: '/corrections/' }
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '数据纠错机制', path: '/corrections/' }
    ]}
  />

  <article class="nx-prose">
    <p class="nx-eyebrow">CORRECTIONS & RISK REPORTING</p>
    <h1 class="nx-h1">数据纠错、变更追踪与风险降级流程</h1>

    <p>
      跨境网络服务具有高度动态性：面板价格调整、套餐流量倍率变更、客户端转向专用端、或域名/通道失联均可能随时发生。任何读者、开源社区成员或服务商均可通过结构化证据发起纠错核查。
    </p>

    <h2>一、优先受理的四类纠错材料</h2>
    <ol>
      <li><strong>套餐与折扣差异：</strong> 官网结账页与本站收录表格金额、流量或周期不一致的公开截图与日期证明。</li>
      <li><strong>客户端限制变更：</strong> 如服务商关闭 Clash/Shadowrocket 通用订阅并强制要求自研客户端。</li>
      <li><strong>域名仿冒与停服预警：</strong> 官网连续无法访问、支付异常或确认跑路跑单线索（核实后立即降级为 <code>risk_hold</code>）。</li>
      <li><strong>高相似度内容或技术定义勘误：</strong> 客户端版本号、RFC 协议描述或官方仓库链接错误。</li>
    </ol>

    <h2>二、信息脱敏提示</h2>
    <p>
      提交工单或截图线索前，请务必抹去您的个人邮箱、完整订单流水、付款账户姓名以及任何包含 <code>token=</code> 的个人订阅链接。
    </p>
  </article>
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  article h2 {
    margin-top: 2rem;
  }
</style>
