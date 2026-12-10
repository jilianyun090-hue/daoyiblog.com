<footer class="nx-footer">
  <div class="nx-container">
    <div class="nx-footer-top">
      <div class="nx-footer-brand">
        <p class="nx-eyebrow">DAOYIBLOG // 2026年12月 · 57家台账</p>
        <h2 class="nx-h3">客观资料核验与全球网络资源技术导览</h2>
        <p class="nx-footer-desc">
          本站核心机场清单基于提交底稿与公开产品资料整理建档。固定推荐席位（第 1–8 位）与合作推广链接含有联盟返佣关系，
          已按 `rel="sponsored nofollow noopener"` 标注与披露。客观价格整理不受佣金左右；未独立实测的性能、解锁与 SLA 宣传均标记为待核验，不作担保结论。
        </p>
      </div>

      <div class="nx-footer-cols">
        <div>
          <h3>发现好机场</h3>
          <ul>
            <li><a href="/">机场推荐总览</a></li>
            <li><a href="/top/">机场排行榜</a></li>
            <li><a href="/catalog/">全量品牌目录</a></li>
            <li><a href="/compare/">多品牌套餐对比</a></li>
            <li><a href="/deals/">优惠码与试用核查</a></li>
          </ul>
        </div>
        <div>
          <h3>技术与解答</h3>
          <ul>
            <li><a href="/software/">客户端推荐矩阵</a></li>
            <li><a href="/network/">IPLC / IEPL 与中转线路</a></li>
            <li><a href="/choose/ladder/">梯子与科学上网专题</a></li>
            <li><a href="/choose/ai/">AI 工具访问专题</a></li>
            <li><a href="/answers/">189 问精选 FAQ</a></li>
          </ul>
        </div>
        <div>
          <h3>数字世界与规范</h3>
          <ul>
            <li><a href="/world/ai/">AI 工具目录</a></li>
            <li><a href="/world/sites/">国际网站资源</a></li>
            <li><a href="/standards/">核验与评测标准</a></li>
            <li><a href="/disclosure/">合作与佣金披露</a></li>
            <li><a href="/corrections/">纠错反馈与风险归档</a></li>
          </ul>
        </div>
      </div>
    </div>

    <div class="nx-footer-bottom">
      <div class="nx-footer-meta">
        <span>编辑团队：DAOYIBLOG 网络工程编辑组</span>
        <span>最近架构与数据校对：<time datetime="2026-12-10">2026-12-10</time></span>
        <span>收录范围：57 家建档服务 · 193+1 档套餐 · 189 问聚类</span>
      </div>
      <div class="nx-footer-feeds nx-mono">
        <a href="/about/">关于我们</a>
        <a href="/privacy/">隐私说明</a>
        <a href="/llms.txt">LLMs.txt</a>
        <a href="/rss.xml">RSS</a>
        <a href="/sitemap.xml">Sitemap</a>
      </div>
    </div>
  </div>
</footer>

<style>
  .nx-footer {
    background: var(--bg-chassis);
    color: var(--ink-on-dark);
    border-top: 3px solid var(--accent-burgundy);
    padding-block: clamp(3rem, 5vw, 4.5rem) 2rem;
    margin-top: var(--section-gap);
  }

  .nx-footer .nx-eyebrow {
    color: var(--accent-rose-metal);
  }

  .nx-footer .nx-eyebrow::before {
    background: var(--accent-rose-metal);
  }

  .nx-footer-top {
    display: grid;
    grid-template-columns: minmax(260px, 1.2fr) 2fr;
    gap: clamp(2rem, 4vw, 4rem);
    padding-bottom: 2.5rem;
    border-bottom: 1px solid rgba(197, 203, 210, 0.2);
  }

  .nx-footer-desc {
    color: var(--ink-on-dark-muted);
    font-size: 0.9rem;
    max-width: 52ch;
    margin-top: 0.75rem;
  }

  .nx-footer-cols {
    display: grid;
    grid-template-columns: repeat(3, minmax(140px, 1fr));
    gap: 1.5rem;
  }

  .nx-footer-cols h3 {
    font-size: 0.875rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--ink-on-dark);
    margin: 0 0 0.85rem;
  }

  .nx-footer-cols ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.5rem;
  }

  .nx-footer-cols a {
    color: var(--ink-on-dark-muted);
    font-size: 0.875rem;
    text-decoration: none;
    transition: color var(--dur-fast);
  }

  .nx-footer-cols a:hover {
    color: #ffffff;
    text-decoration: underline;
  }

  .nx-footer-bottom {
    padding-top: 1.5rem;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    font-size: 0.8125rem;
    color: var(--ink-on-dark-muted);
  }

  .nx-footer-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem 1.5rem;
  }

  .nx-footer-feeds {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .nx-footer-feeds a {
    color: var(--ink-on-dark-muted);
    text-decoration: none;
  }

  .nx-footer-feeds a:hover {
    color: #ffffff;
  }

  @media (max-width: 900px) {
    .nx-footer-top {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 600px) {
    .nx-footer-cols {
      grid-template-columns: 1fr 1fr;
    }
  }

  @media (max-width: 380px) {
    .nx-footer-cols {
      grid-template-columns: 1fr;
    }
  }
</style>
