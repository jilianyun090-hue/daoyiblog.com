export interface NetworkTopic {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  definition: string;
  keyFacts: { label: string; value: string; note: string }[];
  technicalBoundaries: string[];
  practicalCases: string[];
  relatedProviderNote: string;
  verifiedAt: string;
}

export const NETWORK_TOPICS: NetworkTopic[] = [
  {
    slug: 'iplc-iepl',
    title: 'IPLC 与 IEPL 专线机场：传输层原理与技术边界',
    eyebrow: 'PRIVATE CIRCUIT // 01',
    summary:
      'IPLC（国际专线租用电路）与 IEPL（国际以太网专线）均为企业级点对点跨境内网传输架构，不经过常规公网国际出口排队，但“专线”本身并不自动保证特定解锁或零宕机 SLA。',
    definition:
      '在代理服务语境中，专线机场是指服务商租赁境内接入点（如深港、沪日、京美入口）至境外落地机房之间的运营商私有跨境电路。数据包在境内完成本地加密接入后，通过私有内网通道跨出边界，再经境外机房落地访问目标互联网服务。',
    keyFacts: [
      { label: 'IPLC 物理属性', value: '点对点物理/SDH 私有租用线路', note: '偏二层电路，隔离公网国际出口拥塞' },
      { label: 'IEPL 物理属性', value: '基于以太网的跨国点对点专线', note: '具备更灵活的带宽弹性与三层汇聚能力' },
      { label: '公网过境对比', value: '不经过常规 163/4837/CMNET 公共国际拥塞口', note: '晚高峰抖动与丢包概率通常低于公网直连' },
      { label: '价格结构差异', value: '单位带宽采购成本远高于公网中转', note: '因此纯专线机场往往控制流量倍率或设定较高单 GB 定价' }
    ],
    technicalBoundaries: [
      '专线解决的是“境内入口到境外落地机房”这一段的跨境传输稳定性，但最终落地访问 Netflix、ChatGPT 是否被风控，取决于最后一段落地机的出口 IP 质量，两者不能混为一谈。',
      '部分标注“99.9% SLA”或“峰值 2.5Gbps”的宣传属于商家资料声称，在缺乏独立持续拨测与商业赔付合同之前，不应视作可兑现承诺。',
      '境内入口服务器本身仍依赖公网三网接入或 BGP 机房；若本地运营商到入口机房发生割接或清洗，专线节点同样会出现短暂不可用。'
    ],
    practicalCases: [
      '资料底稿中极连云、光年梯、大佬云、飞猫云、花云、灵猫等均在简介或套餐说明中宣称采用了 IPLC 或 IEPL 专线传输（均待实测核验）。'
    ],
    relatedProviderNote: '查看具体品牌时，请重点核对套餐是否包含全节点 1.0 倍率与流量重置周期，勿轻信未验证峰值指标。',
    verifiedAt: '2026-12-10'
  },
  {
    slug: 'transit',
    title: '中转机场与 BGP 多线转发：跨网加速与节点倍率解析',
    eyebrow: 'BGP TRANSIT // 02',
    summary:
      '中转机场通过在境内多线 BGP 机房部署转发入口，解决家庭宽带直连海外机房时的跨网绕路与晚高峰高丢包问题，是目前性价比最高的常规架构。',
    definition:
      '中转传输指客户端首先连接到位于国内骨干节点（如广州、上海、北京 BGP 多线机房）的入口转发服务器，由该服务器通过更优质的国际互联网线路或中继通道将数据包转送至香港、日本、新加坡或欧美落地节点。',
    keyFacts: [
      { label: '三网兼容优势', value: '电信 / 联通 / 移动各自就近接入境内入口', note: '避免移动或长城宽带直连海外绕路欧美' },
      { label: '典型成本定位', value: '低于纯物理内网专线，高于普通海外直连', note: '适合追求均衡性价比的日常订阅用户' },
      { label: '倍率计费常见规则', value: '主流中转多为 1.0x，高成本入口可能设定 1.5x-2.0x', note: '购买前需核查面板节点倍率说明' }
    ],
    technicalBoundaries: [
      '中转并不自动等于“IPLC/IEPL 物理专线”，其跨境段依然可能经由商业公网国际出口，在极端高峰期仍存在速率波动风险。',
      '若单一中转入口遭遇屏蔽或机房维护，依赖该入口的所有下游地区节点可能同步断联，因此建议保留备用方案。'
    ],
    practicalCases: [
      '底稿资料中边缘节点、秒秒云、星岛梦、九云及神行加速均包含 BGP 多线中转或三网优化描述（属来源自述，待实测确认）。'
    ],
    relatedProviderNote: '排查晚高峰卡顿时，可对比同一机场不同入口城市（如深港入口 vs 沪日入口）的延迟波动差异。',
    verifiedAt: '2026-12-10'
  },
  {
    slug: 'direct-bgp-cn2',
    title: '直连机场、CN2 GIA 与 BGP 线路核心差异对比',
    eyebrow: 'DIRECT VS BGP // 03',
    summary:
      '直连线路依赖本地运营商公网直接握手境外机房；CN2 GIA 为中国电信高端精品直连路由；BGP 则侧重境内多运营商智能选路汇聚。',
    definition:
      '公网直连没有境内转发节点，传输路径完全由本地 ISP 国际路由决定。部分低价直连采用普通 163 骨干网，晚高峰易堵；采用 CN2 GIA 等精品回程的直连成本较高；而 BGP 机房可同时广播多运营商路由表以优化跨网接入。',
    keyFacts: [
      { label: '普通直连', value: '成本低、节点配置简单', note: '晚高峰国际口易拥塞丢包，适合作为低成本辅助备用' },
      { label: 'CN2 GIA 精品直连', value: '电信双向高质量骨干网', note: '移动或联通用户接入未必走全程 CN2，跨网体验分化' },
      { label: 'BGP 多线调度', value: '多运营商动态选路优化', note: '均衡兼顾电信、联通、移动接入体验' }
    ],
    technicalBoundaries: [
      '部分商家宣传“三网 CN2”或“全网 BGP”，实际仅在回程或个别地区生效，需要实际 Traceroute 验证去程与回程路径对称性。'
    ],
    practicalCases: [
      '使用“硬性排除筛选器”时，建议按自己实际宽带运营商优先筛选多线 BGP 或明确标注专线架构的服务，勿盲目追逐低价直连。'
    ],
    relatedProviderNote: '结合自身运营商（尤其移动宽带）测试入口延迟比只看境外落地测速更有意义。',
    verifiedAt: '2026-12-10'
  },
  {
    slug: 'native-ip',
    title: '原生 IP 机场、住宅家宽 IP 与流媒体/AI 解锁实操指南',
    eyebrow: 'NATIVE & RESIDENTIAL IP // 04',
    summary:
      '原生 IP 指注册国别与服务器所在机房一致的 IP 段，有助于减少跨区版权识别拦截；住宅家宽 IP 则属于 ISP 居民宽带段，但机场环境下多人共享同样会累积风控。',
    definition:
      '目标流媒体与 AI 服务通过商业 IP 情报库识别访客 ASN 与注册地理归属。广播 IP 常被误判为跨区或云主机滥用，导致 Netflix 仅限自制剧或 ChatGPT 触发人机验证；原生 IP 与洁净出口能提高解锁成功率，但受共享并发度影响。',
    keyFacts: [
      { label: '原生 IP vs 广播 IP', value: 'IP WHOIS 注册地与机房物理位置一致', note: '不代表一定为家庭宽带，大多仍属商业机房 ASN' },
      { label: '家宽 / 住宅 IP', value: 'ISP 居民宽带 ASN 段', note: 'Wind/风控信誉较高，但真正独享成本极高' },
      { label: '动态 vs 静态 IP', value: '出口地址是否固定不变', note: '商业账号绑定与风控敏感操作偏好稳定静态落地' }
    ],
    technicalBoundaries: [
      '任何声称“100% 永久解锁全平台”的宣传均不可信：目标平台的 IP 黑名单库每日动态更新，今日可用的原生节点明日也可能被限流。',
      '多人共享同一个高匿名机场出口时，其他用户的高频爬虫或批量注册行为会直接连累同一出口 IP 上的普通使用者。'
    ],
    practicalCases: [
      '部分资料提及“原生 IP”或“家宽 IP”出口（如极连云、神行加速、Nice 加速、寰宇云），均须以实测期间的实际流媒体与 AI 连通响应为准。'
    ],
    relatedProviderNote: '登录重要国际账户或 AI 付费账号时，尽量固定同一国家/城市低拥挤节点，减少短时跨洲频繁切换。',
    verifiedAt: '2026-12-10'
  },
  {
    slug: 'bgp-relay',
    title: 'BGP 多线中转与直连机场：成本、跨网调度与晚高峰差异',
    eyebrow: 'BGP RELAY & DIRECT // 02',
    summary:
      'BGP 中转通过境内多线机房统一接收电信、联通、移动请求并转发至海外；直连则依赖本地运营商公网直接握手海外节点。两者在跨网兼容性与晚高峰丢包率上存在结构性分化。',
    definition:
      '直连机场将用户的代理连接直接指向海外服务器公网 IP，线路品质完全受限于用户本地宽带与目标机房之间的国际路由（如普通 163 骨干 vs CN2 GIA）；BGP 中转则先在境内由多运营商路由优化机房接管连接，再通过相对稳定的国际通道与端口协议中继送达境外。',
    keyFacts: [
      { label: '直连典型特征', value: '成本低、无国内中转服务器维护负担', note: '易受晚高峰国际出口丢包、运营商 QOS 影响' },
      { label: 'BGP 中转核心价值', value: '三网就近接入，优化跨网延迟', note: '适合移动/广电宽带或校园网连接海外机房' },
      { label: '混合架构趋势', value: '部分厂商结合 Hysteria2 直连 + AnyTLS/BGP 中转', note: '兼顾抗丢包大带宽与常规 TCP 兼容性' }
    ],
    technicalBoundaries: [
      '并非所有标注“BGP 优化”的中转机房都等同于专线；其出境段若仍走普通商业公网国际带宽，在极端拥塞期仍可能出现速度下降。',
      '部分直连或中转方案通过开启高并发 UDP 协议（如 Hysteria2）改善丢包吞吐，但部分校园网或企业防火墙会对大流量 UDP 限速或阻断。'
    ],
    practicalCases: [
      '例如底稿中神行加速、边缘节点、秒秒云、星岛梦标注为 BGP 三网优化或中转架构，Lumina 标注 Hysteria2 直连与 AnyTLS 中转混合架构（均为资料来源声称，待独立验证）。'
    ],
    relatedProviderNote: '预算有限的日常用户可先从月付或短期中转套餐测试本地三网晚高峰表现。',
    verifiedAt: '2026-12-10'
  },
  {
    slug: 'protocols',
    title: '代理协议演进：Shadowsocks、Trojan、VLESS 与 Hysteria2 语义对照',
    eyebrow: 'PROTOCOLS // 03',
    summary:
      '不同代理协议在加密开销、握手延迟（RTT）、伪装特征与对抗弱网丢包的能力上差异显著；客户端选择必须与服务商下发的协议版本匹配。',
    definition:
      '代理协议定义了本地客户端与入口/落地服务端之间的数据封装、身份认证及传输控制方式。常见协议已从早期 Shadowsocks 单一 TCP 加密，演进至基于完整 TLS 握手的 Trojan/VLESS-Reality 及基于 QUIC 拥塞控制的 Hysteria2/TUIC。',
    keyFacts: [
      { label: 'Shadowsocks (SS)', value: '经典 AEAD 轻量级加密', note: '极低 CPU 开销，多用于专线内网隧道封装，但原生客户端需跟进规范' },
      { label: 'Trojan', value: '标准 TLS 流量特征伪装', note: '与普通 HTTPS 握手特征高度接近，兼容性广泛' },
      { label: 'VLESS (+Reality)', value: '无冗余加密的轻量现代框架', note: '配合 Vision/Reality 减少指纹特征与 TLS 套娃开销' },
      { label: 'Hysteria2 / TUIC', value: '基于 QUIC (UDP) 的拥塞控制协议', note: '高丢包链路上吞吐突出，但依赖运营商对 UDP 端口放行' }
    ],
    technicalBoundaries: [
      '协议本身不决定速度上限，底层链路质量与带宽配额才是决定因素；在优质 IPLC/IEPL 专线内网中，传统 SS 与 VLESS 的绝对吞吐差异通常较小。',
      '选择协议前需确认手头客户端内核（如原版停更 Clash 无法解析 VLESS-Reality 与 Hysteria2，需升级 Clash Verge Rev、Mihomo Party 或 sing-box）。'
    ],
    practicalCases: [
      '如资料底稿中极连云标注支持 Trojan 与 Shadowsocks，光年梯主打经典 SS 协议，神行加速与九云标注采用 VLESS 协议，Lumina 标注 Hysteria2 混合架构。'
    ],
    relatedProviderNote: '使用硬性筛选器时，若仅持有较旧客户端内核，请避开要求专属新版内核的协议限制。',
    verifiedAt: '2026-12-10'
  },
  {
    slug: 'ip-types',
    title: '原生 IP、家宽住宅 IP 与流媒体/AI 风控边界解析',
    eyebrow: 'EXIT IP & RISK // 04',
    summary:
      '数据中心广播 IP、本土原生 IP 与住宅宽带 IP 在 ASN 归属和风控评分上完全不同；多人共享同一出口 IP 时，任何人的高频异常请求都可能触发目标平台限制。',
    definition:
      '目标网站（如流媒体平台、AI 对话应用、海外电商平台）通过查询来访 IP 的 ASN 类型（托管机房 Hosting vs 家庭宽带 ISP）、IP 地理位置库一致性以及历史请求信誉分，来决定是否放行服务或弹出验证码/封禁策略。',
    keyFacts: [
      { label: '普通数据中心 IP', value: 'Hosting ASN（云主机/机房段）', note: '带宽大成本低，但易被 AI 服务与流媒体标记限制' },
      { label: '本土原生 IP', value: '注册地与机房所在地一致的机房/商业 IP', note: '部分服务通过 DNS 分流或原生节点改善区域版权识别' },
      { label: '住宅 / 家宽 IP', value: 'ISP 家庭宽带 ASN 段', note: '风控容忍度较高，但真实独享家宽成本极高，机场多为共享出口或特定落地' }
    ],
    technicalBoundaries: [
      '即便服务商宣称“原生 IP 解锁 ChatGPT/Netflix”，在多人高并发共享同一个出口 IP 的机场环境下，仍可能因同节点其他用户触发风控而出现临时滑块、403 或账号受限提示。',
      '涉及重要资金账户、独立开发者控制台或需要高账号孤立性的业务，不应混用公共机场节点，并应明确核对目标平台自身的服务条款。'
    ],
    practicalCases: [
      '极连云品牌专栏已特别澄清：“极连云IP”并非独立静态家宽售卖产品，而是其节点落地出口属性的用户高频检索词。'
    ],
    relatedProviderNote: '访问 AI 工具与流媒体时，建议先检查客户端分流是否命中对应专用组，并保留至少 1 个冷门区域或独立备用节点。',
    verifiedAt: '2026-12-10'
  }
];
