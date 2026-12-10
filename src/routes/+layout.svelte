<script lang="ts">
  import type { Snippet } from 'svelte';
  import { onNavigate } from '$app/navigation';
  import '$lib/styles/global.css';
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import SiteFooter from '$lib/components/SiteFooter.svelte';
  import CompareDrawer from '$lib/components/CompareDrawer.svelte';

  interface Props {
    children: Snippet;
  }

  let { children }: Props = $props();

  onNavigate((navigation) => {
    if (typeof document === 'undefined' || !('startViewTransition' in document)) {
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    return new Promise((resolve) => {
      (document as Document & { startViewTransition: (cb: () => Promise<void>) => void }).startViewTransition(
        async () => {
          resolve();
          await navigation.complete;
        }
      );
    });
  });
</script>

<SiteHeader />

<main id="main-content" tabindex="-1">
  {@render children()}
</main>

<SiteFooter />
<CompareDrawer />
