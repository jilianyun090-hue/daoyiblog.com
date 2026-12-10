import {
  getMinMonthlyEquivalentCNY,
  getNormalProviders,
  type Provider
} from '$lib/data/providers';

export type IntentSlug =
  | 'vpn'
  | 'ladder'
  | 'budget'
  | 'ai'
  | 'streaming'
  | 'work'
  | 'family'
  | 'client';

export interface ChooseIntentSpec {
  slug: IntentSlug;
  title: string;
  seoTitle: string;
  description: string;
  eyebrow: string;
  directAnswer: string;
  hardConditions: string[];
  exclusionLogic: string[];
  cautions: string[];
  faqRoute: string;
  filterFn: (p: Provider) => boolean;
}

const normal = getNormalProviders();

export const CHOOSE_INTENTS: ChooseIntentSpec[] = [
  {
    slug: 'vpn',
    title: 'VPN推荐：先分清企业加密隧道与个人代理订阅边界',
    seoTitle: 'VPN推荐与专线机场对比 2026（12月更新·57家建档选型核对）| DAOYIBLOG',
    description:
      'VPN推荐专题：厘清传统 IPsec/WireGuard 隧道 VPN 与代理机场（Clash/VLESS）的协议及分流差异，依据实际合规与接入需求排除错配方案。',
    eyebrow: 'INTENT // VPN',
    directAnswer:
      '搜索“VPN推荐”的用户往往混用了两种完全不同的产品：一种是企业内网远程接入或全局加密隧道 VPN（基于 WireGuard/IPsec），另一种是通过规则分流的个人代理机场订阅（Shadowsocks/Trojan/VLESS）。先明确自己的目标场景，才能排除错误工具。',
    hardConditions: [
      '企业内网办公接入 → 必须确认是否依赖公司发放的 WireGuard / OpenVPN / IPsec 配置，而非商业机场。',
      '个人跨境资料查阅与多设备分流 → 通用代理订阅+开源规则客户端灵活性更高。',
      '极连云加速VPN 等检索习惯词 → 对应具体服务商底稿档案，与全局隧道软件并非同义。'
    ],
    exclusionLogic: [
      '排除将普通共享代理机场包装成“企业级隐私零日志安全 VPN”的宣传话术。',
      '排除未核验商业合规资质与退款条款的高溢价长期年付绑定。'
    ],
    cautions: [
      '代理协议（如 Shadowsocks/VLESS）只转发经过客户端分流规则的流量，本地网银与国内应用直连不经过远端服务器；',
      '重要资金与公司内网凭据切勿通过陌生共享节点传输。'
    ],
    faqRoute: '/answers/basics/',
    filterFn: (p) => p.isTop8 || p.plans.some((pl) => pl.monthlyEquivalentCNY !== null)
  },
  {
    slug: 'ladder',
    title: '梯子推荐与科学上网工具导览（2026 理性排除框架）',
    seoTitle: '梯子推荐与科学上网工具 2026（12月更新·57家核验目录排除指南）| DAOYIBLOG',
    description:
      '2026 梯子推荐与科学上网工具专题：解释梯子、机场与客户端的协同关系，排除来历不明一键破解软件，建立月付试错与主备分离方案。',
    eyebrow: 'INTENT // LADDER (P2)',
    directAnswer:
      '“梯子”“科学上网工具”“魔法上网工具”在中文语境下通常指「海外代理节点订阅（机场）+ 本地代理软件（客户端）」的组合。相比下载来历不明的免费破解 APP，采用正规开源客户端配合可按月验证的订阅服务更能控制资金与设备安全风险。',
    hardConditions: [
      '新手电脑/手机通用 → 优先选提供标准订阅且支持 Clash Verge Rev / Shadowrocket / v2rayNG 的服务。',
      '资金安全边界 → 优先支持月付或短周期起步，不建议直接盲买多年期未知服务。',
      '防失联冗余 → 长期重度用户常配备 1 个主力月付 + 1 个不限时按量备用包。'
    ],
    exclusionLogic: [
      '排除来历不明的“永久免费/破解版一键梯子”，此类工具常存在流量劫持或隐私风险。',
      '排除如光年梯等存在第三方报告限制通用客户端的品牌（除非确认自身仅使用官方客户端）。'
    ],
    cautions: [
      '注意核对官网备用地址与官方公告渠道，保存重要服务商域名变更说明；',
      '不要购买他人共享的海外 Apple ID 直接登录系统 iCloud，下载海外客户端仅切换 App Store。'
    ],
    faqRoute: '/choose/ladder/',
    filterFn: (p) => p.isTop8 || p.plans.length >= 3
  },
  {
    slug: 'budget',
    title: '便宜机场推荐与按量计费/不限时套餐核查',
    seoTitle: '便宜机场推荐与按量计费/不限时套餐（2026年12月·45家实价筛选）| DAOYIBLOG',
    description:
      '聚焦便宜机场推荐、低价月付、学生党特惠年付以及按量计费（不限时流量包）方案，清晰拆分月重置与年度总流量陷阱，提示低价机场运营风险。',
    eyebrow: 'INTENT // BUDGET & PAY-AS-YOU-GO (P1/P4)',
    directAnswer:
      '便宜机场与按量计费（不限时）方案的核心区别在于使用频次：高频稳定使用应考察“月均折算 ¥6–¥15 的常规月付档位”；极低频或防失联备用则应选择“一次性不过期流量包”，避免每月重置浪费。',
    hardConditions: [
      '月付预算上限 ≤ ¥15/月 或特惠年付折算 ≤ ¥10/月（需确认是否为年度总流量，如灯塔 1TB 包属于年度总流量）。',
      '需要按量计费/不限时备用 → 仅筛选包含 `one_time` 一次性永久流量包的品牌。',
      '警惕极低价长周期跑路风险：价格远低于正常带宽成本时必须按月测试。'
    ],
    exclusionLogic: [
      '排除仅提供高价企业级门槛（最低月付 ≥ ¥30）的品牌。',
      '排除任何已被标记 `risk_hold` 的历史低价跑路记录（如奈云）。'
    ],
    cautions: [
      '“不限时/永久有效”指服务商存活期间该流量包不按月清零，而非担保商家永久不倒闭；',
      '神行加速年付特惠版存在不参与 7 折优惠的排除条款，下单前须核实结账价。'
    ],
    faqRoute: '/choose/budget/',
    filterFn: (p) => {
      const minM = getMinMonthlyEquivalentCNY(p);
      const hasOneTime = p.plans.some((pl) => pl.billingCycle === 'one_time');
      return (minM !== null && minM <= 16) || hasOneTime;
    }
  },
  {
    slug: 'ai',
    title: 'ChatGPT 机场推荐与 AI 工具低风控访问边界',
    seoTitle: 'ChatGPT 机场推荐：适配 Claude / Gemini / ChatGPT 的线路核对指南',
    description:
      '针对 ChatGPT、Claude、Gemini 等 AI 工具的高风控特征，梳理对原生出口、洁净度与地区一致性的筛选条件，解释账号受限与网络故障差异。',
    eyebrow: 'INTENT // AI TOOLS (P5)',
    directAnswer:
      '使用 ChatGPT、Claude、Gemini 等 AI 工具时，核心痛点往往不是纯带宽速度，而是出口 IP 的地区合规性与 ASN 风控评分。如果同一节点并发人数过多或频繁跳区，极易触发人机滑块或账号异常锁定。',
    hardConditions: [
      '筛选资料中明确标注支持 AI / ChatGPT / Claude 或具备原生/住宅 IP 出口说明的服务商。',
      '尽量保持固定地区出口（如美西、日、新或台），避免短时间内在十几个国家间高频切换。',
      '注意检查地区可用性政策（例如部分服务对香港节点存在官方区域封锁，即便能连上外网也无法打开 Claude/ChatGPT）。'
    ],
    exclusionLogic: [
      '排除未提供稳定欧美/日新地区节点说明或仅主打大流量 BT/视频下载的低价混杂节点。',
      '提醒：所有“原生 IP 100% 解锁 AI”宣传在独立拨测前均属来源声称，不可轻信绝对承诺。'
    ],
    cautions: [
      '切勿将公共机场共享 IP 用于高敏 API 密钥批量并发或商业自动化采集，容易连累同节点封禁；',
      '当 AI 页面提示 403/Access Denied 时，优先排查是否误用了香港节点或触发浏览器缓存风控。'
    ],
    faqRoute: '/choose/ai/',
    filterFn: (p) => {
      const text = `${p.descriptionSource ?? ''} ${p.plans.map((x) => x.featuresSource).join(' ')}`;
      return /chatgpt|claude|gemini|ai/i.test(text);
    }
  },
  {
    slug: 'streaming',
    title: '流媒体解锁机场推荐：Netflix、Disney+ 与 TikTok 选型',
    seoTitle: '流媒体解锁机场推荐：Netflix / Disney+ / TikTok 节点筛选边界',
    description:
      '剖析 Netflix 自制剧 vs 非自制剧、Disney+、YouTube 4K 及 TikTok 的出口 IP 检测机制，并对比不同计费倍率对大流量观影成本的影响。',
    eyebrow: 'INTENT // STREAMING (P5)',
    directAnswer:
      '高码率 4K 观影需要关注“单月总流量是否充足、节点扣费倍率是否为 1.0x，以及晚高峰 20:00–23:00 的持续吞吐稳定度”；而 Netflix 非自制剧与 TikTok 则高度依赖干净的原生区域 IP 或解锁分流技术。',
    hardConditions: [
      '观影流量需求建议 ≥ 200GB/月，优先选择全节点 1.0 倍率且无隐性倍率的套餐。',
      '关注资料中明确提及 Netflix / Disney+ / YouTube 4K / TikTok 解锁说明的服务商。'
    ],
    exclusionLogic: [
      '排除月流量低于 60GB 的超小包（4K 视频数小时即可耗尽全部配额）。',
      '排除依赖单一冷门路线而无多地区备用出口的方案。'
    ],
    cautions: [
      'TikTok 移动端除代理 IP 外还会校验手机 SIM 卡国家码（MCC）与系统定位语言，需客户端规则配合；',
      '流媒体版权库策略经常动态屏蔽机房段 IP，商家宣传的“全平台解锁”具备时效波动性。'
    ],
    faqRoute: '/choose/streaming/',
    filterFn: (p) => {
      const text = `${p.descriptionSource ?? ''} ${p.plans.map((x) => x.featuresSource).join(' ')}`;
      return /netflix|disney|youtube|tiktok|流媒体/i.test(text);
    }
  },
  {
    slug: 'work',
    title: '跨境办公、外贸与远程协作：稳定性与防失联冗余配置',
    seoTitle: '外贸与跨境远程办公机场选型：稳定专线与双备份策略',
    description:
      '面向跨境电商、独立开发者与远程团队：对比 BGP 与 IPLC/IEPL 专线在低丢包场景下的架构差异，提供主力+备用容灾选型建议。',
    eyebrow: 'INTENT // WORK & TRADE',
    directAnswer:
      '跨境电商、GitHub 代码同步与海外视频会议最忌晚高峰丢包断流与突然失联。工程级实践不依赖于寻找“永不宕机的单一品牌”，而是采用「一家主力专线（或优质 BGP）+ 一家不同团队按量备用包」的双路容灾架构。',
    hardConditions: [
      '优先考察资料声称采用 IPLC / IEPL 专线或多线 BGP 架构、且提供明确工单或售后渠道的品牌。',
      '关注同时在线设备上限条款，避免团队或办公电脑/手机多端并发触发封号风控。'
    ],
    exclusionLogic: [
      '排除仅以低价噱头吸引用户、无完整协议与客服通道说明的草稿品牌。'
    ],
    cautions: [
      '跨境支付后台（如店铺主账号、银行、Stripe）对 IP 变动极度敏感，应考虑独立静态合规方案，切勿随意更换公共机场节点登录。'
    ],
    faqRoute: '/choose/work/',
    filterFn: (p) => {
      const text = `${p.descriptionSource ?? ''}`;
      return /iplc|iepl|外贸|办公|商务|专线/i.test(text);
    }
  },
  {
    slug: 'family',
    title: '家庭共享与多设备并发：设备数条款与账号安全隔离',
    seoTitle: '家庭多人共用与不限设备机场选型：并发限制与隐私隔离核对',
    description:
      '解析服务商“不限设备数量”的真实风控边界（防订阅公开泄露与 IP 并发审计），指导家庭共享与宿舍合租如何安全配置订阅。',
    eyebrow: 'INTENT // FAMILY & MULTI-DEVICE',
    directAnswer:
      '虽然多家机场资料标注“不限设备数”，但几乎所有服务商服务条款（ToS）均严禁将订阅链接公开分享给无关第三方或跨省大规模合租；家庭内多终端（手机、平板、电视、路由器）共用时应重点核对在线 IP 数与局域网透明代理规则。',
    hardConditions: [
      '明确标明「不限设备」或高设备并发上限（如支持 5 台 / 99 台）的套餐。',
      '具备足够月流量池（通常建议家庭共享 ≥ 260GB/月）以防止单人下载耗尽全家配额。'
    ],
    exclusionLogic: [
      '排除设备数限制严格低于 3 台且单月流量不足 100GB 的个人小包。'
    ],
    cautions: [
      '若通过软路由为全家提供代理，请务必单独测试打印机、NAS 等局域网设备的本地直连网段放行规则；',
      '家庭成员各自的重要海外账号，尽量避免混用公共低安全性配置。'
    ],
    faqRoute: '/answers/account-and-risk/',
    filterFn: (p) => {
      const text = `${p.descriptionSource ?? ''} ${p.plans.map((x) => x.featuresSource).join(' ')}`;
      return /不限设备|不限制.*设备|合租|家庭|多端|99\s*台|5\s*台|6\s*台/i.test(text);
    }
  },
  {
    slug: 'client',
    title: '按客户端选机场：Clash / Shadowrocket / v2rayN / sing-box 兼容指引',
    seoTitle: '按代理客户端选机场：通用订阅格式与自研客户端限制排除',
    description:
      '从手头正在使用的客户端反向排除不兼容的机场服务，特别标注通用订阅 vs 专属封闭客户端（如光年梯第三方冲突报告）的核查要点。',
    eyebrow: 'INTENT // CLIENT COMPATIBILITY',
    directAnswer:
      '若您习惯使用 Clash Verge Rev、Shadowrocket 或 sing-box 管理自己的精细化分流规则，必须在购买前确认服务商支持输出对应内核的标准订阅链接，而非强制下载未知来源的封闭专用客户端。',
    hardConditions: [
      '桌面端现代生态优先兼容 Mihomo (Clash Meta) 与 sing-box，iOS 优先兼容 Shadowrocket / Stash / Surge。',
      '如设备已有成熟配置文件，应排除强迫绑定封闭专用端的服务（注意核查光年梯第三方客户端冲突报告）。'
    ],
    exclusionLogic: [
      '排除未明确说明支持通用订阅格式或存在通用客户端限制报告的品牌（如选通用端模式时排除光年梯）。'
    ],
    cautions: [
      '原版 Clash for Windows 已停更，建议切换至 Clash Verge Rev 或 Mihomo Party 以支持 VLESS-Reality 与 Hysteria2。'
    ],
    faqRoute: '/software/',
    filterFn: (p) => p.slug !== 'guangnianti' && (p.isTop8 || p.plans.length >= 3)
  }
];

export function getIntentBySlug(slug: string): ChooseIntentSpec | undefined {
  return CHOOSE_INTENTS.find((item) => item.slug === slug);
}

export function getMatchedProvidersForIntent(spec: ChooseIntentSpec): Provider[] {
  return normal.filter(spec.filterFn);
}
