export type WorldCategory = 'ai' | 'sites' | 'apps' | 'tools';

export interface WorldResourceItem {
  id: string;
  category: WorldCategory;
  subCategory: string;
  name: string;
  officialUrl: string;
  purpose: string;
  platforms: string[];
  regionPolicy: string;
  pricingModel: string;
  accountRequirement: string;
  complianceNote: string;
  verifiedAt: string;
}

export const WORLD_RESOURCES: WorldResourceItem[] = [
  // AI 目录（助手、搜索、编程、图像、语音、研究）
  {
    id: 'ai-chatgpt',
    category: 'ai',
    subCategory: 'AI 助手',
    name: 'ChatGPT (OpenAI)',
    officialUrl: 'https://chatgpt.com/',
    purpose: '通用对话推理、多模态文件分析与历史对话导出迁移',
    platforms: ['Web', 'iOS', 'Android', 'macOS', 'Windows'],
    regionPolicy: '部分国家/地区不可用；数据导出需在官方账户设置中触发异步打包邮件',
    pricingModel: '免费基础版 + 个人订阅 / 团队企业版付费（按官网定价为准）',
    accountRequirement: '需注册 OpenAI 账号，建议启用基于验证器 App 的双因素认证',
    complianceNote: '禁止使用共享/高风险异常出口 IP 登录主账号，遵守 OpenAI 使用条款',
    verifiedAt: '2026-12-10'
  },
  {
    id: 'ai-claude',
    category: 'ai',
    subCategory: 'AI 助手',
    name: 'Claude (Anthropic)',
    officialUrl: 'https://claude.ai/',
    purpose: '长上下文文本理解、软件架构辅助与文档分析',
    platforms: ['Web', 'iOS', 'Android', 'macOS', 'Windows'],
    regionPolicy: '对注册地与访问出口 IP 风控极严格，非支持地区容易触发账号校验或限制',
    pricingModel: '免费额度 + Pro/Max 订阅及 API 按量计费',
    accountRequirement: '需支持地区手机号或邮箱验证，对 IP 洁净度较敏感',
    complianceNote: '遵循平台可用地区列表与商业数据合规要求',
    verifiedAt: '2026-12-10'
  },
  {
    id: 'ai-gemini',
    category: 'ai',
    subCategory: 'AI 助手',
    name: 'Google Gemini',
    officialUrl: 'https://gemini.google.com/',
    purpose: 'Google 生态多模态 AI 助手、文档协作与 Google Takeout 数据导出',
    platforms: ['Web', 'Android', 'iOS'],
    regionPolicy: '受 Google 账户国家/地区及当地监管政策约束',
    pricingModel: '免费基础版 + Google One AI 高级订阅',
    accountRequirement: '需要符合地区条件的 Google 账号',
    complianceNote: 'Workspace 企业账号与个人账号数据保留政策不同，使用前需确认管理员策略',
    verifiedAt: '2026-12-10'
  },
  {
    id: 'ai-perplexity',
    category: 'ai',
    subCategory: 'AI 搜索',
    name: 'Perplexity',
    officialUrl: 'https://www.perplexity.ai/',
    purpose: '带实时网页引用来源的检索问答引擎',
    platforms: ['Web', 'iOS', 'Android', 'macOS'],
    regionPolicy: '全球多数地区可访问，部分支付网关受地区信用卡限制',
    pricingModel: '免费搜索 + Pro 高级模型订阅',
    accountRequirement: '支持邮箱/第三方账号登录，未登录可有限检索',
    complianceNote: '核对引用来源原始链接，不可跳过原始文献校验直接采信摘要',
    verifiedAt: '2026-12-10'
  },
  {
    id: 'ai-cursor',
    category: 'ai',
    subCategory: 'AI 编程',
    name: 'Cursor',
    officialUrl: 'https://www.cursor.com/',
    purpose: '基于代码库上下文的 AI 代码编辑器与重构工具',
    platforms: ['Windows', 'macOS', 'Linux'],
    regionPolicy: '全球可用；调用底层大模型仍受对应模型厂商区域政策约束',
    pricingModel: '免费试用额度 + Pro / Business 月度订阅',
    accountRequirement: '需注册官方账号并管理工作区隐私模式（Privacy Mode）',
    complianceNote: '企业项目开发应开启 Privacy Mode 并评估源码上传授权边界',
    verifiedAt: '2026-12-10'
  },
  {
    id: 'ai-midjourney',
    category: 'ai',
    subCategory: 'AI 图像',
    name: 'Midjourney',
    officialUrl: 'https://www.midjourney.com/',
    purpose: '高质量视觉生成与创意图像工作台',
    platforms: ['Web', 'Discord'],
    regionPolicy: '依赖国际支付方式结算订阅',
    pricingModel: '纯订阅制（不同档位对应并发队列与隐私模式权限）',
    accountRequirement: '支持 Google 或 Discord 账号登录',
    complianceNote: '商业使用前务必阅读官方 Terms of Service 中的营收规模与隐私发布条款',
    verifiedAt: '2026-12-10'
  },
  {
    id: 'ai-elevenlabs',
    category: 'ai',
    subCategory: 'AI 语音',
    name: 'ElevenLabs',
    officialUrl: 'https://elevenlabs.io/',
    purpose: '多语言语音合成、语音转录与音频本地化',
    platforms: ['Web', 'API', 'iOS'],
    regionPolicy: '受当地肖像/声音克隆合规法规约束',
    pricingModel: '免费字符配额 + 分级月付套餐',
    accountRequirement: '需注册账号，声音克隆功能需验证语音授权',
    complianceNote: '严禁未经授权克隆他人声纹，注意检查音频文件云端保留期限',
    verifiedAt: '2026-12-10'
  },
  {
    id: 'ai-elicit',
    category: 'ai',
    subCategory: 'AI 研究',
    name: 'Elicit',
    officialUrl: 'https://elicit.com/',
    purpose: '学术文献检索、PDF 文献导入与结构化摘要抽取',
    platforms: ['Web'],
    regionPolicy: '面向全球科研人员开放，支持 BibTeX / RIS 等标准引文导出',
    pricingModel: '基础免费积分 + Plus / Pro 订阅',
    accountRequirement: '需注册账号',
    complianceNote: '学术论文引用仍需核对 DOI 原文与出版信息',
    verifiedAt: '2026-12-10'
  },

  // 海外网站（搜索、视频、社交、学习、办公、开发）
  {
    id: 'site-google-scholar',
    category: 'sites',
    subCategory: '学术与搜索',
    name: 'Google Scholar',
    officialUrl: 'https://scholar.google.com/',
    purpose: '学术论文索引、引用追踪与 BibTeX 参考文献导出',
    platforms: ['Web'],
    regionPolicy: '部分地区访问受限，需合规学术网络或跨境访问',
    pricingModel: '完全免费开放检索（原文受出版商付费墙限制）',
    accountRequirement: '无需账号即可检索，登录 Google 账号可管理个人学术档案',
    complianceNote: '不提供绕过出版商付费墙的盗版下载，鼓励通过机构图书馆或 Open Access 渠道获取',
    verifiedAt: '2026-12-10'
  },
  {
    id: 'site-youtube',
    category: 'sites',
    subCategory: '视频与公开课',
    name: 'YouTube',
    officialUrl: 'https://www.youtube.com/',
    purpose: '开源技术会议录像、公开课程与全球创作者视频检索',
    platforms: ['Web', 'iOS', 'Android', 'TV'],
    regionPolicy: '部分版权频道与 Premium 会员受所在出口国家/地区定价影响',
    pricingModel: '免费含广告观看 + YouTube Premium 会员订阅',
    accountRequirement: '浏览免登录，订阅与评论需 Google 账号',
    complianceNote: '请遵守平台版权与所在地区使用条款',
    verifiedAt: '2026-12-10'
  },
  {
    id: 'site-reddit',
    category: 'sites',
    subCategory: '社区与讨论',
    name: 'Reddit',
    officialUrl: 'https://www.reddit.com/',
    purpose: '英文技术社区、开源客户端排错与客观用户口碑交叉核对',
    platforms: ['Web', 'iOS', 'Android'],
    regionPolicy: '对部分高频滥用机房出口 IP 会触发强制登录拦截或风控',
    pricingModel: '免费使用',
    accountRequirement: '支持邮箱注册，注销与数据下载可在账户隐私设置申请',
    complianceNote: '社区帖子包含主观或推广内容，需结合多渠道事实交叉核验',
    verifiedAt: '2026-12-10'
  },
  {
    id: 'site-coursera',
    category: 'sites',
    subCategory: '在线学习',
    name: 'Coursera',
    officialUrl: 'https://www.coursera.org/',
    purpose: '高校计算机与网络工程公开课程、官方可核验证书（Verify URL）',
    platforms: ['Web', 'iOS', 'Android'],
    regionPolicy: '支持全球绝大多数地区，部分专业证书支持旁听（Audit）免费浏览',
    pricingModel: '部分课程免费旁听 + 证书认证/Plus 付费订阅',
    accountRequirement: '需注册账号，获取证书通常需实名核验',
    complianceNote: '核验证书真伪应通过官方 `/verify/{id}` 链接查验',
    verifiedAt: '2026-12-10'
  },
  {
    id: 'site-archive',
    category: 'sites',
    subCategory: '数字档案馆',
    name: 'Internet Archive (Wayback Machine)',
    officialUrl: 'https://archive.org/',
    purpose: '历史网页快照查证、竞品域名变更核查与公共领域影像文献归档',
    platforms: ['Web'],
    regionPolicy: '全球开放存取，高并发期间部分地区可能出现连接超时',
    pricingModel: '非营利免费开放资源',
    accountRequirement: '基础网页快照查询无需登录，借阅数字馆藏需免费账号',
    complianceNote: '本项目的竞品与域名历史核查原则同样依赖其公开快照做独立佐证',
    verifiedAt: '2026-12-10'
  },
  {
    id: 'site-notion',
    category: 'sites',
    subCategory: '协同办公',
    name: 'Notion',
    officialUrl: 'https://www.notion.so/',
    purpose: '跨团队文档知识库、数据库协作与访客权限分级分享',
    platforms: ['Web', 'macOS', 'Windows', 'iOS', 'Android'],
    regionPolicy: '国际版连接海外 AWS 节点，跨境协作需稳定低丢包网络',
    pricingModel: '个人基础免费 + Plus / Business 团队订阅',
    accountRequirement: '需邮箱或 SSO 登录，支持导出 Markdown/PDF 备份',
    complianceNote: '注意配置团队工作区访客权限与敏感密钥隔离',
    verifiedAt: '2026-12-10'
  },

  // 海外 APP（通信、会议、阅读、影音、支付、商店）
  {
    id: 'app-telegram',
    category: 'apps',
    subCategory: '社交与公告',
    name: 'Telegram',
    officialUrl: 'https://telegram.org/',
    purpose: '技术社群讨论、开源客户端发布频道与服务商官方通知渠道核对',
    platforms: ['iOS', 'Android', 'Windows', 'macOS', 'Linux'],
    regionPolicy: '需注意辨别官方频道与仿冒诈骗客服（务必核对频道 Handle 与群主标识）',
    pricingModel: '基础通讯完全免费 + 可选 Premium 增值订阅',
    accountRequirement: '需有效手机号接收验证码，强烈建议开启两步验证密码与隐私隐藏手机号',
    complianceNote: '切勿向任何 Telegram 陌生客服发送付款订单完整截图或机场订阅 Token',
    verifiedAt: '2026-12-10'
  },
  {
    id: 'app-zoom',
    category: 'apps',
    subCategory: '视频会议',
    name: 'Zoom Workplace',
    officialUrl: 'https://www.zoom.com/',
    purpose: '跨国远程视频会议、屏幕共享与带宽自适应音视频通信',
    platforms: ['Windows', 'macOS', 'iOS', 'Android', 'Linux'],
    regionPolicy: '受企业账户数据中心区域（Data Routing）与地方合规规定限制',
    pricingModel: '基础个人限时会议免费 + Pro / Business 付费',
    accountRequirement: '访客可免登录参会，发起会议及录制权限受主持人策略约束',
    complianceNote: '参会录制前应确保所有与会者知情同意',
    verifiedAt: '2026-12-10'
  },
  {
    id: 'app-spotify',
    category: 'apps',
    subCategory: '流媒体音乐',
    name: 'Spotify',
    officialUrl: 'https://www.spotify.com/',
    purpose: '国际音乐与科技播客平台、多设备离线缓存管理',
    platforms: ['Web', 'iOS', 'Android', 'macOS', 'Windows'],
    regionPolicy: '免费版存在 14 天海外漫游 IP 地区检查，曲库按账号注册区划定',
    pricingModel: '含广告免费版 + 个人/家庭 Premium 订阅',
    accountRequirement: '需与付费方式所在区匹配',
    complianceNote: '严禁使用来历不明的拼车/黑卡家庭组，遵守 Spotify 地区服务条款',
    verifiedAt: '2026-12-10'
  },
  {
    id: 'app-kindle',
    category: 'apps',
    subCategory: '电子书平台',
    name: 'Amazon Kindle',
    officialUrl: 'https://www.amazon.com/kindle-dbs/fd/kcp',
    purpose: '原版外文技术图书购买、多端进度同步与设备授权管理',
    platforms: ['iOS', 'Android', 'macOS', 'Windows', 'Kindle E-Reader'],
    regionPolicy: '跨区书店账号与购买绑定对应 Amazon 站点区域',
    pricingModel: '按单本购买或 Kindle Unlimited 订阅',
    accountRequirement: '需对应地区 Amazon 账号',
    complianceNote: '正版电子书受 DRM 授权与设备激活数量限制',
    verifiedAt: '2026-12-10'
  },
  {
    id: 'app-wise',
    category: 'apps',
    subCategory: '跨境支付说明',
    name: 'Wise',
    officialUrl: 'https://wise.com/',
    purpose: '国际多币种汇率查询与合规跨境收付款服务说明参考',
    platforms: ['Web', 'iOS', 'Android'],
    regionPolicy: '账户功能、卡组织支持及可持有币种高度依赖注册居民身份与开户地区监管',
    pricingModel: '按透明实时汇率与固定比例手续费计费',
    accountRequirement: '必须实名 KYC 验证，切勿代开或共享账号',
    complianceNote: '严格遵守外汇与反洗钱监管规定',
    verifiedAt: '2026-12-10'
  },
  {
    id: 'app-appstore',
    category: 'apps',
    subCategory: '应用商店安全',
    name: 'Apple App Store / Google Play',
    officialUrl: 'https://www.apple.com/app-store/',
    purpose: '官方应用分发与开发者签名身份核验入口',
    platforms: ['iOS', 'macOS', 'Android'],
    regionPolicy: '不同地区商店上架应用受当地法律法规限制（如部分代理工具仅海外区上架）',
    pricingModel: '免费/买断/内购按商店标价',
    accountRequirement: '推荐使用本人注册的对应区域账号仅在商店切换下载，勿在系统 iCloud 登录陌生共享账号',
    complianceNote: '安装前检查开发者名称、应用评价与官方主页关联是否一致',
    verifiedAt: '2026-12-10'
  },

  // 开发者工具
  {
    id: 'tool-github',
    category: 'tools',
    subCategory: '代码托管与安全',
    name: 'GitHub',
    officialUrl: 'https://github.com/',
    purpose: '开源代理客户端（Mihomo / sing-box / v2rayN 等）发布源、SHA256 校验与 2FA 安全保护',
    platforms: ['Web', 'Git CLI', 'iOS', 'Android'],
    regionPolicy: '全球开发核心基础设施，已全面强制活跃开发者启用 2FA（TOTP/Passkey/硬件密钥）',
    pricingModel: '个人公开/私有仓库免费 + Pro/Team 订阅',
    accountRequirement: '需邮箱注册并妥善保存 2FA 恢复代码（Recovery Codes）',
    complianceNote: '下载软件务必核对仓库 Owner/Org 全名与 Release 校验值，严防假冒镜像站与恶意木马 Release',
    verifiedAt: '2026-12-10'
  },
  {
    id: 'tool-cloudflare',
    category: 'tools',
    subCategory: 'DNS 与网络基建',
    name: 'Cloudflare Radar / 1.1.1.1',
    officialUrl: 'https://radar.cloudflare.com/',
    purpose: '全球自治系统（ASN）路由观测、BGP 洞察与加密 DNS 解析测试',
    platforms: ['Web', 'iOS', 'Android', 'Windows', 'macOS'],
    regionPolicy: '全球公共网络观测与基础设施参考',
    pricingModel: '基础公共解析与 Radar 观测免费',
    accountRequirement: '查看 Radar 公开指标无需登录',
    complianceNote: '用于定位本地 DNS 污染与跨区延迟对比参考',
    verifiedAt: '2026-12-10'
  },
  {
    id: 'tool-bing-webmaster',
    category: 'tools',
    subCategory: '搜索诊断与索引',
    name: 'Bing Webmaster Tools & IndexNow',
    officialUrl: 'https://www.bing.com/webmasters',
    purpose: '站点所有权验证、XML Sitemap 提交、爬虫抓取分析及 IndexNow 实时通知',
    platforms: ['Web', 'REST API'],
    regionPolicy: '面向全球站点管理者开放',
    pricingModel: '完全免费',
    accountRequirement: '需微软账号并完成域名 DNS 或文件验证',
    complianceNote: '仅对真实新增、实质更新或删除的 URL 触发 IndexNow 推送',
    verifiedAt: '2026-12-10'
  }
];

