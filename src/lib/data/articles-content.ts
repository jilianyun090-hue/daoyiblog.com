// NEXUS GUIDE V4.1 首期核心发布文章正文库（严格覆盖 25 篇 phase1_core 选题）
// 43 篇 draft_needs_evidence 选题因缺少独立实测或核验依据，不在此模块生成正式发布正文。

export interface ArticleFactRow {
  dimension: string;
  fact: string;
  basis: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface ArticleSourceRef {
  label: string;
  ref: string;
}

export interface ArticleRelatedLink {
  label: string;
  href: string;
}

export interface Phase1ArticleContent {
  slug: string;
  directAnswer: string;
  factsTable: ArticleFactRow[];
  sections: ArticleSection[];
  limitations: string[];
  sources: ArticleSourceRef[];
  relatedLinks: ArticleRelatedLink[];
  authorTeam: 'NEXUS GUIDE 网络工程编辑组';
  publishedAt: '2026-12-10';
  updatedAt: '2026-12-10';
}

export const PHASE1_ARTICLES_CONTENT: Record<string, Phase1ArticleContent> = {
  'airport-exclusion-framework': {
    slug: 'airport-exclusion-framework',
    directAnswer:
      '机场选购应先设定不可妥协的硬性购买约束，通过四级排除漏斗淘汰不兼容服务，而非盲从综合排名。按计费周期、月均预算与流量下限、传输架构声称及通用客户端兼容性逐层过滤后，可将 57 条建档记录收敛至少数候选，再核查参考资料中的未核验边界。',
    factsTable: [
      {
        dimension: '第一级：计费周期边界',
        fact: '区分 monthly、yearly 与 one_time 一次性包',
        basis: 'providers.ts 套餐字段 billingCycle；一次性流量包不可直接折算月价'
      },
      {
        dimension: '第二级：预算与单价口径',
        fact: '核对 monthlyEquivalentCNY（元/月）与 unitPricePerGB（元/GB）',
        basis: '例如极连云基础套餐 ¥15.50/月 对应 100GB（¥0.155/GB），均为未独立核验录入数据'
      },
      {
        dimension: '第三级：月度等效流量',
        fact: '使用 monthlyTrafficEquivalentGB 统一折算年付总配额',
        basis: '避免将标注年度总流量的套餐误判为单月可用额度'
      },
      {
        dimension: '第四级：客户端与冲突标记',
        fact: '排查 conflicts 冲突记录与停更内核兼容风险',
        basis: '如原版 Clash 已停更不支持 VLESS-Reality/Hysteria2；部分品牌有专用端限制报告待核验'
      }
    ],
    sections: [
      {
        heading: '为什么传统「推荐榜单」在真实购买中容易失效',
        paragraphs: [
          '公开网络中的各类「机场推荐榜单」通常只给出单一主观名次，却隐藏了用户真实的购买约束。一位只需要每月 ¥20 以内纯月付试错的轻度用户，与一位需要大流量、支持 Clash Verge Rev 通用订阅且接受年付的开发者，适用的套餐结构完全不同。',
          '更常见的问题在于将不同计费周期、不同流量重置规则与未核验的峰值带宽宣传混排。在 NEXUS GUIDE 台账中，47 家有公开套餐的品牌包含 193 条套餐记录，另有 10 家资料待补全（pending_details）及 2 家风险归档（risk_archived）。只有先做硬性排除，才能避免把不满足前置条件的服务纳入备选。'
        ]
      },
      {
        heading: '四级硬性排除决策树：周期、预算、流量与架构',
        paragraphs: [
          '第一级排除应锁定计费周期（billingCycle）。对尚未建立信任的新服务，优先限定月付（monthly）可显著降低资金沉没风险；若仅看年付折算价，虽然部分品牌入门年付折合 ¥7.08–¥10.00/月，但实际需一次性预付 ¥85.00–¥120.00。至于标注「不限时」的一次性流量包（one_time，如极连云不限时套餐 ¥399.00/600GB，折合 ¥0.665/GB），其「永久有效」宣传尚未独立核验，更不宜与常规月付混淆比价。',
          '第二、三级排除应同时约束月均预算上限（maxMonthlyCNY）与最低月均等效流量（monthlyTrafficEquivalentGB）。在筛选脚本中，所有缺失明确金额或流量数值的「免费/低价试用」条目（如标注 trial_ambiguous 的条目）以及标注 priceAmbiguous 的条目不得冒充合格。第四级则结合本地宽带运营商，依据来源声称筛选专线（IPLC/IEPL）、BGP 中转或直连架构，并核对客户端支持协议。'
        ]
      },
      {
        heading: '客户端兼容性与品牌名称边界核查',
        paragraphs: [
          '在选定协议维度时，必须同步确认自己手头客户端内核是否兼容。例如原版 Clash for Windows 已归档停更，无法解析现代机场常见的 VLESS-Reality 或 Hysteria2 协议，需迁移至基于 Mihomo 的 Clash Verge Rev 或 sing-box。部分老牌服务（如光年梯）在第三方资料中存在常规套餐限制通用订阅、转向自研客户端的待核验报告，需要通用订阅的用户应在排除阶段提前过滤。',
          '此外，核对具体品牌时应严格区分品牌主体与衍生检索词的边界。以极连云为例，其资料声称采用 IEPL/IPLC 专线并支持 Trojan 与 Shadowsocks，同时存在「极连云IP」「极连云加速器」「极连云加速VPN」等搜索关联词；站内建档明确指出目前无证据证明其存在独立静态 IP 产品或独立 VPN 产品线，且资料中所称 2.5Gbps 峰值、原生 IP 解锁、不限设备与 7×24 小时售后均属来源声称（verified: false），不能直接视作购买保障。'
        ]
      },
      {
        heading: '收敛候选后的购买前最小化试错步骤',
        paragraphs: [
          '完成四级排除并收敛至 2–3 家候选后，应在最小成本前提下完成核验：首先检查服务商站点是否存在明文 HTTP 或跨品牌域名复用等安全警示（urlSecurityWarnings）；其次确认优惠码（如资料中标注 couponStatus: unverified 的代码）在结账页是否实际生效且适用目标周期；最后优先选择单月最低可用档位，结合本地晚高峰实际连通状况再决定是否长期续费。'
        ]
      }
    ],
    limitations: [
      '站内 57 家品牌的基础价格、流量与线路类型均来源于用户提交与第三方目录资料（user_supplied_unverified），尚未完成独立购买与持续实测核验。',
      '排除式筛选逻辑仅能确保套餐公开字段与本地约束匹配，无法预判商家后续跑路风险、动态节点变更或目标流媒体/AI 平台突发风控调整。'
    ],
    sources: [
      { label: '站内品牌与套餐标准台账', ref: 'src/lib/data/providers.ts' },
      { label: '站内硬性排除筛选器规则实现', ref: 'src/lib/components/HardExclusionSelector.svelte' },
      { label: '客户端内核与协议兼容性目录', ref: 'src/lib/data/clients.ts' }
    ],
    relatedLinks: [
      { label: '使用排除式选购器 (/choose/)', href: '/choose/' },
      { label: '查看客观排行与席位披露 (/top/)', href: '/top/' },
      { label: '全量 57 家建档目录 (/catalog/)', href: '/catalog/' },
      { label: '极连云资料与境界核对档案 (/service/jilianyun/)', href: '/service/jilianyun/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'ranking-sensitivity-to-constraints': {
    slug: 'ranking-sensitivity-to-constraints',
    directAnswer:
      '不存在适用于所有人的「唯一第一名」机场排行榜，因为排序结果对计费周期、预算上限、流量口径与协议要求高度敏感。当筛选条件从默认合作展示序切换为纯月付、单 GB 成本或通用客户端要求时，候选集合与名次分布会发生结构性重排。',
    factsTable: [
      {
        dimension: '默认展示序隔离机制',
        fact: 'TOP8_ORDER 为固定合作席位展示序，其余正常品牌采用确定性洗牌',
        basis: 'providers.ts 中 isTop8 / placement 与 deterministicShuffle 规范'
      },
      {
        dimension: '年付 vs 月付门槛切换',
        fact: '年付折合可低至 ¥7.08–¥8.00/月，纯月付主流入门集中于 ¥6.00–¥20.00/月',
        basis: '切换 billingCycle === "monthly" 时，纯年付低价档位立即被剔除'
      },
      {
        dimension: '不确定字段处理原则',
        fact: 'priceAmbiguous 或 trial_ambiguous 条目不参与最低月价竞排',
        basis: '如试用无确定金额/流量数值的记录在硬筛选中按未知排除'
      },
      {
        dimension: '单位流量成本差异',
        fact: '同品牌不同周期单价可相差 4–5 倍（如月付 ¥0.155/GB vs 不限时 ¥0.665/GB）',
        basis: 'providers.ts unitPricePerGB 计算字段（均基于未核验输入价格）'
      }
    ],
    sections: [
      {
        heading: '固定推荐席位与客观约束排序的工程隔离',
        paragraphs: [
          '为了避免商业合作席位误导客观筛选，NEXUS GUIDE 在数据层严格区分了「合作展示序」与「客观属性矩阵」。providers.ts 明确定义了固定前八席位（TOP8_ORDER，包含极连云、光年梯、快狸、大佬云、速界、瞬云、环球梯、神行加速），其 placement 标记为 sponsored；其余正常建档品牌则采用基于 FNV-1a 与 Mulberry32 的确定性洗牌（deterministicShuffle）。',
          '一旦用户在筛选界面或排行榜中激活任何硬性条件（如限制月付预算不超过 ¥20/月、或要求月均等效流量 ≥200GB），决定候选是否入围的就不再是展示排名，而是每条套餐自身的标准化字段。'
        ]
      },
      {
        heading: '计费周期与流量归一化造成的名次剧烈漂移',
        paragraphs: [
          '最容易被忽略的敏感度来自计费周期（billingCycle）。许多品牌通过推出 45GB–60GB/月的「轻量年付版」把折合月价压低到 ¥7.08–¥8.25/月；但如果用户的硬约束是「只接受月付试错」，这些轻量年付档位会被全部剔除，候选池立刻转为月付档位（如部分品牌 ¥6.00–¥19.88/月 起步），原本排在后面的纯月付高性价比套餐就会跃升至前列。',
          '同样的敏感度也体现在流量归一化上。如果某款年付套餐标注的是「年度总流量」而非「每月重置流量」，其月度等效流量（monthlyTrafficEquivalentGB）必须除以 12 计算。一旦按每 GB 有效成本（unitPricePerGB）重排，不同档位与不同品牌之间的名次会出现彻底洗牌。'
        ]
      },
      {
        heading: '为什么未知项与冲突项绝不能「自动算作合格」',
        paragraphs: [
          '在多品牌横向比较中，部分宣传信息存在字段缺失或前后矛盾。例如部分品牌资料中的试用体验没有确定金额或流量（trial_ambiguous），或者存在折扣适用口径冲突、折合月价四舍五入偏差、甚至缺少套餐详情（pending_details）。',
          '如果排序算法允许 null 值或模糊宣传语通过过滤，模糊宣传反而会占尽便宜。因此规范的做法是「未知即排除」：凡是未提供明确月度等效费用、缺少所需协议字段或存在第三方通用客户端冲突报告的条目，在启用对应硬约束时都会被移出匹配队列并明确列出排除原因。'
        ]
      },
      {
        heading: '如何利用排序敏感度做稳健决策',
        paragraphs: [
          '阅读任何排行榜时，建议至少切换两组条件观察结果变化：第一组为「纯月付 + 月均预算上限 + 实际月流量下限」，第二组为「放宽到年付 + 要求通用客户端兼容性」。如果某个候选在你的两组核心约束下都能留存，且不存在严重字段冲突或 URL 安全警告，其匹配度远高于仅在默认榜单排名靠前但条件不符的品牌。'
        ]
      }
    ],
    limitations: [
      '当前价格矩阵与单 GB 成本计算基于来源提交的标牌价格，未计入支付网关手续费与未核验优惠码（couponStatus: unverified）的实际折后变动。',
      '部分品牌宣称的节点倍率（如 1.0x vs 1.5x–2.0x）尚未经独立实测校验，若高频使用高倍率节点，实际可用有效流量会低于标称配额。'
    ],
    sources: [
      { label: '站内品牌数据库与洗牌算法定义', ref: 'src/lib/data/providers.ts' },
      { label: '数据强校验脚本与冲突清单', ref: 'scripts/validate-data.mjs' },
      { label: '硬性排除筛选器实现', ref: 'src/lib/components/HardExclusionSelector.svelte' }
    ],
    relatedLinks: [
      { label: '机场排行榜 (/top/)', href: '/top/' },
      { label: '多维套餐比较 (/compare/)', href: '/compare/' },
      { label: '按预算筛选 (/choose/budget/)', href: '/choose/budget/' },
      { label: '全量品牌目录 (/catalog/)', href: '/catalog/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'vpn-vs-personal-subscription': {
    slug: 'vpn-vs-personal-subscription',
    directAnswer:
      '企业远程接入 VPN 与个人网络订阅属两类不同架构。前者基于 IPsec 或 WireGuard 建立三层全隧道并受企业身份与合规审计；后者多采用 Shadowsocks、Trojan、VLESS 等代理协议配合规则分流，选购前须先区分接入边界。',
    factsTable: [
      {
        dimension: '工作网络层级',
        fact: '企业 VPN 为 L3 IP 虚拟网卡全隧道；个人代理多为 L4/L7 代理端口或规则 TUN',
        basis: 'RFC 4301 (IPsec) / WireGuard 路由加密 vs RFC 1928 (SOCKS5) 与应用代理规范'
      },
      {
        dimension: '身份认证与管理',
        fact: '企业侧依赖证书、SSO、MFA 与终端准入审计',
        basis: '个人机场订阅通常仅凭订阅 Token URL、UUID 或密码鉴权，无企业级身份隔离'
      },
      {
        dimension: '分流控制粒度',
        fact: '企业多采用集中下发静态路由表或全流量回源（Full Tunnel）',
        basis: '代理客户端（Mihomo/sing-box）支持基于域名、GeoSite 与应用进程的细粒度分流'
      },
      {
        dimension: '跨境合规与用途边界',
        fact: '企业跨境办公须遵循企业合规接入与当地法律法规',
        basis: '严禁将个人共享代理服务混用于承载公司内部受控业务或敏感生产数据'
      }
    ],
    sections: [
      {
        heading: '协议栈本质差异：三层加密隧道 vs 应用层规则代理',
        paragraphs: [
          '在技术标准语境中，VPN（Virtual Private Network）的核心目标是在公网之上模拟出一条直通私有内网的三层加密链路。无论是 RFC 4301 定义的 IPsec 架构，还是现代内核态的 WireGuard，它在操作系统层面创建一个虚拟网络接口，将发往目标网段（或全网 `0.0.0.0/0`）的原始 IP 数据包完整封装后送往企业网关。',
          '相比之下，中文语境下常被宽泛称作「VPN/梯子」的个人机场订阅，底层绝大多数并非标准三层企业 VPN，而是运行在传输层或应用层之上的代理协议（如 Shadowsocks、Trojan、VLESS、Hysteria2）。客户端在本地监听 HTTP/SOCKS5 端口或通过 TUN 接管流量后，先按域名规则判断直连或代理，再将目标请求封装发往境外代理节点。'
        ]
      },
      {
        heading: '办公合规审计与账号孤立性边界',
        paragraphs: [
          '企业远程接入场景的核心诉求不是「绕过流媒体地区限制」，而是内网资源可达性、身份强认证（MFA/设备证书）、传输防窃听以及完整的审计合规记录。企业 IT 部门通常需要知道哪台受控终端在何时访问了内部代码库或 ERP 系统。',
          '个人代理订阅服务则通常由匿名或半匿名商业主体运营，多用户共享同一批境外出口 IP。在共享出口环境下，既无法提供受法律约束的数据处理协议（DPA）与 SLA 书面赔付合同，也存在同一出口 IP 被其他用户滥用导致目标平台触发风控的风险。因此，涉及公司内网接入、源码权限或财务系统时，必须使用企业授权的专用接入方案，不得混用个人订阅。'
        ]
      },
      {
        heading: '分流粒度与本地网络干扰对比',
        paragraphs: [
          '当企业 VPN 开启全局回源（Full Tunnel）时，所有外网流量都会先绕回公司总部出口，虽然满足了统一安全过滤要求，但往往会导致日常网页、本地云盘或视频会议延迟升高。',
          '现代个人代理客户端（如 Clash Verge Rev、sing-box、Surge）则把细粒度分流作为核心能力：本地通过 `.mrs`/`.srs` 二进制规则集将国内直连流量、局域网设备流量与跨境访问流量精确剥离。理解这一点可以避免「以为买了企业级 VPN 却收到机场订阅链接」或「用个人代理替代内网穿透」的选型错配。'
        ]
      },
      {
        heading: '如何按真实场景做决策纠偏',
        paragraphs: [
          '如果你需要连接公司或高校内网资源，应向所在机构的 IT 部门获取官方授权的 SSL VPN、IPsec 或 WireGuard 配置文件；如果你是个人用户，需要合法访问海外公开学术资料、开源代码仓库或授权的国际数字服务，应优先在支持现代开源客户端的框架下，核验条款边界、避免敏感账号混用并控制消费试错成本。'
        ]
      }
    ],
    limitations: [
      '部分商业个人代理品牌在营销文案中会将自身统称为「VPN」或「加速VPN」，但实际技术架构仍为通用代理协议订阅，购买前须核对支持的协议与客户端类型。',
      '跨境网络工具的使用与企业数据出境均受所在地法律法规及雇主信息安全政策约束，本文仅做技术架构科普，不构成合规建议。'
    ],
    sources: [
      { label: 'IETF RFC 4301 IPsec 安全架构', ref: 'https://datatracker.ietf.org/doc/html/rfc4301' },
      { label: '站内代理协议演进对照档案', ref: 'src/lib/data/network-topics.ts' },
      { label: '站内客户端架构与支持协议矩阵', ref: 'src/lib/data/clients.ts' }
    ],
    relatedLinks: [
      { label: 'VPN 场景选购与概念纠偏 (/choose/vpn/)', href: '/choose/vpn/' },
      { label: '核心代理协议语义对照 (/network/protocols/)', href: '/network/protocols/' },
      { label: 'HTTP CONNECT 与 SOCKS5 语义', href: '/articles/http-connect-vs-socks5-semantics/' },
      { label: '客户端推荐矩阵 (/software/)', href: '/software/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'ladder-family-vs-personal-isolation': {
    slug: 'ladder-family-vs-personal-isolation',
    directAnswer:
      '家庭多人共享与个人独立使用对订阅架构和隔离策略的要求完全不同。家庭场景侧重路由器或旁路由统一网关、并发在线 IP 上限与大流量视频配额控制；个人使用若涉及开发者平台、支付或海外 AI 账号，则必须重视出口 IP 隔离与订阅凭据独立，避免连带风控与配额被耗尽。',
    factsTable: [
      {
        dimension: '并发计量常见口径',
        fact: '面板多统计「同时在线 IP 数」，而非真实终端硬件个数',
        basis: '家庭路由同一出口 IP 仅计 1 个在线 IP；多人分持移动流量则各自占用 1 个 IP'
      },
      {
        dimension: '「不限设备」宣传边界',
        fact: '部分品牌文案标注不限设备，但均处于未独立核验状态（verified: false）',
        basis: 'providers.ts 提示需防范服务条款中的防滥用并发风控规则'
      },
      {
        dimension: '家庭大流量消耗风险',
        fact: '4K 视频流媒体与系统后台更新可快速耗尽 100–200GB/月 套餐',
        basis: '未做设备分流与 BT/大文件直连拦截时，多人共享易提前触发断流'
      },
      {
        dimension: '账号与订阅隔离原则',
        fact: '敏感工作/AI 账号不应与公共家庭娱乐出口混用',
        basis: '防止同出口异常请求频率导致平台验证码或账号风控牵连'
      }
    ],
    sections: [
      {
        heading: '理解「不限设备」与同时在线 IP 统计的真实差异',
        paragraphs: [
          '在机场产品资料中，常见「不限设备」「不限客户端数量」等表述（例如站内台账中极连云、光年梯、快狸等来源描述均有类似声称，但均标记为未独立核验）。从后端面板（如 SSPanel、V2Board、Xboard）的工程实现来看，绝大多数服务商无法直接识别终端硬件序列号，实际执行并发控制依赖的是服务端实时统计的「同时在线源 IP 数」。',
          '这一机制导致两种截然不同的家庭使用结果：如果全家设备都连接在同一个部署了透明代理的家庭路由器（或旁路由）之下，对外只呈现 1 个家庭宽带公网 IP，几乎不会触发并发 IP 限制；但如果家庭成员各自在手机 5G 网络下同时使用同一份订阅，每台设备都会在基站切换或并发请求时产生独立的公网 IP，若服务商隐含了防共享风控阈值，就可能触发限流或封禁。'
        ]
      },
      {
        heading: '家庭共享拓扑：旁路由集中接管 vs 终端各自独立分流',
        paragraphs: [
          '在家庭环境中采用路由器或旁路由作为统一网关的优势在于免去电视盒子、游戏机逐台配置客户端的麻烦，并能集中维护一份规则集。但集中网关同样会放大配置失误的影响：一旦未做好私网网段与国内流媒体直连分流，智能电视播放高码率流媒体、游戏机下载更新补丁或下载软件的流量会瞬间消耗月度配额。',
          '更稳妥的家庭拓扑是将「大流量娱乐分流」与「基础信息查询」分离，通过策略组把常规国内 CDN 与大文件更新域名锁定在 DIRECT，仅让明确需要跨境访问的域名走代理出口，并关闭路由器端不必要的日志外传与局域网开放端口。'
        ]
      },
      {
        heading: '个人高敏账号为什么必须与家庭共享隔离',
        paragraphs: [
          '当家庭成员或室友共享同一个节点出口时，某个人的高频网页抓取、自动化脚本或频繁切换地区登录，都会拉低目标平台对该出口 IP 的信誉评分。如果用户同时使用该出口登录海外代码托管 console、外币支付后台或付费 AI 订阅账号，极易遭遇人机验证拦截甚至地区异常封控。',
          '因此，即便预算有限，涉及个人重要数字资产与生产工具的场景也应保持独立订阅或固定专用低拥挤区域节点，并在浏览器中使用独立的配置档案（Profile），与家庭共享终端的日常娱乐流量做逻辑隔离。'
        ]
      },
      {
        heading: '订阅链接分发与本地规则安全管理',
        paragraphs: [
          '向家人协助配置客户端时，切勿将包含订阅 Token 的完整 URL 或导出配置文件长期留存在公共聊天群或未加密的网盘共享文件夹中。一旦家庭成员误将带订阅的配置文件发给第三方求助排障，等同于直接泄露订阅控制权。建议在配置完成后开启客户端本地覆写（如 Clash Verge Rev 的 Merge 或 Stash Overrides），确保不同终端各取所需而不相互覆盖策略。'
        ]
      }
    ],
    limitations: [
      '各家服务商真实的「同时在线 IP 上限」与共享容忍度往往写在其后台用户协议或动态风控规则中，本指南无法替代对目标商家最新 ToS 的逐条核对。',
      '家用路由器直接运行现代加密代理协议时，性能受限于路由器 CPU 算力（尤其是无 AES-NI/ARMv8 硬件加密加速的入门型号），高吞吐表现无法保证。'
    ],
    sources: [
      { label: '站内品牌设备并发声称台账', ref: 'src/lib/data/providers.ts' },
      { label: '家庭多端场景选购指导', ref: 'src/lib/data/clients.ts' },
      { label: '出口 IP 类型与共享风控说明', ref: 'src/lib/data/network-topics.ts' }
    ],
    relatedLinks: [
      { label: '家庭多端选购入口 (/choose/family/)', href: '/choose/family/' },
      { label: '代理开启后局域网设备不可见排查', href: '/articles/lan-devices-unreachable-under-proxy/' },
      { label: 'v2rayN 配置备份哪些字段不宜公开', href: '/articles/v2rayn-backup-sensitive-fields/' },
      { label: '如何区分账号限制与网络故障', href: '/articles/account-restriction-vs-network-failure/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'mihomo-rule-providers-mechanism': {
    slug: 'mihomo-rule-providers-mechanism',
    directAnswer:
      'Mihomo（Clash Meta）通过 rule-providers 将分流规则从主 YAML 解耦为独立资源。内核按 interval 周期发起带 ETag 校验的 HTTP 请求拉取规则，支持 mrs 二进制与 yaml/text 格式，并在远端不可达时回退本地 path 缓存。',
    factsTable: [
      {
        dimension: '规则编码格式 (format)',
        fact: '支持 mrs（二进制）、yaml、text 三种格式',
        basis: 'MetaCubeX/mihomo 官方文档：mrs 将域名与 IP CIDR 预编译，大幅降低内存与启动耗时'
      },
      {
        dimension: '规则行为类型 (behavior)',
        fact: '支持 domain、ipcidr、classical 三类匹配模型',
        basis: 'mrs 格式当前仅适用于 domain 与 ipcidr，classical 需使用 yaml/text'
      },
      {
        dimension: '更新调度与缓存校验',
        fact: '依赖 interval（单位：秒，如 86400）配合 HTTP ETag / If-None-Match',
        basis: '远端资源未变更时返回 304 Not Modified，避免重复下载全量规则集'
      },
      {
        dimension: '离线降级与容错边界',
        fact: '首次下载后写入本地 path 路径，后续拉取失败自动回退本地缓存',
        basis: '若首次启动无本地缓存且拉取节点受阻，将导致对应规则组初始化失败'
      }
    ],
    sections: [
      {
        heading: '从主配置文件解耦：rule-providers 的架构意义',
        paragraphs: [
          '在早期代理配置中，数万条域名与 IP CIDR 规则被直接硬编码在主配置文件的 `rules` 数组中。这种做法不仅使机场订阅文件动辄数兆字节、每次节点更新都重复传输冗余规则，也让用户无法独立更新分流数据库。',
          'Mihomo 引入的 `rule-providers` 将规则集抽象为命名数据提供者，主配置只需要通过 `RULE-SET,provider_name,POLICY` 引用该集合即可。机场只需维护节点列表，规则集则交由社区维护的独立仓库或客户端覆写独立演进，从而实现了「节点订阅」与「分流逻辑」的关注点分离。'
        ]
      },
      {
        heading: 'mrs 二进制格式 vs yaml / text 的解析与内存开销',
        paragraphs: [
          '在 Mihomo 生态中，当规则集规模达到数万至数十万条时，文本格式的解析成本会急剧放大。`yaml` 与 `text` 格式在每次内核启动或重载时都需要经过文本分词、正则/前缀构建并分配大量 Go 堆内存，对内存受限的嵌入式路由器或移动端极不友好。',
          '为此，Mihomo 推出了 `.mrs`（Mihomo Rule-Set）二进制格式，对 `domain`（采用高效前缀/后缀树结构）与 `ipcidr`（采用压缩基数树）完成离线预编译。客户端拉取 `.mrs` 文件后无需再执行耗时的文本解析与树构建，可近乎零解析延迟直接加载进内存参与报文匹配，但代价是仅支持纯域名或纯 IP 段（不支持 `classical` 混合进程名/端口规则）。'
        ]
      },
      {
        heading: 'interval 定时更新、ETag 协商与自举死锁隐患',
        paragraphs: [
          'Mihomo 在初始化和运行期会按照配置中的 `interval` 秒数定期检查远程 `url` 更新。为了节省带宽，内核在发送 HTTP 请求时会携带上次缓存响应的 `ETag`（通过 `If-None-Match` 头）。如果上游规则仓库没有新提交，服务器返回 `304 Not Modified`，内核直接跳过覆写磁盘上的 `path` 文件。',
          '工程部署中一个常见陷阱是「代理自举死锁」：当 `rule-providers` 的 `url` 位于 GitHub Raw 等在本地网络直连受阻的地址，而用户首次运行配置且本地 `path` 尚无缓存文件时，若未在配置中为该 `provider` 指定可用的代理策略组（`proxy` 字段）或使用可直连镜像，Mihomo 可能卡在初始化下载阶段导致规则未能生效。因此建议始终为首次配置保留可靠的本地快照或明确设置 `proxy` 出口策略。'
        ]
      },
      {
        heading: '在 Clash Verge Rev / Mihomo Party 中的安全覆写实践',
        paragraphs: [
          '借助 Clash Verge Rev 的 Merge 或 Script 覆写，用户可以在保留机场订阅自动更新的前提下插入自定义 `rule-providers`。但在引入第三方规则源时需具备供应链安全意识：一条恶意注入的远程 `classical` 规则或域名集合可以把敏感金融、开发平台或内网地址悄悄导向未知代理节点。建议优先选用高透明度开源仓库发布的标准规则集，并定期检查客户端日志中 `rule-providers` 的加载状态。'
        ]
      }
    ],
    limitations: [
      'Mihomo 的 `rule-providers` 语法与 `.mrs` 二进制格式无法被已停更的原版 Clash 内核识别，需使用 Clash Verge Rev、Clash Party 或兼容 Mihomo 1.18+ 的客户端。',
      '如果本地设备时间严重偏差导致远程 HTTPS 规则仓库 TLS 校验失败，规则集合更新将被中止并持续停留在旧版本缓存。'
    ],
    sources: [
      { label: 'MetaCubeX / Mihomo 官方文档（Rule Providers）', ref: 'https://wiki.metacubex.one/config/rule-providers/' },
      { label: 'MetaCubeX / Mihomo GitHub 开源仓库', ref: 'https://github.com/MetaCubeX/mihomo' },
      { label: '站内客户端支持档案', ref: 'src/lib/data/clients.ts' }
    ],
    relatedLinks: [
      { label: 'Mihomo 与 Clash Party 指南 (/software/mihomo/)', href: '/software/mihomo/' },
      { label: 'Clash Verge Rev 指南 (/software/clash-verge-rev/)', href: '/software/clash-verge-rev/' },
      { label: 'sing-box 路由规则域名匹配方式', href: '/articles/sing-box-route-domain-matching/' },
      { label: '客户端配置与导入教程 (/answers/client-setup/)', href: '/answers/client-setup/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'v2rayn-backup-sensitive-fields': {
    slug: 'v2rayn-backup-sensitive-fields',
    directAnswer:
      '排查 v2rayN 故障求助时，严禁直接打包发送 guiConfigs 目录或完整 config.json。这些文件存储了明文订阅链接 Token、节点 UUID、Shadowsocks/Trojan 密码、Reality 参数及本地端口凭据，外泄等同于交出账号使用权。',
    factsTable: [
      {
        dimension: '订阅配置数据库 (guiNDB.db / SubItem)',
        fact: '含完整 `url` 订阅链接及查询参数 Token',
        basis: 'v2rayN 开源配置结构：任何持有订阅 URL 的人均可拉取全部最新节点并消耗套餐流量'
      },
      {
        dimension: '协议身份凭据 (config.json outbounds)',
        fact: '含 `id` (UUID)、`password`、`secretKey` (WireGuard) 等字段',
        basis: 'Xray-core / sing-box 运行时配置文件由 v2rayN 自动生成并包含明文认证凭证'
      },
      {
        dimension: '传输层与伪装参数',
        fact: '含 `address`（入口/落地域名或 IP）、`port`、`sni`、`shortId`',
        basis: '暴露上游服务商私有入口地址与节点拓扑，可能触发机场封号风控'
      },
      {
        dimension: '本地入站与日志暴露面',
        fact: '含 `inbounds` 监听地址、`allowLan` 状态及调试日志请求记录',
        basis: '开放 Allow LAN 且无认证时，同局域网设备可直接复用你的本地代理端口'
      }
    ],
    sections: [
      {
        heading: '订阅 Token 泄露与单节点泄露的危害差异',
        paragraphs: [
          '很多用户误以为「只截图了一个配置文件，没发机场账号密码就安全」。实际上在代理架构中，订阅链接（`https://domain/api/v1/client/subscribe?token=...`）就是无密码鉴权的凭证入口。',
          '一旦带有 `token=` 或随机路径的订阅 URL 留在截图、导出备份或报错日志中并被上传到公共论坛，任何人都可以直接将该链接导入自己的客户端。这不仅会迅速耗尽你的月度或一次性流量包，还会因为多地 IP 高并发在线触发服务商的防共享封控，导致账号直接被停用。'
        ]
      },
      {
        heading: '拆解 v2rayN 目录下的敏感文件分布',
        paragraphs: [
          '在 2dust/v2rayN 的标准绿色运行目录中，最核心的持久化数据位于 `guiConfigs` 文件夹（新版使用 SQLite 数据库 `guiNDB.db`，旧版使用 `guiNConfig.json`）。这里集中保存了所有订阅源 URL、自定义路由规则、分组策略以及节点列表原始参数。',
          '此外，每当用户切换节点或启动核心时，v2rayN 会在 `binConfigs` 或临时运行目录生成传递给 Xray-core 或 sing-box 的实际 `config.json`（或 Clash/Mihomo 临时 YAML）。该文件虽然不包含订阅管理地址，却完整展开了当前活跃节点的服务器地址、端口、UUID、密码、TLS SNI 与 Reality 参数，同样属于不可直接公开的文件。'
        ]
      },
      {
        heading: '求助排障前必须遮盖或替换的高危字段清单',
        paragraphs: [
          '如果需要向开源社区提交 Issue 或在技术群组核对路由/DNS 配置错误，应只截取或复制必要的局部配置，并对以下字段逐一替换脱敏：1）订阅项中的 `url` 全路径；2）`outbounds` 中 `vnext`/`servers` 下的 `address`、`port`、`id`（UUID）与 `password`；3）`streamSettings` 中的 `realitySettings.publicKey` 与 `shortId`；4）若使用 WireGuard 出站，必须删除 `secretKey`。',
          '同时检查 `inbounds` 段落是否开启了局域网共享（监听 `0.0.0.0`）以及是否配置了本地 HTTP/SOCKS 用户名密码；在上传客户端运行日志前，建议将日志级别从 Debug 调回 Warning，防止本地访问域名历史与内部端口信息随日志一同外传。'
        ]
      },
      {
        heading: '发现配置文件意外外泄后的应急止损',
        paragraphs: [
          '如果不慎将未脱敏的备份或订阅链接发送到了公开仓库、贴吧或群聊，第一时间不要仅在本地修改配置，而应当立即登录服务商用户面板执行「重置订阅链接（Reset Subscription Token）」及重置节点连接密码（UUID）。完成远端令牌轮换后，再在本地 v2rayN 中替换新订阅并删除旧缓存，同时留意近几日面板流量异常波动。'
        ]
      }
    ],
    limitations: [
      'v2rayN 不同大版本（如 6.x 与 7.x 跨平台版）的本地配置存储文件名（JSON vs SQLite `guiNDB.db`）存在演变差异，具体文件位置以所使用版本的官方仓库文档为准。',
      '即使重置了订阅链接，若服务商后端未同步吊销旧节点 UUID（部分面板需要手动重置 UUID/密码），已泄露的单个节点仍可能被继续使用。'
    ],
    sources: [
      { label: '2dust / v2rayN GitHub 官方开源仓库', ref: 'https://github.com/2dust/v2rayN' },
      { label: '站内 v2rayN 安全边界与指南', ref: 'src/lib/data/clients.ts' }
    ],
    relatedLinks: [
      { label: 'v2rayN 客户端档案与安全提示 (/software/v2rayn/)', href: '/software/v2rayn/' },
      { label: '开源发布页签名与哈希核验', href: '/articles/oss-release-signature-checksum-verify/' },
      { label: '付款记录哪些信息不应发给陌生客服', href: '/articles/payment-receipt-sensitive-fields/' },
      { label: '问题解答与排障中心 (/answers/troubleshooting/)', href: '/answers/troubleshooting/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'sing-box-route-domain-matching': {
    slug: 'sing-box-route-domain-matching',
    directAnswer:
      'sing-box 路由支持 domain、domain_suffix、domain_keyword、domain_regex 四种内联匹配及 rule_set（.srs 二进制）。规则按数组自上而下短路评估；精确与后缀匹配开销极低，正则与关键字耗时较高，海量规则应编译为 .srs。',
    factsTable: [
      {
        dimension: 'domain（精确匹配）',
        fact: '仅匹配完全一致的主机名（如 `example.com` 不匹配 `www.example.com`）',
        basis: 'sing-box Route Rule 官方规范：基于哈希表 O(1) 查找'
      },
      {
        dimension: 'domain_suffix（后缀匹配）',
        fact: '匹配域本身及其所有子域（依节点边界对齐，不误匹配相似词根）',
        basis: '例如 `google.com` 匹配 `mail.google.com`，但不会误匹配 `mygoogle.com`'
      },
      {
        dimension: 'domain_keyword / domain_regex',
        fact: '执行子串包含判断或正则表达式引擎匹配',
        basis: '无法使用高效前缀树索引，条数过多时会在高并发连接下产生显著延迟与 CPU 占用'
      },
      {
        dimension: 'rule_set (.srs 二进制)',
        fact: '通过 `rule_set` 引用预编译的 `.srs` 本地或远程规则集',
        basis: 'sing-box 1.8+ 推荐方案，替代旧版高内存占用的 GeoSite/GeoIP 完整加载'
      }
    ],
    sections: [
      {
        heading: '四种内联域名匹配器的语义边界与常见误用',
        paragraphs: [
          '在编写 sing-box 的 `route.rules` 时，最容易出错的是混淆 `domain` 与 `domain_suffix` 的边界。`domain` 代表严格全等匹配，填入 `"openai.com"` 时，仅当请求的域名恰好是 `openai.com` 才会命中，子域名 `api.openai.com` 或 `chatgpt.com` 均不会触发；若需覆盖主域与下级子域，应使用 `domain_suffix`。',
          '值得注意的是，`domain_suffix` 按 DNS 标签边界（`.`）对齐。填入 `"example.com"`（或 `".example.com"` 在兼容语义下）会匹配 `example.com` 及 `sub.example.com`，但不会错误拦截 `fakeexample.com`。而 `domain_keyword` 则是纯子串匹配，填入 `"google"` 会把任何包含该字母序列的域名一并拉入规则，极易造成误伤，通常仅建议用于极少数明确特征的辅助规则。'
        ]
      },
      {
        heading: '规则列表的短路评估顺序与新版本 Rule Action 演进',
        paragraphs: [
          'sing-box 的路由引擎从上到下依次遍历 `route.rules` 数组，只要当前连接的属性满足某一条规则中的所有条件（单条规则内不同字段之间为 AND 逻辑，同一字段数组内部为 OR 逻辑），就会立即命中并停止向后评估（在 sing-box 1.11+ 引入 `rule action` 后，部分非终结动作如 `sniff` 嗅探与 `resolve` 除外，但 `route`/`reject`/`hijack-dns` 仍执行终结路由）。',
          '这种自上而下的评估意味着「特殊白名单（如局域网域名或需要直连的特定子域）」必须放在「宽泛黑名单或大类规则集」之前。一旦把包含兜底或全量 `domain_suffix` 的规则误置于顶部，后续更精细的分流规则将永远无法被触发。'
        ]
      },
      {
        heading: '从内联数组迁移至 .srs 二进制 rule_set 的性能收益',
        paragraphs: [
          '早期版本或由其他格式转换生成的 JSON 配置常把上万条广告拦截域名或国内直连域名直接塞进内联 `domain_suffix` 数组或加载完整 `geosite.db`。在移动设备（iOS/Android）严格的内存限制（如 iOS NetworkExtension 仅数十 MB 内存上限）下，全量加载文本规则极易引发扩展进程 OOM 崩溃。',
          'sing-box 推出的 `.srs` 二进制规则集格式将 `domain`、`domain_suffix`、`ip_cidr` 等结构预先编译成紧凑的查找树与位图结构，客户端按需挂载单个细分 `rule_set`（例如仅挂载所需的直连集与常见流媒体集），显著减少了内存峰值与首包匹配延迟。'
        ]
      },
      {
        heading: '域名嗅探（Sniffer）与 Fake-IP 对域名匹配的依赖',
        paragraphs: [
          '域名匹配规则能正常工作的前提，是路由器/入站侧确实拿到了「域名」而非裸 IP。如果某桌面应用自己先解析出 IP 再通过 TUN 发起连接，sing-box 看到的最初目标只是一个 IP 地址，此时任何 `domain` / `domain_suffix` 规则都不会命中。',
          '只有配合入站协议嗅探（提取 TLS ClientHello 的 SNI 与 HTTP Host）或开启客户端 Fake-IP 虚拟地址映射反查，路由引擎才能在数据流建立瞬间还原出真实域名并正确走完分流决策。'
        ]
      }
    ],
    limitations: [
      'sing-box 内核版本迭代中对 `route` 与 `dns` 配置结构变更较严格（例如 1.11.0 废弃部分旧式 `inbound` 字段嗅探开关而改为 `route.rules` 中的 `action: sniff`），编写配置须严格对照当前客户端内置内核版本号。',
      '当浏览器开启加密客户端问候（ECH）且未走本地 Fake-IP 时，TLS 明文 SNI 可能呈现为外层公共域名，从而影响基于嗅探的精细域名分流。'
    ],
    sources: [
      { label: 'SagerNet / sing-box 官方路由规则文档', ref: 'https://sing-box.sagernet.org/configuration/route/rule/' },
      { label: 'sing-box Rule-Set (.srs) 规范文档', ref: 'https://sing-box.sagernet.org/configuration/rule-set/' },
      { label: '站内 sing-box 客户端档案', ref: 'src/lib/data/clients.ts' }
    ],
    relatedLinks: [
      { label: 'sing-box 全平台指南 (/software/sing-box/)', href: '/software/sing-box/' },
      { label: 'Hiddify 客户端指南 (/software/hiddify/)', href: '/software/hiddify/' },
      { label: 'Mihomo rule-providers 更新机制', href: '/articles/mihomo-rule-providers-mechanism/' },
      { label: '代理连接中的 SNI 与 DNS 解析关系', href: '/articles/proxy-sni-and-dns-resolution/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'stash-script-permission-review': {
    slug: 'stash-script-permission-review',
    directAnswer:
      'Stash 的 JavaScript 扩展配合 HTTPS MITM 解密时，可读写匹配域名的请求头、Cookie、Authorization 令牌与响应体。启用第三方脚本或覆写前，必须完成源码明文审查、收敛 mitm.hostname 白名单并阻断未授权外发请求。',
    factsTable: [
      {
        dimension: 'http-request / http-response 脚本',
        fact: '可完整读写匹配 URL 的 HTTP Headers 与 Body',
        basis: 'Stash 脚本运行于网络中间人边界，能接触明文会话凭据（Cookie/Bearer Token）'
      },
      {
        dimension: 'MITM 根证书解密范围',
        fact: '仅受限于配置中 `http.mitm` 声明的 hostname 列表',
        basis: '一旦在系统安装并信任本地 CA 根证书，列表内域名的端到端 TLS 加密将在本机解开'
      },
      {
        dimension: '$httpClient 外部通信接口',
        fact: '脚本内可调用 `$httpClient.get/post` 向任意第三方地址发包',
        basis: '恶意脚本可藉此将截取的 Cookie、账号信息或设备标识静默上传至外部服务器'
      },
      {
        dimension: '远程 Overrides 自动更新',
        fact: '订阅外部覆写链接存在后续版本被替换为恶意代码的风险',
        basis: '远程配置拥有同步改写 DNS、规则与脚本 URL 的最高权限'
      }
    ],
    sections: [
      {
        heading: '理解代理客户端本地 MITM 与脚本的真实权限边界',
        paragraphs: [
          '在未开启 MITM（中间人解密）时，HTTPS 流量的载荷受到 TLS 端到端加密保护，代理客户端只能看到目标域名（SNI）与加密字节流。但许多去广告、签到或响应改写脚本功能要求用户在苹果设备系统设置中手动信任客户端生成的本地 CA 根证书，并在配置文件中开启 `mitm`。',
          '一旦这两步生效，客户端就拥有了对 `mitm` 列表内域名的明文解密能力。此时任何匹配对应 URL 正则的 `http-request` 或 `http-response` 脚本，都能像站在服务端入口一样直接读取用户的登录 Cookie、OAuth 刷新令牌、表单密码或支付接口返回数据。'
        ]
      },
      {
        heading: '审查第三方 Stash 脚本与 Overrides 的四个关键检查点',
        paragraphs: [
          '第一，拒绝无法审计的混淆代码。任何经过高度混淆、压缩成单行十六进制数组或通过远端动态 `eval` 加载逻辑的脚本，都应当视为不可信。',
          '第二，全局搜索外部网络请求 API。在脚本代码中查找 `$httpClient`、`fetch` 或隐蔽拼接的域名字符串。如果一个宣称「仅用于本地界面去广告或字幕翻译」的脚本，代码中却出现了向未知个人域名或第三方 Webhook 发送 `$request.headers` 的调用，应立即停止使用。',
          '第三，审查 `script` 的匹配正则（`match`）与 `mitm` 的 `hostname` 列表。确保匹配模式精确锚定目标主机名（例如 `^https://api\\.example\\.com/`），严禁使用 `^https?://.*` 或在 `mitm` 中包含 `*`、金融银行、政务、邮箱或主流云控制台域名。',
          '第四，检查 `http.rewrite` 重定向规则。确认没有被暗中植入将特定网站请求重写到第三方仿冒域名或代理节点的规则。'
        ]
      },
      {
        heading: '最小化部署原则：本地快照与权限隔离',
        paragraphs: [
          '即使审查通过了一份开源社区脚本，也不要直接永久挂载远程浮动地址（如 GitHub 的 `raw.githubusercontent.com/.../main/...`），因为原仓库作者的账号失窃或后续恶意更新会在客户端自动更新覆写时静默下发。',
          '更安全的做法是将经过完整代码审阅的脚本和 Override 片段保存为本地文件或转存至个人受控仓库，在确认无需更新时关闭远程脚本自动拉取；同时建议在 Stash 中备份当前可用配置快照，以便回滚任何异常变更。'
        ]
      },
      {
        heading: '发现异常脚本或疑似凭据泄漏后的处置步骤',
        paragraphs: [
          '若怀疑曾导入存在风险的第三方 Override 或脚本，应按顺序执行清理：首先在 Stash 中禁用并删除对应覆写、脚本及整个 `mitm` 主机名清单；其次进入 iOS「设置 -> 通用 -> 关于本机 -> 证书信任设置」（或 macOS 钥匙串访问），撤销并删除不再使用的本地 MITM 根证书；最后对期间曾在该设备上登录过的敏感网站账号执行登出所有会话与修改密码操作。'
        ]
      }
    ],
    limitations: [
      '部分闭源第三方脚本或商业生态扩展可能仅提供加密封装形式，客观上无法通过人工源码审查确认其内部行为，用户需自行承担对应隐私风险。',
      '关闭 MITM 根证书信任会导致依赖 HTTPS 解密的脚本功能失效，安全性与自动化改写便利性之间需要用户主动权衡。'
    ],
    sources: [
      { label: 'Stash 官方配置与脚本扩展文档', ref: 'https://stash.wiki/' },
      { label: 'Apple 支持：在 iOS/iPadOS 上信任手动安装的根证书', ref: 'https://support.apple.com/zh-cn/102390' },
      { label: '站内 Stash 客户端档案', ref: 'src/lib/data/clients.ts' }
    ],
    relatedLinks: [
      { label: 'Stash 客户端指南 (/software/stash/)', href: '/software/stash/' },
      { label: 'Surge 模块与配置供应链安全', href: '/articles/surge-module-supply-chain-security/' },
      { label: 'Shadowrocket 客户端档案 (/software/shadowrocket/)', href: '/software/shadowrocket/' },
      { label: 'Quantumult X 客户端档案 (/software/quantumult-x/)', href: '/software/quantumult-x/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'surge-module-supply-chain-security': {
    slug: 'surge-module-supply-chain-security',
    directAnswer:
      'Surge 的 .sgmodule 模块支持远程自动更新，一旦托管仓库易主或链接过期被抢注，宽泛的 MITM 通配符与 Script 规则就可能静默下发至本地。保障供应链安全的关键在于审查来源、收敛主机名白名单并尽量以本地静态副本替代浮动远程链接。',
    factsTable: [
      {
        dimension: '远程模块 (.sgmodule) 自动拉取',
        fact: '安装远程模块后更新配置时会重新请求原 URL',
        basis: '远端内容变更可直接追加新的 `[Rule]`、`[MITM]` 与 `[Script]` 指令'
      },
      {
        dimension: '[MITM] hostname 通配符风险',
        fact: '`%APPEND% *` 或过宽域名段会扩大本地 TLS 解密范围',
        basis: 'Surge 官方文档支持 `-hostname` 排除，但错误通配仍会导致高敏域名被本地解密'
      },
      {
        dimension: '[Script] 远程脚本加载',
        fact: '模块内的 `script-path` 可指向另一个独立的远程 JS 文件',
        basis: '形成二次间接依赖，单看 `.sgmodule` 文本本身无法保证外部 JS 长期不变'
      },
      {
        dimension: '最小权限收敛策略',
        fact: '将审查后的 `.sgmodule` 与 JS 本地化并记录 SHA256 校验值',
        basis: '切断浮动远程更新链，防止维护方供应链失陷波及个人设备'
      }
    ],
    sections: [
      {
        heading: '为什么把远程模块当作「配置即代码」看待',
        paragraphs: [
          'Surge 模块（`.sgmodule`）的设计初衷是让用户以模块化方式向主配置中增量注入规则、URL 重写、Host 映射、MITM 列表与脚本钩子，而无需手工维护庞大的单一配置文件。但从安全工程视角看，安装一个指向外部 HTTPS URL 的 `.sgmodule` 文件，本质上等同于在自己的网络边缘设备上订阅了一套拥有最高路由与明文抓包权限的第三方代码包。',
          '软件供应链中的典型攻击路径同样适用于配置模块：例如热门脚本作者停更并注销域名后，攻击者抢注原短链接或过期域名，即可向所有保留自动更新的客户端推送带有劫持规则的新模块；或者某模块内 `script-path` 引用的公共 CDN 脚本被上游篡改。'
        ]
      },
      {
        heading: '[MITM] 与 [Script] 组合的最小权限审计方法',
        paragraphs: [
          '在安装任何社区分享的 `.sgmodule` 前，应当首先用纯文本编辑器完整阅读该文件。重点核对 `[MITM]` 区块的 `hostname = %APPEND% ...` 声明，确认其中仅包含该模块声明功能所必需的精确域名。若发现出现 `*`、泛金融域名、或与功能明显无关的登录认证域（如常见邮箱、云盘、SSO 域），必须剔除或拒绝安装。',
          '其次检查 `[Rule]` 与 `[Host]` 区块：确认没有将公共域名解析篡改至未知 IP，也没有悄悄写入未声明的 `FINAL` 或高优先级域名转发规则。对于 `[Script]` 区块中引用的每个外部 `script-path`，必须逐一打开对应 JS 源码完成审查，不能只看模块说明文档。'
        ]
      },
      {
        heading: '切断浮动依赖：本地静态化与哈希锁定实践',
        paragraphs: [
          '对于已经完成人工审查、确认安全且逻辑固定的实用模块，最可靠的防漂移方法就是「静态本地化」。将 `.sgmodule` 文件和其依赖的 `.js` 脚本下载到个人 iCloud Drive 专属目录或本地配置目录中，并把模块内的 `script-path` 改为本地相对文件名。',
          '对于仍需跟随上游修复的开源项目，应优先使用带具体 Git Commit SHA 或 Release Tag 的不可变引用链接（而非 `refs/heads/main` 浮动分支），并在每次手动拉取更新前比对前后 `diff` 差异与文件 SHA256 哈希，确保新增改动全部处于预期范围之内。'
        ]
      },
      {
        heading: '利用 Surge 请求诊断能力监控异常行为',
        paragraphs: [
          'Surge 本身具备详尽的请求时间线与出站监控（Recent Requests）。在启用新模块后的一段时间内，主动观察请求列表里是否有源自 `Script` 引擎发起的陌生外部 HTTP 回调，以及是否出现了非预期的域名被标示为 `MITM` 解密状态。将日常观测与配置静态化结合，是苹果生态高级网络工具不可或缺的防护基线。'
        ]
      }
    ],
    limitations: [
      '部分社区发布的模块依托第三方加密或特定宿主环境分发，无法直接下载纯文本 JS 源码进行本地静态化审计，建议对此类不可审计模块保持默认隔离或仅在非敏感测试设备评估。',
      '过度限制 MITM 与本地更新会要求用户在目标网站接口改版时手动对照更新模块，增加了日常维护成本。'
    ],
    sources: [
      { label: 'Surge 官方文档：Modules 与 MITM 规范', ref: 'https://manual.nssurge.com/others/module.html' },
      { label: '站内 Surge 客户端档案与安全提示', ref: 'src/lib/data/clients.ts' }
    ],
    relatedLinks: [
      { label: 'Surge 客户端档案 (/software/surge/)', href: '/software/surge/' },
      { label: 'Stash 脚本扩展权限审查方法', href: '/articles/stash-script-permission-review/' },
      { label: '开源发布页如何辨别签名与校验值', href: '/articles/oss-release-signature-checksum-verify/' },
      { label: '客户端推荐矩阵 (/software/)', href: '/software/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'http-connect-vs-socks5-semantics': {
    slug: 'http-connect-vs-socks5-semantics',
    directAnswer:
      'HTTP CONNECT（RFC 9110）与 SOCKS5（RFC 1928）连接语义不同：CONNECT 仅基于 HTTP 建立单条 TCP 透明隧道且不支持原生 UDP；SOCKS5 是独立二进制协议，支持认证协商、ATYP=0x03 远端域名解析及 UDP ASSOCIATE。',
    factsTable: [
      {
        dimension: '标准规范依据',
        fact: 'HTTP CONNECT 定义于 RFC 9110 §9.3.6；SOCKS5 定义于 RFC 1928',
        basis: 'SOCKS5 用户名/密码子协商另见 RFC 1929'
      },
      {
        dimension: '传输层协议支持',
        fact: 'HTTP CONNECT 仅支持 TCP 字节流；SOCKS5 支持 TCP CONNECT、BIND 与 UDP ASSOCIATE',
        basis: 'QUIC (HTTP/3)、DNS over UDP 或游戏 UDP 流量无法直接经过常规 HTTP CONNECT 代理'
      },
      {
        dimension: '域名解析位置 (DNS)',
        fact: 'HTTP CONNECT 传 `host:port` 由代理端解析；SOCKS5 区分 `ATYP=0x01/0x04`(IP) 与 `0x03`(域名)',
        basis: '客户端若配置 `socks5://` 可能先本地解析再传 IP，`socks5h://` 才强制使用 `ATYP=0x03`'
      },
      {
        dimension: '握手与认证开销',
        fact: 'HTTP 为文本报文头（支持 `Proxy-Authorization`）；SOCKS5 为紧凑二进制多轮握手',
        basis: '现代客户端混合端口（Mixed Port）通过读取首字节（0x05 vs ASCII 方法名）自动分流识别'
      }
    ],
    sections: [
      {
        heading: 'HTTP CONNECT 的隧道语义与能力天花板',
        paragraphs: [
          '当客户端向 HTTP 代理发起 HTTPS 请求时，由于 TLS 流量本身加密，代理服务器无法直接读取完整的 HTTP URL，因此需要借助 RFC 9110 规范的 `CONNECT` 方法。客户端发送 `CONNECT example.com:443 HTTP/1.1` 及可选的 `Host` 与 `Proxy-Authorization` 头部，代理服务器建立到目标主机的 TCP 连接后回传 `HTTP/1.1 200 Connection Established`。',
          '一旦收到 `200` 响应，该条 TCP 连接即从 HTTP 协议语义「升级/降级」为纯透明双向字节流管道，客户端直接在该连接上发起自己的 TLS ClientHello 并与远端握手。正因 `CONNECT` 依附于单条 TCP 连接语义，常规 HTTP 代理无法为客户端开辟独立的 UDP 数据报中继通道。'
        ]
      },
      {
        heading: 'SOCKS5 三阶段握手与 ATYP=0x03 远端解析的关键区别',
        paragraphs: [
          '与 HTTP 文本头不同，SOCKS5（RFC 1928）是一套二进制状态机协议，连接建立分为两个核心往返阶段：第一阶段由客户端发送支持的版本号（`0x05`）和认证方法列表（如 `0x00` 无认证或 `0x02` 用户名密码认证），服务端选定后返回确认；第二阶段客户端发送指令（`CMD=0x01` CONNECT 建立 TCP，`CMD=0x03` UDP ASSOCIATE 申请 UDP 中继）以及目标地址。',
          '地址字段中的 `ATYP` 字节决定了 DNS 泄漏与否：`0x01` 代表 IPv4、`0x04` 代表 IPv6、`0x03` 代表可变长度域名字符串。许多命令行工具和开发者脚本在使用 SOCKS5 时踩坑，原因在于 `socks5://` 参数往往默认先在本地做一次 DNS 查询拿到 IP 后再以 `ATYP=0x01` 发送给代理，从而在本地暴露了域名查询并受本地 DNS 污染影响；只有显式指定 `socks5h://`（或开启客户端远程 DNS 选项），才会以 `ATYP=0x03` 将原始域名交由代理远端或核心规则引擎接管解析。'
        ]
      },
      {
        heading: 'UDP ASSOCIATE 的工程约束与混合端口（Mixed Port）原理',
        paragraphs: [
          '虽然 RFC 1928 规范了 `UDP ASSOCIATE` 指令（控制信令走 TCP，真实 UDP 数据报附带 SOCKS5 UDP 封装头走服务端分配的动态 UDP 端口），但在跨平台桌面软件中，许多只支持系统 HTTP 代理的应用并不会主动实现完整的 SOCKS5 UDP 封装。',
          '此外，现代代理客户端（如 Clash Verge Rev、sing-box）常提供「混合端口（Mixed Port）」，同时接纳 HTTP 与 SOCKS5 入站请求。其原理非常简单：入站监听器读取客户端发来的首字节，若首字节为 `0x05` 则按 SOCKS5 二进制状态机解析，若首字节为 `0x04` 则为 SOCKS4，若为 `C/G/P/H...` 等 ASCII 字符则交由 HTTP 解析器处理。'
        ]
      },
      {
        heading: '终端、浏览器与客户端配置选型建议',
        paragraphs: [
          '在开发调试或终端配置环境变量时：如果目标是标准 HTTPS API 或包管理器下载，使用 `http://127.0.0.1:port` 与 `socks5h://127.0.0.1:port` 通常均可正常建立 TCP 隧道，且应优先使用 `socks5h://` 避免本地 DNS 泄漏。若应用必须依赖原生 UDP（例如 QUIC/HTTP3、实时语音、DNS 转发或部分联机服务），且应用本身不支持完整的 SOCKS5 UDP ASSOCIATE，则应启用客户端的 TUN 虚拟网卡模式从系统三层直接接管 UDP 数据报。'
        ]
      }
    ],
    limitations: [
      '部分老旧企业防火墙或软件仅识别 `HTTP_PROXY` 中的 `http://` 协议前缀而拒绝解析 `socks5h://` 字符串，实际配置需结合目标工具自身的库（如 libcurl、Go net/http、Python requests/PySocks）版本核验。',
      '本地 SOCKS5/HTTP 代理仅负责本机到客户端核心的一跳通信，不代表远端机场节点与目标网站之间同样支持 UDP 转发（部分节点会关闭 UDP 出站以防止放大攻击）。'
    ],
    sources: [
      { label: 'IETF RFC 9110: HTTP Semantics (CONNECT)', ref: 'https://www.rfc-editor.org/rfc/rfc9110#section-9.3.6' },
      { label: 'IETF RFC 1928: SOCKS Protocol Version 5', ref: 'https://www.rfc-editor.org/rfc/rfc1928' },
      { label: '站内代理协议演进与对比档案', ref: 'src/lib/data/network-topics.ts' }
    ],
    relatedLinks: [
      { label: '代理协议演进对照 (/network/protocols/)', href: '/network/protocols/' },
      { label: '浏览器与桌面应用代理结果为何不同', href: '/articles/browser-vs-desktop-app-proxy-diff/' },
      { label: '代理连接中的 SNI 与域名解析', href: '/articles/proxy-sni-and-dns-resolution/' },
      { label: 'QUIC 与传统 TCP 在网络切换时的差异', href: '/articles/quic-vs-tcp-network-handover/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'quic-vs-tcp-network-handover': {
    slug: 'quic-vs-tcp-network-handover',
    directAnswer:
      'TCP 由源/目的 IP 与端口四元组绑定，切网时必然断连重握手；QUIC（RFC 9000）基于 UDP 并使用 Connection ID 识别会话，理论上支持无缝连接迁移。但在禁用 UDP 或经 TCP 隧道封装的代理链路中，该优势会失效。',
    factsTable: [
      {
        dimension: '会话绑定标识',
        fact: 'TCP 依赖四元组（IP + Port）；QUIC 依赖 Connection ID (CID)',
        basis: 'RFC 9000 §5.1：CID 解耦了传输会话与底层 IP/NAT 端口变化'
      },
      {
        dimension: '切网重连耗时开销',
        fact: 'TCP+TLS 需重新完成 1-RTT TCP 与 1–2 RTT TLS 握手',
        basis: '直连支持迁移的 QUIC 服务端仅需路径验证（PATH_CHALLENGE/RESPONSE）即可延续会话'
      },
      {
        dimension: '代理封装层影响',
        fact: '经 TCP 代理（如传统 SS/Trojan TCP）传输内部 HTTP/3 时，仍受外层 TCP 断连制约',
        basis: '外层连接一旦因切网断开，内部无论承载什么协议都会随之中断'
      },
      {
        dimension: '运营商 UDP 策略边界',
        fact: '部分校园网、企业网及运营商高峰期对大流量 UDP 限速或阻断',
        basis: '导致浏览器尝试 HTTP/3 (UDP 443) 失败后经历较长超时才回退至 HTTPS over TCP'
      }
    ],
    sections: [
      {
        heading: '四元组绑定 vs Connection ID：RFC 9000 连接迁移机制',
        paragraphs: [
          '在传统 TCP/IP 网络栈中，内核通过「源 IP、源端口、目的 IP、目的端口」四个数值识别一条连接。只要手机从室内 Wi-Fi 走出切换到运营商 5G 基站，本地出口 IP 地址必然变更，对端服务器收到的新 IP 数据包无法匹配原有 TCP 控制块，原有长连接和文件下载随即终止，应用层必须重建套接字并重新执行 TLS 握手。',
          'IETF 在 RFC 9000 中定义的 QUIC 协议运行在无连接的 UDP 之上，引入了独立于网络层地址的 Connection ID（CID）。当设备接口 IP 变化时，客户端只需使用原先协商好的（或未使用的备用）CID 发送数据包，服务端通过校验连接加密上下文和 `PATH_CHALLENGE` 帧确认新路径可达后，即可在不中断应用层流的情况下平滑迁移会话。'
        ]
      },
      {
        heading: '代理链路中的双层传输关系：为什么 HTTP/3 有时反而更卡',
        paragraphs: [
          '在代理场景中必须明确区分两个概念：第一层是「代理客户端与机场服务端之间的外层隧道协议」，第二层是「浏览器与目标网站之间的内层应用协议（HTTP/2 over TCP vs HTTP/3 over QUIC）」。',
          '当用户使用基于 TCP 的代理通道（如常规 Trojan 或 Shadowsocks TCP）访问开启了 HTTP/3 的海外网站时，如果代理服务器未开启 UDP 转发，或本地系统 HTTP 代理模式不支持 UDP 中继，浏览器发往 `udp/443` 的 QUIC 探测包会被丢弃或静默阻塞。浏览器往往需要等待数百毫秒超时才会回退到 TCP 端口的 HTTPS，表现为页面首屏转圈卡顿。相反，如果外层本身采用基于 QUIC 的 Hysteria2 或 TUIC，内层又重复跑 QUIC，则在存在剧烈丢包时也可能遇到两层拥塞控制相互干扰的问题。'
        ]
      },
      {
        heading: 'NAT 重绑定与代理服务端侧的迁移限制',
        paragraphs: [
          '即便外层代理使用了 QUIC/Hysteria2，移动网络切换时的无缝迁移在真实代理部署中仍存在边界限制。首先，许多机场服务端负载均衡或防火墙策略仍按源 IP 维护限速或并发状态表；其次，若本地客户端在网络切换瞬间同时触发系统的 NetworkExtension 重建，代理核心往往会主动关闭旧套接字并重新拉起新会话，而非维持同一条端到端 QUIC 状态。'
        ]
      },
      {
        heading: '弱网与频繁切网环境下的务实配置边界',
        paragraphs: [
          '对于桌面端通过 HTTP/SOCKS 系统代理上网且主要依赖稳定连接的场景，如果发现访问 Google、YouTube 或 Cloudflare 站点偶发首包黑洞或慢回退，常见且有效的排障手段是在客户端规则中拦截 `UDP/443`（即 `AND,((PROTOCOL,UDP),(DST-PORT,443)),REJECT`）或在浏览器 flags 中关闭实验性 QUIC，迫使浏览器稳定回退到成熟的 HTTPS over TCP；而在高丢包直连且当地网络充分放行 UDP 的环境下，才适合评估 Hysteria2 等 QUIC 代理外层协议的表现。'
        ]
      }
    ],
    limitations: [
      'QUIC 连接迁移的实际成功与否同时取决于目标网站服务器是否启用迁移支持以及中间防火墙是否允许带已知 CID 的新源 IP 数据报通过。',
      '在公共企业网络或受限校园网中，盲目禁用 TCP 回退或强行只走 UDP 可能导致完全无法握手连接。'
    ],
    sources: [
      { label: 'IETF RFC 9000: QUIC Transport Protocol', ref: 'https://www.rfc-editor.org/rfc/rfc9000' },
      { label: '站内代理协议语义档案', ref: 'src/lib/data/network-topics.ts' }
    ],
    relatedLinks: [
      { label: '代理协议演进与对照 (/network/protocols/)', href: '/network/protocols/' },
      { label: '移动网络切换基站时连接为何中断', href: '/articles/cellular-handover-connection-drops/' },
      { label: '网络拥塞控制如何影响长下载', href: '/articles/congestion-control-long-downloads/' },
      { label: 'HTTP CONNECT 与 SOCKS5 语义', href: '/articles/http-connect-vs-socks5-semantics/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'tls-certificate-errors-and-clock-skew': {
    slug: 'tls-certificate-errors-and-clock-skew',
    directAnswer:
      '设备时钟偏差过大会同时导致 TLS 证书报错与代理握手失败。X.509 证书校验（RFC 5280）要求系统时间位于 notBefore 与 notAfter 之间；同时部分代理协议（如经典 VMess）内置 ±90 秒 UTC 时间戳防重放校验窗口。',
    factsTable: [
      {
        dimension: 'X.509 证书有效期校验',
        fact: '验证系统时间是否落在 `notBefore` 至 `notAfter` 区间',
        basis: 'RFC 5280 §4.1.2.5；主流 Let’s Encrypt 证书有效期通常仅 90 天'
      },
      {
        dimension: '代理协议时间戳窗口',
        fact: '传统 VMess MD5/AEAD 认证校验允许误差窗口为 ±90 秒（UTC）',
        basis: '超出 90 秒后服务端直接静默丢弃握手包，客户端表现为超时或 EOF'
      },
      {
        dimension: '双系统 RTC 典型偏移',
        fact: 'Windows 默认将硬件时钟视为本地时间，Linux/macOS 视为 UTC',
        basis: '东八区双系统切换后常出现整整 8 小时（28800 秒）偏差，远超协议容差'
      },
      {
        dimension: '常见错误表象区分',
        fact: '浏览器报 `ERR_CERT_DATE_INVALID`；代理内核日志报 EOF 或握手失败',
        basis: '注意本地时区显示正确但实际 UTC 底层错位同样会引发验证失败'
      }
    ],
    sections: [
      {
        heading: 'RFC 5280 证书生命周期与浏览器报错成因',
        paragraphs: [
          '每次建立 HTTPS 或基于 TLS 的代理连接（如 Trojan、VLESS+TLS、DoH/DoT）时，客户端都必须校验证书链中每一张 X.509 数字证书的有效时间范围。按照 RFC 5280 规范，证书内部包含 `notBefore`（生效起始时间）与 `notAfter`（失效截止时间）两个 UTC 时间戳字段。',
          '如果设备主板 CMOS 电池耗尽恢复出厂年份（如 2000 年或 1970 年），系统时钟会早于当前互联网上签发的几乎所有证书 `notBefore` 字段；若系统时间被手动误调至几个月后，则会超过目前广泛使用的 90 天短期自动化证书的 `notAfter` 字段。结果就是哪怕网络线路完全正常，浏览器与客户端底层 TLS 库也会直接拒绝对端连接并抛出 `NET::ERR_CERT_DATE_INVALID` 或证书未生效错误。'
        ]
      },
      {
        heading: '代理协议中的时间戳窗口机制：为何差 2 分钟就全线超时',
        paragraphs: [
          '除了常规 TLS 证书容忍度（通常以天或小时为单位）之外，代理传输协议自身对系统时钟的精度要求可能更为苛刻。以曾经广泛部署的 VMess 协议早期及兼容验证机制为例，客户端在发起握手时会用当前 UTC 秒级时间戳（允许与服务端相差不超过 ±90 秒）参与认证摘要与头部校验，以防止中间人截获历史数据包进行重放攻击。',
          '一旦客户端所在电脑与服务端实际 UTC 时间偏差达到 2 分钟以上，服务端在校验时间戳失败后会直接关闭连接或静默丢弃报文。用户在客户端看到的现象往往是「所有节点测速显示超时或 EOF」，极易误判为机场跑路或本地宽带被封锁。'
        ]
      },
      {
        heading: '双系统（Windows + Linux/macOS）整 8 小时偏移根因',
        paragraphs: [
          '在实际技术排障中，时钟偏移最隐蔽的来源并非「忘记校准时间」，而是双系统环境下的硬件实时时钟（RTC）解释冲突。Linux 与 macOS 默认主板 BIOS 硬件时钟保存的是 UTC 零时区时间，进入系统后再根据时区配置加 8 小时显示为北京时间；而 Windows 默认将主板硬件时钟直接当作当地时区时间。',
          '结果就是当用户从 Linux/macOS 重启进入 Windows 时，Windows 读出 UTC 时间当作本地时间显示，导致系统实际对应的 UTC 时间比真实时间慢了整整 8 小时（或反之快 8 小时）。有时用户手动把 Windows 时区改成非东八区来「凑出正确的右下角时间显示」，虽然表面时间看起来对了，但底层 UTC 时间戳依然错位 8 小时，照样触发代理握手全军覆没。'
        ]
      },
      {
        heading: '不依赖外部代理的本地校准排查流程',
        paragraphs: [
          '排查此类故障时应先暂时关闭代理软件，避免因为需要同步时间却卡在已失效的代理规则里造成死锁：1）确认操作系统时区严格设定为所在真实时区（如 `(UTC+08:00) 北京，重庆...`）；2）对比权威本地授时页面或手机准确时间检查分钟与秒级偏差；3）使用系统内置本地直连 NTP 同步（如国内可优先检查系统默认可用的公网授时服务器，避免依赖被代理规则接管的国外域名）；4）若是双系统用户，在 Linux 端执行 `timedatectl set-local-rtc 1` 或在 Windows 注册表配置 `RealTimeIsUniversal=1` 统一两侧 RTC 基准。'
        ]
      }
    ],
    limitations: [
      '部分现代代理协议（如标准 VLESS+Reality 或单纯依赖静态密钥的 Shadowsocks）本身不依赖 ±90 秒动态时间戳窗口，但只要通道或上层订阅拉取依赖 TLS 证书，严重时钟偏差依然会导致订阅更新与 HTTPS 访问失效。',
      '极少数企业内网隔离环境禁用了公网 UDP/123 NTP 端口，此时只能依赖内网授时中心或手工核对同步秒级时间。'
    ],
    sources: [
      { label: 'IETF RFC 5280: X.509 Public Key Infrastructure', ref: 'https://www.rfc-editor.org/rfc/rfc5280' },
      { label: '站内常见问题与客户端排障手册', ref: 'src/lib/data/clients.ts' }
    ],
    relatedLinks: [
      { label: '问题解答与排障中心 (/answers/troubleshooting/)', href: '/answers/troubleshooting/' },
      { label: 'v2rayN 客户端指南 (/software/v2rayn/)', href: '/software/v2rayn/' },
      { label: 'Clash Verge Rev 客户端指南 (/software/clash-verge-rev/)', href: '/software/clash-verge-rev/' },
      { label: '如何区分平台账号限制与网络故障', href: '/articles/account-restriction-vs-network-failure/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'proxy-sni-and-dns-resolution': {
    slug: 'proxy-sni-and-dns-resolution',
    directAnswer:
      '代理链路中，DNS 解析决定目标 IP，而 TLS ClientHello 明文 SNI 指示访问域名。若本地未分流 DNS 返回污染或外泄记录，后续代理规则便可能失效；现代内核普遍采用 Fake-IP 或 Redir-Host 配合远端解析来对齐两者。',
    factsTable: [
      {
        dimension: 'TLS SNI (RFC 6066)',
        fact: '在 TLS 握手明文 ClientHello 中携带目标主机名，用于多域名同 IP 托管选证',
        basis: 'Sniffer（域名嗅探）依赖明文 SNI 还原被应用层先解析成 IP 的流量域名'
      },
      {
        dimension: 'Redir-Host 模式',
        fact: '先由代理核心拦截 DNS 查询并向分流上游发起真实解析，再将 IP 交还应用',
        basis: '要求严格配置国内直连 DNS 与加密/代理远端 DNS（`fallback`），否则易 DNS 泄漏'
      },
      {
        dimension: 'Fake-IP 模式 (198.18.0.0/16)',
        fact: '对代理域立即返回一个保留虚假 IPv4 地址，并将「虚假 IP ↔ 域名」映射留在内存',
        basis: 'RFC 2544 测试网段；应用发包给虚拟 IP 后，核心直接把原始域名送往远端节点解析'
      },
      {
        dimension: 'ECH (Encrypted Client Hello)',
        fact: '加密真实内部 SNI，外层仅暴露 CDN 公共域名（如 cloudflare-ech.com）',
        basis: '部分依赖明文 SNI 嗅探的分流规则在浏览器开启 ECH 且未走 Fake-IP 时可能失效'
      }
    ],
    sections: [
      {
        heading: 'HTTPS 请求经过代理时 DNS 与 SNI 的交互时序',
        paragraphs: [
          '普通应用发起一次 HTTPS 请求通常包含两个独立步骤：第一步调用系统 `getaddrinfo` 向 DNS 服务器查询域名对应的 IPv4/IPv6 地址；第二步向该 IP 的 443 端口建立 TCP 连接并发送 TLS ClientHello，其中在 Server Name Indication（SNI，RFC 6066）扩展里填入请求的域名，以便目标服务器返回正确的证书。',
          '在代理环境中，如果这两个步骤发生分裂——例如操作系统通过本地运营商 DNS 解析出异常 IP，或者本地解析暴露了访问意图，即使第二步流量试图进入代理规则，也可能因为第一步已经产生 DNS 泄漏或向错误 IP 发起连接而失败（尤其是依赖 IP 规则时）。'
        ]
      },
      {
        heading: 'Redir-Host 与 Fake-IP 两种 DNS 接管方案对比',
        paragraphs: [
          '现代代理内核（Mihomo、sing-box）在 TUN 模式下主要使用 Redir-Host 或 Fake-IP 解决这一时序错位。在 Redir-Host 模式下，内核内置 DNS 服务器（通常监听 `nameserver` 与 `fallback`）必须先行把目标域名真实解析出来才能把 IP 交给浏览器或桌面软件；这要求复杂的国内外 DNS 分流列表，一旦规则漏判，就可能由本地国内 DNS 去查询境外域名，留下污染缓存或泄露记录。',
          'Fake-IP 模式则干脆跳过了对代理域名的本地实时解析：当客户端向内置 DNS 查询需要走规则或代理的域名时，内核立刻从 RFC 2544 基准测试保留地址段（常见 `198.18.0.0/16`）分配一个虚拟 IP 返回给应用（耗时近乎 0ms），同时在本地映射表中记录该虚拟 IP 对应的域名。当应用向 `198.18.x.x` 发起 TCP/TLS 连接时，内核按表取回原始域名字符串，封装进代理隧道交由境外落地节点就近完成真实 DNS 解析与连接，从源头上消除了本地 DNS 泄漏与解析延迟。'
        ]
      },
      {
        heading: 'Sniffer 域名嗅探与 ECH 对分流规则的边界影响',
        paragraphs: [
          '部分应用（如浏览器内建 DoH、使用静态 IP 缓存的客户端）会绕过系统 DNS，直接向真实 IP 发起连接。此时代理内核依靠 `Sniffer`（嗅探器）读取 TLS ClientHello 首包里的明文 SNI 字段来重新识别域名，从而正确命中分流规则或覆盖虚假目的地址。',
          '需要注意的边界变化是，随着现代浏览器与 Cloudflare 等服务商逐步推广 ECH（Encrypted Client Hello），真实目标域名在 ClientHello 中会被加密，外层明文 SNI 只显示公共载体域名。如果浏览器同时开启了自带的 DoH（绕过客户端 Fake-IP/DNS 接管）和 ECH，代理内核的纯嗅探分流就无法辨识真实内部域名。'
        ]
      },
      {
        heading: 'DNS 与 SNI 常见排查清单',
        paragraphs: [
          '若发现「开了代理但部分网站显示地区错误、或分流规则不生效但直接访问域名正常」，应依次检查：1）浏览器安全设置中是否开启了「使用安全 DNS（DoH）」且指向了与代理冲突的上游（关闭浏览器自带 DoH，交回系统/代理内核统一处理）；2）使用 Fake-IP 时，是否将局域网 `.local` 与公共 Wi-Fi 登录域名加入 `fake-ip-filter`；3）确认远端落地节点的 DNS 是否正常，排除代理节点本身被目标平台返回风控解析的可能。'
        ]
      }
    ],
    limitations: [
      'Fake-IP 模式虽然性能与防泄漏表现突出，但部分需要获取真实远端公网 IP 的网络诊断工具（如直接 `ping`/`traceroute` 域名）在 Fake-IP 下只会探测到虚拟地址 `198.18.x.x`，属于正常设计机制而非节点延迟低至 0ms。',
      '若代理服务端本身不具备干净的远端 DNS 环境，将解析转移到远端依然可能受落地机房上游 DNS 策略影响。'
    ],
    sources: [
      { label: 'IETF RFC 6066: TLS Extensions (SNI)', ref: 'https://www.rfc-editor.org/rfc/rfc6066#section-3' },
      { label: 'MetaCubeX / Mihomo DNS 与 Fake-IP 文档', ref: 'https://wiki.metacubex.one/config/dns/' },
      { label: 'sing-box DNS 与 FakeIP 规范', ref: 'https://sing-box.sagernet.org/configuration/dns/fakeip/' }
    ],
    relatedLinks: [
      { label: 'sing-box 路由规则域名匹配方式', href: '/articles/sing-box-route-domain-matching/' },
      { label: '浏览器与桌面应用连接结果为何不同', href: '/articles/browser-vs-desktop-app-proxy-diff/' },
      { label: '公共 Wi-Fi 登录门户为何影响代理启动', href: '/articles/captive-portal-vs-proxy-startup/' },
      { label: 'Mihomo 客户端档案 (/software/mihomo/)', href: '/software/mihomo/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'asymmetric-routing-and-diagnostics': {
    slug: 'asymmetric-routing-and-diagnostics',
    directAnswer:
      '互联网各自治系统（AS）根据独立 BGP 路由策略选路，去程数据包与回程数据包经常经过完全不同的运营商与节点，即路径不对称。因此本地单向 Ping 或单边 MTR 看到的中间跳高延迟与丢包，往往不能代表跨境代理的真实瓶颈，必须区分控制平面 ICMP 限速与双向末端实际丢包。',
    factsTable: [
      {
        dimension: 'BGP 不对称路由成因',
        fact: '去程遵循本地 ISP 热土豆选路，回程由远端机房 BGP 策略独立决定',
        basis: '如电信去程走普通 163 骨干，但精品线路回程可走 CN2 GIA，单边探测看不全双程'
      },
      {
        dimension: 'MTR 中间跳丢包判读',
        fact: '中间跳出现丢包但最终目的跳（Last Hop）丢包率为 0%，属路由器 ICMP 限速',
        basis: '骨干路由器优先保障数据平面转发，主动对 TTL 超时回包的控制平面 ICMP 降权'
      },
      {
        dimension: '跨境中转两段式边界',
        fact: '客户端只能观测「本地 -> 境内入口」，无法直接看到「入口 -> 境外落地」路由',
        basis: '经中转转发后，本地发出的 ICMP/TCP 止步于国内入口节点 IP'
      },
      {
        dimension: 'ICMP vs TCP/UDP 差异',
        fact: '部分网络对 ICMP Ping 放行或单独限速，与真实代理 TCP/UDP 端口 QoS 不一致',
        basis: '需结合目标端口 TCPing 或实际长连接吞吐表现交叉验证'
      }
    ],
    sections: [
      {
        heading: '热土豆路由与去回程分离：为什么 A 到 B 不等于 B 到 A',
        paragraphs: [
          '在普通人的直觉里，网络数据包就像公路往返一样沿同一条线来回。但在互联网底层的 BGP（边界网关协议）体系中，每一个自治系统（AS）都是独立的商业实体。为了节约自身骨干网传输成本，大多数普通接入运营商遵循「热土豆路由（Hot-Potato Routing）」原则：只要收到去往外部网络的包，就以最快跳数交给最近的互联交换口踢出本网。',
          '而海外机房向国内发回响应数据时，则完全由海外机房及其上游转接商的路由表和付费直连策略决定。这就形成了极为常见的不对称路径：例如某些优化线路「去程走普通公网 163/4837，回程走 CN2 GIA 或三网优化直连」。因为绝大部分个人下载与网页浏览流量是下行（回程）远大于上行（去程），单靠本地侧看去程路径显然会得出误判。'
        ]
      },
      {
        heading: '单边 MTR 诊断的三大常见误读',
        paragraphs: [
          '在使用 MTR 或 Traceroute 诊断线路质量时，有三类误判最为普遍。第一是把中间某跳显示的 30%–80% `Loss%` 当作真实故障：只要最后一跳（目标服务器自身）的丢包率依然接近 0% 且延迟未在后续跳数中持续抬高，中间跳的丢包就只是运营商骨干路由器对 ICMP TTL Exceeded 报文做了速率限制（CoPP），并非真实转发丢包。',
          '第二是误读单跳延迟归因：在往返路径不对称的情况下，第 5 跳显示的 RTT 其实是「去程走到第 5 跳 + 第 5 跳按它的独立回程路由回到你本地」的时间总和。若第 5 跳回程走了绕美路径，这一跳就会孤立显示极高延迟，即便下一跳又恢复正常。第三是将 ICMP 延迟等同于实际代理体验，忽略了部分运营商对特定 TCP 端口或高并发 UDP 的差异化 QoS 限速。'
        ]
      },
      {
        heading: '在中转与专线架构下，为什么本地探测看不到跨境段',
        paragraphs: [
          '如果使用的是 BGP 中转或 IPLC/IEPL 专线机场，本地客户端连接的并不是海外落地服务器 IP，而是位于深圳、上海、广州或北京的境内入口服务器。此时在本地运行 Traceroute 或 Ping 节点入口，数据包最多只走到境内机房门口就结束了。',
          '换言之，境内入口到海外落地这一关键跨境段的延迟、抖动和丢包率，在用户本地是不透明的。用户若发现同一境内入口下的日本节点极慢、但同一入口下的新加坡节点流畅，说明问题出在「跨境段或境外落地端」，而不是本地宽带到境内入口这段。'
        ]
      },
      {
        heading: '高效排查与工单证据留存思路',
        paragraphs: [
          '排查跨境连接卡顿时，建议拆成两段对照：第一段在本地对同一服务商的多个不同入口城市（如深圳入口 vs 上海入口）做分时对比，判断是本地宽带跨网瓶颈还是单个入口机房维护；第二段在同一入口下切换不同落地国家/地区，并对照普通网站直连延迟与精确 UTC 时间戳。向服务商提交工单时，附带「本地运营商 + 所在城市 + 精确时间 + 受影响节点名称 + 对比组表现」远比附带一张误读中间跳丢包的本地 MTR 截图更有定位价值。'
        ]
      }
    ],
    limitations: [
      '没有境外落地机房侧的反向 Traceroute（Looking Glass）权限时，普通终端用户无法直接测量完整回程路径 ASN 跳数。',
      '部分服务商在安全组上完全屏蔽了入口节点的 ICMP Echo 请求，此时常规 Ping 会显示 100% 超时，不能仅凭 Ping 不通断定节点宕机。'
    ],
    sources: [
      { label: 'BGP/MTR 诊断与互联网路由工程原理（RIPE NCC）', ref: 'https://www.ripe.net/support/training/material/' },
      { label: '站内直连、CN2 GIA 与 BGP 中转架构档案', ref: 'src/lib/data/network-topics.ts' }
    ],
    relatedLinks: [
      { label: '中转机场与 BGP 转发剖析 (/network/transit/)', href: '/network/transit/' },
      { label: '直连、CN2 GIA 与 BGP 对比 (/network/direct-bgp-cn2/)', href: '/network/direct-bgp-cn2/' },
      { label: '自治系统的 Peering 与 IP Transit', href: '/articles/as-peering-vs-ip-transit/' },
      { label: '网络拥塞控制如何影响长下载', href: '/articles/congestion-control-long-downloads/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'congestion-control-long-downloads': {
    slug: 'congestion-control-long-downloads',
    directAnswer:
      '在存在高 RTT（50–200ms）与偶发丢包的跨境链路上，TCP 拥塞控制算法决定了大文件长时间下载的吞吐稳态。传统基于丢包判定拥塞的 Cubic 算法遇到随机丢包会骤减发送窗口，引发速率剧烈波动；而 BBR 通过探测瓶颈带宽与最小往返时延控制发包节奏，在弱网长连接中更能维持平滑高速。',
    factsTable: [
      {
        dimension: 'CUBIC 拥塞触发机制',
        fact: '将任何数据包丢失（Packet Loss）视为网络拥塞信号并乘性减窗（约降 30%）',
        basis: 'RFC 9438：高延迟下从减窗中恢复需要大量 RTT 周期，导致长肥管道利用率低下'
      },
      {
        dimension: 'BBR 拥塞控制模型',
        fact: '周期性测量最大瓶颈带宽（BtlBw）与最小往返延迟（RTprop）做发包 pacing',
        basis: '不将少量随机非拥塞丢包直接等同于队列满溢，显著减轻高 RTT 下速率跌落'
      },
      {
        dimension: '多跳代理串联效应',
        fact: '端到端下载经过「源站→落地→入口→本地」多段独立拥塞控制',
        basis: '任意一段（尤其是境外到境内中转段）未优化拥塞控制或缓冲区过小均成整体短板'
      },
      {
        dimension: '传输能力边界澄清',
        fact: '拥塞控制只能提升链路带宽利用率，不能突破物理端口或服务商限速上限',
        basis: '商家资料中的「2.5Gbps/1000Mbps」多属未核验理论口径，不代表单线程实际稳态速率'
      }
    ],
    sections: [
      {
        heading: '带宽延迟积（BDP）与跨境「长肥管道」特征',
        paragraphs: [
          '理解长时间下载为什么经常跑不满本地千兆宽带，首先要引入带宽延迟积（Bandwidth-Delay Product, BDP = 带宽 × RTT）的概念。假设一条到北美机房的链路往返延迟为 160ms、可用带宽为 200Mbps，那么为了把管道填满，网络中同一时刻在途未被确认的数据量（In-flight Data）至少需要达到 4MB。',
          '在本地局域网（RTT < 1ms）中，即使发送窗口发生波动，发送端也能在几毫秒内快速爬坡恢复；但在高 RTT 的跨境「长肥管道」里，发送端每调整一次窗口大小都必须等待上百毫秒才能收到对端 ACK 反馈，拥塞控制算法的敏锐度与抗干扰能力因此被成倍放大。'
        ]
      },
      {
        heading: 'Cubic 的丢包退避陷阱 vs BBR 的平稳发包节奏',
        paragraphs: [
          '传统 Linux 与桌面系统长期默认使用的 CUBIC 算法（RFC 9438）遵循「基于丢包的拥塞控制」逻辑：只要发现丢包，算法就认为中间路由器队列已经溢出，立刻将拥塞窗口按系数砍掉，随后再缓慢爬升。在晚高峰国际出口存在 1%–3% 随机丢包的环境下，CUBIC 甚至来不及把窗口恢复到 BDP 所需水位，就又一次遭遇随机丢包再次减半，下载曲线呈现典型的锯齿形低谷。',
          'Google 提出的 BBR（Bottleneck Bandwidth and Round-trip propagation time）则切换了观测维度：它不以「是否发生丢包」作为唯一降速指令，而是主动估计链路物理瓶颈带宽与无排队时的基准 RTT，通过精确控制发送间隔（Pacing）让在途数据量贴近 1×BDP。这样既避免了无限填满中间路由器缓存引起的 Bufferbloat 高延迟抖动，又能在轻度随机丢包下保持稳定的吞吐输出。'
        ]
      },
      {
        heading: '多跳代理架构中的分段拥塞控制限制',
        paragraphs: [
          '在带有中转或专线接入的代理服务中，下载一个海外大文件并不是由远端服务器直接和你的电脑协商 TCP，而是拆成了多个独立的分段连接：例如「目标源站 ↔ 海外落地节点」「海外落地节点 ↔ 境内中转/专线入口」「境内入口 ↔ 你的本地终端」。',
          '每一段都在运行各自操作系统内核的拥塞控制算法与接收窗口（RWIN）配置。只要其中任意一段（比如境内入口机房到你本地宽带跨网段，或者海外落地机房到源站那一段）存在严重排队丢包且运行保守算法，整个端到端长下载的速度就会被拉低到最慢那一跳的稳态水位。这也是部分协议（如 Hysteria2 在外层用基于 QUIC 的自定义激进/平滑拥塞控制，或依赖 IPLC/IEPL 降低跨境段丢包率）得以改善下载体验的工程原因。'
        ]
      },
      {
        heading: '避开下载速率宣传误区',
        paragraphs: [
          '消费决策时应注意区分「突发短时测速」与「长时间稳态下载」。部分商家宣传的「最高 2.5Gbps 带宽」「晚高峰不限速」在技术台账中均属于未独立核验宣传口径；即便服务端端口配置了 BBR 且物理接入带宽较高，单用户的实际下载速率依然受共享用户并发争抢、单线程 TCP 窗口上限及本地运营商晚高峰出口 QoS 制约。'
        ]
      }
    ],
    limitations: [
      '在极端拥塞的共享链路上，过于激进的拥塞控制或大倍率重传协议虽然能提升单用户下载速度，但若无队列公平管理（如 FQ/CAKE），反而可能加剧整台节点的丢包恶化。',
      '普通消费端用户只能控制本机上传方向的 TCP 参数，下载大文件时占主导地位的发送端拥塞控制取决于服务端与上游节点内核配置。'
    ],
    sources: [
      { label: 'IETF RFC 9438: CUBIC for Fast Long-Distance Networks', ref: 'https://www.rfc-editor.org/rfc/rfc9438' },
      { label: 'IETF Draft: BBR Congestion Control', ref: 'https://datatracker.ietf.org/doc/draft-cardwell-iccrg-bbr-congestion-control/' },
      { label: '站内专线与中转架构档案', ref: 'src/lib/data/network-topics.ts' }
    ],
    relatedLinks: [
      { label: 'IPLC 与 IEPL 专线边界 (/network/iplc-iepl/)', href: '/network/iplc-iepl/' },
      { label: 'BGP 多线中转与直连对比 (/network/bgp-relay/)', href: '/network/bgp-relay/' },
      { label: 'QUIC 与 TCP 切网表现差异', href: '/articles/quic-vs-tcp-network-handover/' },
      { label: '为什么路径不对称会影响诊断', href: '/articles/asymmetric-routing-and-diagnostics/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'as-peering-vs-ip-transit': {
    slug: 'as-peering-vs-ip-transit',
    directAnswer:
      '互联网由各自治系统（AS）经 IP Transit 与 Peering 互联：Transit 是向下游付费提供全网路由，Peering 是在 IXP 互换彼此流量。落地机房的互联政策直接决定从节点到海外目标站的实际跳数与晚高峰稳定性。',
    factsTable: [
      {
        dimension: 'IP Transit（付费转接）',
        fact: '下游向 Tier-1/上游供应商按带宽购买通往整个公网 BGP 路由表的转接能力',
        basis: '低价机房常选用单线廉价 Transit，易绕远路或在晚高峰上游拥塞'
      },
      {
        dimension: 'Peering（对等互联）',
        fact: '两个网络在 IXP（如 Equinix、HKIX、JPNAP）或 PNI 私有直连免费/低成本直通彼此流量',
        basis: '仅交换双方及其客户前缀，不承担全网路由转接义务'
      },
      {
        dimension: '常见两段式混淆',
        fact: '境内 IPLC/IEPL 专线只负责「境内→落地机房」，不管「落地机房→目标网站」',
        basis: '若落地机房国际 Transit 质量差，专线节点访问海外平台依然可能高延迟或绕欧洲'
      },
      {
        dimension: '对风控与 CDN 调度影响',
        fact: '良好的 IXP Peering 通常可将请求就近引导至目标站同一城市的 CDN 边缘节点',
        basis: '减少跨洲路由回程导致的地理定位漂移与网页加载迟滞'
      }
    ],
    sections: [
      {
        heading: 'BGP 商业关系基础：Customer、Provider 与 Peer',
        paragraphs: [
          '整个互联网并非由某家中心机构统一调度，而是靠约数万个拥有独立自治系统号（ASN）的网络通过商业协议互联。在这套 BGP 生态中，核心商业关系分为两类：付费转接（IP Transit，即客户向供应商付费买全网路由）与对等互联（Peering，即两家规模相近或流量互补的网络协商直连）。',
          'Tier-1 级大型国际运营商之间互相进行无结算对等互联，共同组成全网路由核心；中小型数据中心、云主机商与本地宽带则向上游购买 IP Transit 获得全球可达性，同时尽量加入香港 HKIX、日本 JPNAP/BBIX、新加坡 SGIX 或法兰克福 DE-CIX 等大型互联网交换中心（IXP），与 Google、Cloudflare、Netflix、Microsoft 等内容网络建立免费或低成本的 Peering 直连。'
        ]
      },
      {
        heading: '为什么同地区落地节点访问同一目标平台体感迥异',
        paragraphs: [
          '在评价机场节点时，很多人只关注「这是香港节点还是日本节点」以及「国内到香港走没走专线」。但数据包进入香港或日本落地机房后，还必须继续走完从该机房到目标网站（如 GitHub、OpenAI API 或海外流媒体 CDN）的最后一程。',
          '如果一家廉价机房没有接入当地主流 IXP，也仅采购了某家单一低价上游的 IP Transit，你的请求就可能从香港出发先绕道新加坡甚至美国西海岸转一圈再回到香港边缘节点；反之，如果落地机房在当地 IXP 拥有充足冗余的 Peering 端口或直接建立了私有直连（PNI），流量往往只需 1–2 跳就能直接交入大型云厂商与 CDN 内部骨干网，延迟和晚高峰丢包自然截然不同。'
        ]
      },
      {
        heading: '专线架构下的「前半段」与「后半段」边界',
        paragraphs: [
          '这也解释了一个常见现象：为什么某些标榜采用 IEPL/IPLC 专线的服务，在测速到境内外入口之间延迟极其稳定，但打开特定冷门海外网站或特定地区流媒体依然卡顿。原因在于 IPLC/IEPL 解决的仅仅是「境内入口机房 → 境外落地机房」这前半段跨越边界的传输稳定性；后半段由境外落地 ASN 发起的国际互联质量，完全取决于落地托管商本身的 Transit 组合与 Peering 政策。'
        ]
      },
      {
        heading: '理性核查机房 ASN 互联信息的渠道',
        paragraphs: [
          '对于有技术核验需求的用户，查看落地出口 IP 所属 ASN 后，可以通过公开的互联网互联数据库（如 PeeringDB、BGP.he.net）查询该 ASN 接入了哪些 IXP、上游有哪些 Tier-1 Transit 供应商。但这只能辅助理解其公共网络拓扑，不可据此替代真实时段拨测，更不应轻信没有任何透明拓扑佐证的「全网顶级优化」营销辞令。'
        ]
      }
    ],
    limitations: [
      '公开 PeeringDB 记录反映的是 ASN 登记的交换中心接入意愿与端口声明，不等于机房实际为某个廉价共享虚拟机分配了未超售的专用带宽配额。',
      '部分机场在落地端使用 DNS 解锁或二级中转落地，出口看到的 ASN 未必等于最初承受流量的物理机房 ASN。'
    ],
    sources: [
      { label: 'PeeringDB 全球互联网交换中心与 ASN 数据库', ref: 'https://www.peeringdb.com/' },
      { label: '站内线路与直连/专线架构科普档案', ref: 'src/lib/data/network-topics.ts' }
    ],
    relatedLinks: [
      { label: '直连、CN2 GIA 与 BGP 差异 (/network/direct-bgp-cn2/)', href: '/network/direct-bgp-cn2/' },
      { label: 'IPLC 与 IEPL 专线技术边界 (/network/iplc-iepl/)', href: '/network/iplc-iepl/' },
      { label: '为什么路径不对称会影响诊断', href: '/articles/asymmetric-routing-and-diagnostics/' },
      { label: '出口 IP 与风控边界 (/network/ip-types/)', href: '/network/ip-types/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'how-nat-changes-connection-addresses': {
    slug: 'how-nat-changes-connection-addresses',
    directAnswer:
      '跨国请求常叠加家庭网关 NAT、运营商 CGNAT 与代理出口 NAT 三重转换。每层 NAT 都会改写源 IP 与端口，因此远端仅见末跳代理出口 IP；同时各层 NAT 的映射行为（RFC 4787）直接影响 UDP、WebRTC 与 P2P 连通。',
    factsTable: [
      {
        dimension: '第一层：家庭/办公网关 NAT',
        fact: '将 RFC 1918 私网地址（如 `192.168.1.x`）转换为宽带分配地址',
        basis: 'RFC 1918：私有地址仅在局部局域网有效，无法直接在公网路由'
      },
      {
        dimension: '第二层：运营商 CGNAT',
        fact: '使用 RFC 6598 保留网段 `100.64.0.0/10` 聚合多户共享少量公网 IPv4',
        basis: '大幅压缩单户可用端口配额，导致无独立公网 IPv4 时无法直接入站穿透'
      },
      {
        dimension: '第三层：代理出口 NAT',
        fact: '所有代理流量最终由境外落地节点执行 SNAT，替换源地址为节点公网 IP',
        basis: '目标网站仅感知落地服务器公网 IP，除非应用主动通过 STUN/WebRTC 探测泄漏'
      },
      {
        dimension: 'RFC 4787 映射类型影响',
        fact: 'EIM（端点无关映射）支持打洞；EDM（端点相关/对称型）阻断常规 P2P 直连',
        basis: '代理出口若强制为对称 NAT 或关闭 UDP，实时音视频与联机游戏 NAT 类型会降级为 Strict'
      }
    ],
    sections: [
      {
        heading: '从终端私有 IP 到目标网站出口的逐层改写链路',
        paragraphs: [
          '当你在手机或电脑上打开一个网站，操作系统网卡上绑定的是局域网私有 IP（例如 `192.168.1.105`，依据 RFC 1918）。这个地址在家庭路由器出口会被第一次 NAT 改写：路由器用自己的 WAN 口 IP 替换源 IP，并分配一个新的源端口。如果家庭宽带没有分配独立公网 IPv4，宽带的 WAN 口拿到的其实往往是运营商级 NAT（CGNAT，依据 RFC 6598 的 `100.64.0.0/10` 网段），在运营商汇聚网关处还会发生第二次源 IP 与端口转换。',
          '当你在本地开启代理客户端后，数据包经加密隧道送达境外落地服务器，落地节点在向目标互联网服务器发起真正请求时执行最后一次源地址转换（SNAT）。对于远端网站而言，它既看不到你路由器背后的内网 IP，也看不到你本地运营商的宽带 IP，它看到的连接源地址永远是那台境外代理落地服务器的公网出口 IP。'
        ]
      },
      {
        heading: '为什么 WebRTC 或特定应用显示的 IP 与 HTTP 出口不一致',
        paragraphs: [
          '尽管代理出口覆盖了常规 HTTP/HTTPS 请求，部分浏览器应用与桌面通讯软件（基于 WebRTC）会尝试调用系统底层的 ICE/STUN 协议探测本机所有网络接口（mDNS 候选地址、本地私网 IP 以及走直连 UDP 的真实公网 IP），以便尝试建立低延迟点对点传输。',
          '如果你的代理客户端未启用 TUN 模式、或仅配置了 HTTP 代理而放行了浏览器的直连 UDP，就会出现经典的地址分裂现象：网页 HTTP 接口查询显示你的 IP 在海外落地机房，但浏览器内的 WebRTC 漏泄检测却暴露了你的本地运营商真实宽带公网 IP 或局域网地址。因此在有隐私隔离需求或跨区敏感业务时，务必注意客户端对非代理 UDP 与 WebRTC 策略的接管边界。'
        ]
      },
      {
        heading: 'RFC 4787 NAT 类型与多跳 UDP 会话老化问题',
        paragraphs: [
          'IETF 在 RFC 4787 中系统规范了 NAT 的行为特征，其中最关键的是映射行为（Mapping Behavior）与过滤行为（Filtering Behavior）。Endpoint-Independent Mapping（EIM，俗称全锥型友好）意味着内部主机通过同一内网端口向不同外部目标发包时，NAT 分配同一个外网端口，从而让第三方 STUN 服务器协调的 UDP 打洞成为可能；而 Endpoint-Dependent Mapping（EDM，常见于严格的对称 NAT）会为每一个不同目标地址分配全新随机外网端口。',
          '经过多层代理转发后，不少机场落地机房的内核防火墙默认表现为严格的对称 NAT 或干脆禁用了部分高端口 UDP 回包，这会导致依赖直连打洞的联机游戏控制台显示 NAT Type D / Strict，甚至无法加入语音房间。同时，多层 NAT 叠加后，只要中间任何一层（尤其是运营商 CGNAT）因会话空闲超过几十秒而提前回收了 UDP 映射表项，原本处于挂起状态的实时长连接就会无声中断。'
        ]
      },
      {
        heading: '理解地址改写后的安全与排查常识',
        paragraphs: [
          '需要牢记的是，多层 NAT 掩盖的是「网络层源 IP」，并不等于匿名或跨区免审计：浏览器指纹、登录账户历史、Cookie 与系统时区依然能够关联身份；且共享落地出口 IP 上所有其他用户的请求都会汇总在同一个源 IP 名下，客观上增加了触发网站速率限制与人机验证的概率。'
        ]
      }
    ],
    limitations: [
      '即便开启了 IPv6 摆脱了运营商 IPv4 CGNAT，若所使用的代理客户端或落地节点未正确配置 IPv6 出口策略，部分双栈应用仍可能绕过仅支持 IPv4 的代理规则直连泄露真实 IPv6 地址。',
      '不同代理协议（如 Shadowsocks UDP vs Hysteria2 vs WireGuard）对 NAT 映射表保持和端口复用的实现细节存在差异，游戏主机级 NAT 优化需实测具体协议与节点支持度。'
    ],
    sources: [
      { label: 'IETF RFC 4787: NAT Behavioral Requirements for Unicast UDP', ref: 'https://www.rfc-editor.org/rfc/rfc4787' },
      { label: 'IETF RFC 6598: Shared Address Space (CGNAT)', ref: 'https://www.rfc-editor.org/rfc/rfc6598' },
      { label: 'IETF RFC 1918: Address Allocation for Private Internets', ref: 'https://www.rfc-editor.org/rfc/rfc1918' }
    ],
    relatedLinks: [
      { label: '出口 IP 类型与共享风控 (/network/ip-types/)', href: '/network/ip-types/' },
      { label: '移动网络切换基站时连接为何中断', href: '/articles/cellular-handover-connection-drops/' },
      { label: '分流规则与局域网打印设备冲突', href: '/articles/routing-rules-vs-lan-printer-conflict/' },
      { label: 'HTTP CONNECT 与 SOCKS5 语义', href: '/articles/http-connect-vs-socks5-semantics/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'routing-rules-vs-lan-printer-conflict': {
    slug: 'routing-rules-vs-lan-printer-conflict',
    directAnswer:
      '开启 TUN 虚拟网卡或全局模式后局域网打印机失联，根因在于虚拟网卡接管默认路由或系统 DNS，将 RFC 1918 私网网段（如 192.168.0.0/16）及 mDNS 组播发现域名（.local）误送入代理隧道或 Fake-IP 映射表。',
    factsTable: [
      {
        dimension: 'RFC 1918 私网段接管',
        fact: '`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16` 必须保持本地直连',
        basis: '若未在路由表排除或配置 `GEOIP,LAN,DIRECT`，内网报文会被封装进海外隧道丢弃'
      },
      {
        dimension: 'mDNS / Bonjour (RFC 6762)',
        fact: '依赖 UDP 5353 与组播地址 `224.0.0.251` 解析 `.local` 设备名称',
        basis: '组播仅限同二层子网有效；若 `.local` 被 Fake-IP 接管返回 `198.18.x.x`，设备发现必然失败'
      },
      {
        dimension: '系统代理 vs TUN 模式差异',
        fact: '系统 HTTP 代理通常不影响局域网发现；TUN 在三层路由层面全盘接管',
        basis: '打印机驱动（IPP/SMB/WSD）多直接使用原始 TCP/UDP Socket，极易受 TUN 路由影响'
      },
      {
        dimension: '关键客户端放行字段',
        fact: '检查 `skip-proxy`、`route-exclude-address`、`fake-ip-filter` 与置顶直连规则',
        basis: '对应 Surge、Clash Verge Rev (Mihomo) 与 sing-box 的标准旁路语法'
      }
    ],
    sections: [
      {
        heading: '为什么打印机比普通网页更容易受代理影响',
        paragraphs: [
          '现代局域网无线打印机（以及 Apple AirPrint、局域网扫描仪和共享文件服务器）很少要求用户记忆固定 IP 地址，它们主要依靠零配置网络协议（Zeroconf）：特别是 RFC 6762 定义的 mDNS（Multicast DNS）与 DNS-SD 服务发现。设备启动时向局域网组播地址 `224.0.0.251` 的 UDP 5353 端口广播自己的 `.local` 主机名（例如 `HP-LaserJet.local`）及打印端口能力。',
          '当代理客户端开启普通「系统 HTTP 代理」时，打印守护进程一般不读取浏览器的 HTTP 代理参数，局域网打印仍然顺畅；但一旦用户启用了 TUN 虚拟网卡（或 Surge 增强模式），客户端会在操作系统路由表插入高优先级的虚拟网口默认路由，同时接管系统 DNS（特别是开启 Fake-IP 时）。此时，向 `.local` 或内网 IP 发起的探测报文就有可能被捕获并送入代理核心处理，局域网内的实体打印机自然无法在海外代理服务器上被找到。'
        ]
      },
      {
        heading: '三大常见冲突机制：私有网段、.local 劫持与规则顺序错位',
        paragraphs: [
          '具体排查中，局域网打印失联通常落在三个配置缺口之一：第一是 Fake-IP 未放行局域网后缀。如果客户端配置了 Fake-IP 模式却没有在 `fake-ip-filter` 中加入 `*.local`、`*.lan` 或 `*.home.arpa`，系统向本地打印机域名查询时拿到的是虚拟 IP `198.18.x.x`，打印任务随即死在超时队列中。',
          '第二是 TUN 路由表接管过宽。在较旧或精简的配置中，如果 `tun` 配置段缺少自动排除局域网网段或 `route-exclude-address` 未列出 `192.168.0.0/16` 等私有地址块，系统甚至会把发往 `192.168.1.200` 的 TCP 9100 打印数据流先送进 Mihomo/sing-box 内核。',
          '第三是「全局模式（Global）」或置顶的错误规则盖过了局域网直连规则。很多用户在遇到网页打不开时随手切到 `Global` 全局模式，这会导致即使规则列表底部写了 `GEOIP,LAN,DIRECT`，也因全局模式直接转发全部流量而把局域网打印机一并送走。'
        ]
      },
      {
        heading: '主流客户端的标准绕过配置语义对照',
        paragraphs: [
          '在 Clash Verge Rev / Mihomo 体系中，标准修复应包含三处防线：首先确认 `dns.fake-ip-filter` 显式放行 `*.local` 及常见内网域名后缀；其次在 `tun` 配置段中确保 `auto-route: true` 配合排除私网段（或通过覆写补齐 `route-exclude-address`）；最后在 `rules` 数组最顶部保留 `IP-CIDR,192.168.0.0/16,DIRECT,no-resolve` 与 `IP-CIDR,10.0.0.0/8,DIRECT,no-resolve`（注意使用 `no-resolve` 避免触发多余 DNS 查询）。',
          '在 sing-box 中，则需要在 `route.rules` 最前端配置 `ip_is_private: true` 指向 `direct` 出站，或在 `inbound` 的 `tun` 对象配置 `route_exclude_address`；在 Surge 中，则需核对 `[General]` 下的 `skip-proxy` 是否完整保留了 `192.168.0.0/16, 10.0.0.0/8, 172.16.0.0/12, *.local`。'
        ]
      },
      {
        heading: '最快定位是否为代理规则冲突的二分验证法',
        paragraphs: [
          '如果遇到打印机脱机，无需立刻重装驱动：只需先在客户端关闭 TUN（暂切为普通系统代理或暂时退出代理），然后尝试添加/打印测试页；若退出后立刻恢复，说明打印机与路由器本身工作正常，问题 100% 落在虚拟网卡旁路或 `.local` DNS 劫持上。此外，对于必须常驻开启全局模式的场景，在系统里改用打印机的静态内网 IP 地址（而非 `.local` 域名）添加 IPP/TCP 端口，配合 `skip-proxy` 私网段放行，往往能从根本上规避 mDNS 发现失效问题。'
        ]
      }
    ],
    limitations: [
      '即使代理配置完全放行私网网段，在公司双网卡隔离环境或开启了 AP Isolation（无线客户端隔离）的公共/访客 Wi-Fi 上，终端之间在二层交换机层面已被阻断互通，任何代理设置调整都无法连接打印机。',
      '部分新版操作系统（如 macOS Sequoia 的本地网络隐私授权机制）会单独拦截未获授权应用的同网段扫描权限，排查时需一并检查系统隐私权限弹窗。'
    ],
    sources: [
      { label: 'IETF RFC 6762: Multicast DNS (mDNS)', ref: 'https://www.rfc-editor.org/rfc/rfc6762' },
      { label: 'IETF RFC 1918 私有互联网地址分配', ref: 'https://www.rfc-editor.org/rfc/rfc1918' },
      { label: '站内 Surge 与 Clash Verge Rev 指南', ref: 'src/lib/data/clients.ts' }
    ],
    relatedLinks: [
      { label: '代理开启后局域网设备不可见排查', href: '/articles/lan-devices-unreachable-under-proxy/' },
      { label: 'Clash Verge Rev 指南 (/software/clash-verge-rev/)', href: '/software/clash-verge-rev/' },
      { label: 'Surge 客户端档案 (/software/surge/)', href: '/software/surge/' },
      { label: 'sing-box 客户端档案 (/software/sing-box/)', href: '/software/sing-box/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'captive-portal-vs-proxy-startup': {
    slug: 'captive-portal-vs-proxy-startup',
    directAnswer:
      '连接公共 Wi-Fi 时若预先开启代理、TUN 或强制加密 DNS，认证门户往往无法弹出且网络假死。因门户认证依赖网关劫持明文 HTTP 探测与本地 DHCP 下发 DNS，代理规则与加密 DNS 会旁路或阻塞网关重定向。',
    factsTable: [
      {
        dimension: '门户检测标准 (RFC 8910)',
        fact: '依赖 DHCP Option 114 通告或明文 HTTP 探测 URL（如 `captive.apple.com`）',
        basis: '系统期望收到固定 200 状态或特定字符；若被网关返回 302 跳转则自动拉起认证窗'
      },
      {
        dimension: '代理开机自启冲突点',
        fact: '节点在门户认证前无法连通公网，但 TUN/系统代理强行截胡探测请求',
        basis: '探测包被送往不可用的远端代理或返回超时，系统判定「无互联网」而不弹登录页'
      },
      {
        dimension: '加密 DNS / Fake-IP 冲突点',
        fact: '公共 Wi-Fi 认证网关常劫持明文 DNS 将门户域名指回内网登录 IP',
        basis: '若强行使用远端 DoH 或返回 `198.18.x.x` 假地址，网关内部登录页面将无法解析打开'
      },
      {
        dimension: '标准安全接入顺序',
        fact: '关闭代理/TUN → 恢复系统自动 DNS → 浏览器访问明文探测页认证 → 再启用代理',
        basis: '待网关 MAC/IP 放行后，再开启加密隧道可同时防范公共热点的明文监听风险'
      }
    ],
    sections: [
      {
        heading: 'Captive Portal 门户到底是如何拦截并弹出认证页的',
        paragraphs: [
          '当你连上酒店或机场的免费 Wi-Fi 时，虽然物理层无线信号和 DHCP 已经拿到了内网 IP 地址，但在完成手机号、房号或免责条款点击之前，网关防火墙（Walled Garden）会阻断绝大多数外网 IP 流量。为了让手机或电脑自动弹出登录窗口，操作系统会在连入新 Wi-Fi 瞬间主动请求一个轻量明文 HTTP 地址（例如苹果设备的 `captive.apple.com/hotspot-detect.html`，Android/Chrome 生态的 `connectivitycheck.gstatic.com/generate_204`，以及 Windows 的 `www.msftconnecttest.com/connecttest.txt`），同时现代网络正逐步引入 RFC 8910 定义的 DHCP Option 114 直接通告门户 API 地址。',
          '正常情况下，网关会拦截这条未加密的 HTTP 探测请求，并人为伪造一个 `302 Found` 重定向响应，将你的系统浏览器引导至内网认证服务器（如 `10.x.x.x` 或酒店专属登录域名），完成认证后再将其加入放行白名单。'
        ]
      },
      {
        heading: '为什么开着代理或加密 DNS 会陷入「双死锁」',
        paragraphs: [
          '如果用户的电脑设置了开机自启代理客户端并默认常驻 TUN 模式或全局规则，连接公共 Wi-Fi 时就会立刻陷入死锁：系统发出的 `captive.apple.com` 探测包被本地虚拟网卡截获，代理内核试图沿着规则（甚至尝试连接远端机场节点）将其转发出去。然而此时网关尚未放行外部公网连接，所有节点握手全部超时失败，网关的 `302` 重定向信号根本到不了操作系统手里，结果就是认证页永远弹不出来。',
          '另一个常见隐形障碍是强制开启加密 DNS（DoH/DoT）或客户端 Fake-IP。许多公共 Wi-Fi 的认证页面绑定在特定域名（如 `login.wifi.local` 或认证网关别名）上，依赖本地路由器下发的 DNS 才能解析出认证网关内网 IP。如果代理开启了 Fake-IP 返还虚拟地址，或者浏览器/系统强制绕过 DHCP DNS 使用外部公共 DoH（由于未放行外网而请求超时），认证页同样会显示无法访问。'
        ]
      },
      {
        heading: '如何正确配置长期避坑的白名单规则',
        paragraphs: [
          '虽然「先退出代理认证再重开」是最直接可靠的通用方案，但为了避免每次出行都手动调整系统设置，可以在代理客户端配置文件中预先配置好门户探测域名的直连放行：将 `captive.apple.com`、`connectivitycheck.gstatic.com`、`www.msftconnecttest.com`、`detectportal.firefox.com` 以及常见门户关键词放入 `skip-proxy` 与直连 `DIRECT` 规则，并将它们同步写入 `fake-ip-filter` 清单。',
          '此外，在代理配置中的 `dns` 部分保留 `default-nameserver` 使用物理网卡下发的 `system` DHCP 解析（至少针对直连与门户域名），也能显著提高在未认证环境下正常打开认证页的成功率。'
        ]
      },
      {
        heading: '公共热点完成认证后的隧道安全建议',
        paragraphs: [
          '需要特别提醒的是，公共 Wi-Fi 完成认证仅仅意味着网关放行了你的网络权限，同热点下的局域网环境依然处于不可信的公共共享状态。因此，完成门户认证弹窗并确认基础网络恢复通畅后，建议立即重新启动加密代理连接或企业安全接入通道，避免在无保护的公共无线信道上传输敏感应用凭证；同时确保不启用无认证的 `Allow LAN` 局域网代理共享端口，防止同酒店网段陌生设备扫描复用你的代理端口。'
        ]
      }
    ],
    limitations: [
      '部分酒店或企业级商业网关为了防止绕过计费，会主动探测并拦截 VPN/代理常用端口或非标准 TLS 特征，认证放行后节点依然可能受限，属于公共热点的防火墙策略限制而非客户端故障。',
      '少数极端老旧门户强依赖用户手工在浏览器地址栏输入 `http://1.1.1.1` 或任意非 HTTPS HTTP 地址来触发网关劫持，此时需要确保浏览器未开启「仅限 HTTPS 模式」。'
    ],
    sources: [
      { label: 'IETF RFC 8910: Captive Portal Identification in DHCP / RA', ref: 'https://www.rfc-editor.org/rfc/rfc8910' },
      { label: '站内客户端配置与安全边界指南', ref: 'src/lib/data/clients.ts' }
    ],
    relatedLinks: [
      { label: '代理连接中的 SNI 与域名解析', href: '/articles/proxy-sni-and-dns-resolution/' },
      { label: '代理开启后局域网设备不可见排查', href: '/articles/lan-devices-unreachable-under-proxy/' },
      { label: 'Shadowrocket 客户端指南 (/software/shadowrocket/)', href: '/software/shadowrocket/' },
      { label: '问题解答与排障中心 (/answers/troubleshooting/)', href: '/answers/troubleshooting/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'cellular-handover-connection-drops': {
    slug: 'cellular-handover-connection-drops',
    directAnswer:
      '移动设备在电梯、高铁或跨基站移动以及在 4G/5G 与 Wi-Fi 之间切换时，代理连接极易出现假死或断开。技术根因包括物理切换导致的本地 IP 与运营商 CGNAT 端口映射重建、TCP 四元组失效、运营商对空闲 UDP 会话的快速老化回收，以及移动系统的后台省电挂起策略。',
    factsTable: [
      {
        dimension: '本地网络接口与 IP 变化',
        fact: 'Wi-Fi 与蜂窝网切换或跨核心网网关切换会触发源 IP 变更',
        basis: '常规 TCP 代理隧道四元组绑定立刻失效，必须重新握手建链'
      },
      {
        dimension: '运营商 CGNAT 映射老化',
        fact: '移动网络对空闲 UDP NAT 表项的回收阈值常见仅 30–60 秒',
        basis: '无足够心跳保活时，基于 UDP 的代理隧道在息屏短暂空闲后即被运营商丢弃回包'
      },
      {
        dimension: '无线链路重选瞬断',
        fact: '高铁高移速跨基站切换或弱信号重连可引发数秒丢包与高抖动',
        basis: '若客户端心跳超时设置过于激进，会误判当前节点彻底宕机并引发无意义频繁重连'
      },
      {
        dimension: '移动系统扩展进程限制',
        fact: 'iOS NetworkExtension 严格限制内存（约 15–50MB）；Android 有电池优化杀后台',
        basis: '后台挂起或 OOM 重启扩展进程都会表现为切网后短暂无网络响应'
      }
    ],
    sections: [
      {
        heading: '从无线基站切换到传输层断开的完整过程',
        paragraphs: [
          '当你在室内走动、乘坐地铁或处于高速移动的列车上时，手机与蜂窝基站之间正在持续进行测量与小区重选（Handover）。在同核心网网关下的普通基站切换（如正常城市步行跨区），无线层面会出现几十至数百毫秒的帧重传，IP 地址通常暂保持不变；但一旦跨越不同区域核心网分组网关（PGW/UPF）、4G 回落或 Wi-Fi 与蜂窝接口互切，操作系统的活动出口网卡与本地分配的 IP 地址就会彻底改变。',
          '此时，你本地代理客户端原先维持着到机场入口服务器的长连接（无论是 TCP TLS 隧道还是大部分未做无状态迁移处理的 UDP 端口），其外层套接字已经绑定在旧网卡或旧源地址上。旧路径再也收不到对端的确认包（ACK），新路径发出的未重建报文又会被对方防火墙当成陌生连接丢弃，终端页面就进入了「转圈假死」状态，直到应用层超时触发重连。'
        ]
      },
      {
        heading: '为什么移动环境下 UDP 代理更容易「假死」',
        paragraphs: [
          '除了接口切换导致的地址变化，运营商级的地址转换设备（CGNAT）对 TCP 与 UDP 连接采用了截然不同的超时维护策略。TCP 协议因为具备显式的 SYN/FIN/RST 状态报文，核心网网关较容易追踪会话存续并给出较长的空闲超时；而 UDP 是无状态数据报，运营商网关为了避免海量僵尸映射表耗尽公网端口资源，往往会在 UDP 会话静默 30 至 60 秒后就果断抹除对应的 NAT 端口映射记录。',
          '对于使用 Hysteria2、TUIC 或 WireGuard 等基于 UDP 协议的移动用户，一旦手机锁定屏幕或短暂切到后台、心跳包间隔超过运营商老化阈值，网关里的返回通道就已经悄然关闭。当你再次点亮屏幕发出请求时，如果客户端没有检测到路径变化并重新触发握手，数据包就会一直发往无响应的半开通道。'
        ]
      },
      {
        heading: 'iOS 与 Android 系统层面的保活与内存约束',
        paragraphs: [
          '手机系统的资源调度机制同样直接影响切换稳定性。在 iOS 上，所有第三方代理工具都必须运行在 Apple NetworkExtension 框架沙箱内，苹果为该系统扩展分配了极其严苛的独立内存限额，且屏幕关闭后系统会大幅降频或挂起非必要的后台任务。如果规则集过于臃肿（如一次性加载数十万条未编译规则），切网重连瞬间解析或并发连接重建就可能触发扩展进程内存溢出重启。',
          '而在 Android 平台上，各家定制系统激进的省电策略往往会在后台限制 `VpnService` 常驻应用唤醒 CPU 处理心跳或重连，用户若未将 v2rayNG、Mihomo 或 sing-box 设为「无电池优化限制」并允许后台自启动，切网后极易出现图标看似挂着连接实则已无心跳的假连接状态。'
        ]
      },
      {
        heading: '改善移动场景连接连续性的配置实践',
        paragraphs: [
          '面对移动网络先天的物理不稳定性，配置重心应放在「快速平滑恢复」而非追求绝对不断线：1）在 iOS 上合理配置 Shadowrocket 或 Surge 的按需连接（On Demand）与接口切换检测，同时控制规则集体积（优先使用精简 `.srs`/`.mrs` 而非巨型全量规则），防止扩展内存溢出；2）在 Android 上放行代理客户端的电池优化白名单；3）避免使用过于短促的测活超时去高频自动切换节点，防止在短暂信号波动期让客户端不停断开重连，反而放大业务断流时间。'
        ]
      }
    ],
    limitations: [
      '高铁、地下室或跨基站极端弱信号区的物理层丢包属于无线通信物理约束，更换代理协议或服务端节点无法凭空恢复不存在的射频信号。',
      '运营商各地市核心网的 CGNAT UDP 超时时间并非公开标准化参数，不同省份、不同套餐卡的实际老化表现存在明显差异。'
    ],
    sources: [
      { label: 'Apple Developer: NEPacketTunnelProvider 与按需连接规范', ref: 'https://developer.apple.com/documentation/networkextension' },
      { label: 'Android Developer: VpnService 架构文档', ref: 'https://developer.android.com/reference/android/net/VpnService' },
      { label: '站内 Shadowrocket 与 v2rayNG 客户端指南', ref: 'src/lib/data/clients.ts' }
    ],
    relatedLinks: [
      { label: 'QUIC 与 TCP 在网络切换时的差异', href: '/articles/quic-vs-tcp-network-handover/' },
      { label: 'NAT 如何改变应用看到的连接地址', href: '/articles/how-nat-changes-connection-addresses/' },
      { label: 'Shadowrocket 客户端档案 (/software/shadowrocket/)', href: '/software/shadowrocket/' },
      { label: 'v2rayNG 客户端档案 (/software/v2rayng/)', href: '/software/v2rayng/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'oss-release-signature-checksum-verify': {
    slug: 'oss-release-signature-checksum-verify',
    directAnswer:
      '切勿通过搜索广告下载第三方「绿色版」客户端。验证开源软件真伪须访问官方 GitHub Releases 仓库（如 clash-verge-rev、2dust/v2rayN、SagerNet/sing-box），并核对 SHA256SUMS 哈希与 GPG/Sigstore 签名。',
    factsTable: [
      {
        dimension: '第一步：核对官方仓库路径',
        fact: '精确校验 URL 中的 `owner/repo` 字母拼写，防范形近字高仿库',
        basis: 'clients.ts 明确收录各开源客户端唯一官方仓库地址'
      },
      {
        dimension: '第二步：SHA256 完整性校验',
        fact: '比对下载包与官方 Release 发布的 `SHA256SUMS` / `.sha256` 文本是否完全一致',
        basis: 'Windows `Get-FileHash -Algorithm SHA256`；macOS `shasum -a 256`；Linux `sha256sum`'
      },
      {
        dimension: '第三步：GPG / 代码签名真实性',
        fact: '通过开发者公开指纹校验 `.asc` / `.sig` 签名，或核对操作系统代码签名证书',
        basis: 'SHA256 仅能证明文件未损坏/与页面标称一致；签名才能证明确实出自原开发者'
      },
      {
        dimension: '第四步：Sigstore / GitHub Attestation',
        fact: '核验构建产物溯源证明（Build Provenance），确认二进制确由官方 CI 工作流编译',
        basis: '防范构建环境或 Release 页面被局部替换的非授权二进制包'
      }
    ],
    sections: [
      {
        heading: '为什么「文件名一致」和「搜索排名靠前」毫无安全性可言',
        paragraphs: [
          '针对代理软件的供应链投毒早已成为常见黑产套路。攻击者经常注册与知名客户端高度相似的中文推广域名（例如将停更已久的 Clash for Windows、或仍在维护的 v2rayN、Clash Verge Rev 包装成「中文官网」「高速绿色破解版」），并通过竞价广告排在搜索结果顶部。',
          '这些伪造站点的下载链接往往确实能正常运行客户端界面，甚至保留了全部基础代理功能，但内部已经被植入了静默窃取本地配置文件、上传剪贴板加密货币地址或偷换订阅的木马模块。一旦安装运行，损失的不只是机场流量，更可能波及本地钱包、代码凭证与系统全局安全。'
        ]
      },
      {
        heading: 'SHA256 哈希核验实战：跨平台本地命令行验证',
        paragraphs: [
          '从官方 GitHub Releases 页面下载客户端安装包（如 `.exe`、`.dmg`、`.AppImage` 或 `.apk`）时，不要下载完直接双击安装，应同时在同一次 Release 页面内查看作者随附的 `SHA256SUMS.txt`、`.sha256` 文件或页面正文里公示的 SHA256 校验字符串。',
          '在本地核对命令非常直观：Windows 用户可在 PowerShell 执行 `Get-FileHash .\\安装包文件名 -Algorithm SHA256`；macOS 用户可在终端执行 `shasum -a 256 安装包文件名`；Linux 用户执行 `sha256sum 安装包文件名`。将终端输出的 64 位十六进制字符串与官方发布页公布的值逐位比对（忽略大小写），只要有任何一位字符不符，说明文件损坏或被第三方镜像篡改，必须立即删除。'
        ]
      },
      {
        heading: '区分「哈希一致性」与「GPG / Sigstore 身份真实性」',
        paragraphs: [
          '必须清楚一个关键安全边界：如果下载页本身就是假冒网站，攻击者完全可以同时伪造安装包和与之对应的假 SHA256 字符串。因此，单靠比对镜像站提供的哈希值并不能证明文件作者是谁，只有通过官方渠道获取校验值（或使用不可伪造的密码学签名）才真正有效。',
          '部分高安全要求项目会随 Release 发布 `.asc` / `.sig` 签名文件（可用 `gpg --verify 文件.asc 安装包` 配合开发者提前公开的 GPG 公钥指纹进行验证），或提供基于 GitHub Actions 的构建溯源证明（可用 `gh attestation verify` 或 Sigstore `cosign` 核验该二进制确由特定仓库的官方 GitHub Workflow 自动编译生成）。对 Windows/macOS 客户端而言，也可查看安装包属性中的 Authenticode / Apple Developer 公证签名主体是否与项目维护团队一致。'
        ]
      },
      {
        heading: '移动端应用商店与已停更工具的替代校验规范',
        paragraphs: [
          '对于 iOS 端不开源或经由商店分发的客户端（如 Shadowrocket、Surge、Stash、Quantumult X、sing-box），唯一推荐的安全来源是通过合规非大陆区 Apple App Store 获取，并在安装前核对开发者名称、发布历史记录与官方站点的链接指向，切勿安装来历不明的「企业签名描述文件」或使用他人共享的未知 iCloud 登录系统设置。至于已确认停更归档的软件（如原版 Clash for Windows），任何标榜「2026 最新维护版」的非官方下载包都应当一律视为高危恶意软件予以回避。'
        ]
      }
    ],
    limitations: [
      '部分中小型开源代理客户端尚未全面引入企业付费代码签名证书或 GPG 签名流，此时核对 GitHub 官方仓库路径与历史 Release 连贯性成为最基础的防线。',
      'GPG 公钥指纹与仓库路径同样需要通过多渠道交叉比对（如官方文档站与主流开源社区长期引用），不能仅盲信单一陌生转载博客贴出的链接。'
    ],
    sources: [
      { label: 'GitHub Docs: Using Artifact Attestations', ref: 'https://docs.github.com/en/actions/security-for-github-actions/using-artifact-attestations' },
      { label: 'GNU Privacy Guard (GnuPG) 官方验证手册', ref: 'https://gnupg.org/documentation/' },
      { label: '站内客户端官方来源对照索引', ref: 'src/lib/data/clients.ts' }
    ],
    relatedLinks: [
      { label: 'Clash Verge Rev 官方索引 (/software/clash-verge-rev/)', href: '/software/clash-verge-rev/' },
      { label: 'v2rayN 官方索引 (/software/v2rayn/)', href: '/software/v2rayn/' },
      { label: 'v2rayNG 官方索引 (/software/v2rayng/)', href: '/software/v2rayng/' },
      { label: 'Surge 模块与配置供应链安全', href: '/articles/surge-module-supply-chain-security/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'browser-vs-desktop-app-proxy-diff': {
    slug: 'browser-vs-desktop-app-proxy-diff',
    directAnswer:
      '同一设备上浏览器正常而桌面应用超时，主因在于读取代理的机制不同。浏览器遵守系统代理或扩展并可能开启内置 DoH；许多桌面原生软件与 CLI 工具则忽略系统代理，仅认环境变量（HTTP_PROXY/ALL_PROXY）或需 TUN 接管。',
    factsTable: [
      {
        dimension: '操作系统 System Proxy',
        fact: '本质仅是注册表/系统设置里的被动建议参数，不具备强制拦截能力',
        basis: 'Chrome/Edge/Safari 会主动读取它，但大量 CLI 与游戏/开发客户端直接无视'
      },
      {
        dimension: '浏览器内置机制干扰',
        fact: '浏览器自带「安全 DNS (DoH)」与 HTTP/3 (QUIC) 可能改变路由结果',
        basis: '若浏览器 DoH 直连外部或扩展覆盖系统代理，表现会与桌面端明显背离'
      },
      {
        dimension: '终端 / CLI 环境变量',
        fact: '依赖 `HTTP_PROXY`、`HTTPS_PROXY`、`ALL_PROXY` 及 `NO_PROXY`',
        basis: '需注意大小写兼容性差异及 `socks5://` vs `socks5h://` 域名解析边界'
      },
      {
        dimension: 'TUN 虚拟网卡接管',
        fact: '在操作系统网络层创建虚拟接口接管全局路由表 IP 包',
        basis: '可覆盖不读系统代理的桌面软件，但需管理员/服务权限且须正确放行私网网段'
      }
    ],
    sections: [
      {
        heading: '「系统代理」只是一个温和的通告，而非强制网关',
        paragraphs: [
          '很多新手误以为在 Clash Verge Rev 或 v2rayN 里打开了「系统代理（System Proxy）」开关，电脑上所有的流量就都自动走代理了。事实上，操作系统层面所谓的系统代理（Windows 的 Internet Options/WinINet 代理设置、macOS 的 Network Proxy 设置）仅仅是一个「公告牌」。',
          '应用程序完全可以自主决定看还是不看这个公告牌。主流网页浏览器及依赖系统原生网络框架（如 macOS NSURLSession、Windows WinHTTP 部分场景）的软件会乖乖读取本地 `127.0.0.1:7890` 或 `10809` 地址；但跨平台 Electron 子进程、Go/Rust/Python 独立命令行工具、容器客户端（Docker）、Git 以及多数游戏启动器出于跨平台一致性的考量，默认直接向目标 IP 发起 Socket 连接，完全无视系统代理开关。'
        ]
      },
      {
        heading: '浏览器自带扩展、DoH 与 QUIC 造成的双向反差',
        paragraphs: [
          '差异有时甚至反过来出现：桌面端全正常，偏偏浏览器某个网站打不开或分流错误。这通常源于浏览器自身内置的三项独立网络特性：1）浏览器代理插件（如 SwitchyOmega）接管并覆盖了系统代理配置；2）浏览器设置中的「使用安全 DNS（DNS over HTTPS）」若被设成自定义上游且与代理核心冲突，会导致浏览器跳过代理客户端的 Fake-IP 与分流 DNS 规则直接拿回真实 IP；3）浏览器默认优先尝试基于 UDP 的 QUIC（HTTP/3），而传统 HTTP 系统代理并不代理 UDP 流量。'
        ]
      },
      {
        heading: '命令行工具与开发环境的代理配置语义',
        paragraphs: [
          '当面对终端里的 `curl`、`git`、`pip`、`npm` 或编程语言包管理器无法联网时，正确做法是检查并显式导出对应环境变量，例如在终端会话中设置 `export HTTPS_PROXY=http://127.0.0.1:7890` 与 `export ALL_PROXY=socks5h://127.0.0.1:7890`（同时注意部分老旧工具只认小写 `https_proxy`，以及应配置 `NO_PROXY=localhost,127.0.0.1,192.168.0.0/16` 避免误代理内网请求）。',
          '部分应用（如 Git for SSH、Docker Desktop Daemon 服务进程）甚至不继承当前用户终端窗口的环境变量：例如 SSH 协议走 Git 需要单独配置 `~/.ssh/config` 中的 `ProxyCommand`（借助 `nc` 或 `connect` 走本地 SOCKS5/HTTP 隧道）；Docker 拉取镜像的守护进程运行在系统后台或虚拟机中，必须在 Docker Desktop 设置页或 systemd 服务配置中单独填写代理地址。'
        ]
      },
      {
        heading: '开启 TUN 虚拟网卡模式的适用场景与代价',
        paragraphs: [
          '如果希望让所有不遵循系统代理、且难以逐一排查环境变量的桌面客户端统一遵循分流规则，最彻底的办法是在客户端中开启「TUN 模式（虚拟网卡模式）」。TUN 模式在操作系统内核路由层接管全部三层 IP 数据报，应用软件根本感知不到代理存在。',
          '不过开启 TUN 需要付出相应工程代价：桌面端必须授予管理员权限（Windows 需安装 Service Mode 后台服务，macOS 需提权授权），且必须准确配置好局域网网段与本地服务的绕过规则，否则容易引发局域网设备失联或与同时运行的企业 VPN 产生路由表冲突。'
        ]
      }
    ],
    limitations: [
      '部分对安全要求极高的反作弊游戏、金融网银插件或系统底层更新程序会主动绕过普通用户态代理甚至检测虚拟网卡适配器特征，TUN 模式也并非在所有软件上 100% 透明可用。',
      '同时在浏览器安装代理扩展、在终端设置环境变量又开启客户端 TUN 模式，极易造成二次嵌套代理或端口回环死锁，排障时务必保持单一清晰的流量接管路径。'
    ],
    sources: [
      { label: 'curl 官方文档：环境变量与 socks5h 语义', ref: 'https://curl.se/docs/manpage.html' },
      { label: 'Clash Verge Rev Service Mode 与 TUN 文档', ref: 'https://github.com/clash-verge-rev/clash-verge-rev' },
      { label: '站内客户端架构与排障档案', ref: 'src/lib/data/clients.ts' }
    ],
    relatedLinks: [
      { label: 'HTTP CONNECT 与 SOCKS5 语义', href: '/articles/http-connect-vs-socks5-semantics/' },
      { label: 'Clash Verge Rev 指南 (/software/clash-verge-rev/)', href: '/software/clash-verge-rev/' },
      { label: 'v2rayN 指南 (/software/v2rayn/)', href: '/software/v2rayn/' },
      { label: '代理开启后局域网设备不可见排查', href: '/articles/lan-devices-unreachable-under-proxy/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'lan-devices-unreachable-under-proxy': {
    slug: 'lan-devices-unreachable-under-proxy',
    directAnswer:
      '开代理后无法访问路由器或 NAS，多由 TUN 接管默认路由、缺少私网 CIDR 绕过规则或防火墙拦截虚拟网卡引起。排查应按「先关 TUN 验证归因 → 核对私网段放行与规则顺序 → 检查虚假 DNS 与系统防火墙」逐层定位。',
    factsTable: [
      {
        dimension: '第一步：TUN vs 系统代理隔离测试',
        fact: '临时关闭 TUN 仅保留系统代理或退出代理，验证局域网是否秒级恢复',
        basis: '快速区分是客户端路由劫持，还是物理路由器 AP 隔离/设备自身离线'
      },
      {
        dimension: '第二步：私网 CIDR 绕过核查',
        fact: '核对 `192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12`、`100.64.0.0/10` 放行',
        basis: '检查 `tun.route-exclude-address`、`skip-proxy` 与规则顶部 `DIRECT` 优先级'
      },
      {
        dimension: '第三步：虚拟网段与 Docker 冲突',
        fact: '排查 Fake-IP (`198.18.0.0/16`) 或 TUN 网卡地址与企业内网/容器网桥重叠',
        basis: '例如部分内网或容器默认分配 `172.17.0.0/16` 或 `198.18.x.x` 段造成路由黑洞'
      },
      {
        dimension: '第四步：操作系统隐私与防火墙',
        fact: '检查 macOS「本地网络」访问授权与 Windows「公用/专用网络」防火墙策略',
        basis: '系统升级后常默认将虚拟网卡划为「公用网络」并阻断入站共享与局域网发现'
      }
    ],
    sections: [
      {
        heading: '先区分两种症状：IP 不可达 vs 域名不可达',
        paragraphs: [
          '发现局域网设备失联时，第一步不是盲目改写整个配置文件，而是先用最基础的工具判断问题卡在「IP 路由层」还是「DNS 解析层」。尝试直接在浏览器或终端访问设备的固定局域网 IP（如 `http://192.168.1.1` 或 `ping 192.168.1.50`）。',
          '如果连纯数字 IP 都超时或显示路由错误，问题通常出在三层路由表接管（TUN 接管了私有网段）或系统防火墙拦截；如果直接输 IP 可以顺利打开，唯独输入 `nas.local` 或路由器别名 `router.asus.com` 打不开，则问题出在客户端 DNS/Fake-IP 拦截了局域网域名解析。'
        ]
      },
      {
        heading: '逐项核对 TUN 路由表接管与规则优先级',
        paragraphs: [
          '当确认是开启 TUN 模式引起的 IP 不可达时，检查以下两处配置是否遗漏：首先是内核层规则位置。确保 `rules` 数组最上方存在明确的局域网直连规则（如 `GEOIP,LAN,DIRECT` 或显式 `IP-CIDR,192.168.0.0/16,DIRECT,no-resolve`），并且确认客户端没有停留在强制 `Global` 全局代理模式下。',
          '其次是操作系统路由排除列表。部分客户端即使在规则里写了 `DIRECT`，数据包仍需要先进入虚拟网卡再由代理核心绕回物理网卡，这在性能或跨网桥场景下容易触发异常。在 Mihomo/Clash Verge Rev 或 sing-box 中配置 `route-exclude-address`（排除私网 CIDR 段），可以让操作系统内核直接跳过虚拟网卡，把私网数据包直接交给物理 Wi-Fi/以太网卡，最为干净彻底。'
        ]
      },
      {
        heading: '企业 VPN、WSL/Docker 与 Fake-IP 网段冲突排查',
        paragraphs: [
          '在开发者电脑上，局域网与内网不可见还有一种典型成因是「地址空间重叠」。代理内核默认用于 Fake-IP 的 `198.18.0.0/16` 本属 RFC 2544 基准测试保留段，极少数大型企业内网却违规占用了 `198.18.x.x`；同时，TUN 虚拟网卡自身的网关 IP 或 Docker/WSL2 创建的虚拟网桥（常见 `172.17.0.0/16`、`172.16.0.0/12` 子集）也可能与公司内网段冲突。',
          '遇到这种情况，可在 Windows 下运行 `route print` 或在 macOS/Linux 下运行 `netstat -rn` / `ip route`，查看发往目标内网 IP 的那条路由究竟指向了物理网关接口、Docker 网桥还是代理客户端创建的 `utun`/`wintun` 接口，进而通过调整 TUN IP 段或增加精细 `route-exclude-address` 解决路由抢占。'
        ]
      },
      {
        heading: '不可忽略的 OS 安全机制：本地网络隐私与网卡分类',
        paragraphs: [
          '最后一步常被忽略：操作系统的自身安全拦截。在 macOS Sequoia (15+) 中，苹果引入了更严格的「本地网络」访问权限控制，若用户误点了拒绝代理核心或终端应用访问本地网络，即使路由规则全对，数据包也会被内核沙箱直接拦截；而在 Windows 上，每次创建或重置 TUN 虚拟网卡，系统都会将其识别为一个新的网络接口并可能归类为限制极严的「公用网络（Public Network）」，从而阻断同网段 SMB 文件共享或互访。对应前往系统网络隐私或防火墙设置放行，即可排除此类非配置层阻碍。'
        ]
      }
    ],
    limitations: [
      '若所在物理网络路由器开启了「AP 隔离（客户端隔离）」或访客网络限制，局域网设备之间本来就无法互相通信，调整客户端代理配置无效。',
      '同时运行两个均使用系统级路由接管的工具（如企业 VPN 与代理 TUN 模式同时开启），通常会产生不可预测的路由覆盖竞争，建议按使用场景分时切换或使用精细路由合并。'
    ],
    sources: [
      { label: 'IETF RFC 1918 私有地址分配规范', ref: 'https://www.rfc-editor.org/rfc/rfc1918' },
      { label: 'IETF RFC 2544 测试网段说明 (198.18.0.0/15)', ref: 'https://www.rfc-editor.org/rfc/rfc2544' },
      { label: '站内 Clash Verge Rev 与 Surge 配置指南', ref: 'src/lib/data/clients.ts' }
    ],
    relatedLinks: [
      { label: '分流规则与局域网打印设备冲突', href: '/articles/routing-rules-vs-lan-printer-conflict/' },
      { label: '问题解答与排障中心 (/answers/troubleshooting/)', href: '/answers/troubleshooting/' },
      { label: 'Clash Verge Rev 指南 (/software/clash-verge-rev/)', href: '/software/clash-verge-rev/' },
      { label: 'Surge 客户端档案 (/software/surge/)', href: '/software/surge/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'account-restriction-vs-network-failure': {
    slug: 'account-restriction-vs-network-failure',
    directAnswer:
      '访问海外服务报错时可依状态码快速定性：若表现为超时、连接重置或 TLS 握手失败，多属网络链路或本地配置故障；若已收到 HTTP 403、429、人机验证或地区拒绝页面，则链路已通，问题在出口 IP 风控或账号限制。',
    factsTable: [
      {
        dimension: '传输层/TLS 报错',
        fact: '`ERR_CONNECTION_TIMED_OUT`、`Connection Reset`、`EOF`',
        basis: '尚未与对端完成应用层交互，属节点连通性、本地时钟偏差或规则阻断故障'
      },
      {
        dimension: 'IP 风控 / 频率限制状态码',
        fact: 'HTTP `403 Forbidden`、`429 Too Many Requests` 或反复弹窗 CAPTCHA',
        basis: '请求已抵达目标服务器或边缘 CDN，因共享出口 IP 并发异常或信誉分过低被拒'
      },
      {
        dimension: '账户或地区合规拒绝',
        fact: '返回业务错误提示（如不支持当前区域、账号停用、要求手机号二次验证）',
        basis: '属于目标平台的账号地理策略或账户历史风控状态，而非传输通道本身故障'
      },
      {
        dimension: '交叉对照定位方法',
        fact: '切换冷门低并发区域节点 + 浏览器隐私无痕模式对照测试',
        basis: '无痕模式下未登录即拦截属出口 IP 风控；仅登录后拦截属账号自身受限'
      }
    ],
    sections: [
      {
        heading: '理解 HTTP 状态码背后的边界：能报错 403 说明网络已经通了',
        paragraphs: [
          '当访问国际 AI 服务、代码托管平台或流媒体出现打不开的情况时，最常见的误区是把一切异常都归咎于「梯子连不上」或「机场节点失效」，随即反复重装客户端、更换协议甚至购买新订阅，结果发现新节点依然显示一模一样的错误页面。',
          '从网络协议栈的分层原理来看，判断界限非常清晰：只要浏览器屏幕上已经渲染出了对方网站风格的拦截页面、人机验证框（如 Cloudflare 质询），或者在开发者工具 Network 面板中看到了目标服务器发回的 HTTP `403`、`429`、`451` 状态码，就证明你的本地代理、DNS 解析、TCP 连接与 TLS 加密握手已经 100% 成功抵达了对端边缘服务器。此时任何对本地客户端代理内核参数的折腾都无法消除对端服务器的业务拒绝逻辑。'
        ]
      },
      {
        heading: '网络链路故障的典型技术特征',
        paragraphs: [
          '与之相对，真正的网络链路或配置故障发生在应用层收到正式业务响应之前。典型特征包括：1）浏览器长期空白转圈后报 `ERR_CONNECTION_TIMED_OUT` 或 `ERR_PROXY_CONNECTION_FAILED`（本地代理进程未启动、端口占用、或入口服务器离线）；2）出现 `ERR_CONNECTION_RESET`（连接在中途被阻断重置）；3）出现 `ERR_CERT_DATE_INVALID` 或客户端日志报 EOF（系统时钟偏差过大、证书不匹配或协议握手密钥失效）。这类问题才需要排查订阅更新、本地时间同步、DNS 接管与节点连通性。'
        ]
      },
      {
        heading: '二分法实战：剥离「出口 IP 共享污染」与「账号自身风控」',
        paragraphs: [
          '在确认属于目标平台返回的拒绝（如 403/429 或登录失败）后，下一步需要弄清楚究竟是「当前机场节点的共享 IP 被拉黑了」，还是「自己的平台账号已经被标记受限」。可以用一个简单两步对照实验快速定性：',
          '第一，在同一节点下打开浏览器的「隐私/无痕窗口」（不携带任何历史 Cookie 与登录态），直接访问该平台首页或公开文档页。如果在未登录状态下就已经弹出 403 拒绝或死循环人机验证，说明该节点当前的共享出口 IP（或其所属 ASN 段）正处于目标平台黑名单或高并发限流期，可尝试切换同服务商其他冷门国家/地区节点或查看是否提供独立合规接入路径；第二，如果无痕窗口打开首页完全流畅，换用其他地区清洁节点登录后依然提示「账号异常/不可用」，那么问题大概率绑定在账号自身资料、支付卡区服或历史违规触发上，此时继续盲目切换节点意义不大，应当按平台官方申诉或安全中心指引处理。'
        ]
      },
      {
        heading: '高敏感数字业务的出口管理原则',
        paragraphs: [
          '在站内关于出口 IP 类型的分析中也反复提醒：任何服务商宣称的「原生 IP 解锁」均属动态状态，目标平台的风控模型每日都在更新，并不存在「永久 100% 不风控」的共享节点。使用高敏感账户（如支付账户、云服务控制台、付费 AI 工作区）时，应尽量选定支持该服务的合规地区固定节点，避免在几分钟内从香港跳日本再跳美国引发账号异常异地警报；涉及重要业务资产时，更应遵守平台服务条款，避免在高度拥挤的公共共享节点上执行批量自动化请求。'
        ]
      }
    ],
    limitations: [
      '部分服务商（如部分流媒体与金融风控系统）会直接对高风险数据中心 ASN 采取「静默超时」或丢弃部分 API 响应的拦截策略，此时表象可能与普通网络超时混淆，需结合访问同一节点下其他常规网站（如 Wikipedia 或 GitHub）来做交叉验证。',
      '不要尝试使用任何自动化脚本或破解手段绕过网站的人机验证与反爬风控，这可能触发不可逆的永久封号。'
    ],
    sources: [
      { label: 'IETF RFC 9110: HTTP Status Codes (403 / 429)', ref: 'https://www.rfc-editor.org/rfc/rfc9110#section-15.5' },
      { label: '站内出口 IP 与风控边界档案', ref: 'src/lib/data/network-topics.ts' }
    ],
    relatedLinks: [
      { label: '出口 IP 与风控边界 (/network/ip-types/)', href: '/network/ip-types/' },
      { label: '原生 IP 与流媒体/AI 解锁实操 (/network/native-ip/)', href: '/network/native-ip/' },
      { label: 'TLS 证书错误与设备时钟的关系', href: '/articles/tls-certificate-errors-and-clock-skew/' },
      { label: '问题解答与排障中心 (/answers/troubleshooting/)', href: '/answers/troubleshooting/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  },

  'payment-receipt-sensitive-fields': {
    slug: 'payment-receipt-sensitive-fields',
    directAnswer:
      '向机场面板工单或在线客服核对掉单与未到账记录时，应严格遵守个人信息最小化披露原则。财务核对仅需提供面板商户订单号、精确支付时间戳及实付金额（必要时附交易单号后四位）；银行卡前后段卡号、真实姓名、完整账单地址、绑定手机号、身份信息及完整支付二维码必须彻底打码遮盖。',
    factsTable: [
      {
        dimension: '可安全披露的核对信息',
        fact: '服务商面板内部订单号、精确到秒的支付时间、实付金额与币种',
        basis: '足以支持支付网关回调日志检索与后台手工补单对账'
      },
      {
        dimension: '必须纯色遮盖的高敏字段',
        fact: '银行卡/信用卡卡号、有效期/CVV、真实姓名、身份证号、完整账单地址',
        basis: '防止外泄后被用于社工库关联、盗刷尝试或真实身份去匿名化'
      },
      {
        dimension: '容易忽略的账号关联信息',
        fact: '支付账单截图顶部/底部的微信号、支付宝实名脱敏字、主用邮箱、收款人备注',
        basis: '部分截图包含全名缩写或实名账号 ID，应一并裁切或纯色块涂黑'
      },
      {
        dimension: '绝对禁止的操作红线',
        fact: '不发送完整电子回单 PDF、不提供账号登录密码与订阅链接、不开放远程控制',
        basis: '合法掉单排查绝不需要访问用户完整个人财务流水或远程控制桌面'
      }
    ],
    sections: [
      {
        heading: '为什么向匿名网络服务提交金融信息必须慎之又慎',
        paragraphs: [
          '与持有正规工商资质和公开隐私合规审计的商业云厂商不同，绝大多数个人代理订阅（机场）服务由匿名或半匿名主体运营，其工单系统、在线客服外包工具（如第三方聊天插件或群组私聊）往往不具备严格的数据加密落盘标准与合规留存期限。',
          '一旦工单后台数据库遭遇撞库、客服账号被盗或遇到仿冒客服，用户随手上传的原始付款截图就会永久暴露你的真实姓名、银行卡段、常用的主身份邮箱或手机尾号。将实名金融身份与跨境代理使用记录直接绑定，在数字安全工程中属于应当极力避免的高危风险面。'
        ]
      },
      {
        heading: '支付记录截图标准化脱敏清单',
        paragraphs: [
          '当确实遇到支付网关回调延迟导致「已扣款但面板仍显示未支付」需要提交工单时，截图处理应遵循以下脱敏步骤（务必使用纯色不透明色块覆盖，切勿使用半透明荧光笔涂抹，因为半透明像素在后期调高对比度后仍可还原原文）：',
          '1）保留区域：面板生成的产品订单号（Trade No. / Order ID）、支付状态（如「支付成功」）、实付金额与币种、精确到分秒的交易时间；若客服要求第三方通道流水，可仅保留商户单号或交易流水号末尾 4–6 位；2）遮盖/裁剪区域：完整付款银行卡号（前后段均遮盖，不留前 6 后 4 暴露发卡行与卡尾号）、付款人真实姓名或带姓氏提示的昵称、完整个人账单地址、关联手机号、个人头像以及任何带有二维码或条形码的凭证区域。'
        ]
      },
      {
        heading: '如何利用平台订单号完成无隐私暴露的高效对账',
        paragraphs: [
          '实际上，在主流机场面板（如 V2Board、Xboard、SSPanel）与第三方支付接口的交互架构中，商家后台根本不需要知道付款人的真实银行账号或姓名就能完成补单。系统发往支付网关时生成了一条全局唯一的商户订单号（Out Trade No），支付网关回调时也是凭借这条单号核对金额与时间戳。',
          '因此，在发送工单前，优先直接复制面板「我的订单」页面里的文本订单号以及精确的支付时间发起查询。只有在文字无法定位时，才上传经过严格裁切与纯色涂黑的局部交易摘要图，避免把手机系统状态栏（包含电量、运营商及通知弹窗）或完整电子回单直接一并发出。'
        ]
      },
      {
        heading: '识别假冒工单与过度索取信息的预警信号',
        paragraphs: [
          '还需警惕一类以「退款」「异常风控解冻」「补单校验」为名义的社会工程学欺诈：任何声称需要你提供完整银行流水 PDF、身份证正反面照片、支付平台完整登录账号、短信验证码，或者引导你下载第三方远程控制软件「协助排查」的所谓客服，100% 属于高危异常行为或仿冒诈骗。遇到此类情况应立即停止沟通、核对官网主发布页真伪，并优先保护个人金融账户安全。'
        ]
      }
    ],
    limitations: [
      '部分第三方外币发卡行在发生争议退款（Chargeback）流程时，发卡行自身合规通道可能需要核实完整交易凭证，但这仅适用于银行官方安全通道，不适用于提交给未知的代理商家普通客服窗口。',
      '如果使用完全匿名且不可逆的加密货币转账付款，交易哈希（TxID）在公链上本就公开可见，但同样应注意不要同时暴露关联个人实名交易所的充提账户备注或个人钱包全量历史关联。'
    ],
    sources: [
      { label: 'OWASP 个人信息与敏感数据暴露防护指南', ref: 'https://owasp.org/Top10/A01_2021-Broken_Access_Control/' },
      { label: '站内账号安全与消费风险提示', ref: 'src/lib/data/faqs.ts' }
    ],
    relatedLinks: [
      { label: '账号安全与风险防范问答 (/answers/account-and-risk/)', href: '/answers/account-and-risk/' },
      { label: 'v2rayN 配置备份哪些字段不宜公开', href: '/articles/v2rayn-backup-sensitive-fields/' },
      { label: '全量 57 家建档目录 (/catalog/)', href: '/catalog/' },
      { label: '优惠码与试用条件核查 (/deals/)', href: '/deals/' }
    ],
    authorTeam: 'NEXUS GUIDE 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10'
  }
};

export const ARTICLES_CONTENT = PHASE1_ARTICLES_CONTENT;

export const PHASE1_ARTICLE_SLUGS = Object.keys(PHASE1_ARTICLES_CONTENT);

export function getArticleContentBySlug(slug: string): Phase1ArticleContent | null {
  return PHASE1_ARTICLES_CONTENT[slug] ?? null;
}
