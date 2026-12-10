<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import RevealText from '$lib/components/RevealText.svelte';
  import MagneticButton from '$lib/components/MagneticButton.svelte';
  import ProviderLogo from '$lib/components/ProviderLogo.svelte';
  import ProviderCard from '$lib/components/ProviderCard.svelte';
  import HardExclusionSelector from '$lib/components/HardExclusionSelector.svelte';
  import LineDiagram from '$lib/components/LineDiagram.svelte';
  import {
    getMinMonthlyEquivalentCNY,
    getMinUnitPricePerGB,
    getNormalProviders,
    getRiskArchiveProviders,
    getTop8Providers
  } from '$lib/data/providers';
  import { CLIENT_GUIDES } from '$lib/data/clients';
  import { ARTICLES_PLAN } from '$lib/data/articles-plan';
  import { WORLD_RESOURCES } from '$lib/data/world';
  import { compareStore } from '$lib/stores/compare.svelte';
  import {
    buildFaqPageSchema,
    buildItemListSchema,
    buildOrganizationSchema,
    buildWebSiteSchema
  } from '$lib/seo/schema';

  const top8 = getTop8Providers();
  const top3 = top8.slice(0, 3);
  const allNormal = getNormalProviders();
  const directoryPreview = allNormal.slice(8, 16);
  const riskBrands = getRiskArchiveProviders();
  const pillarArticles = ARTICLES_PLAN.filter((a) => a.tier === 'phase1_core').slice(0, 6);
  const aiPreview = WORLD_RESOURCES.filter((r) => r.category === 'ai').slice(0, 4);

  let activePodiumIndex = $state(0);
  const activePodium = $derived(top3[activePodiumIndex] ?? top3[0]);

  const homeVisibleFaqs = [
    {
      question: '2026 年 12 月共收录多少家机场？哪些可进入正常推荐？',
      answer:
        '截至 2026 年 12 月 10 日，DAOYIBLOG 共建档 57 家机场与 VPN 代理服务：其中前 8 名为固定合作推荐席位，另有 37 家含完整套餐进入常规目录，10 家仅链接记录保留为待补充草稿，2 家风险异常品牌（奈云、隐云）独立归档禁止购买。'
    },
    {
      question: '机场推荐、梯子推荐和传统 VPN 有什么区别？',
      answer:
        '传统企业 VPN（如 WireGuard / IPsec）通常建立全设备加密隧道；中文语境下的机场与梯子则多指提供多地区代理节点订阅（Shadowsocks / Trojan / VLESS）配合开源分流客户端的服务。'
    },
    {
      question: '专线机场（IPLC / IEPL）适合所有人购买吗？',
      answer:
        '不一定。IPLC/IEPL 物理内网专线不经过公网国际出口拥塞队列，适合对晚高峰稳定度和低丢包要求较高的跨境办公或高频访问；低频备用或预算敏感用户可先评估 BGP 中转月付或一次性不限时流量包。'
    },
    {
      question: '固定前八推荐席位会影响客观价格排行榜吗？',
      answer:
        '不会。本站首页展台与前八席位明确披露商业合作关系；而排行榜中的「客观价目排序表」仅按实际月均折算与最低单位流量成本（¥/GB）计算，完全不受佣金左右。'
    }
  ];

  const homeSchemas = [
    buildWebSiteSchema(),
    buildOrganizationSchema(),
    buildItemListSchema({
      name: '2026年12月固定推荐席位机场榜单（合作披露·57家总库）',
      path: '/',
      items: top8.map((p) => ({ name: p.name, url: `/service/${p.slug}/` }))
    }),
    buildFaqPageSchema(homeVisibleFaqs)
  ];
</script>

<SeoHead
  title="机场推荐与梯子推荐 2026（12月更新·收录57家机场/VPN核验台账）| DAOYIBLOG"
  description="2026年12月更新：收录57家机场与VPN代理服务（47家完整套餐·193档价格·2家风险归档）。提供梯子排行、专线机场剖析、固定前八披露与硬性条件排除式选购器。"
  canonicalPath="/"
  schemas={homeSchemas}
/>

