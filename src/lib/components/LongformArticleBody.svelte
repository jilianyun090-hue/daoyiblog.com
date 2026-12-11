<script lang="ts">
  import type { ArticleRelatedLink, ArticleSection } from '$lib/data/article-types';
  import { renderArticleParagraph } from '$lib/utils/article-render';

  interface Props {
    sections: ArticleSection[];
    relatedLinks?: ArticleRelatedLink[];
    eyebrow?: string;
    relatedTitle?: string;
  }

  let {
    sections,
    relatedLinks = [],
    eyebrow = 'DEEP GUIDE // 本篇专题完整章节目录',
    relatedTitle = '站内深度延伸阅读与选型入口'
  }: Props = $props();
</script>

{#if sections.length > 0}
  <nav class="nx-toc-box" aria-label="本文章节目录">
    <p class="nx-eyebrow">{eyebrow}（共 {sections.length} 节）</p>
    <ol class="nx-toc-list">
      {#each sections as sec, idx}
        <li>
          <a href={`#sec-${idx + 1}`}>
            <span class="nx-mono">{String(idx + 1).padStart(2, '0')}</span>
            <span>{sec.heading}</span>
          </a>
        </li>
      {/each}
    </ol>
  </nav>

  <div class="nx-prose nx-article-body">
    {#each sections as sec, idx}
      <section id={`sec-${idx + 1}`} class="nx-article-sec">
        <h2>{sec.heading}</h2>
        {#each sec.paragraphs as p}
          <p>{@html renderArticleParagraph(p)}</p>
        {/each}
      </section>
    {/each}
  </div>
{/if}

{#if relatedLinks.length > 0}
  <section class="nx-ref-box" aria-label={relatedTitle}>
    <h2>{relatedTitle}</h2>
    <div class="nx-related-grid">
      {#each relatedLinks as link}
        <a href={link.href} class="nx-related-card">
          <span>{link.label}</span>
          <span class="nx-mono" aria-hidden="true">→</span>
        </a>
      {/each}
    </div>
  </section>
{/if}

<style>
  .nx-toc-box {
    margin-block: 1.5rem 2.25rem;
    padding: 1.25rem 1.5rem;
    background: var(--bg-surface);
    border: 1px solid var(--border-hairline-strong);
  }

  .nx-toc-list {
    margin: 0.75rem 0 0;
    padding: 0;
    list-style: none;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 0.5rem 1.25rem;
  }

  .nx-toc-list a {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--ink-carbon);
    text-decoration: none;
  }

  .nx-toc-list a:hover {
    color: var(--accent-burgundy);
    text-decoration: underline;
  }

  .nx-toc-list .nx-mono {
    color: var(--accent-burgundy);
    font-size: 0.8rem;
  }

  .nx-article-body {
    max-width: 74ch;
  }

  .nx-article-sec {
    margin-bottom: 2.5rem;
    scroll-margin-top: 5.5rem;
  }

  .nx-article-sec p {
    line-height: 1.85;
    margin-bottom: 1.05rem;
  }

  .nx-article-body :global(.nx-inline-link) {
    color: var(--accent-burgundy);
    font-weight: 600;
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;
  }

  .nx-article-body :global(.nx-inline-link:hover) {
    color: var(--bg-chassis);
    background: var(--accent-burgundy-soft);
  }

  .nx-article-body :global(.nx-inline-code) {
    font-family: var(--font-mono);
    font-size: 0.88em;
    padding: 0.1em 0.35em;
    background: var(--bg-mist);
    border: 1px solid var(--border-hairline);
  }

  .nx-ref-box {
    margin-block: 2rem;
    padding-top: 1.75rem;
    border-top: 1px solid var(--border-hairline-strong);
  }

  .nx-related-grid {
    margin-top: 1rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 0.65rem;
  }

  .nx-related-card {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
    padding: 0.7rem 0.9rem;
    background: var(--bg-glacier);
    border: 1px solid var(--border-hairline-strong);
    font-size: 0.86rem;
    font-weight: 600;
    text-decoration: none;
    color: var(--ink-carbon);
  }

  .nx-related-card:hover {
    border-color: var(--accent-burgundy);
    color: var(--accent-burgundy);
  }
</style>
