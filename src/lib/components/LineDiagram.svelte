<script lang="ts">
  type TopologyId = 'direct' | 'bgp-relay' | 'iplc-iepl';

  interface TopologySpec {
    id: TopologyId;
    label: string;
    code: string;
    summary: string;
    hops: { node: string; role: string; note: string }[];
    characteristics: { label: string; value: string }[];
    boundary: string;
  }

  const topologies: TopologySpec[] = [
    {
      id: 'direct',
      label: '海外直连链路',
      code: 'PATH // 01-DIRECT',
      summary: '本地设备经运营商公网国际出口直接握手海外落地服务器，中间无国内转发服务器。',
      hops: [
        { node: '本地终端', role: 'CLIENT', note: '客户端加密封装' },
        { node: '本地 ISP 骨干', role: 'CARRIER', note: '公网国际出口排队' },
        { node: '公海光缆链路', role: 'PUBLIC WAN', note: '晚高峰易丢包抖动' },
        { node: '目标落地节点', role: 'EXIT POP', note: '直接访问目标站点' }
      ],
      characteristics: [
        { label: '物理过境方式', value: '公网国际出口（受晚高峰拥塞影响大）' },
        { label: '协议特征', value: '常配合 TLS / Reality / QUIC 抗干扰' },
        { label: '典型成本结构', value: '较低，适合备用或冷门非高峰时段' }
      ],
      boundary: '若无 CN2 GIA 或三网优化回程，晚高峰丢包与延迟波动通常较明显，不适合对稳定性要求苛刻的实时业务。'
    },
    {
      id: 'bgp-relay',
      label: 'BGP 多线中转',
      code: 'PATH // 02-BGP-RELAY',
      summary: '本地流量先接入境内多线 BGP 入口机房，再通过优化国际链路转送至海外落地节点。',
      hops: [
        { node: '本地终端', role: 'CLIENT', note: '就近接入本地ISP' },
        { node: '境内 BGP 入口', role: 'DOMESTIC POP', note: '电信/联通/移动三网接入' },
        { node: '优化公网转发', role: 'RELAY LINK', note: '多运营商智能选路' },
        { node: '海外落地节点', role: 'EXIT POP', note: '执行目标地区请求' }
      ],
      characteristics: [
        { label: '物理过境方式', value: '国内多线汇聚 + 公网/优化国际转接' },
        { label: '路由调度优势', value: '缓解跨网（如移动连部分海外机房）高丢包' },
        { label: '典型成本结构', value: '中端均衡，性价比高，常见于日常主力套餐' }
      ],
      boundary: '中转节点依然走公网国际端口或跨境转发池，极端网络波动期间仍可能受上游入口清洗或运营商策略调整影响。'
    },
    {
      id: 'iplc-iepl',
      label: 'IPLC / IEPL 专线',
      code: 'PATH // 03-PRIVATE-LINE',
      summary: '经由企业级物理点对点内网专线（二层/三层私有通道）跨境传输，不经过常规公网国际出口队列。',
      hops: [
        { node: '本地终端', role: 'CLIENT', note: '加密发送至境内入口' },
        { node: '专线边界入口', role: 'EDGE INGRESS', note: '进入私有内网隧道' },
        { node: 'IPLC/IEPL 通道', role: 'PRIVATE CIRCUIT', note: '点对点低抖动传输' },
        { node: '海外落地出口', role: 'EXIT POP', note: '原生或机房出口 IP' }
      ],
      characteristics: [
        { label: '物理过境方式', value: '内网专线过境（IPLC 偏二层/IEPL 偏三层以太网）' },
        { label: '延迟与抖动表现', value: '理论丢包更低、晚高峰路径较稳定' },
        { label: '典型成本结构', value: '带宽采购成本高，单 GB 价格通常高于直连/普通中转' }
      ],
      boundary: '“专线”仅代表跨境传输层通道类型，不等同于“永不宕机”或“所有节点均为住宅原生 IP”；具体 SLA 与 IP 质量仍需按服务商实测验证。'
    }
  ];

  let activeId = $state<TopologyId>('bgp-relay');
  const current = $derived(topologies.find((t) => t.id === activeId) ?? topologies[1]);
</script>