<!-- 1. 全景产品展厅 Hero -->
<section class="nx-hero" aria-labelledby="hero-heading">
  <div class="nx-container nx-hero-grid">
    <div class="nx-hero-main">
      <p class="nx-eyebrow">NEXUS GUIDE V4.1 // 2026-12-10 台账版</p>
      <RevealText
        tag="h1"
        className="nx-h1 nx-hero-title"
        lines={[
          '机场推荐与跨境网络导览：',
          '先核验套餐与条款边界，',
          '再排除不合约束的服务。'
        ]}
      />
      <p class="nx-hero-lead">
        拒绝空洞评分与虚假测速榜单。本平台收录 <strong>57 条具名建档记录</strong> 与
        <strong>193 档参考套餐</strong>，将固定前八合作推荐席位与客观单价矩阵严格隔离披露，
        并提供按预算、流量周期、客户端兼容与线路架构的逐层排除工具。
      </p>

      <div class="nx-hero-actions">
        <MagneticButton href="#exclusion-engine" variant="primary">
          启动硬性条件排除器
        </MagneticButton>
        <MagneticButton href="/top/" variant="dark">
          查看机场排行榜与客观价目
        </MagneticButton>
        <a href="/disclosure/" class="nx-btn">阅读佣金与核验披露</a>
      </div>

      <dl class="nx-hero-stats">
        <div>
          <dt>建档品牌总数</dt>
          <dd class="nx-mono">57 家</dd>
        </div>
        <div>
          <dt>已标准化套餐行</dt>
          <dd class="nx-mono">193+1 档</dd>
        </div>
        <div>
          <dt>去重聚类解答</dt>
          <dd class="nx-mono">189 问</dd>
        </div>
        <div>
          <dt>核验基线状态</dt>
          <dd class="nx-mono">待独立复测</dd>
        </div>
      </dl>
    </div>

    <aside class="nx-hero-plate" aria-label="核心声明与快速直达">
      <div class="nx-plate-header">
        <span class="nx-mono">PROTOCOL // AUDIT-FIRST</span>
        <span class="nx-badge nx-badge--sponsored">合作席位显式披露</span>
      </div>
      <h2 class="nx-h3">为什么先看限制，再看价格？</h2>
      <ul class="nx-plate-list">
        <li>
          <strong>席位透明度：</strong>
          第 1–8 位（极连云、光年梯、快狸、大佬云、速界、瞬云、环球梯、神行加速）为固定合作推荐席位，客观单价表独立排序。
        </li>
        <li>
          <strong>未证实不担保：</strong>
          所有宣传的峰值带宽、SLA、原生 IP 与解锁状态均标为「参考来源声称」，在完成本地实测前不开放直接购买按钮。
        </li>
        <li>
          <strong>风险物理隔离：</strong>
          存在跑路或异常线索的品牌（如奈云、隐云）仅作警示归档，绝不混入正常榜。
        </li>
      </ul>
      <div class="nx-plate-footer">
        <a href="/service/jilianyun/">极连云主档案与词义澄清 →</a>
        <a href="/choose/ladder/">梯子与科学上网专题 →</a>
      </div>
    </aside>
  </div>
</section>

