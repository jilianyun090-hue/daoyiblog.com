<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import FaqClusterSection from '$lib/components/FaqClusterSection.svelte';
  import LongformArticleBody from '$lib/components/LongformArticleBody.svelte';
  import { CLIENTS_DEEP } from '$lib/data/clients-deep';
  import { countSectionsVisibleChars } from '$lib/utils/article-render';
  import { buildArticleSchema } from '$lib/seo/schema';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  const c = $derived(data.client);
  const deep = $derived(CLIENTS_DEEP[c.slug] ?? { sections: [], relatedLinks: [] });
  const visibleChars = $derived(
    countSectionsVisibleChars(deep.sections, [
      c.name,
      c.summary,
      c.pricingNote,
      ...c.strengths,
      ...c.securityAndPermissions,
      ...c.compatibilityNotes,
      ...c.commonIssues.flatMap((i) => [i.symptom, i.action])
    ])
  );
  const seoTitle = $derived(`${c.name} 官方渠道、深度配置与适配机场订阅指南`);
</script>

<SeoHead
  title={seoTitle}
  description={`${c.name} 客户端指南：官方 GitHub/App Store 来源、系统要求、内核支持协议、权限安全与订阅导入排错。`}
  canonicalPath={`/software/${c.slug}/`}
  ogType="article"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '客户端推荐', path: '/software/' },
    { name: c.name, path: `/software/${c.slug}/` }
  ]}
  schemas={[
    buildArticleSchema({
      headline: seoTitle,
      description: c.summary,
      path: `/software/${c.slug}/`,
      datePublished: c.verifiedAt,
      dateModified: '2026-12-11'
    })
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '客户端推荐矩阵', path: '/software/' },
      { name: c.name, path: `/software/${c.slug}/` }
    ]}
  />

  <header class="nx-cli-head">
    <div class="nx-badge-row">
      <span class={`nx-badge ${c.openSource ? 'nx-badge--verified' : ''}`}>
        {c.openSource ? '开源软件' : '商业闭源'}
      </span>
      <span class="nx-badge nx-mono">内核：{c.coreEngine}</span>
      <span class="nx-badge nx-mono">全篇约 {visibleChars.toLocaleString('zh-CN')} 字</span>
      <span class="nx-badge nx-mono">更新日期 2026-12-11</span>
    </div>
    <h1 class="nx-h1">{c.name}</h1>
    <p class="nx-prose nx-lead">{c.summary}</p>
  </header>

  <section class="nx-cli-grid">
    <div class="nx-card">
      <h2 class="nx-h3">1. 官方发布渠道与授权方式</h2>
      <ul class="nx-official-list">
        {#each c.officialUrls as u}
          <li>
            <strong>{u.label}：</strong>
            <a href={u.url} target="_blank" rel="nofollow noopener noreferrer">{u.url}</a>
          </li>
        {/each}
      </ul>
      <p class="nx-note">费用机制：{c.pricingNote}</p>
    </div>

    <div class="nx-card">
      <h2 class="nx-h3">2. 系统平台与协议兼容性</h2>
      <p><strong>支持系统：</strong>{c.platforms.join('、')}</p>
      <p><strong>支持协议：</strong>{c.protocolsSupported.join('、')}</p>
      <ul>
        {#each c.compatibilityNotes as note}
          <li>{note}</li>
        {/each}
      </ul>
    </div>

    <div class="nx-card">
      <h2 class="nx-h3">3. 权限清单与安全审查</h2>
      <ul>
        {#each c.securityAndPermissions as sec}
          <li>{sec}</li>
        {/each}
      </ul>
    </div>

    <div class="nx-card">
      <h2 class="nx-h3">4. 核心优势与适用场景</h2>
      <ul>
        {#each c.strengths as st}
          <li>{st}</li>
        {/each}
      </ul>
    </div>
  </section>

  <section class="nx-issues-box" aria-labelledby="issues-title">
    <h2 id="issues-title" class="nx-h2">5. 常见故障排错对照</h2>
    <div class="nx-issues-list">
      {#each c.commonIssues as iss}
        <article class="nx-card">
          <h3>现象：{iss.symptom}</h3>
          <p>排查路径：{iss.action}</p>
        </article>
      {/each}
    </div>
  </section>

  <LongformArticleBody
    sections={deep.sections}
    relatedLinks={deep.relatedLinks}
    eyebrow="CLIENT MANUAL // 客户端深度配置实战、分流优化与避坑"
    relatedTitle="相关客户端、排查长文与适配机场推荐"
  />

  <div class="nx-cli-cta">
    <a href="/choose/client/" class="nx-btn nx-btn--primary">筛选支持通用客户端的机场候选 →</a>
    <a href="/software/" class="nx-btn">返回全部客户端矩阵</a>
  </div>

  <FaqClusterSection
    routeFilter={`/software/${c.slug}/`}
    title={`${c.name} 常见订阅与报错问答`}
    eyebrow="CLIENT FAQ"
  />
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-cli-head {
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-hairline-strong);
  }

  .nx-badge-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin-bottom: 0.75rem;
  }

  .nx-lead {
    margin-top: 1rem;
    color: var(--ink-secondary);
  }

  .nx-cli-grid {
    padding-block: 2rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
    gap: 1.25rem;
  }

  .nx-cli-grid ul {
    margin: 0.75rem 0 0;
    padding-left: 1.15rem;
    display: grid;
    gap: 0.45rem;
    font-size: 0.9rem;
    color: var(--ink-secondary);
  }

  .nx-official-list {
    word-break: break-all;
  }

  .nx-note {
    margin: 0.75rem 0 0;
    font-size: 0.85rem;
    color: var(--ink-muted);
  }

  .nx-issues-box {
    padding-block: 1.5rem 2rem;
  }

  .nx-issues-list {
    margin-top: 1.25rem;
    display: grid;
    gap: 1rem;
  }

  .nx-issues-list h3 {
    margin: 0 0 0.4rem;
    font-size: 1rem;
    color: var(--accent-burgundy);
  }

  .nx-issues-list p {
    margin: 0;
    font-size: 0.92rem;
    color: var(--ink-secondary);
  }

  .nx-cli-cta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }
</style>
