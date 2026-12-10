export interface ClientGuide {
  slug: string;
  name: string;
  aliases: string[];
  platforms: string[];
  coreEngine: string;
  openSource: boolean;
  officialUrls: { label: string; url: string }[];
  pricingNote: string;
  protocolsSupported: string[];
  summary: string;
  strengths: string[];
  securityAndPermissions: string[];
  compatibilityNotes: string[];
  commonIssues: { symptom: string; action: string }[];
  verifiedAt: string;
}

export const CLIENT_GUIDES: ClientGuide[] = [
  {
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    aliases: ['Clash Verge', 'CVR'],
    platforms: ['Windows', 'macOS', 'Linux'],
    coreEngine: 'Mihomo (Clash Meta) 内核',
    openSource: true,
    officialUrls: [
      { label: 'GitHub 官方仓库', url: 'https://github.com/clash-verge-rev/clash-verge-rev' }
    ],
    pricingNote: '免费开源（GPL-3.0）',
    protocolsSupported: ['Shadowsocks', 'Trojan', 'VLESS (Reality)', 'VMess', 'Hysteria2', 'TUIC'],
    summary:
      '基于 Tauri 框架的跨平台桌面代理客户端，原生托管 Mihomo 内核，支持订阅覆写（Script/Merge）、TUN 虚拟网卡模式与现代协议栈。',
    strengths: [
      '支持全局 Merge / JavaScript 覆写脚本，可在保留机场订阅自动更新的前提下自定义分流规则与 DNS 策略',
      'Tauri 架构内存占用显著低于纯 Electron 方案，支持系统代理与虚拟网卡（TUN）双模式',
      '兼容标准 Clash YAML 订阅与 Mihomo 扩展字段'
    ],
    securityAndPermissions: [
      '开启 TUN 模式需授予系统管理员权限（Windows 服务模式或 macOS 提权），安装前请仅从官方 GitHub Releases 核对签名与哈希值',
      '导入第三方覆写脚本前应审查脚本内容，避免执行未知远程 JS 逻辑或劫持系统 DNS'
    ],
    compatibilityNotes: [
      '原版 Clash for Windows 已停更，当前机场新协议（如 VLESS-Reality、Hysteria2）需使用基于 Mihomo 的 Clash Verge Rev 等现代客户端',
      '部分老牌机场或定制加密协议可能不开放原始 YAML 订阅，仅允许其自研客户端接入，购买前需确认订阅兼容性'
    ],
    commonIssues: [
      { symptom: '导入订阅提示 YAML 解析失败或缺少节点', action: '检查服务商是否输出了通用 Mihomo/Clash 订阅格式，并确认本地系统时间误差未超过 90 秒。' },
      { symptom: '开启代理后部分桌面软件仍走直连', action: '桌面软件常忽略系统 HTTP 代理设置，可尝试开启 TUN 模式（需安装服务模式组件）并检查规则集命中顺序。' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    slug: 'clash',
    name: 'Clash 生态兼容与停更迁移指南',
    aliases: ['Clash', 'Clash for Windows', 'Clash Meta'],
    platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    coreEngine: '历史原版 Clash 已归档 → 推荐迁移 Mihomo (Clash Meta)',
    openSource: true,
    officialUrls: [
      { label: 'Mihomo 内核仓库', url: 'https://github.com/MetaCubeX/mihomo' },
      { label: 'Clash Verge Rev 推荐端', url: 'https://github.com/clash-verge-rev/clash-verge-rev' }
    ],
    pricingNote: '开源生态，免费获取',
    protocolsSupported: ['Shadowsocks', 'Trojan', 'VMess', '（新协议需迁移至 Mihomo 系客户端）'],
    summary:
      '原版 Clash 核心与 Clash for Windows 已于 2023 年底停止维护，当前“Clash 机场推荐”实际依赖与 Clash YAML 兼容的 Mihomo (Clash Meta) 现代客户端。',
    strengths: [
      '规则与策略组 YAML 生态极为成熟，绝大多数机场面板直接输出标准 Clash 订阅',
      '通过迁移至 Clash Verge Rev 或 Mihomo Party，可无缝保留原习惯并支持 VLESS/Hysteria2'
    ],
    securityAndPermissions: [
      '切勿从搜索引擎第三方聚合站下载所谓“新版 Clash for Windows 破解版/绿色版”，旧版已含公开漏洞且常被植入木马',
      '原版核心已不再接收安全更新，桌面端强烈建议切换至 Clash Verge Rev 或 Mihomo Party'
    ],
    compatibilityNotes: [
      '部分服务商如“光年梯”存在第三方报告指出常规套餐转向专用客户端而限制通用 Clash 订阅，选型前须逐家核验'
    ],
    commonIssues: [
      { symptom: '老版本 Clash 导入订阅后报错不支持 VLESS/Hysteria2', action: '因原版内核不支持这些现代协议，升级替换为 Clash Verge Rev 或 sing-box 即可识别。' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    slug: 'mihomo',
    name: 'Mihomo (Clash Meta) 与 Clash Party',
    aliases: ['Mihomo', 'Clash Meta', 'Mihomo Party'],
    platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    coreEngine: 'MetaCubeX / Mihomo 内核',
    openSource: true,
    officialUrls: [
      { label: 'Mihomo 内核仓库', url: 'https://github.com/MetaCubeX/mihomo' },
      { label: 'Clash Party (原 Mihomo Party)', url: 'https://github.com/mihomo-party-org/clash-party' }
    ],
    pricingNote: '免费开源',
    protocolsSupported: ['Shadowsocks', 'Trojan', 'VLESS', 'VMess', 'Hysteria2', 'TUIC', 'WireGuard'],
    summary:
      '围绕 Mihomo 内核构建的图形化桌面客户端，内置规则管理、Sub-Store 集成与可视化覆写工具，面向高定制需求用户。',
    strengths: [
      '对 Mihomo 最新特性（如 Sniffer 域名嗅探、Fake-IP、GeoSite/Rule-Provider 热更新）支持及时',
      '可视化编辑规则组与内核参数，降低手动编写 YAML 缩进错误的概率'
    ],
    securityAndPermissions: [
      '如开启内建 Sub-Store 或远程配置同步，切勿将包含订阅 Token 的配置文件上传至公开代码仓库',
      '建议关闭非必要的局域网允许连接（Allow LAN）或配置访问密码，防止同网段未授权调用'
    ],
    compatibilityNotes: [
      '适用于支持标准 Clash/Mihomo 订阅的机场服务；若机场仅支持 Shadowsocks 原生 SIP002 链接，需进行订阅转换或使用通用内核'
    ],
    commonIssues: [
      { symptom: '规则集长期未更新导致分流失效', action: '在覆写与外部资源面板手动触发 GeoData / Rule-Set 更新，并确认当前节点可连通 GitHub Raw 或镜像源。' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket (小火箭)',
    aliases: ['小火箭', 'Shadowrocket'],
    platforms: ['iOS', 'iPadOS', 'macOS (Apple Silicon)', 'tvOS'],
    coreEngine: '自研闭源网络引擎（基于 Network Extension）',
    openSource: false,
    officialUrls: [
      { label: 'Apple App Store (US)', url: 'https://apps.apple.com/us/app/shadowrocket/id932747118' },
      { label: '官方说明页', url: 'https://shadowlaunch.com/' }
    ],
    pricingNote: 'App Store 一次性买断制付费应用（非中国大陆区账号购买）',
    protocolsSupported: ['Shadowsocks', 'Trojan', 'VLESS', 'VMess', 'Hysteria2', 'TUIC', 'SOCKS5'],
    summary:
      'iOS/iPadOS 平台普及度最高的网络工具之一，支持几乎所有主流机场订阅格式与按需连接（On Demand），轻量稳定。',
    strengths: [
      '兼容性极广，可同时解析 SS、Trojan、VLESS、Hysteria2 及 Surge/Clash 风格规则片段',
      '支持 iOS“按需连接”，可在切换 Wi-Fi 与蜂窝数据时自动恢复或绕过特定域名'
    ],
    securityAndPermissions: [
      '仅通过官方 Apple App Store 下载并核对开发者身份，切勿安装来历不明的企业签名包或共享 Apple ID 提供的第三方描述文件',
      '使用第三方模块（Module）重写 HTTP 请求或解密 HTTPS 流量（MITM）时，必须逐行审查脚本域名白名单与私钥权限'
    ],
    compatibilityNotes: [
      '中国大陆区 App Store 未上架，需持有海外区 Apple ID 购买；请勿在设备系统设置中直接登录陌生人共享的 iCloud 账号以防锁机'
    ],
    commonIssues: [
      { symptom: '导入机场订阅后节点列表为空或超时', action: '确认系统时间自动校准开启，检查是否开启了“订阅时使用代理”死锁，可尝试临时关闭代理更新订阅后再连接。' },
      { symptom: '锁屏或切网络后短暂断流', action: '检查“按需连接”与“Ping 算法”（TCP vs URL 测试）配置，部分机场防火墙会拦截高频 ICMP 测速包。' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    slug: 'quantumult-x',
    name: 'Quantumult X (圈 X)',
    aliases: ['圈X', 'QX'],
    platforms: ['iOS', 'iPadOS', 'tvOS'],
    coreEngine: '自研网络扩展引擎',
    openSource: false,
    officialUrls: [
      { label: 'Apple App Store (US)', url: 'https://apps.apple.com/us/app/quantumult-x/id1443988620' },
      { label: '官方网站', url: 'https://quantumult.app/' }
    ],
    pricingNote: 'App Store 买断制付费应用（非中国大陆区账号）',
    protocolsSupported: ['Shadowsocks', 'Trojan', 'VMess', 'VLESS (部分版本支持)', 'HTTP/SOCKS5'],
    summary:
      '侧重精细化分流策略、HTTP 调试与脚本复写的 iOS 客户端，深受进阶规则玩家与流媒体策略折腾用户青睐。',
    strengths: [
      '强大的策略组图标、URL Rewrite 与 HTTP 抓包调试能力',
      '支持细粒度分流规则与自定义 Task 定时任务'
    ],
    securityAndPermissions: [
      '启用 MitM（中间人解密）证书仅建议用于个人受信任调试脚本，定期检查“已安装信任证书”列表并勿开启不必要的全域名 MitM'
    ],
    compatibilityNotes: [
      '部分新协议（如 Hysteria2 / TUIC 最新变体）在 Quantumult X 的支持节奏可能慢于 Shadowrocket 或 sing-box，选购机场前需核实服务商是否提供 QX 专用订阅格式'
    ],
    commonIssues: [
      { symptom: '直接导入 Clash 订阅链接报错', action: 'Quantumult X 使用自有 INI 风格节点格式，需要机场面板提供 QX 专属订阅参数（如 flag=quantumultx）或经过可靠格式转换。' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    slug: 'surge',
    name: 'Surge (iOS / macOS)',
    aliases: ['Surge 5', 'Surge Mac'],
    platforms: ['macOS', 'iOS', 'iPadOS', 'tvOS'],
    coreEngine: 'Surge 自研高性能网络内核',
    openSource: false,
    officialUrls: [
      { label: 'Surge 官方网站', url: 'https://nssurge.com/' },
      { label: 'Apple App Store (Surge 5)', url: 'https://apps.apple.com/us/app/surge-5/id1442620678' }
    ],
    pricingNote: '商业软件（按授权设备数量及大版本计费，高单价专业工具）',
    protocolsSupported: ['Shadowsocks', 'Trojan', 'VMess', 'Hysteria2', 'TUIC', 'Snell', 'WireGuard'],
    summary:
      '苹果生态面向工程师与专业网络调试的高级工具，具备 Ponte 内网穿透、增强模式网关接管与全链路数据包诊断能力。',
    strengths: [
      'macOS 增强模式可作为局域网透明网关（Gateway）为 Apple TV、游戏主机提供稳定路由',
      '内置完整请求时间线、DNS 延迟与 TLS 握手耗时分析，极适合定位跨境链路瓶颈'
    ],
    securityAndPermissions: [
      '外部 `.sgmodule` 模块和脚本拥有强大的 HTTP 改写与请求读取能力，务必审查模块来源与加密脚本风险，避免配置供应链攻击'
    ],
    compatibilityNotes: [
      '授权费用较高，适合重度 Apple 全家桶与开发调试用户；普通轻量用户可优先评估开源方案或 Clash/Shadowrocket'
    ],
    commonIssues: [
      { symptom: '启用增强模式后本地打印或隔空投送异常', action: '检查 `skip-proxy` 与局域网网段放行规则，将 `192.168.0.0/16`、`10.0.0.0/8` 及 `.local` 域名保留在直连列表。' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    slug: 'stash',
    name: 'Stash',
    aliases: ['Stash iOS', 'Rule Based Proxy'],
    platforms: ['iOS', 'iPadOS', 'macOS', 'tvOS'],
    coreEngine: '兼容 Clash 规则体系的苹果端自研引擎',
    openSource: false,
    officialUrls: [
      { label: '官方网站', url: 'https://stash.ws/' },
      { label: 'Apple App Store', url: 'https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349' }
    ],
    pricingNote: 'App Store 买断制付费应用',
    protocolsSupported: ['Shadowsocks', 'Trojan', 'VLESS', 'VMess', 'Hysteria2', 'TUIC', 'WireGuard'],
    summary:
      '面向 iOS/macOS 用户的 Clash 生态兼容客户端，可直接读取标准 Clash/Mihomo 配置文件并支持覆写（Overrides）与 Tile 磁贴面板。',
    strengths: [
      '与桌面端 Clash Verge Rev / Mihomo 配置文件高度兼容，跨平台无需重新编写规则',
      '支持 Overrides 脚本在不修改远程订阅的情况下按需求改写 DNS 或策略组'
    ],
    securityAndPermissions: [
      '更新远程覆写与脚本扩展前建议先做本地配置快照备份，并严格限定 JavaScript 扩展的域名触发范围'
    ],
    compatibilityNotes: [
      '适合已经熟悉 Clash YAML 配置体系的苹果设备用户'
    ],
    commonIssues: [
      { symptom: '旧版 Clash 订阅在 Stash 中部分新节点不显示', action: '检查服务商是否在 Clash 订阅中输出了 VLESS/Hysteria2 等扩展字段，并确认客户端已更新至对应支持版本。' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    slug: 'v2rayn',
    name: 'v2rayN',
    aliases: ['v2rayN Windows', 'v2rayN'],
    platforms: ['Windows', 'Linux', 'macOS'],
    coreEngine: '多内核调度器（Xray-core / sing-box / Mihomo）',
    openSource: true,
    officialUrls: [
      { label: 'GitHub 官方仓库', url: 'https://github.com/2dust/v2rayN' }
    ],
    pricingNote: '免费开源（GPL-3.0）',
    protocolsSupported: ['VLESS (Reality/Vision)', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC'],
    summary:
      '历史悠久且持续演进的开源桌面代理前端，当前已支持统一调度 Xray-core 与 sing-box，并原生支持通用订阅与 VLESS 新特性。',
    strengths: [
      '协议栈更新速度最快，尤其对 VLESS-Reality 等直连/优化抗封锁协议支持极为及时',
      '绿色解压即可运行，核心组件与 GUI 界面分离便于自主升级或核验校验值'
    ],
    securityAndPermissions: [
      '配置导出或向社区求助截图时，务必隐藏 `guiConfigs`、UUID、密码及订阅 URL 令牌字段',
      '从 GitHub Releases 下载时核对发布者 `2dust` 与 SHA256 校验值，警惕搜索引擎广告里的伪造下载站'
    ],
    compatibilityNotes: [
      '支持直接解析机场通用的 V2Ray/Xray Base64 订阅，也兼容部分 Clash/sing-box 配置导入'
    ],
    commonIssues: [
      { symptom: '提示连接失败或核心进程启动报错', action: '排查杀毒软件误杀 `xray.exe`/`sing-box.exe`、检查系统本地时间校准及本机代理端口（默认 10808）是否被其他程序占用。' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    slug: 'v2rayng',
    name: 'v2rayNG',
    aliases: ['v2rayNG Android'],
    platforms: ['Android'],
    coreEngine: 'AndroidLibXrayLite / sing-box / Xray 内核',
    openSource: true,
    officialUrls: [
      { label: 'GitHub 官方仓库', url: 'https://github.com/2dust/v2rayNG' }
    ],
    pricingNote: '免费开源（GPL-3.0）',
    protocolsSupported: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'WireGuard'],
    summary:
      'Android 平台装机量最大的开源通用客户端之一，轻巧省电，支持按应用分流（Per-App Proxy）与局域网共享。',
    strengths: [
      '对 Android 分应用代理（仅让指定海外 App 走代理，国内银行/支付 App 保持直连）支持成熟',
      '无需购买海外应用商店账号，可直接从 GitHub 官方发布页或 F-Droid 获取 APK'
    ],
    securityAndPermissions: [
      '仅需 Android VPNService 虚拟网卡权限；请核对 APK 签名及 `2dust/v2rayNG` 官方仓库，勿安装来源不明的所谓“汉化破解版”',
      '若设备开启了“Android 工作资料（Work Profile）”，工作空间内的应用流量可能与个人空间隔离，需分别部署或评估全局分流边界'
    ],
    compatibilityNotes: [
      '兼容性覆盖绝大多数提供 Xray/V2Ray 订阅的机场，但对于纯 Clash 策略组订阅，Clash Meta for Android 或 FlClash/sing-box 更直观'
    ],
    commonIssues: [
      { symptom: '后台锁屏一段时间后节点自动断连', action: '在 Android 系统设置中将 v2rayNG 设为“无电池优化限制”并允许后台常驻运行。' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    slug: 'sing-box',
    name: 'sing-box',
    aliases: ['SagerNet sing-box', 'SFA', 'SFM'],
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'tvOS'],
    coreEngine: 'sing-box 通用代理平台内核',
    openSource: true,
    officialUrls: [
      { label: 'GitHub 官方仓库', url: 'https://github.com/SagerNet/sing-box' }
    ],
    pricingNote: '开源核心免费；iOS/macOS 官方图形客户端通过 App Store 提供',
    protocolsSupported: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC', 'ShadowTLS', 'WireGuard'],
    summary:
      '新一代通用高性能代理内核与全平台原生图形客户端，以严格的 JSON 路由规则、规则集（SRS 二进制格式）与极高并发吞吐著称。',
    strengths: [
      '原生全平台架构统一，避免不同平台核心行为不一致',
      '采用编译后的 `.srs` 二进制规则集，大幅降低移动设备解析数万条域名规则时的内存占用'
    ],
    securityAndPermissions: [
      'JSON 配置文件版本迭代较严格（如 1.8/1.10/1.11 路由与 DNS 语法变更），升级前应校验配置兼容性'
    ],
    compatibilityNotes: [
      '支持直接导入专门提供 sing-box JSON 格式的机场订阅；部分传统机场仅提供 Clash YAML，需要通过服务商转换端点或使用兼容端'
    ],
    commonIssues: [
      { symptom: '升级新版后提示旧字段 deprecated 或启动失败', action: '对照当前版本的 `route.rules` 与 `dns` schema 更新配置，或由机场面板重新生成适配新版本内核的订阅链接。' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    slug: 'hiddify',
    name: 'Hiddify',
    aliases: ['Hiddify App', 'Hiddify Next'],
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    coreEngine: 'sing-box 内核',
    openSource: true,
    officialUrls: [
      { label: 'GitHub 官方仓库', url: 'https://github.com/hiddify/hiddify-app' }
    ],
    pricingNote: '免费开源（GPL-3.0）',
    protocolsSupported: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC', 'SSH'],
    summary:
      '基于 sing-box 的跨平台开源自动配置客户端，界面简洁统一，自动识别常见订阅格式并支持一键接入。',
    strengths: [
      '一套交互体验贯通桌面与移动端，适合不愿在不同平台切换多种 UI 的用户',
      '自动兼容 Clash、Sing-box 与通用订阅格式，内置延迟测试与分区域规则预设'
    ],
    securityAndPermissions: [
      '注意核对应用发布来源为 `hiddify/hiddify-app` 官方仓库或官方商店页面；部分地区商店下架时切勿从非官方镜像下载未知安装包'
    ],
    compatibilityNotes: [
      '部分机场如果强依赖特定自研客户端或私有加密参数，则仍需回到服务商指定客户端核验'
    ],
    commonIssues: [
      { symptom: '某些机场订阅中仅部分节点可用', action: '排查客户端区域分流预设（Region）是否拦截了目标域名，或切换全局/规则模式测试。' }
    ],
    verifiedAt: '2026-12-10'
  }
];
