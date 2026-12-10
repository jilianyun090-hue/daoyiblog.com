<script lang="ts">
  import { FAQ_ITEMS, type FaqItem } from '$lib/data/faqs';

  interface Props {
    routeFilter?: string;
    clusterIds?: string[];
    title?: string;
    eyebrow?: string;
  }

  let {
    routeFilter,
    clusterIds,
    title = '关联常见问题聚类解答',
    eyebrow = 'FAQ CLUSTERS'
  }: Props = $props();

  const items = $derived.by(() => {
    let list = FAQ_ITEMS;
    if (routeFilter) {
      list = list.filter((item) => item.targetRoute === routeFilter);
    }
    if (clusterIds && clusterIds.length > 0) {
      list = list.filter((item) => clusterIds.includes(item.clusterId));
    }
    return list;
  });

  // 按锚点聚合，保留主导题及同义变体题，既全覆盖189题又不制造垃圾重复段落
  interface AnchorGroup {
    anchorId: string;
    lead: FaqItem;
    variants: FaqItem[];
  }

  const anchorGroups: AnchorGroup[] = $derived.by(() => {
    const map = new Map<string, FaqItem[]>();
    for (const item of items) {
      const arr = map.get(item.anchorId) ?? [];
      arr.push(item);
      map.set(item.anchorId, arr);
    }
    const groups: AnchorGroup[] = [];
    for (const [anchorId, groupItems] of map.entries()) {
      const lead = groupItems.find((i) => i.isClusterLead) ?? groupItems[0];
      const variants = groupItems.filter((i) => i.id !== lead.id);
      groups.push({ anchorId, lead, variants });
    }
    return groups;
  });
</script>

{#if anchorGroups.length > 0}
  <section class="nx-faq-section" aria-label={title}>
    <div class="nx-faq-header">
      <div>
        <p class="nx-eyebrow">{eyebrow}</p>
        <h2 class="nx-h2">{title}</h2>
      </div>
      <span class="nx-badge nx-mono">共映射 {items.length} 问 · {anchorGroups.length} 个主题锚点</span>
    </div>

    <div class="nx-faq-list">
      {#each anchorGroups as grp (grp.anchorId)}
        <article id={grp.anchorId} class="nx-faq-card">
          <div class="nx-faq-top">
            <span class="nx-mono nx-faq-id">Q#{grp.lead.id}</span>
            <span class="nx-badge">{grp.lead.clusterName}</span>
          </div>
          <h3 class="nx-h3">{grp.lead.question}</h3>
          <p class="nx-faq-answer">{grp.lead.directAnswer}</p>

          {#if grp.variants.length > 0}
            <div class="nx-faq-variants">
              <span class="nx-variants-label">同类相关检索问法（已聚合并入本解答）：</span>
              <ul>
                {#each grp.variants as v}
                  <li>
                    <span class="nx-mono">#{v.id}</span>
                    {v.question}
                  </li>
                {/each}
              </ul>
            </div>
          {/if}
        </article>
      {/each}
    </div>
  </section>
{/if}

<style>
  .nx-faq-section {
    margin-top: 3rem;
    padding-top: 2.5rem;
    border-top: 1px solid var(--border-hairline-strong);
  }

  .nx-faq-header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  .nx-faq-list {
    display: grid;
    gap: 1rem;
  }

  .nx-faq-card {
    background: var(--bg-surface);
    border: 1px solid var(--border-hairline-strong);
    padding: 1.25rem 1.5rem;
    scroll-margin-top: 6rem;
  }

  .nx-faq-card:target {
    border-color: var(--accent-burgundy);
    box-shadow: 0 0 0 2px var(--accent-burgundy-soft);
  }

  .nx-faq-top {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-bottom: 0.5rem;
  }

  .nx-faq-id {
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--accent-burgundy);
  }

  .nx-faq-answer {
    margin: 0.65rem 0 0;
    color: var(--ink-secondary);
    max-width: var(--prose-max);
  }

  .nx-faq-variants {
    margin-top: 0.9rem;
    padding-top: 0.75rem;
    border-top: 1px dashed var(--border-hairline-strong);
    font-size: 0.85rem;
  }

  .nx-variants-label {
    font-weight: 600;
    color: var(--ink-muted);
    display: block;
    margin-bottom: 0.35rem;
  }

  .nx-faq-variants ul {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem 1.1rem;
    color: var(--ink-secondary);
  }

  .nx-faq-variants .nx-mono {
    color: var(--ink-muted);
    font-size: 0.75rem;
    margin-right: 0.2rem;
  }
</style>
