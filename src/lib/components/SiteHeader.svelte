<script lang="ts">
  import { page } from '$app/stores';
  import { compareStore } from '$lib/stores/compare.svelte';

  interface NavLink {
    label: string;
    href: string;
  }

  interface NavRowGroup {
    code: string;
    title: string;
    items: NavLink[];
  }

  // 主行：高频核心直达入口
  const primaryLinks: NavLink[] = [
    { label: '首页', href: '/' },
    { label: '机场排行榜', href: '/top/' },
    { label: '全量目录', href: '/catalog/' },
    { label: '按需选购', href: '/choose/' },
    { label: '套餐对比', href: '/compare/' },
    { label: '优惠码', href: '/deals/' },
    { label: '深度专栏', href: '/articles/' }
  ];

  // 次行：全部分类专题直显条（无需点击展开，全部直接展示）
  const secondaryGroups: NavRowGroup[] = [
    {
      code: '01',
      title: '测评与客户端',
      items: [
        { label: '深度实测档案', href: '/field-review/' },
        { label: '客户端推荐矩阵', href: '/software/' },
        { label: '订阅导入教程', href: '/answers/client-setup/' },
        { label: '问题解答中心', href: '/answers/' }
      ]
    },
    {
      code: '02',
      title: '线路与协议',
      items: [
        { label: '跨境线路架构', href: '/network/' },
        { label: '核心代理协议', href: '/network/protocols/' },
        { label: '出口 IP 与解锁', href: '/network/ip-types/' }
      ]
    },
    {
      code: '03',
      title: '数字世界与场景',
      items: [
        { label: 'AI 工具目录', href: '/world/ai/' },
        { label: '海外精选网站', href: '/world/sites/' },
        { label: '全球常用 APP', href: '/world/apps/' },
        { label: '流媒体解锁', href: '/choose/streaming/' },
        { label: '跨境办公外贸', href: '/choose/work/' },
        { label: '开发者效率工具', href: '/world/tools/' }
      ]
    }
  ];

  let scrolled = $state(false);
  const currentPath = $derived($page.url.pathname);

  function isLinkActive(href: string, path: string): boolean {
    if (href === '/') return path === '/';
    return path === href || path.startsWith(href);
  }

  $effect(() => {
    if (typeof window === 'undefined') return;
    const onScroll = () => {
      scrolled = window.scrollY > 36;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  });
</script>

<a href="#main-content" class="skip-link">跳至正文内容</a>

<header class={`nx-header ${scrolled ? 'is-compact' : ''}`}>
  <!-- 第一层：品牌铭牌 + 高频直达主导航 + 全站检索与对比 -->
  <div class="nx-header-top">
    <div class="nx-container nx-header-inner">
      <a href="/" class="nx-brand" aria-label="DAOYIBLOG 首页">
        <span class="nx-brand-mark" aria-hidden="true">
          <span class="nx-brand-dot"></span>
        </span>
        <span class="nx-brand-text">
          <strong>DAOYIBLOG</strong>
          <small class="nx-mono">2026.12 // 57-SITE INDEX</small>
        </span>
      </a>

      <nav class="nx-primary-nav" aria-label="核心主导航">
        <ul class="nx-primary-list">
          {#each primaryLinks as item}
            {@const active = isLinkActive(item.href, currentPath)}
            <li>
              <a
                href={item.href}
                class={`nx-primary-link ${active ? 'is-active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </a>
            </li>
          {/each}
        </ul>
      </nav>

      <div class="nx-header-actions">
        <a
          href="/search/"
          class="nx-action-link"
          aria-current={currentPath.startsWith('/search') ? 'page' : undefined}
        >
          <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
            <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" stroke-width="1.6" />
            <path d="M13.5 13.5L17.5 17.5" stroke="currentColor" stroke-width="1.6" />
          </svg>
          <span class="nx-action-label">全站搜索</span>
        </a>

        <button
          type="button"
          class="nx-compare-pill"
          onclick={() => compareStore.openDrawer()}
          aria-label={`打开套餐对比抽屉，当前已选 ${compareStore.slugs.length} 家`}
        >
          <span class="nx-mono">对比</span>
          <span class="nx-compare-count nx-mono">{compareStore.slugs.length}/4</span>
        </button>
      </div>
    </div>
  </div>

  <!-- 第二层：全部分类专题直显条（无需点击展开，全站通道一览直达） -->
  <nav class="nx-subnav-bar" aria-label="全部分类专题导航">
    <div class="nx-container nx-subnav-inner">
      {#each secondaryGroups as group}
        <div class="nx-subnav-group">
          <span class="nx-subnav-tag nx-mono" aria-hidden="true">{group.code} {group.title}</span>
          <ul class="nx-subnav-list">
            {#each group.items as item}
              {@const active = isLinkActive(item.href, currentPath)}
              <li>
                <a
                  href={item.href}
                  class={`nx-subnav-link ${active ? 'is-active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </a>
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </nav>
</header>

<style>
  .nx-header {
    position: sticky;
    inset-block-start: 0;
    z-index: 900;
    background: rgba(244, 245, 247, 0.96);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--border-titanium);
    transition: box-shadow var(--dur-base) var(--ease-mechanical);
  }

  .nx-header.is-compact {
    box-shadow: 0 8px 24px -16px rgba(36, 39, 45, 0.25);
  }

  .nx-header-top {
    border-bottom: 1px solid var(--border-hairline);
  }

  .nx-header-inner {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem 1.25rem;
    padding-block: 0.65rem;
    transition: padding-block var(--dur-base) var(--ease-mechanical);
  }

  .nx-header.is-compact .nx-header-inner {
    padding-block: 0.45rem;
  }

  .nx-brand {
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
    text-decoration: none;
    flex-shrink: 0;
  }

  .nx-brand-mark {
    width: 28px;
    height: 28px;
    background: var(--bg-chassis);
    border: 1px solid var(--ink-carbon);
    display: grid;
    place-items: center;
  }

  .nx-brand-dot {
    width: 9px;
    height: 9px;
    background: var(--accent-burgundy);
  }

  .nx-brand-text {
    display: flex;
    flex-direction: column;
    line-height: 1.1;
  }

  .nx-brand-text strong {
    font-size: 0.92rem;
    letter-spacing: 0.06em;
    font-weight: 800;
  }

  .nx-brand-text small {
    font-size: 0.62rem;
    color: var(--ink-muted);
    letter-spacing: 0.08em;
  }

  /* 核心主导航直显区 */
  .nx-primary-nav {
    flex: 1 1 auto;
    min-width: 0;
  }

  .nx-primary-list {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0.25rem 0.35rem;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .nx-primary-link {
    display: inline-flex;
    align-items: center;
    min-block-size: 36px;
    padding: 0.28rem 0.7rem;
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--ink-secondary);
    text-decoration: none;
    border-bottom: 2px solid transparent;
    transition:
      color var(--dur-fast) var(--ease-snappy),
      border-color var(--dur-fast) var(--ease-snappy),
      background-color var(--dur-fast);
    white-space: nowrap;
  }

  .nx-primary-link:hover {
    color: var(--ink-carbon);
    background: rgba(255, 255, 255, 0.7);
  }

  .nx-primary-link.is-active {
    color: var(--accent-burgundy);
    border-bottom-color: var(--accent-burgundy);
    background: var(--bg-surface);
  }

  /* 顶部右侧操作区 */
  .nx-header-actions {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex-shrink: 0;
  }

  .nx-action-link,
  .nx-compare-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-block-size: 34px;
    padding: 0.25rem 0.65rem;
    border: 1px solid var(--border-hairline-strong);
    background: var(--bg-surface);
    color: var(--ink-carbon);
    font-size: 0.82rem;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    white-space: nowrap;
    transition: background-color var(--dur-fast), border-color var(--dur-fast);
  }

  .nx-action-link:hover,
  .nx-compare-pill:hover {
    border-color: var(--ink-carbon);
    background: var(--bg-mist);
  }

  .nx-compare-count {
    padding: 0.08rem 0.35rem;
    background: var(--accent-burgundy);
    color: var(--ink-on-dark);
    font-size: 0.72rem;
  }

  /* 第二层：全部专题直显横带 */
  .nx-subnav-bar {
    background: var(--bg-surface);
    padding-block: 0.42rem;
  }

  .nx-subnav-inner {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.45rem 1.25rem;
  }

  .nx-subnav-group {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.35rem 0.5rem;
  }

  .nx-subnav-tag {
    font-size: 0.68rem;
    font-weight: 700;
    color: var(--accent-burgundy);
    background: var(--accent-burgundy-soft);
    border: 1px solid var(--accent-burgundy-border);
    padding: 0.1rem 0.4rem;
    white-space: nowrap;
  }

  .nx-subnav-list {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.25rem 0.65rem;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .nx-subnav-link {
    display: inline-block;
    font-size: 0.8rem;
    font-weight: 500;
    color: var(--ink-secondary);
    text-decoration: none;
    padding-block: 0.15rem;
    border-bottom: 1px solid transparent;
    white-space: nowrap;
    transition: color var(--dur-fast), border-color var(--dur-fast);
  }

  .nx-subnav-link:hover {
    color: var(--ink-carbon);
    border-bottom-color: var(--ink-muted);
  }

  .nx-subnav-link.is-active {
    color: var(--accent-burgundy);
    font-weight: 700;
    border-bottom-color: var(--accent-burgundy);
  }

  @media (max-width: 960px) {
    .nx-primary-nav {
      order: 3;
      flex-basis: 100%;
    }
    .nx-primary-list {
      justify-content: flex-start;
    }
  }

  @media (max-width: 520px) {
    .nx-header {
      position: static;
    }
    .nx-header-inner {
      gap: 0.45rem;
      padding-block: 0.5rem;
    }
    .nx-brand-mark {
      width: 24px;
      height: 24px;
    }
    .nx-brand-dot {
      width: 8px;
      height: 8px;
    }
    .nx-brand-text small {
      display: none;
    }
    .nx-brand-text strong {
      font-size: 0.8rem;
    }
    .nx-action-link,
    .nx-compare-pill {
      padding: 0.2rem 0.48rem;
      font-size: 0.74rem;
      min-block-size: 32px;
    }
    .nx-primary-link {
      min-block-size: 30px;
      padding: 0.2rem 0.45rem;
      font-size: 0.8rem;
    }
    .nx-subnav-bar {
      padding-block: 0.4rem;
    }
    .nx-subnav-inner {
      gap: 0.4rem;
    }
    .nx-subnav-tag {
      font-size: 0.64rem;
    }
    .nx-subnav-list {
      gap: 0.2rem 0.5rem;
    }
    .nx-subnav-link {
      font-size: 0.74rem;
    }
  }
</style>