<section class="nx-diagram-shell" aria-labelledby="topology-diagram-title">
  <div class="nx-diagram-head">
    <div>
      <p class="nx-eyebrow">ROUTING TOPOLOGY // 交互式原理剖面</p>
      <h3 id="topology-diagram-title" class="nx-h3">代理链路架构对比：从公网直连到 IPLC/IEPL 专线</h3>
    </div>

    <div class="nx-diagram-tabs" role="tablist" aria-label="选择线路架构">
      {#each topologies as item}
        <button
          type="button"
          role="tab"
          aria-selected={activeId === item.id}
          aria-controls={`panel-${item.id}`}
          id={`tab-${item.id}`}
          class={`nx-tab-btn ${activeId === item.id ? 'is-active' : ''}`}
          onclick={() => (activeId = item.id)}
        >
          <span class="nx-mono">{item.code.split(' ')[2]}</span>
          <span>{item.label}</span>
        </button>
      {/each}
    </div>
  </div>

  <div
    id={`panel-${current.id}`}
    role="tabpanel"
    aria-labelledby={`tab-${current.id}`}
    class="nx-diagram-body"
  >
    <p class="nx-diagram-summary">{current.summary}</p>

    <div class="nx-svg-stage">
      <svg
        viewBox="0 0 920 210"
        class="nx-topology-svg"
        role="img"
        aria-label={`${current.label} 四跳网络路径示意图`}
      >
        <defs>
          <marker id="nx-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#791F38" />
          </marker>
        </defs>

        <!-- 背景工程网格基线 -->
        <line x1="20" y1="105" x2="900" y2="105" stroke="#C5CBD2" stroke-width="1" stroke-dasharray="4 4" />

        {#each current.hops as hop, i}
          {@const x = 35 + i * 225}
          <g class="nx-hop-node">
            <rect
              {x}
              y="44"
              width="175"
              height="118"
              rx="2"
              fill={i === 2 ? '#24272D' : '#FFFFFF'}
              stroke={i === 2 ? '#791F38' : '#24272D'}
              stroke-width={i === 2 ? '2' : '1.25'}
            />
            <text
              x={x + 14}
              y="70"
              font-family="IBM Plex Mono, monospace"
              font-size="11"
              font-weight="600"
              fill={i === 2 ? '#AD5269' : '#791F38'}
            >
              0{i + 1} // {hop.role}
            </text>
            <text
              x={x + 14}
              y="98"
              font-family="Manrope, Noto Sans SC, sans-serif"
              font-size="15"
              font-weight="700"
              fill={i === 2 ? '#F4F5F7' : '#24272D'}
            >
              {hop.node}
            </text>
            <text
              x={x + 14}
              y="132"
              font-family="Manrope, Noto Sans SC, sans-serif"
              font-size="12"
              fill={i === 2 ? '#C5CBD2' : '#4B525E'}
            >
              {hop.note}
            </text>
          </g>

          {#if i < current.hops.length - 1}
            <line
              x1={x + 178}
              y1="105"
              x2={x + 220}
              y2="105"
              stroke="#791F38"
              stroke-width="2"
              marker-end="url(#nx-arrow)"
            />
          {/if}
        {/each}
      </svg>
    </div>

    <div class="nx-diagram-specs">
      <dl class="nx-spec-list">
        {#each current.characteristics as row}
          <div class="nx-spec-item">
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        {/each}
      </dl>

      <aside class="nx-boundary-note">
        <span class="nx-badge nx-badge--pending">技术边界提示</span>
        <p>{current.boundary}</p>
      </aside>
    </div>
  </div>
</section>

<style>
  .nx-diagram-shell {
    background: var(--bg-surface);
    border: 1px solid var(--border-hairline-strong);
    padding: clamp(1.25rem, 3vw, 2.25rem);
  }

  .nx-diagram-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1.25rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid var(--border-hairline);
  }

  .nx-diagram-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .nx-tab-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-block-size: 40px;
    padding: 0.5rem 0.9rem;
    border: 1px solid var(--border-hairline-strong);
    background: var(--bg-glacier);
    color: var(--ink-carbon);
    font-size: 0.875rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color var(--dur-fast) var(--ease-snappy), color var(--dur-fast), border-color var(--dur-fast);
  }

  .nx-tab-btn .nx-mono {
    font-size: 0.72rem;
    color: var(--ink-muted);
  }

  .nx-tab-btn.is-active {
    background: var(--bg-chassis);
    border-color: var(--bg-chassis);
    color: var(--ink-on-dark);
  }

  .nx-tab-btn.is-active .nx-mono {
    color: var(--accent-rose-metal);
  }

  .nx-diagram-body {
    padding-top: 1.5rem;
  }

  .nx-diagram-summary {
    margin: 0 0 1.25rem;
    color: var(--ink-secondary);
    max-width: var(--prose-max);
  }

  .nx-svg-stage {
    background: var(--bg-glacier);
    border: 1px solid var(--border-hairline);
    padding: 1rem;
    overflow-x: auto;
  }

  .nx-topology-svg {
    min-width: 720px;
    width: 100%;
    height: auto;
  }

  .nx-diagram-specs {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 1.5rem;
    margin-top: 1.5rem;
    align-items: start;
  }

  .nx-spec-list {
    margin: 0;
    display: grid;
    gap: 0.75rem;
  }

  .nx-spec-item {
    display: grid;
    grid-template-columns: 120px 1fr;
    gap: 0.75rem;
    padding-bottom: 0.625rem;
    border-bottom: 1px solid var(--border-hairline);
    font-size: 0.9rem;
  }

  .nx-spec-item dt {
    color: var(--ink-muted);
    font-weight: 600;
  }

  .nx-spec-item dd {
    margin: 0;
    color: var(--ink-carbon);
    font-weight: 500;
  }

  .nx-boundary-note {
    background: var(--bg-mist);
    border-left: 3px solid var(--accent-burgundy);
    padding: 1rem 1.25rem;
  }

  .nx-boundary-note p {
    margin: 0.625rem 0 0;
    font-size: 0.9rem;
    color: var(--ink-secondary);
  }
</style>
