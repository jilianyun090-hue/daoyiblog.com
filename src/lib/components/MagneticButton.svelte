<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    href?: string;
    variant?: 'default' | 'primary' | 'dark';
    target?: string;
    rel?: string;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    ariaLabel?: string;
    onclick?: (e: MouseEvent) => void;
    children: Snippet;
  }

  let {
    href,
    variant = 'default',
    target,
    rel,
    type = 'button',
    disabled = false,
    ariaLabel,
    onclick,
    children
  }: Props = $props();

  let offsetX = $state(0);
  let offsetY = $state(0);
  let active = $state(false);

  function canUseMagnetic(): boolean {
    if (typeof window === 'undefined') return false;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return finePointer && !reduced && !disabled;
  }

  function handlePointerMove(event: PointerEvent) {
    if (!canUseMagnetic()) return;
    const el = event.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    offsetX = Math.max(-6, Math.min(6, relX * 12));
    offsetY = Math.max(-4, Math.min(4, relY * 8));
    active = true;
  }

  function handlePointerLeave() {
    offsetX = 0;
    offsetY = 0;
    active = false;
  }

  const cls = $derived(
    `nx-btn nx-magnetic ${variant === 'primary' ? 'nx-btn--primary' : variant === 'dark' ? 'nx-btn--dark' : ''}`
  );
  const styleStr = $derived(
    active ? `transform: translate3d(${offsetX.toFixed(2)}px, ${offsetY.toFixed(2)}px, 0);` : ''
  );
</script>

{#if href}
  <a
    {href}
    class={cls}
    {target}
    {rel}
    aria-label={ariaLabel}
    aria-disabled={disabled ? 'true' : undefined}
    style={styleStr}
    onpointermove={handlePointerMove}
    onpointerleave={handlePointerLeave}
    {onclick}
  >
    {@render children()}
  </a>
{:else}
  <button
    {type}
    class={cls}
    {disabled}
    aria-label={ariaLabel}
    style={styleStr}
    onpointermove={handlePointerMove}
    onpointerleave={handlePointerLeave}
    {onclick}
  >
    {@render children()}
  </button>
{/if}

<style>
  .nx-magnetic {
    will-change: transform;
  }
</style>
