<script lang="ts">
  interface Props {
    lines: string[];
    tag?: 'h1' | 'h2' | 'p' | 'div';
    className?: string;
    stepDelayMs?: number;
  }

  let { lines, tag = 'div', className = '', stepDelayMs = 75 }: Props = $props();
</script>

<svelte:element this={tag} class={`nx-reveal-block ${className}`}>
  {#each lines as line, idx}
    <span class="nx-reveal-line" style={`--reveal-delay: ${idx * stepDelayMs}ms;`}>{line}</span>
  {/each}
</svelte:element>

<style>
  .nx-reveal-block {
    overflow: hidden;
  }
</style>