<!-- 2. 前三品牌纵向展台切换 + 前八固定推荐列表 -->
<section class="nx-section" aria-labelledby="top8-heading">
  <div class="nx-container">
    <div class="nx-section-header">
      <div>
        <p class="nx-eyebrow">SPONSORED SHOWCASE // 固定前八合作推荐席位</p>
        <h2 id="top8-heading" class="nx-h2">核心推荐展台（#1 – #8 合作席位披露）</h2>
      </div>
      <a href="/top/" class="nx-btn">对比客观单位流量成本 →</a>
    </div>

    <!-- 前三展台切换 -->
    <div class="nx-podium" aria-label="前三固定席位产品展台">
      <div class="nx-podium-tabs" role="tablist" aria-label="切换前三推荐品牌">
        {#each top3 as item, idx}
          <button
            type="button"
            role="tab"
            aria-selected={activePodiumIndex === idx}
            class={`nx-podium-tab ${activePodiumIndex === idx ? 'is-active' : ''}`}
            onclick={() => (activePodiumIndex = idx)}
          >
            <span class="nx-mono nx-podium-rank">0{item.top8Rank}</span>
            <span class="nx-podium-name">{item.name}</span>
            <span class="nx-podium-meta nx-mono">
              {getMinMonthlyEquivalentCNY(item) !== null
                ? `¥${getMinMonthlyEquivalentCNY(item)?.toFixed(2)}/月起`
                : '待补'}
            </span>
          </button>
        {/each}
      </div>

      {#if activePodium}
        <div class="nx-podium-stage" role="tabpanel">
          <div class="nx-podium-stage-head">
            <div class="nx-podium-title">
              <ProviderLogo provider={activePodium} size="lg" />
              <div>
                <div class="nx-badge-row">
                  <span class="nx-badge nx-badge--sponsored">合作推荐席位 #{activePodium.top8Rank}</span>
                  <span class="nx-badge nx-badge--pending">资料待独立核验</span>
                  {#if activePodium.couponCode}
                    <span class="nx-badge nx-mono">优惠码：{activePodium.couponCode}（未核验）</span>
                  {/if}
                </div>
                <h3 class="nx-h2">{activePodium.name}</h3>
              </div>
            </div>

            <div class="nx-podium-actions">
              <button
                type="button"
                class="nx-btn"
                onclick={() => compareStore.toggle(activePodium.slug, activePodium.name)}
              >
                {compareStore.has(activePodium.slug) ? '已加入对比 ✓' : '+ 加入对比'}
              </button>
              <a href={`/service/${activePodium.slug}/`} class="nx-btn nx-btn--primary">
                查阅完整档案与套餐明细 →
              </a>
            </div>
          </div>

          <p class="nx-podium-desc">{activePodium.descriptionSource}</p>

          {#if activePodium.conflicts.length > 0}
            <div class="nx-podium-conflict">
              <strong>核查重点提示：</strong>
              {activePodium.conflicts.map((c) => c.summary).join('；')}
            </div>
          {/if}

          <div class="nx-podium-plans">
            {#each activePodium.plans.slice(0, 4) as plan}
              <div class="nx-mini-plan">
                <span class="nx-mini-plan-name">{plan.name}</span>
                <strong class="nx-mono">{plan.priceRaw}</strong>
                <span class="nx-mono nx-mini-plan-traffic">{plan.trafficRaw}</span>
              </div>
            {/each}
          </div>
        </div>
      {/if}
    </div>

    <!-- 固定前八网格 -->
    <div class="nx-top8-grid">
      {#each top8 as item (item.id)}
        <ProviderCard provider={item} slotContext="home_top8" />
      {/each}
    </div>
  </div>
</section>

<!-- 3. 硬性条件排除式选购器 -->
<section id="exclusion-engine" class="nx-section">
  <div class="nx-container">
    <HardExclusionSelector />
  </div>
</section>

<!-- 4. 全量目录摘要与风险警示隔离 -->
<section class="nx-section" aria-labelledby="catalog-preview-heading">
  <div class="nx-container">
    <div class="nx-section-header">
      <div>
        <p class="nx-eyebrow">FULL CATALOG // 其余品牌随机固定排序</p>
        <h2 id="catalog-preview-heading" class="nx-h2">全量建档目录预览与风险警示区</h2>
      </div>
      <a href="/catalog/" class="nx-btn">浏览全部 57 家记录 →</a>
    </div>

    <div class="nx-directory-grid">
      {#each directoryPreview as item (item.id)}
        <ProviderCard provider={item} slotContext="home_directory_preview" compact={true} />
      {/each}
    </div>

    <aside class="nx-risk-banner" aria-label="风险归档品牌提醒">
      <div>
        <span class="nx-badge nx-badge--risk">独立风险归档 // 禁止购买</span>
        <h3>已跑路或通道严重异常的归档记录（{riskBrands.length} 家）</h3>
        <p>
          以下品牌基于公开失联与异常线索单独归档保存历史信息，已从正常推荐榜与筛选结果永久移除：
          {#each riskBrands as r, idx}
            <a href={`/service/${r.slug}/`} class="nx-risk-link">{r.name}</a>{idx < riskBrands.length - 1 ? '、' : ''}
          {/each}。
          请勿对风险记录进行充值。
        </p>
      </div>
      <a href="/catalog/#risk-archive" class="nx-btn">查看风险归档明细</a>
    </aside>
  </div>
</section>

<!-- 5. 深度测评与核心专题走廊 -->
<section class="nx-section nx-section--mist" aria-labelledby="articles-heading">
  <div class="nx-container">
    <div class="nx-section-header">
      <div>
        <p class="nx-eyebrow">EDITORIAL CORRIDOR // 仅首发有充分依据的核心长文</p>
        <h2 id="articles-heading" class="nx-h2">消费保障、协议与选型方法论专栏</h2>
      </div>
      <a href="/articles/" class="nx-btn">查看全部首发专题 (25 篇) →</a>
    </div>

    <div class="nx-corridor-grid">
      {#each pillarArticles as art, i}
        <article class="nx-card nx-corridor-card">
          <span class="nx-mono nx-corridor-num">DOC // {String(i + 1).padStart(2, '0')}</span>
          <h3 class="nx-h3">
            <a href={art.targetRoute}>{art.title}</a>
          </h3>
          <p>{art.differentiatedAngle}</p>
          <span class="nx-badge nx-badge--verified">首期独立架构发布</span>
        </article>
      {/each}
    </div>
  </div>
</section>

<!-- 6. 客户端横向展柜 -->
<section class="nx-section" aria-labelledby="clients-heading">
  <div class="nx-container">
    <div class="nx-section-header">
      <div>
        <p class="nx-eyebrow">CLIENT MATRIX // 第三优先级绑定词专题</p>
        <h2 id="clients-heading" class="nx-h2">全平台代理客户端选型与安全边界</h2>
      </div>
      <a href="/software/" class="nx-btn">进入客户端中心 (11 款) →</a>
    </div>

    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <div class="nx-client-rail" tabindex="0" role="region" aria-label="客户端横向展示柜">
      {#each CLIENT_GUIDES as c}
        <article class="nx-client-card">
          <div class="nx-client-top">
            <span class="nx-badge">{c.openSource ? '开源项目' : '商业闭源'}</span>
            <span class="nx-mono nx-client-ver">核验 {c.verifiedAt}</span>
          </div>
          <h3 class="nx-h3"><a href={`/software/${c.slug}/`}>{c.name}</a></h3>
          <p class="nx-client-platforms nx-mono">{c.platforms.join(' · ')}</p>
          <p class="nx-client-sum">{c.summary}</p>
          <a href={`/software/${c.slug}/`} class="nx-detail-link">查看官方源与排错 →</a>
        </article>
      {/each}
    </div>
  </div>
</section>

<!-- 7. 线路原理交互图 -->
<section class="nx-section" aria-labelledby="topology-diagram-title">
  <div class="nx-container">
    <LineDiagram />
    <div class="nx-topology-links">
      <a href="/network/iplc-iepl/" class="nx-btn">深入：IPLC / IEPL 专线</a>
      <a href="/network/transit/" class="nx-btn">深入：BGP 多线中转</a>
      <a href="/network/native-ip/" class="nx-btn">深入：原生 IP 与风控</a>
      <a href="/network/protocols/" class="nx-btn">深入：VLESS / Trojan / SS 协议</a>
    </div>
  </div>
</section>

<!-- 8. 全球数字资源目录预览 -->
<section class="nx-section" aria-labelledby="world-heading">
  <div class="nx-container">
    <div class="nx-section-header">
      <div>
        <p class="nx-eyebrow">GLOBAL DIGITAL WORLD // AI · 网站 · APP · 开发者</p>
        <h2 id="world-heading" class="nx-h2">全球数字资源与 AI 工具合规导航</h2>
      </div>
      <a href="/world/ai/" class="nx-btn">浏览完整 AI 与数字目录 →</a>
    </div>

    <div class="nx-world-grid">
      {#each aiPreview as res}
        <article class="nx-card">
          <span class="nx-badge">{res.subCategory}</span>
          <h3 class="nx-h3" style="margin-top: 0.65rem;">{res.name}</h3>
          <p style="font-size: 0.875rem; color: var(--ink-secondary);">{res.purpose}</p>
          <p class="nx-mono" style="font-size: 0.78rem; color: var(--ink-muted); margin-bottom: 0;">
            地区政策：{res.regionPolicy}
          </p>
        </article>
      {/each}
    </div>
  </div>
</section>

<!-- 9. 精选 FAQ 与平台可信度核查专节 -->
<section class="nx-section nx-section--mist" aria-labelledby="faq-overview-heading">
  <div class="nx-container nx-faq-overview-grid">
    <div>
      <p class="nx-eyebrow">FAQ & SOURCE CREDIBILITY // 189 问聚类导航</p>
      <h2 id="faq-overview-heading" class="nx-h2">常见问题枢纽与第三方信息源辨别</h2>
      <p style="color: var(--ink-secondary); max-width: var(--prose-max);">
        我们将原始问题库全部 189 个长尾问题聚类归并至对应专题路由与可见锚点，避免制造重复薄页。
        同时针对高搜索量的「机场推荐知乎」「机场推荐 GitHub」「机场推荐 Reddit」，我们建立独立可信度评价标准：不冒充社区背书，教你识别软文返佣、虚假测速与伪造开源项目。
      </p>
      <div class="nx-faq-actions">
        <a href="/answers/" class="nx-btn nx-btn--primary">浏览全量 189 问索引</a>
        <a href="/answers/source-credibility/" class="nx-btn">知乎 / GitHub / Reddit 可信度分析</a>
      </div>

      <div class="nx-home-visible-faqs">
        {#each homeVisibleFaqs as fq}
          <details class="nx-home-faq-item" open>
            <summary>{fq.question}</summary>
            <p>{fq.answer}</p>
          </details>
        {/each}
      </div>
    </div>

    <div class="nx-faq-quick-links">
      <a href="/answers/basics/#what-is-airport">01 // 机场是什么？与 VPN 有何区别？</a>
      <a href="/choose/budget/#pay-as-you-go">02 // 按量计费与不限时套餐适合哪些人？</a>
      <a href="/software/clash/#clash-migration">03 // Clash 订阅与客户端停更后怎么选？</a>
      <a href="/network/iplc-iepl/#iplc-vs-transit">04 // IPLC / IEPL 专线和中转有什么区别？</a>
      <a href="/deals/#trial-verification">05 // 免费试用与一元试用机场安全吗？</a>
      <a href="/answers/account-and-risk/#runaway-signals">06 // 如何识别机场跑路前兆与保护付款信息？</a>
    </div>
  </div>
</section>

<style>
  .nx-hero {
    padding-block: clamp(2.5rem, 5vw, 4.75rem);
    background: linear-gradient(180deg, var(--bg-surface) 0%, var(--bg-glacier) 100%);
    border-bottom: 1px solid var(--border-hairline-strong);
  }

  .nx-hero-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(300px, 0.9fr);
    gap: clamp(2rem, 4vw, 4rem);
    align-items: start;
  }

  .nx-hero-lead {
    margin: 1.5rem 0 0;
    font-size: 1.0625rem;
    color: var(--ink-secondary);
    max-width: 62ch;
  }

  .nx-hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-top: 1.75rem;
  }

  .nx-hero-stats {
    margin: 2.25rem 0 0;
    padding-top: 1.5rem;
    border-top: 1px solid var(--border-hairline-strong);
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1rem;
  }

  .nx-hero-stats dt {
    font-size: 0.78rem;
    color: var(--ink-muted);
  }

  .nx-hero-stats dd {
    margin: 0.25rem 0 0;
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--ink-carbon);
  }

  .nx-hero-plate {
    background: var(--bg-chassis);
    color: var(--ink-on-dark);
    padding: 1.75rem;
    border-top: 4px solid var(--accent-burgundy);
    box-shadow: var(--shadow-panel);
  }

  .nx-plate-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1rem;
    font-size: 0.75rem;
    color: var(--ink-on-dark-muted);
  }

  .nx-hero-plate .nx-badge--sponsored {
    background: rgba(173, 82, 105, 0.24);
    border-color: var(--accent-rose-metal);
    color: #f9d5df;
  }

  .nx-hero-plate h2 {
    color: #ffffff;
    margin-bottom: 1rem;
  }

  .nx-plate-list {
    margin: 0;
    padding-left: 1.15rem;
    display: grid;
    gap: 0.85rem;
    font-size: 0.9rem;
    color: var(--ink-on-dark-muted);
  }

  .nx-plate-list strong {
    color: #ffffff;
  }

  .nx-plate-footer {
    margin-top: 1.5rem;
    padding-top: 1rem;
    border-top: 1px solid rgba(197, 203, 210, 0.2);
    display: grid;
    gap: 0.5rem;
  }

  .nx-plate-footer a {
    color: var(--accent-rose-metal);
    font-weight: 600;
    font-size: 0.875rem;
    text-decoration: none;
  }

  .nx-plate-footer a:hover {
    color: #ffffff;
    text-decoration: underline;
  }

  /* 展台切换区 */
  .nx-podium {
    display: grid;
    grid-template-columns: 280px 1fr;
    border: 1px solid var(--border-hairline-strong);
    background: var(--bg-surface);
    margin-bottom: 2rem;
  }

  .nx-podium-tabs {
    display: grid;
    border-right: 1px solid var(--border-hairline-strong);
    background: var(--bg-mist);
  }

  .nx-podium-tab {
    display: grid;
    gap: 0.2rem;
    text-align: left;
    padding: 1.25rem;
    border: 0;
    border-bottom: 1px solid var(--border-hairline);
    background: transparent;
    cursor: pointer;
    transition: background-color var(--dur-fast);
  }

  .nx-podium-tab:last-child {
    border-bottom: 0;
  }

  .nx-podium-tab.is-active {
    background: var(--bg-chassis);
    color: var(--ink-on-dark);
    border-left: 4px solid var(--accent-burgundy);
  }

  .nx-podium-rank {
    font-size: 0.75rem;
    color: var(--accent-burgundy);
    font-weight: 700;
  }

  .nx-podium-tab.is-active .nx-podium-rank {
    color: var(--accent-rose-metal);
  }

  .nx-podium-name {
    font-size: 1.1rem;
    font-weight: 700;
  }

  .nx-podium-meta {
    font-size: 0.8rem;
    color: var(--ink-muted);
  }

  .nx-podium-tab.is-active .nx-podium-meta {
    color: var(--ink-on-dark-muted);
  }

  .nx-podium-stage {
    padding: clamp(1.25rem, 3vw, 2rem);
    display: grid;
    gap: 1.25rem;
  }

  .nx-podium-stage-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
  }

  .nx-podium-title {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .nx-badge-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin-bottom: 0.35rem;
  }

  .nx-podium-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.625rem;
  }

  .nx-podium-desc {
    margin: 0;
    color: var(--ink-secondary);
    max-width: var(--prose-max);
  }

  .nx-podium-conflict {
    padding: 0.75rem 1rem;
    background: var(--status-pending-bg);
    border-left: 3px solid var(--status-pending);
    font-size: 0.875rem;
    color: var(--ink-carbon);
  }

  .nx-podium-plans {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
    gap: 0.75rem;
  }

  .nx-mini-plan {
    padding: 0.85rem;
    border: 1px solid var(--border-hairline);
    background: var(--bg-glacier);
    display: grid;
    gap: 0.25rem;
  }

  .nx-mini-plan-name {
    font-size: 0.82rem;
    color: var(--ink-secondary);
    font-weight: 600;
  }

  .nx-mini-plan-traffic {
    font-size: 0.8rem;
    color: var(--ink-muted);
  }

  .nx-top8-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
    gap: 1.25rem;
  }

  .nx-directory-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1rem;
  }

  .nx-risk-banner {
    margin-top: 2rem;
    padding: 1.5rem;
    background: var(--status-risk-bg);
    border: 1px solid rgba(153, 27, 27, 0.35);
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 1.25rem;
  }

  .nx-risk-banner h3 {
    margin: 0.5rem 0 0.35rem;
    font-size: 1.1rem;
  }

  .nx-risk-banner p {
    margin: 0;
    font-size: 0.9rem;
    color: var(--ink-secondary);
    max-width: 68ch;
  }

  .nx-risk-link {
    font-weight: 700;
    color: var(--status-risk);
  }

  .nx-section--mist {
    background: var(--bg-mist);
  }

  .nx-corridor-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.25rem;
  }

  .nx-corridor-card {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    align-items: flex-start;
  }

  .nx-corridor-num {
    font-size: 0.75rem;
    color: var(--accent-burgundy);
    font-weight: 700;
  }

  .nx-corridor-card h3 a {
    text-decoration: none;
  }

  .nx-corridor-card h3 a:hover {
    color: var(--accent-burgundy);
    text-decoration: underline;
  }

  .nx-corridor-card p {
    margin: 0;
    font-size: 0.875rem;
    color: var(--ink-secondary);
  }

  /* 客户端横向展柜 */
  .nx-client-rail {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(270px, 310px);
    gap: 1rem;
    overflow-x: auto;
    padding-bottom: 0.75rem;
    scroll-snap-type: x proximity;
  }

  .nx-client-card {
    scroll-snap-align: start;
    background: var(--bg-surface);
    border: 1px solid var(--border-hairline-strong);
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
  }

  .nx-client-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .nx-client-ver {
    font-size: 0.72rem;
    color: var(--ink-muted);
  }

  .nx-client-card h3 a {
    text-decoration: none;
  }

  .nx-client-platforms {
    margin: 0;
    font-size: 0.76rem;
    color: var(--accent-burgundy);
  }

  .nx-client-sum {
    margin: 0;
    font-size: 0.85rem;
    color: var(--ink-secondary);
  }

  .nx-detail-link {
    margin-top: auto;
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--accent-burgundy);
    text-decoration: none;
  }

  .nx-topology-links {
    margin-top: 1.25rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .nx-world-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 1rem;
  }

  .nx-faq-overview-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(280px, 1fr);
    gap: 2.5rem;
    align-items: start;
  }

  .nx-faq-actions {
    margin-top: 1.5rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .nx-home-visible-faqs {
    margin-top: 1.5rem;
    display: grid;
    gap: 0.65rem;
  }

  .nx-home-faq-item {
    background: var(--bg-surface);
    border: 1px solid var(--border-hairline-strong);
    padding: 0.85rem 1rem;
  }

  .nx-home-faq-item summary {
    font-weight: 700;
    font-size: 0.92rem;
    cursor: pointer;
  }

  .nx-home-faq-item p {
    margin: 0.5rem 0 0;
    font-size: 0.86rem;
    color: var(--ink-secondary);
  }

  .nx-faq-quick-links {
    display: grid;
    gap: 0.625rem;
  }

  .nx-faq-quick-links a {
    display: block;
    padding: 0.85rem 1.1rem;
    background: var(--bg-surface);
    border: 1px solid var(--border-hairline-strong);
    text-decoration: none;
    font-weight: 600;
    font-size: 0.92rem;
    transition: border-color var(--dur-fast), transform var(--dur-fast);
  }

  .nx-faq-quick-links a:hover {
    border-color: var(--accent-burgundy);
    transform: translateX(4px);
  }

  @media (max-width: 960px) {
    .nx-hero-grid,
    .nx-podium,
    .nx-faq-overview-grid {
      grid-template-columns: 1fr;
    }

    .nx-podium-tabs {
      grid-template-columns: repeat(3, 1fr);
      border-right: 0;
      border-bottom: 1px solid var(--border-hairline-strong);
    }

    .nx-podium-tab {
      border-bottom: 0;
      border-right: 1px solid var(--border-hairline);
    }
  }

  @media (max-width: 640px) {
    .nx-hero-stats {
      grid-template-columns: repeat(2, 1fr);
    }

    .nx-podium-tabs {
      grid-template-columns: 1fr;
    }

    .nx-podium-tab {
      border-right: 0;
      border-bottom: 1px solid var(--border-hairline);
    }
  }
</style>
