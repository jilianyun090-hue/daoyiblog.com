<script lang="ts">
  import type { BreadcrumbItem } from '$lib/seo/schema';

  interface Props {
    items: BreadcrumbItem[];
  }

  let { items }: Props = $props();
</script>

<nav class="nx-breadcrumb" aria-label="面包屑导航">
  <ol>
    {#each items as item, idx}
      <li>
        {#if idx < items.length - 1}
          <a href={item.path}>{item.name}</a>
          <span class="nx-sep nx-mono" aria-hidden="true">/</span>
        {:else}
          <span aria-current="page">{item.name}</span>
        {/if}
      </li>
    {/each}
  </ol>
</nav>

<style>
  .nx-breadcrumb {
    margin-bottom: 1.5rem;
    font-size: 0.85rem;
    color: var(--ink-muted);
  }

  .nx-breadcrumb ol {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.35rem;
  }

  .nx-breadcrumb a {
    text-decoration: none;
    color: var(--ink-secondary);
  }

  .nx-breadcrumb a:hover {
    color: var(--accent-burgundy);
    text-decoration: underline;
  }

  .nx-sep {
    color: var(--border-titanium);
    margin-left: 0.35rem;
  }

  .nx-breadcrumb [aria-current='page'] {
    color: var(--ink-carbon);
    font-weight: 600;
  }
</style>
