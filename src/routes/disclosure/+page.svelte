<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
</script>

<SeoHead
  title="合作推广席位与联盟佣金透明披露声明"
  description="明确披露固定前八推荐席位及注册推广链接（rel=sponsored）的商业关系，以及客观价格榜不受佣金影响的独立运行机制。"
  canonicalPath="/disclosure/"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '合作与佣金披露', path: '/disclosure/' }
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '合作与佣金披露', path: '/disclosure/' }
    ]}
  />

  <article class="nx-prose">
    <p class="nx-eyebrow">AFFILIATE & SPONSORSHIP DISCLOSURE</p>
    <h1 class="nx-h1">合作席位与联盟推广关系透明披露</h1>

    <h2>一、固定推荐席位（#1 – #8）披露</h2>
    <p>
      首页展台及固定推荐序列的前八个席位（<strong>1.极连云、2.光年梯、3.快狸、4.大佬云、5.速界、6.瞬云、7.环球梯、8.神行加速</strong>）属于预设合作推荐位置。
      其余已收录正常品牌按确定性随机算法排列，风险品牌（奈云、隐云）独立隔离在风险警示归档区。
    </p>

    <h2>二、推广链接规范与客观独立性</h2>
    <ul>
      <li>所有推广注册链接严格保留原始参数，绝不擅自篡改邀请码；开放跳转时统一附带 <code>rel="sponsored nofollow noopener"</code> 属性。</li>
      <li>在未完成官方通道与实际购买流程核验前，页面暂不渲染可直接下单购买的推广按钮，仅保留原样备案信息。</li>
      <li><strong>独立原则：</strong> <a href="/top/">机场排行榜</a> 中的「客观可验证价目排序表」完全基于实际月均金额与单位 GB 成本排序，绝不受佣金比例干扰。</li>
    </ul>

    <h2>三、点击遥测隐私边界</h2>
    <p>
      本站前端交互事件仅记录非敏感的「品牌 ID、页面展位与页面类型」，用于统计内容呈现效率，不记录或传输包含个人参数或订阅密钥的敏感完整 URL。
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
