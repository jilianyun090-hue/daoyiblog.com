<script lang="ts">
  import { page } from '$app/stores';
  import SeoHead from '$lib/components/SeoHead.svelte';
</script>

<SeoHead
  title="页面未找到 (404)"
  description="请求的页面不存在或已被归档合并。"
  canonicalPath="/404/"
  noindex={true}
/>

<div class="nx-container nx-err-shell">
  <p class="nx-eyebrow">HTTP {$page.status} // ROUTE NOT FOUND</p>
  <h1 class="nx-h1">未找到对应路径</h1>
  <p class="nx-prose">
    您访问的地址不存在或已被合并归档到主题聚类页。请使用下方导航或全站本地检索定位目标内容。
  </p>
  <div class="nx-err-actions">
    <a href="/" class="nx-btn nx-btn--primary">返回首页</a>
    <a href="/search/" class="nx-btn">前往全站搜索</a>
    <a href="/catalog/" class="nx-btn">查看全部 57 家目录</a>
  </div>
</div>

<style>
  .nx-err-shell {
    padding-block: 5rem;
    display: grid;
    gap: 1rem;
    justify-items: start;
  }

  .nx-err-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-top: 1rem;
  }
</style>
