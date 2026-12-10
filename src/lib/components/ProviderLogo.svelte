<script lang="ts">
  import type { Provider } from '$lib/data/providers';

  interface Props {
    provider: Provider;
    size?: 'sm' | 'md' | 'lg';
  }

  let { provider, size = 'md' }: Props = $props();

  const shortMark = $derived(provider.logo.fallbackText || provider.name.slice(0, 2));
</script>

<!-- 根据规范：Logo 未完成人工授权核实前，不加载第三方不可信外链图床，使用工程级文字铭牌呈现 -->
<div
  class={`nx-logo-plate nx-logo-plate--${size} ${provider.riskArchive ? 'is-risk' : provider.isTop8 ? 'is-top8' : ''}`}
  aria-hidden="true"
>
  <span class="nx-logo-chars">{shortMark}</span>
  <span class="nx-logo-code nx-mono">
    {#if provider.riskArchive}
      RISK
    {:else if provider.top8Rank !== null}
      0{provider.top8Rank}
    {:else if provider.directoryOrder !== null}
      {String(provider.directoryOrder).padStart(2, '0')}
    {:else}
      --
    {/if}
  </span>
</div>

<style>
  .nx-logo-plate {
    display: inline-flex;
    flex-direction: column;
    justify-content: space-between;
    border: 1px solid var(--border-hairline-strong);
    background: var(--bg-glacier);
    color: var(--ink-carbon);
    flex-shrink: 0;
    position: relative;
  }

  .nx-logo-plate--sm {
    width: 44px;
    height: 44px;
    padding: 0.25rem;
  }

  .nx-logo-plate--md {
    width: 56px;
    height: 56px;
    padding: 0.35rem;
  }

  .nx-logo-plate--lg {
    width: 72px;
    height: 72px;
    padding: 0.5rem;
  }

  .nx-logo-plate.is-top8 {
    background: var(--bg-chassis);
    border-color: var(--ink-carbon);
    color: var(--ink-on-dark);
  }

  .nx-logo-plate.is-risk {
    background: var(--status-risk-bg);
    border-color: var(--status-risk);
    color: var(--status-risk);
  }

  .nx-logo-chars {
    font-weight: 800;
    font-size: 1rem;
    line-height: 1.1;
  }

  .nx-logo-plate--sm .nx-logo-chars {
    font-size: 0.85rem;
  }

  .nx-logo-plate--lg .nx-logo-chars {
    font-size: 1.25rem;
  }

  .nx-logo-code {
    font-size: 0.65rem;
    align-self: flex-end;
    color: var(--accent-rose-metal);
  }
</style>