export const WORLD_CATEGORY_META: Record<
  WorldCategory,
  { title: string; eyebrow: string; description: string; slug: string }
> = {
  ai: {
    title: '全球 AI 工具合规目录与迁移指南',
    eyebrow: 'WORLD // AI DIRECTORY',
    description:
      '按对话助手、实时搜索、编程辅助、图像授权、语音转录与文献研究六大分类整理官方入口、区域限制、账号安全与数据迁移边界。',
    slug: 'ai'
  },
  sites: {
    title: '海外权威网站与数字档案馆目录',
    eyebrow: 'WORLD // SITES INDEX',
    description:
      '覆盖学术检索、公开课录像、技术社区、网页快照档案与协同办公平台，标注费用模型、付费墙边界与访问注意事项。',
    slug: 'sites'
  },
  apps: {
    title: '跨平台海外 APP 生态与账号安全清单',
    eyebrow: 'WORLD // APPS DIRECTORY',
    description:
      '汇总高频海外移动与桌面应用（通信、会议、流媒体、电子书、支付与官方应用商店），重点提示防封号、隐私权限与开发者验证要点。',
    slug: 'apps'
  },
  tools: {
    title: '开发者基础设施与网络工程工具箱',
    eyebrow: 'WORLD // DEVELOPER TOOLS',
    description:
      '面向技术编辑与工程人员的开源签名校验、双因素认证、路由观测及搜索引擎站长诊断官方工具索引。',
    slug: 'tools'
  }
};
