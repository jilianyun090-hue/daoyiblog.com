<script lang="ts">
  import { page } from '$app/stores';
  import { compareStore } from '$lib/stores/compare.svelte';

  interface NavItem {
    label: string;
    href: string;
    note: string;
  }

  interface NavGroup {
    id: 'discover' | 'tech' | 'world';
    code: string;
    label: string;
    summary: string;
    items: NavItem[];
  }

  const navGroups: NavGroup[] = [
    {
      id: 'discover',
      code: '01',
      label: '发现好机场',
      summary: '固定推荐席位披露、真实套餐台账、排除式选购与横评工具',
      items: [
        { label: '机场排行榜', href: '/top/', note: '前八席位与客观价格矩阵' },
        { label: '全量品牌目录', href: '/catalog/', note: '57 条建档记录与风险归档' },
        { label: '深度实测档案', href: '/field-review/', note: '测试边界、样本约束与资料介绍' },
        { label: '按需场景选购', href: '/choose/', note: '预算、AI、流媒体、家庭与办公' },
        { label: '多维套餐比较', href: '/compare/', note: '实际支付额与单位 GB 成本对照' },
        { label: '优惠码与试用', href: '/deals/', note: '原样优惠码与试用条件核查' }
      ]
    },
    {
      id: 'tech',
      code: '02',
      label: '掌握网络技术',
      summary: '客户端安全边界、跨境传输架构、代理协议及 189 问诊断手册',
      items: [
        { label: '客户端推荐矩阵', href: '/software/', note: 'Clash Verge / Mihomo / Shadowrocket 等' },
        { label: '跨境线路架构', href: '/network/', note: 'IPLC / IEPL / BGP 中转与直连剖析' },
        { label: '核心代理协议', href: '/network/protocols/', note: 'VLESS / Trojan / SS / Hysteria2 语义' },
        { label: '出口 IP 与解锁', href: '/network/ip-types/', note: '原生 IP、家宽 IP 与风控判定差异' },
        { label: '订阅导入教程', href: '/answers/client-setup/', note: '客户端配置、覆写与防泄密提醒' },
        { label: '问题解答中心', href: '/answers/', note: '全量 189 题结构化去重解答' }
      ]
    },
    {
      id: 'world',
      code: '03',
      label: '探索数字世界',
      summary: '海外 AI 工具、国际网站、跨平台应用与开发者工具合规目录',
      items: [
        { label: 'AI 工具生态目录', href: '/world/ai/', note: '助手、搜索、编程、图像、语音、研究' },
        { label: '海外精选网站', href: '/world/sites/', note: '文献档案、新闻媒体与国际教育' },
        { label: '全球移动与桌面 APP', href: '/world/apps/', note: '平台授权、区服政策与账号安全' },
        { label: '海外影音与解锁', href: '/choose/streaming/', note: 'Netflix / Disney+ / TikTok 解锁边界' },
        { label: '跨境办公与外贸', href: '/choose/work/', note: '跨国会议、团队隔离与稳定优先' },
        { label: '开发者效率工具', href: '/world/tools/', note: '代码托管、双因素认证与校验规范' }
      ]
    }
  ];

  let activeGroupId = $state<NavGroup['id'] | null>(null);
  let openedByHover = $state(false);
  let scrolled = $state(false);
  let mobileDialog = $state<HTMLDialogElement | null>(null);
  let mobileMenuOpen = $state(false);
  let railTrackEl = $state<HTMLDivElement | null>(null);
  let triggerEls = $state<Record<string, HTMLButtonElement | null>>({});

  let railStyle = $state('transform: translateX(0px); width: 0px; opacity: 0;');

  const currentPath = $derived($page.url.pathname);

  function getRouteGroupId(path: string): NavGroup['id'] {
    if (
      path.startsWith('/software') ||
      path.startsWith('/network') ||
      path.startsWith('/answers')
    ) {
      return 'tech';
    }
    if (
      path.startsWith('/world') ||
      path.startsWith('/choose/streaming') ||
      path.startsWith('/choose/work')
    ) {
      return 'world';
    }
    return 'discover';
  }

  const routeGroupId = $derived(getRouteGroupId(currentPath));
  const highlightedGroupId = $derived(activeGroupId ?? routeGroupId);
  const activeGroup = $derived(navGroups.find((g) => g.id === activeGroupId) ?? null);

  function updateRail(id: NavGroup['id']) {
    const btn = triggerEls[id];
    const track = railTrackEl;
    if (!btn || !track) return;
    const trackRect = track.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const x = btnRect.left - trackRect.left;
    railStyle = `transform: translateX(${x.toFixed(1)}px); width: ${btnRect.width.toFixed(1)}px; opacity: 1;`;
  }

  $effect(() => {
    const id = highlightedGroupId;
    if (typeof window === 'undefined') return;
    const raf = requestAnimationFrame(() => updateRail(id));
    return () => cancelAnimationFrame(raf);
  });

  $effect(() => {
    if (typeof window === 'undefined') return;
    const onScroll = () => {
      scrolled = window.scrollY > 36;
    };
    const onResize = () => {
      updateRail(highlightedGroupId);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  });

  function openGroup(id: NavGroup['id']) {
    activeGroupId = id;
    openedByHover = true;
    updateRail(id);
  }

  function toggleGroup(id: NavGroup['id']) {
    if (activeGroupId === id && openedByHover) {
      openedByHover = false;
      updateRail(id);
      return;
    }
    openedByHover = false;
    activeGroupId = activeGroupId === id ? null : id;
    updateRail(id);
  }

  function closeMenu() {
    activeGroupId = null;
    openedByHover = false;
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && activeGroupId !== null) {
      event.preventDefault();
      const targetId = activeGroupId;
      activeGroupId = null;
      triggerEls[targetId]?.focus();
    }
  }

  function openMobileDrawer() {
    if (!mobileDialog) return;
    mobileMenuOpen = true;
    mobileDialog.showModal();
  }

  function closeMobileDrawer() {
    if (!mobileDialog) return;
    mobileMenuOpen = false;
    mobileDialog.close();
  }

  function handleDialogBackdropClick(event: MouseEvent) {
    if (event.target === mobileDialog) {
      closeMobileDrawer();
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<a href="#main-content" class="skip-link">跳至正文内容</a>

<header class={`nx-header ${scrolled ? 'is-compact' : ''} ${activeGroupId ? 'is-menu-open' : ''}`}>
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

    <!-- 机械滑轨式三组主导航（桌面端） -->
    <nav class="nx-desktop-nav" aria-label="主导航">
      <div class="nx-rail-wrapper" bind:this={railTrackEl}>
        <ul class="nx-nav-list">
          {#each navGroups as group}
            <li>
              <button
                type="button"
                bind:this={triggerEls[group.id]}
                class={`nx-nav-trigger ${activeGroupId === group.id ? 'is-active' : ''} ${routeGroupId === group.id ? 'is-route' : ''}`}
                aria-expanded={activeGroupId === group.id}
                aria-controls={`nav-panel-${group.id}`}
                onmouseenter={() => openGroup(group.id)}
                onclick={() => toggleGroup(group.id)}
              >
                <span class="nx-mono nx-nav-code">{group.code}</span>
                <span>{group.label}</span>
                <svg class="nx-chevron" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                  <path d="M2.5 4.25L6 7.75L9.5 4.25" fill="none" stroke="currentColor" stroke-width="1.5" />
                </svg>
              </button>
            </li>
          {/each}
        </ul>
        <div class="nx-mechanical-track" aria-hidden="true">
          <div class="nx-mechanical-slider" style={railStyle}></div>
        </div>
      </div>
    </nav>

    <!-- 顶部工具操作区 -->
    <div class="nx-header-actions">
      <a href="/search/" class="nx-action-link" aria-current={currentPath.startsWith('/search') ? 'page' : undefined}>
        <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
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

      <button
        type="button"
        class="nx-mobile-trigger"
        aria-label="打开导航菜单"
        aria-expanded={mobileMenuOpen}
        aria-controls="mobile-nav-drawer"
        onclick={openMobileDrawer}
      >
        <span class="nx-hamburger" aria-hidden="true">
          <span></span><span></span>
        </span>
        <span>菜单</span>
      </button>
    </div>
  </div>

  <!-- 桌面端全宽菜单遮罩揭幕面板 -->
  {#if activeGroup}
    <div
      class="nx-mega-backdrop"
      role="presentation"
      onclick={closeMenu}
    ></div>
    <div
      id={`nav-panel-${activeGroup.id}`}
      class="nx-mega-panel"
      role="region"
      aria-label={`${activeGroup.label} 子导航`}
      onmouseleave={closeMenu}
    >
      <div class="nx-container nx-mega-grid">
        <div class="nx-mega-intro">
          <p class="nx-eyebrow">SECTION {activeGroup.code}</p>
          <h2 class="nx-h3">{activeGroup.label}</h2>
          <p>{activeGroup.summary}</p>
          <button type="button" class="nx-close-panel" onclick={closeMenu}>收起面板 [ESC]</button>
        </div>

        <ul class="nx-mega-links">
          {#each activeGroup.items as item, idx}
            <li style={`--item-delay: ${idx * 35}ms;`}>
              <a
                href={item.href}
                class="nx-mega-link"
                aria-current={currentPath === item.href ? 'page' : undefined}
                onclick={closeMenu}
              >
                <span class="nx-mega-link-title">
                  <span>{item.label}</span>
                  <span class="nx-mono nx-arrow-icon" aria-hidden="true">→</span>
                </span>
                <small>{item.note}</small>
              </a>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  {/if}
</header>

<!-- 移动端原生 <dialog> 抽屉 -->
<dialog
  id="mobile-nav-drawer"
  class="nx-drawer"
  bind:this={mobileDialog}
  aria-label="移动端主导航抽屉"
  onclick={handleDialogBackdropClick}
  onclose={() => (mobileMenuOpen = false)}
>
  <div class="nx-drawer-sheet">
    <div class="nx-drawer-head">
      <span class="nx-mono">NEXUS GUIDE // 导航</span>
      <button type="button" class="nx-drawer-close" onclick={closeMobileDrawer} aria-label="关闭导航抽屉">
        关闭 ×
      </button>
    </div>

    <div class="nx-drawer-body">
      <div class="nx-drawer-quick">
        <a href="/search/" class="nx-btn" onclick={closeMobileDrawer}>全站检索</a>
        <button
          type="button"
          class="nx-btn nx-btn--primary"
          onclick={() => {
            closeMobileDrawer();
            compareStore.openDrawer();
          }}
        >
          对比抽屉 ({compareStore.slugs.length}/4)
        </button>
      </div>

      {#each navGroups as group}
        <section class="nx-drawer-group">
          <h2 class="nx-drawer-group-title">
            <span class="nx-mono">{group.code}</span>
            {group.label}
          </h2>
          <ul>
            {#each group.items as item}
              <li>
                <a
                  href={item.href}
                  aria-current={currentPath === item.href ? 'page' : undefined}
                  onclick={closeMobileDrawer}
                >
                  <span>{item.label}</span>
                  <small>{item.note}</small>
                </a>
              </li>
            {/each}
          </ul>
        </section>
      {/each}

      <div class="nx-drawer-meta">
        <a href="/standards/" onclick={closeMobileDrawer}>评测方法与核验标准</a>
        <a href="/disclosure/" onclick={closeMobileDrawer}>联盟佣金披露</a>
        <a href="/corrections/" onclick={closeMobileDrawer}>数据纠错机制</a>
      </div>
    </div>
  </div>
</dialog>

<style>
  .nx-header {
    position: sticky;
    inset-block-start: 0;
    z-index: 900;
    background: rgba(244, 245, 247, 0.94);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--border-hairline);
    transition: border-color var(--dur-base) var(--ease-mechanical);
  }

  .nx-header.is-compact {
    border-bottom-color: var(--border-titanium);
    box-shadow: 0 6px 24px -14px rgba(36, 39, 45, 0.22);
  }

  .nx-header-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    block-size: var(--header-height-expanded);
    transition: block-size var(--dur-base) var(--ease-mechanical);
  }

  .nx-header.is-compact .nx-header-inner {
    block-size: var(--header-height-compact);
  }

  .nx-brand {
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    text-decoration: none;
    flex-shrink: 0;
  }

  .nx-brand-mark {
    width: 30px;
    height: 30px;
    background: var(--bg-chassis);
    border: 1px solid var(--ink-carbon);
    display: grid;
    place-items: center;
    position: relative;
  }

  .nx-brand-dot {
    width: 10px;
    height: 10px;
    background: var(--accent-burgundy);
  }

  .nx-brand-text {
    display: flex;
    flex-direction: column;
    line-height: 1.1;
  }

  .nx-brand-text strong {
    font-size: 0.95rem;
    letter-spacing: 0.06em;
    font-weight: 800;
  }

  .nx-brand-text small {
    font-size: 0.65rem;
    color: var(--ink-muted);
    letter-spacing: 0.08em;
  }

  /* 机械滑轨式导航 */
  .nx-desktop-nav {
    display: flex;
    align-items: stretch;
    height: 100%;
  }

  .nx-rail-wrapper {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    height: 100%;
  }

  .nx-nav-list {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .nx-nav-trigger {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.5rem 0.9rem;
    min-block-size: 40px;
    background: transparent;
    border: 0;
    cursor: pointer;
    font-size: 0.9375rem;
    font-weight: 600;
    color: var(--ink-secondary);
    transition: color var(--dur-fast) var(--ease-snappy);
  }

  .nx-nav-code {
    font-size: 0.72rem;
    color: var(--ink-muted);
  }

  .nx-nav-trigger:hover,
  .nx-nav-trigger.is-active,
  .nx-nav-trigger.is-route {
    color: var(--ink-carbon);
  }

  .nx-nav-trigger.is-active .nx-nav-code,
  .nx-nav-trigger.is-route .nx-nav-code {
    color: var(--accent-burgundy);
  }

  .nx-chevron {
    transition: transform var(--dur-fast) var(--ease-mechanical);
  }

  .nx-nav-trigger.is-active .nx-chevron {
    transform: rotate(180deg);
  }

  .nx-mechanical-track {
    position: absolute;
    inset-inline: 0;
    inset-block-end: 0;
    height: 3px;
    background: var(--border-hairline);
    pointer-events: none;
  }

  .nx-mechanical-slider {
    height: 100%;
    background: var(--accent-burgundy);
    transition:
      transform var(--dur-base) var(--ease-mechanical),
      width var(--dur-base) var(--ease-mechanical),
      opacity var(--dur-fast);
  }

  /* 顶部右侧操作区 */
  .nx-header-actions {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    flex-shrink: 0;
  }

  .nx-action-link,
  .nx-compare-pill,
  .nx-mobile-trigger {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    min-block-size: 38px;
    padding: 0.35rem 0.75rem;
    border: 1px solid var(--border-hairline-strong);
    background: var(--bg-surface);
    color: var(--ink-carbon);
    font-size: 0.85rem;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    transition: background-color var(--dur-fast), border-color var(--dur-fast);
  }

  .nx-action-link:hover,
  .nx-compare-pill:hover {
    border-color: var(--ink-carbon);
    background: var(--bg-mist);
  }

  .nx-compare-count {
    padding: 0.1rem 0.35rem;
    background: var(--accent-burgundy);
    color: var(--ink-on-dark);
    font-size: 0.75rem;
  }

  .nx-mobile-trigger {
    display: none;
    background: var(--bg-chassis);
    border-color: var(--bg-chassis);
    color: var(--ink-on-dark);
  }

  .nx-hamburger {
    display: grid;
    gap: 4px;
    width: 14px;
  }

  .nx-hamburger span {
    display: block;
    height: 1.5px;
    background: currentColor;
  }

  /* 菜单遮罩揭幕 */
  .nx-mega-backdrop {
    position: fixed;
    inset-inline: 0;
    inset-block-start: 100%;
    height: 100dvh;
    background: rgba(36, 39, 45, 0.35);
    backdrop-filter: blur(3px);
    z-index: 890;
  }

  .nx-mega-panel {
    position: absolute;
    inset-inline: 0;
    inset-block-start: 100%;
    background: var(--bg-surface);
    border-top: 1px solid var(--border-titanium);
    border-bottom: 2px solid var(--accent-burgundy);
    box-shadow: var(--shadow-panel);
    z-index: 910;
    padding-block: 2rem;
    animation: nx-panel-drop var(--dur-base) var(--ease-mechanical) both;
  }

  @keyframes nx-panel-drop {
    from {
      opacity: 0;
      clip-path: inset(0 0 100% 0);
    }
    to {
      opacity: 1;
      clip-path: inset(0 0 0% 0);
    }
  }

  .nx-mega-grid {
    display: grid;
    grid-template-columns: 280px 1fr;
    gap: 2.5rem;
    align-items: start;
  }

  .nx-mega-intro p {
    font-size: 0.9rem;
    color: var(--ink-secondary);
    margin: 0.6rem 0 1.25rem;
  }

  .nx-close-panel {
    border: 1px solid var(--border-hairline-strong);
    background: var(--bg-glacier);
    padding: 0.4rem 0.75rem;
    font-size: 0.75rem;
    font-family: var(--font-mono);
    cursor: pointer;
  }

  .nx-mega-links {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.75rem;
  }

  .nx-mega-links li {
    animation: nx-line-up var(--dur-base) var(--ease-mechanical) both;
    animation-delay: var(--item-delay, 0ms);
  }

  .nx-mega-link {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding: 0.95rem 1.1rem;
    border: 1px solid var(--border-hairline);
    background: var(--bg-glacier);
    text-decoration: none;
    transition: border-color var(--dur-fast), background-color var(--dur-fast);
  }

  .nx-mega-link:hover,
  .nx-mega-link[aria-current='page'] {
    border-color: var(--accent-burgundy);
    background: var(--bg-surface);
  }

  .nx-mega-link-title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: 700;
    font-size: 0.95rem;
  }

  .nx-arrow-icon {
    color: var(--accent-burgundy);
  }

  .nx-mega-link small {
    font-size: 0.8rem;
    color: var(--ink-muted);
  }

  /* 移动端 <dialog> 抽屉 */
  .nx-drawer {
    inset: 0;
    margin: 0 0 0 auto;
    padding: 0;
    border: 0;
    max-width: min(360px, 92dvw);
    width: 100%;
    max-height: 100dvh;
    height: 100dvh;
    background: var(--bg-glacier);
    color: var(--ink-carbon);
    border-left: 2px solid var(--accent-burgundy);
  }

  .nx-drawer::backdrop {
    background: rgba(36, 39, 45, 0.55);
  }

  .nx-drawer-sheet {
    display: grid;
    grid-template-rows: auto 1fr;
    height: 100%;
  }

  .nx-drawer-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 1.25rem;
    background: var(--bg-chassis);
    color: var(--ink-on-dark);
  }

  .nx-drawer-close {
    background: transparent;
    border: 1px solid rgba(255, 255, 255, 0.28);
    color: var(--ink-on-dark);
    min-block-size: 36px;
    padding: 0.25rem 0.75rem;
    cursor: pointer;
  }

  .nx-drawer-body {
    overflow-y: auto;
    padding: 1.25rem;
    display: grid;
    gap: 1.5rem;
  }

  .nx-drawer-quick {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.625rem;
  }

  .nx-drawer-group-title {
    font-size: 0.9rem;
    font-weight: 700;
    margin: 0 0 0.6rem;
    padding-bottom: 0.4rem;
    border-bottom: 1px solid var(--border-titanium);
    display: flex;
    gap: 0.5rem;
    color: var(--accent-burgundy);
  }

  .nx-drawer-group ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.4rem;
  }

  .nx-drawer-group a {
    display: flex;
    flex-direction: column;
    padding: 0.55rem 0.75rem;
    background: var(--bg-surface);
    border: 1px solid var(--border-hairline);
    text-decoration: none;
    font-weight: 600;
    font-size: 0.9rem;
  }

  .nx-drawer-group small {
    font-weight: 400;
    font-size: 0.75rem;
    color: var(--ink-muted);
  }

  .nx-drawer-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    padding-top: 1rem;
    border-top: 1px solid var(--border-hairline);
    font-size: 0.82rem;
  }

  @media (max-width: 960px) {
    .nx-desktop-nav {
      display: none;
    }
    .nx-mobile-trigger {
      display: inline-flex;
    }
  }

  @media (max-width: 520px) {
    .nx-header-inner {
      gap: 0.4rem;
    }
    .nx-brand {
      gap: 0.45rem;
    }
    .nx-brand-mark {
      width: 24px;
      height: 24px;
    }
    .nx-brand-dot {
      width: 8px;
      height: 8px;
    }
    .nx-action-link {
      display: none;
    }
    .nx-brand-text small {
      display: none;
    }
    .nx-brand-text strong {
      font-size: 0.78rem;
      letter-spacing: 0.03em;
    }
    .nx-header-actions {
      gap: 0.35rem;
    }
    .nx-compare-pill,
    .nx-mobile-trigger {
      padding: 0.2rem 0.5rem;
      font-size: 0.75rem;
      min-block-size: 34px;
      gap: 0.3rem;
    }
  }
</style>
