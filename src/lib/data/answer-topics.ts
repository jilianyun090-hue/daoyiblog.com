export interface AnswerTopicMeta {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  directAnswer: string;
  causes: string[];
  actions: string[];
  whenToContactSupport: string[];
  routeFilter: string;
}

export const ANSWER_TOPICS: AnswerTopicMeta[] = [
  {
    slug: 'basics',
    title: '机场基础概念、订阅原理与新手入门指南',
    eyebrow: 'ANSWERS // BASICS',
    description: '系统厘清机场与 VPN 差异、订阅链接工作方式、新手选购步骤及与自建节点的维护成本对照。',
    directAnswer:
      '代理机场是提供多地区加密代理节点与订阅配置接口的商业服务，必须配合本地代理客户端（如 Clash Verge Rev、Shadowrocket）使用；它采用按规则分流，不同于整机接管路由的传统 VPN。新手应优先选择月付试用并妥善保管个人订阅链接。',
    causes: [
      '初学者常混淆“机场（服务端节点订阅）”与“客户端软件（本地分流程序）”，误以为购买套餐即含官方全能软件。',
      '部分服务商仅提供标准通用订阅，不自行开发客户端，安装渠道需前往开源 GitHub 或海外应用商店。'
    ],
    actions: [
      '第一步：根据主力设备选择可靠客户端（Windows/Mac 推荐 Clash Verge Rev 或 v2rayN，iOS 推荐 Shadowrocket，Android 推荐 v2rayNG）。',
      '第二步：在完成渠道与条款确认后购买短周期月付套餐，获取个人订阅链接并导入客户端开启“规则模式（Rule）”。',
      '第三步：先测试国内网站是否保持直连，再测试目标海外页面是否正常解析。'
    ],
    whenToContactSupport: [
      '若新购订单已扣款但面板仍未下发有效流量，或提示账户异常冻结，请携带订单流水号联系服务商官方工单（注意隐藏支付账户密码与完整卡号）。'
    ],
    routeFilter: '/answers/basics/'
  },
  {
    slug: 'nodes-and-speed',
    title: '节点倍率、延迟测速与晚高峰波动诊断',
    eyebrow: 'ANSWERS // NODES & SPEED',
    description: '解释节点倍率扣费算法、ICMP/TCP Ping 与真实下载带宽的差异，以及各地区节点适用场景。',
    directAnswer:
      '延迟（ms）仅反映单次握手往返时间，不直接等于高带宽吞吐；晚高峰变慢通常源于跨境公网拥塞、入口限流或同节点高并发争抢。1.0 倍率代表消耗 1GB 真实流量即扣除 1GB 账单流量，高倍率节点会成倍消耗额度。',
    causes: [
      '晚间 20:00–23:30 是住宅宽带国际出口与机场共用入口峰值期，普通直连或低预算中转极易出现丢包。',
      '部分客户端默认仅测单次握手 TCPing，无法反映真实 CDN 视频流与大文件下载时的持续拥塞控制表现。'
    ],
    actions: [
      '在面板或客户端内检查节点名称旁的倍率标识（如 `1.0x`、`2.0x`），避免大文件下载误连高倍率节点。',
      '港澳台与日本、新加坡节点适合低延迟网页及常规影音；美国与欧洲节点更适合特定 AI 或欧美区内容需求。'
    ],
    whenToContactSupport: [
      '若同一时间所有地区节点均出现高丢包且本地直连无异常，先查看官网维护公告，确认非运营商割接后再提交测速与入口日志至工单。'
    ],
    routeFilter: '/answers/nodes-and-speed/'
  },
  {
    slug: 'troubleshooting',
    title: '连接超时、节点全红与订阅失效排查流程',
    eyebrow: 'ANSWERS // TROUBLESHOOTING',
    description: '分步定位订阅更新报错、节点全部超时（Timeout）、本地系统时钟偏差及域名被封后的安全恢复路径。',
    directAnswer:
      '出现“全部节点超时（全红）”时，90% 以上并非所有海外服务器同时崩溃，而是设备系统时间偏差超过 90 秒（导致 TLS/Trojan 校验失败）、旧订阅令牌已被重置、或公共 Wi-Fi 拦截门户未认证所致。',
    causes: [
      'Windows 双系统或长期未同步时间导致 TLS 证书握手校验失败。',
      '更新订阅时客户端仍挂在失效旧节点上，引发“先有鸡还是先有蛋”的死锁。',
      '机场官网或订阅下发域名因拦截切换了新地址，而本地保留的是旧域名书签。'
    ],
    actions: [
      '检查设备“自动设置日期与时间”并立即同步时钟；',
      '暂时关闭系统代理开关后再点击“更新订阅”；',
      '通过已保存的官方备用地址或正规导航确认服务商是否更换了订阅域名。'
    ],
    whenToContactSupport: [
      '当确认系统时间正确、直连网络畅通，但官网与备用订阅均连续数小时无法拉取新节点时，通过服务商公开工单或官方公告渠道核实。'
    ],
    routeFilter: '/answers/troubleshooting/'
  },
  {
    slug: 'account-and-risk',
    title: '机场跑路风险识别、设备限制与隐私安全守则',
    eyebrow: 'ANSWERS // ACCOUNT & RISK',
    description: '梳理订阅链接防泄露、共享账号风险、跑路前兆辨别及付款凭证脱敏原则。',
    directAnswer:
      '订阅链接等同于您的“账户密钥”，一旦在截图、公开仓库或第三方测速站泄漏，他人即可盗用流量并触发服务商并发 IP 封号策略。面对低价长期年付诱惑或官网长期失联，应及时止损并检查本地订阅残留。',
    causes: [
      '向陌生网友求助配置时，直接贴出了包含 `token=` 的完整订阅 URL。',
      '轻信“永久免费/终身不限流量”且无可持续带宽成本支撑的营销套餐。'
    ],
    actions: [
      '一旦怀疑订阅泄露，第一时间前往机场面板点击“重置订阅链接/Token”；',
      '切勿将完整支付账单流水截图、银行卡信息或账户密码发给非官网工单内的陌生 Telegram 客服；',
      '警惕历史已被确认跑路或异常的警示品牌（如奈云、隐云归档记录）。'
    ],
    whenToContactSupport: [
      '遇到未授权登录或异常流量扣费时，先重置订阅与修改面板密码，随后通过官网工单请求核查最近接入日志。'
    ],
    routeFilter: '/answers/account-and-risk/'
  },
  {
    slug: 'source-credibility',
    title: '知乎 / GitHub / Reddit 机场推荐可信度评估指南',
    eyebrow: 'ANSWERS // SOURCE CREDIBILITY',
    description: '客观评价知乎、GitHub、Reddit 上机场推荐内容的可信度与常见操纵套路，绝不冒充第三方背书。',
    directAnswer:
      '知乎、GitHub 与 Reddit 上的机场推荐各有信息偏误：知乎高赞常见隐性推广返佣（AFF）软文；GitHub 榜单项目容易混入买星刷榜或被污染的克隆仓库；Reddit 侧重海外原生商业 VPN 与英语技术排错，与中国大陆跨境网络实际路由特征存在较大差异。',
    causes: [
      '普通搜索用户常把“出现在 GitHub 仓库里”或“知乎高赞回答”直接等同于官方权威与客观安全。',
      '部分黑产利用搜索引擎对 GitHub 权重偏好，批量发布同名恶意客户端或推广导流页。'
    ],
    actions: [
      '查验推荐者是否显式披露返佣关系、是否标明了测试时段/宽带运营商以及数据更新日期；',
      '在 GitHub 下载客户端时，只信任核心开发者本人仓库的 Release，并校验 SHA256；',
      '对比不同渠道的负面工单与停服线索，而非只看单一来源的好评截图。'
    ],
    whenToContactSupport: [
      '如发现本站引用资料存在偏差或与服务商现行条款不符，欢迎通过本站纠错机制反馈核对。'
    ],
    routeFilter: '/answers/source-credibility/'
  },
  {
    slug: 'use-cases',
    title: '外贸、程序员与海外游戏等垂直场景问答',
    eyebrow: 'ANSWERS // USE CASES',
    description: '针对开发者包管理、跨境电商店铺、学术检索及海外游戏联机的线路与工具差异分析。',
    directAnswer:
      '程序员与外贸办公核心诉求是长连接稳定性与多终端规则分流，通常常规优质代理架构即可胜任；而海外游戏联机需要低抖动 UDP 转发与专门加速路由，普通以 HTTP/TCP 网页为主的机场未必是最优替代方案。',
    causes: [
      '跨境电商与国际支付风控对共享出口 IP 变更高度敏感；',
      '游戏联机数据包高频小包对路由抖动和 UDP NAT 类型要求严苛。'
    ],
    actions: [
      '开发者建议在客户端配置独立的 Git/Docker/NPM 代理规则并结合 TUN 模式；',
      '竞技类海外游戏优先评估专业游戏加速器或支持完整 UDP Full-Cone NAT 的专线线路。'
    ],
    whenToContactSupport: [
      '若明确需要特定端口协议或 UDP 转发支持，在下单前先咨询服务商工单确认节点是否放行对应端口。'
    ],
    routeFilter: '/answers/use-cases/'
  },
  {
    slug: 'client-setup',
    title: '客户端订阅导入与局域网分流设置指南',
    eyebrow: 'ANSWERS // CLIENT SETUP',
    description: '说明订阅导入基本步骤、局域网设备访问冲突排查及配置备份脱敏原则。',
    directAnswer:
      '导入机场订阅的通用流程为：从服务商面板复制对应客户端格式的订阅链接 → 在本地客户端“订阅/Profiles”页粘贴并更新拉取节点 → 启用系统代理或虚拟网卡模式。开启代理后若局域网打印机或 NAS 失联，需将内网网段加入直连绕过列表。',
    causes: [
      '开启全局模式或 TUN 虚拟网卡后，部分未排除私有网段的规则把 `192.168.x.x` 或 `.local` 流量送往了远端代理服务器。'
    ],
    actions: [
      '检查客户端 Bypass / Skip-Proxy 设置，确保包含 `192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12` 及 `localhost`；',
      '导出配置备份时，移除所有包含个人节点密码、UUID 与完整订阅 URL 的敏感片段后再分享给他人排错。'
    ],
    whenToContactSupport: [
      '若服务商面板未生成您所用客户端（如 sing-box）的对应订阅格式，可向其工单确认是否支持转换参数。'
    ],
    routeFilter: '/answers/client-setup/'
  }
];
