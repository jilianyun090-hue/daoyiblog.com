<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import { ARTICLES_PLAN, DEDUP_AUDIT_LIMITATION } from '$lib/data/articles-plan';
  import { PHASE1_ARTICLES_CONTENT } from '$lib/data/articles-content';
  import { countArticleVisibleChars } from '$lib/utils/article-render';

  const coreArticles = ARTICLES_PLAN.filter((a) => a.tier === 'phase1_core');
  const draftArticles = ARTICLES_PLAN.filter((a) => a.tier === 'draft_needs_evidence');
</script>

<SeoHead
  title="原创技术专栏与选型研究库（68 篇分级队列）"
  description="仅公开发布并索引有充分协议规范与透明计算支撑的 25 篇核心长文；其余 43 篇缺实测或高相似度选题保持草稿状态不入索引。"
  canonicalPath="/articles/"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '原创技术专栏', path: '/articles/' }
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '原创技术专栏', path: '/articles/' }
    ]}
  />

  <header class="nx-art-head">
    <p class="nx-eyebrow">EDITORIAL BACKLOG // 68 篇选题分级发布</p>
    <h1 class="nx-h1">网络技术科普与消费保障研究专栏</h1>
    <p class="nx-prose nx-lead">
      对照 Network Atlas / SIGNAL / ROUTE LAB 标题级审计并严控事实门槛：首期发布
      <strong>{coreArticles.length} 篇</strong>证据充分、角度独立的深度长文并纳入 XML Sitemap；其余
      <strong>{draftArticles.length} 篇</strong>因缺乏独立实测、需核对品牌面板或存在跨站高标题相似度，暂保留为不索引草稿队列。
    </p>
    <div class="nx-dedup-note">
      <strong>查重边界声明：</strong>
      {DEDUP_AUDIT_LIMITATION.summary}
    </div>
  </header>

  <section class="nx-art-section" aria-labelledby="core-art-title">
    <h2 id="core-art-title" class="nx-h2">一、首期已发布专栏（{coreArticles.length} 篇 · 可索引）</h2>
    <div class="nx-art-grid">
      {#each coreArticles as art}
        {@const body = PHASE1_ARTICLES_CONTENT[art.slug]}
        {@const charCount = body ? countArticleVisibleChars(body) : 0}
        <article class="nx-card nx-art-card">
          <div class="nx-art-meta">
            <span class="nx-badge">{art.category}</span>
            <span class="nx-mono nx-sim">约 {charCount.toLocaleString('zh-CN')} 字 · {body?.sections.length ?? 0} 章节</span>
          </div>
          <h3 class="nx-h3"><a href={art.targetRoute}>{art.title}</a></h3>
          <p>{art.differentiatedAngle}</p>
          <a href={art.targetRoute} class="nx-link-arrow">阅读长文深度剖析 →</a>
        </article>
      {/each}
    </div>
  </section>

  <section class="nx-art-section" aria-labelledby="draft-art-title">
    <h2 id="draft-art-title" class="nx-h2">二、后续储备深度选题队列（{draftArticles.length} 篇）</h2>
    <p class="nx-muted">以下选题仅展示研究队列计划，因缺少品牌后台或正文级查重对比支撑，暂不开放发布链接。</p>
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <div class="nx-table-region" tabindex="0" role="region" aria-label="草稿队列清单">
      <table class="nx-table">
        <caption>待证据补充或高相似度待正文审计队列（noindex）</caption>
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">选题标题</th>
            <th scope="col">分类</th>
            <th scope="col">需补充的一手证据 / 去重限制</th>
          </tr>
        </thead>
        <tbody>
          {#each draftArticles as d}
            <tr>
              <th scope="row" class="nx-mono">#{d.id}</th>
              <td>{d.title}</td>
              <td>{d.category}</td>
              <td>{d.requiredEvidence}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-art-head {
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-hairline-strong);
  }

  .nx-lead {
    margin-top: 1rem;
    color: var(--ink-secondary);
  }

  .nx-dedup-note {
    margin-top: 1rem;
    padding: 0.9rem 1.15rem;
    background: var(--status-pending-bg);
    border-left: 3px solid var(--status-pending);
    font-size: 0.875rem;
    max-width: var(--prose-max);
  }

  .nx-art-section {
    padding-block: 2.25rem;
    border-bottom: 1px solid var(--border-hairline);
  }

  .nx-art-grid {
    margin-top: 1.5rem;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
    gap: 1.25rem;
  }

  .nx-art-card {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
  }

  .nx-art-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .nx-sim {
    font-size: 0.74rem;
    color: var(--ink-muted);
  }

  .nx-art-card h3 a {
    text-decoration: none;
  }

  .nx-art-card h3 a:hover {
    color: var(--accent-burgundy);
    text-decoration: underline;
  }

  .nx-art-card p {
    margin: 0;
    font-size: 0.875rem;
    color: var(--ink-secondary);
  }

  .nx-link-arrow {
    margin-top: auto;
    font-weight: 700;
    color: var(--accent-burgundy);
    text-decoration: none;
    font-size: 0.86rem;
  }

  .nx-muted {
    color: var(--ink-muted);
    font-size: 0.9rem;
    margin-bottom: 1.25rem;
  }
</style>
