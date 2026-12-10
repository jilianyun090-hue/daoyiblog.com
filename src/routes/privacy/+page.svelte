<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
</script>

<SeoHead
  title="隐私说明与本地数据最小化政策"
  description="说明 NEXUS GUIDE 静态站点在零后端追踪下的最小化数据收集与本地交互策略。"
  canonicalPath="/privacy/"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '隐私说明', path: '/privacy/' }
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '隐私说明', path: '/privacy/' }
    ]}
  />

  <article class="nx-prose">
    <p class="nx-eyebrow">PRIVACY POLICY</p>
    <h1 class="nx-h1">隐私说明与数据最小化承诺</h1>

    <ul>
      <li><strong>纯静态离线搜索：</strong> 全站检索基于本地静态索引运行，您的搜索关键词不会发送到外部追踪服务器。</li>
      <li><strong>无用户账号与订阅密钥采集：</strong> 本站不提供注册登录，也不会索取或存储您的任何机场订阅 URL 或密码。</li>
      <li><strong>推广统计最小化：</strong> 对外推广交互事件仅限记录品牌 ID、展位标识符与页面类型，不包含敏感查询参数。</li>
    </ul>
  </article>
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }
</style>
