<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import Breadcrumb from '$lib/components/Breadcrumb.svelte';
  import { FAQ_CLUSTERS, FAQ_ITEMS } from '$lib/data/faqs';

  let query = $state('');
  const filteredFaqs = $derived.by(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.directAnswer.toLowerCase().includes(q) ||
        item.clusterName.toLowerCase().includes(q)
    );
  });

  const answerTopics = [
    {
      slug: 'basics',
      title: '基础概念、订阅链接与新手起步',
      desc: '机场与 VPN 差异、订阅与客户端协同、自建对比及首次选购步骤。'
    },
    {
      slug: 'nodes-and-speed',
      title: '节点倍率、测速误差与晚高峰波动',
      desc: '为何白天快晚上慢、延迟与丢包含义、香港/日/新/美节点选择。'
    },
    {
      slug: 'troubleshooting',
      title: '断连超时、节点全红与导入失败排查',
      desc: '订阅链接失效、官网打不开、客户端导入报错的系统级排错清单。'
    },
    {
      slug: 'account-and-risk',
      title: '跑路识别、设备并发与订阅防泄密',
      desc: '多人合租封号原因、备用官网辨别、付款凭据安全与跑路应对。'
    },
    {
      slug: 'source-credibility',
      title: '知乎 / GitHub / Reddit 机场推荐可信度评估',
      desc: '客观拆解第三方社区的软文返佣、伪开源仓库与测速偏见，不冒充平台。'
    },
    {
      slug: 'use-cases',
      title: '外贸、程序员、跨境电商与游戏场景',
      desc: '不同职业工作流对低延迟、出口稳定度与游戏联机协议的不同要求。'
    },
    {
      slug: 'client-setup',
      title: '全平台订阅导入与客户端安全配置教程',
      desc: '桌面及移动端通用订阅导入规范、覆写边界与防泄漏建议。'
    }
  ];
</script>

<SeoHead
  title="机场常见问题全解中心（189 问聚类导航与来源可信度）"
  description="将 189 个机场、客户端、线路与避坑长尾问题聚类归并为 30 个专题锚点，禁止低价值重复薄页，快速定位精确解答。"
  canonicalPath="/answers/"
  breadcrumbs={[
    { name: '首页', path: '/' },
    { name: '问题解答中心', path: '/answers/' }
  ]}
/>

<div class="nx-container nx-page-shell">
  <Breadcrumb
    items={[
      { name: '首页', path: '/' },
      { name: '问题解答中心', path: '/answers/' }
    ]}
  />

  <header class="nx-ans-head">
    <p class="nx-eyebrow">189 QUESTIONS CLUSTERING // 去重结构化问答库</p>
    <h1 class="nx-h1">机场与代理技术问题解答中心（全量 189 问映射）</h1>
    <p class="nx-prose nx-lead">
      为避免“一题一页”造成重复薄页（Doorway Pages），我们将全部 189 道长尾问题聚合为
      <strong>{FAQ_CLUSTERS.length} 个主题聚类簇</strong>，分别挂载于相应技术专题页与锚点，并在下方提供一站式实时检索索引。
    </p>
  </header>

  <section class="nx-topics-grid" aria-label="七大主题解答专栏">
    {#each answerTopics as t}
      <article class="nx-card">
        <h2 class="nx-h3"><a href={`/answers/${t.slug}/`}>{t.title}</a></h2>
        <p style="font-size: 0.875rem; color: var(--ink-secondary);">{t.desc}</p>
        <a href={`/answers/${t.slug}/`} class="nx-link-arrow">阅读专栏解答 →</a>
      </article>
    {/each}
  </section>

  <section class="nx-all-faq-section" aria-labelledby="all-189-title">
    <div class="nx-search-head">
      <div>
        <h2 id="all-189-title" class="nx-h2">全量 189 问聚类映射总表</h2>
        <p class="nx-muted">当前匹配 {filteredFaqs.length} / {FAQ_ITEMS.length} 题（点击跳转对应专题精确锚点）</p>
      </div>
      <div class="nx-q-search">
        <label for="faq-filter-input" class="visually-hidden">搜索问题关键字</label>
        <input
          id="faq-filter-input"
          type="search"
          bind:value={query}
          placeholder="输入关键词检索 189 问（如 Clash、倍率、知乎、跑路）..."
        />
      </div>
    </div>

    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <div class="nx-table-region" tabindex="0" role="region" aria-label="189道问题映射索引表">
      <table class="nx-table">
        <caption>全部 189 道长尾问题与所属主题聚类锚点（无遗漏）</caption>
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">用户原始检索问题</th>
            <th scope="col">所属聚类簇</th>
            <th scope="col">直接解答摘要</th>
            <th scope="col">对应锚点页面</th>
          </tr>
        </thead>
        <tbody>
          {#each filteredFaqs as item}
            <tr>
              <th scope="row" class="nx-mono">#{item.id}</th>
              <td><strong>{item.question}</strong></td>
              <td><span class="nx-badge">{item.clusterName}</span></td>
              <td class="nx-ans-summary">{item.directAnswer}</td>
              <td>
                <a href={`${item.targetRoute}#${item.anchorId}`} class="nx-link-arrow">
                  前往查看 →
                </a>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>
</div>

<style>
  .nx-page-shell {
    padding-top: 2rem;
  }

  .nx-ans-head {
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-hairline-strong);
  }

  .nx-lead {
    margin-top: 1rem;
    color: var(--ink-secondary);
  }

  .nx-topics-grid {
    padding-block: 2.25rem;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
    gap: 1.25rem;
    border-bottom: 1px solid var(--border-hairline);
  }

  .nx-topics-grid h2 a {
    text-decoration: none;
  }

  .nx-topics-grid h2 a:hover {
    color: var(--accent-burgundy);
    text-decoration: underline;
  }

  .nx-link-arrow {
    font-weight: 700;
    color: var(--accent-burgundy);
    text-decoration: none;
    font-size: 0.85rem;
    white-space: nowrap;
  }

  .nx-all-faq-section {
    padding-block: 2.5rem;
  }

  .nx-search-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  .nx-muted {
    margin: 0.35rem 0 0;
    color: var(--ink-muted);
    font-size: 0.9rem;
  }

  .nx-q-search {
    flex: 1 1 280px;
    max-width: 440px;
  }

  .nx-q-search input {
    width: 100%;
    min-block-size: 42px;
    padding: 0.5rem 0.9rem;
    border: 1px solid var(--border-hairline-strong);
    background: var(--bg-surface);
  }

  .nx-ans-summary {
    max-width: 420px;
    font-size: 0.86rem;
    color: var(--ink-secondary);
  }
</style>
