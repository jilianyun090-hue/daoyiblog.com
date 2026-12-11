import type { Phase1ArticleContent } from '../article-types';

export const BATCH_2_ARTICLES: Record<string, Phase1ArticleContent> = {
  'v2rayn-backup-sensitive-fields': {
    slug: 'v2rayn-backup-sensitive-fields',
    directAnswer:
      '排查 v2rayN 故障或迁移配置时，严禁直接打包发送 guiConfigs 目录、guiNDB.db 数据库或未脱敏的 config.json。这些文件存储了明文订阅链接 Token、节点 UUID、Shadowsocks/Trojan 密码、Reality 参数、WireGuard 私钥及本地端口凭据，一旦外泄等同于直接交出账号控制权与全部节点访问权限。',
    factsTable: [
      {
        dimension: '订阅数据库 (guiNDB.db / SubItem)',
        fact: '存储完整 `url` 订阅链接及查询参数 `token` / `flag` 标识',
        basis: '持有订阅 URL 即可在任意客户端拉取全部节点并消耗套餐流量'
      },
      {
        dimension: '节点档案表 (ProfileItem / guiNConfig.json)',
        fact: '保留明文节点 `address`、`port`、`id`、`sni` 与协议扩展参数',
        basis: '暴露服务商私有入口拓扑与中转域名，易触发多地并发封控'
      },
      {
        dimension: '核心运行时 (binConfigs/config.json)',
        fact: '展开 `outbounds` 中的 `vnext`、`servers`、`password` 及 WireGuard `secretKey`',
        basis: 'Xray-core / sing-box 运行时文件由 v2rayN 动态生成，含明文凭证'
      },
      {
        dimension: '传输层参数 (streamSettings)',
        fact: '含 `realitySettings.publicKey`、`shortId`、`spiderX` 及 WebSocket `path`',
        basis: '暴露抗探测伪装指纹与路径特征，配合 UUID 即可完整复刻节点连接'
      },
      {
        dimension: '本地入站与局域网监听 (inbounds)',
        fact: '记录监听地址（`127.0.0.1` vs `0.0.0.0`）、端口及 `accounts` 账密',
        basis: '开启 Allow LAN 且无认证时，同网段设备可直接复用本地代理入口'
      },
      {
        dimension: '运行日志与调试输出 (guiLogs)',
        fact: 'Debug 日志包含访问目标域名、解析 IP、错误堆栈与本地端口号',
        basis: '直接上传完整日志会同时暴露个人浏览历史与本机端口结构'
      },
      {
        dimension: '分享链接与剪贴板残留',
        fact: '`vless://`、`vmess://`、`trojan://`、`ss://` Base64 链接即明文节点配置',
        basis: 'Base64 解码无需密钥，截图或文本外传等同于公开节点凭证'
      }
    ],
    sections: [
      {
        heading: '订阅 Token 泄露与单节点凭据泄露的危害层级差异',
        paragraphs: [
          '在社区排障场景中，许多用户误以为只要不发机场登录邮箱和密码，把配置文件或订阅链接发给他人核对便没有风险。实际上在代理面板体系中，订阅链接就是独立的无状态鉴权入口。无论是 V2Board、Xboard 还是 SSPanel，下发的订阅 URL 通常携带随机 `token` 参数或专属路径，服务端只校验令牌有效性与剩余流量，并不二次核对登录密码。',
          '因此一旦带有 `token=` 的订阅地址留在备份包、论坛截图或公开粘贴板中，任何拿到它的人都能直接导入自己的 [v2rayN 客户端](/software/v2rayn/) 或 [v2rayNG 移动端](/software/v2rayng/)，实时同步你名下的全部最新节点。即便服务商日后更换入口域名或新增专线节点，持有旧订阅链接的第三方仍能持续获取更新并迅速耗尽流量。',
          '相比之下，仅泄露单个节点配置（例如一份运行时 `config.json` 或一条分享链接）虽然无法拉取后续新增节点，危害同样严重。服务商分配的 `UUID` 或密码通常在集群节点间通用，他人复用后极易引发多地 IP 高并发在线，进而触发服务条款中的防共享风控导致封号。对照 [账号安全与风险问答](/answers/account-and-risk/) 的常见案例，绝大多数非主观违规停用都源于配置或订阅的无意扩散。'
        ]
      },
      {
        heading: 'v2rayN 目录结构演进与敏感持久化文件分布',
        paragraphs: [
          '定位高危字段前，需先认清 `2dust/v2rayN` 在大版本迭代中的文件布局变化。在早期的 6.x Windows 版本中，所有图形界面配置、订阅地址与节点信息均以明文 JSON 保存在运行目录的 `guiConfigs/guiNConfig.json` 中。任何文本编辑器打开该文件，都能在 `subItem` 与节点数组中直接读出全部明文参数。',
          '自 7.x 跨平台版（支持 Windows、macOS 与 Linux）起，v2rayN 将持久化存储迁入 SQLite 数据库 `guiConfigs/guiNDB.db`。虽然 `.db` 文件不再是可直接肉眼阅读的纯文本，但借助任意 SQLite 工具打开其中的 `SubItem`、`ProfileItem` 与 `RoutingItem` 表，依然能完整还原所有订阅 URL、节点密钥和路由规则。',
          '除持久层外，每次切换节点或启动核心时，v2rayN 都会在 `binConfigs` 等运行目录生成传递给 Xray-core 或 [sing-box 内核](/software/sing-box/) 的 `config.json`（或 Mihomo 临时 YAML）。此外，`guiLogs` 调试日志与手工导出的压缩包也属于不可公开的敏感资产。升级或重装软件前，建议先按开源发布页签名与哈希核验方法校验官方包，防止第三方修改版窃取本地目录。'
        ]
      },
      {
        heading: '订阅数据库与 ProfileItem 表中的高危字段逐项拆解',
        paragraphs: [
          '审计 `guiNDB.db` 或旧版 `guiNConfig.json` 时，首要屏蔽目标是 `SubItem` 表里的 `url` 与 `moreUrl` 字段。它们不仅包含用于鉴权的唯一令牌，有时还携带定制 `User-Agent` 或分组过滤参数。若用户使用了第三方订阅转换地址，该 URL 查询串内往往还嵌套了编码后的原始订阅链接，属于双重敏感信息。',
          '其次是节点档案表 `ProfileItem`。该表记录了每一个节点的核心连接参数，高危字段涵盖：服务器地址 `address`、端口 `port`、身份凭证 `id`、额外认证字段 `security` 与 `flow`、传输网络 `network`、伪装 `requestHost` 与 `path`，以及 `sni`、`publicKey`、`shortId` 和 `spiderX`。',
          '许多排障者只遮盖 `id` 却保留了 `address` 与 `port`，这同样不可取。对于采用 [IPLC/IEPL 专线](/network/iplc-iepl/) 或 [BGP 多线中转](/network/bgp-relay/) 的服务商而言，境内入口域名、落地 IP 与非标端口属于核心基础设施拓扑。公开未打码的地址不仅会招致扫描探测，也可能违反服务商禁止公开节点信息的条款，求助前须将地址与端口一并替换为占位符。'
        ]
      },
      {
        heading: 'config.json outbounds 中主流协议的认证与密钥字段',
        paragraphs: [
          '向社区提交核心运行配置排查断流或分流失效时，最常涉及的文件是 `binConfigs/config.json`。其中最危险的部分位于 `outbounds` 数组里除 `direct` 与 `block` 之外的代理出站对象。不同协议族在 `settings` 中的凭证字段命名差异较大，脱敏时需逐一对照核验，其设计背景可参考 [代理协议演进对照](/network/protocols/)。',
          '在 **VMess** 与 **VLESS** 出站中，认证核心位于 `vnext[].users[]` 下的 `id`（36 位 UUID）；若启用 XTLS Vision 流控，还会伴随 `flow` 字段，`id` 必须替换为全零占位串。在 **Trojan** 与 **Shadowsocks** 中，密钥统一位于 `servers[].password`；尤其在 Shadowsocks 2022（如 `2022-blake3-aes-128-gcm`）规格下，该字段可能包含「服务端密钥:用户密钥」双段 PSK，必须整体抹除。',
          '随着现代协议普及，v2rayN 调用 sing-box 或 Xray 时还可能生成 **Hysteria2**、**TUIC** 或 **WireGuard** 出站。Hysteria2 需脱敏 `password`（或 `auth`）与混淆 `obfs.password`；TUIC 需屏蔽 `uuid` 与 `password`；WireGuard 则必须删除本端私钥 `secretKey`、对端公钥 `peerPublicKey` 及 `reserved` 字节。若配置了前置跳板代理，其 `users[].user` 与 `pass` 同样严禁外泄。'
        ]
      },
      {
        heading: 'streamSettings 传输层参数与 Reality/TLS 伪装暴露面',
        paragraphs: [
          '除 `settings` 里的认证密钥外，`outbound.streamSettings`（在 sing-box 中对应 `tls` 与 `transport`）同样隐含大量部署机密。该段决定了流量如何伪装并跨越网络边界，其 SNI 交互机理可进一步参阅 [代理连接中的 SNI 与 DNS 解析关系](/articles/proxy-sni-and-dns-resolution/)。',
          '在 **VLESS + Reality** 节点中，`realitySettings` 包含伪装目标 `serverName`、浏览器指纹 `fingerprint`、服务端 X25519 公钥 `publicKey`、短校验标识 `shortId` 与 `spiderX`。切忌误以为 `publicKey` 可以公开：在 Reality 机制下，客户端必须持有正确公钥与白名单 `shortId` 才能完成握手，两者与地址、UUID 一并泄露即丧失防探测隔离意义。',
          '在常规 **TLS + WebSocket / gRPC / HTTPUpgrade** 组合中，则需重点遮蔽 `tlsSettings.serverName`、`wsSettings.path`、`wsSettings.headers.Host` 与 `grpcSettings.serviceName`。许多自建服务或小型集群依赖随机生成的长 `path` 降低主动探测风险，直接贴出原始路径等于向扫描器暴露精确服务端入口特征。'
        ]
      },
      {
        heading: 'inbounds 本地端口、Allow LAN 与调试日志的次生风险',
        paragraphs: [
          '排障本机应用无法联网时，往往需要检视 `inbounds` 入站段与系统监听状态。默认情况下，v2rayN 在本地回环 `127.0.0.1` 开启混合端口承载 HTTP CONNECT 与 SOCKS5 请求（协议细节详见 [HTTP CONNECT 与 SOCKS5 语义](/articles/http-connect-vs-socks5-semantics/)），此时同局域网设备无法触及该端口。',
          '但若为手机或虚拟机共享网络开启了「允许来自局域网的连接（Allow LAN）」，入站监听地址会变为 `0.0.0.0`。如果在公共场所或办公内网长期保持无密码开放，且配置文件里又暴露了本机内网网段与端口号，同一广播域内的其他终端即可直接探测并复用你的本地出口，甚至带来跨设备安全边界问题（可结合 [局域网设备无法互访排查](/articles/lan-devices-unreachable-under-proxy/) 一并核对）。',
          '此外，调试模式下的客户端与核心日志同样高危。将 `loglevel` 调至 `debug` 或 `info` 后，日志会逐行记录每一次请求的入站协议、目标域名、解析 IP、命中的分流规则与本机用户名目录路径。打包提交 `guiLogs` 前，务必将日志等级调回 `warning`，并手工删去包含真实浏览域名与内部服务地址的历史记录行。'
        ]
      },
      {
        heading: '面向社区求助的标准化配置脱敏流程',
        paragraphs: [
          '遇到复杂故障向开源社区提 Issue 或请教工程师时，正确做法是提供**最小化可复现配置**，而非整包上传 `guiConfigs`。绝大多数路由、DNS 循环或 TUN 冲突问题，无需真实节点 IP 与密钥即可完成逻辑定位。',
          '建议按四步生成脱敏副本：1）复制一份独立测试用 `config.json`，切勿直接修改生产库 `guiNDB.db`；2）使用正则替换将所有 `address` 改为 `proxy.example.com`，`port` 改为 `443`，`id` 替换为全零假 UUID；3）将 `password`、`secretKey`、`publicKey`、`shortId` 及 `path` 统一替换为 `REDACTED`；4）移除 `inbounds` 中任何个人认证账密，并剔除无助于复现的冗余节点。',
          '若报错涉及 TLS 握手失败或证书异常，可先对照 [TLS 证书报错与系统时间偏差排查](/articles/tls-certificate-errors-and-clock-skew/) 自检，提交求助时仅保留具体错误行与协议栈字段即可。如涉及订单或账户异常处理，请严格遵守 [付款凭证敏感字段脱敏指南](/articles/payment-receipt-sensitive-fields/)，切勿将支付流水与本地代理配置混发给非官方渠道。'
        ]
      },
      {
        heading: '发现配置或订阅意外外泄后的应急止损与轮换闭环',
        paragraphs: [
          '如果不慎将未脱敏的配置、包含 `token=` 的订阅链接或 `guiConfigs` 压缩包发至公开群聊、网盘或 Git 仓库，仅仅本地删除或撤回消息远远不够，公开机器人与搜索引擎快照极可能已完成留存。',
          '应急止损必须从**远端令牌作废**着手：第一步，立即登录服务商官网面板执行「重置订阅链接（Reset Token）」，让旧订阅地址立即失效并阻断持续同步；第二步，检查面板是否存在独立的「重置节点 UUID / 连接密码」选项，因为部分架构下订阅令牌与节点密钥相互独立，未重置底层 UUID 仍可能被已提取节点的客户端继续连接。',
          '第三步，若配置曾提交到公开 Git 仓库，需使用 `git filter-repo` 彻底清洗历史提交并强制推送；第四步，回到本地清理旧缓存节点、导入新订阅，如开启过局域网共享则同步更换入站认证密码，并在随后数日密切监控面板流量与在线设备数。需要整理日常跨端安全策略时，也可参考 [客户端选型总览](/choose/client/) 与 [问题解答排障中心](/answers/troubleshooting/) 建立独立测试环境。'
        ]
      }
    ],
    limitations: [
      'v2rayN 6.x 与 7.x 跨平台版在配置文件名（`guiNConfig.json` vs `guiNDB.db`）及临时核心路径上存在差异，具体以对应版本官方仓库说明为准。',
      '部分服务商面板在重置订阅链接时不会自动轮换底层节点 UUID 或 Trojan 密码，若发现流量仍异常增长，须核实节点级密钥是否已同步重置。',
      '第三方修改版或二次封装客户端可能存在非标准的配置路径或额外日志记录，本文清单仅针对 `2dust/v2rayN` 官方开源主线结构。'
    ],
    sources: [
      { label: '2dust / v2rayN GitHub 官方开源仓库', ref: 'https://github.com/2dust/v2rayN' },
      { label: 'Xray-core 官方配置结构文档（Outbounds / StreamSettings）', ref: 'https://xtls.github.io/config/outbound.html' },
      { label: '站内 v2rayN 客户端档案与安全提示', ref: 'src/lib/data/clients.ts' }
    ],
    relatedLinks: [
      { label: 'v2rayN 客户端档案与安全提示', href: '/software/v2rayn/' },
      { label: 'v2rayNG Android 客户端指南', href: '/software/v2rayng/' },
      { label: '开源发布页签名与哈希核验方法', href: '/articles/oss-release-signature-checksum-verify/' },
      { label: '付款记录哪些信息不应发给陌生客服', href: '/articles/payment-receipt-sensitive-fields/' },
      { label: '代理开启后局域网设备无法互访排查', href: '/articles/lan-devices-unreachable-under-proxy/' },
      { label: 'TLS 证书报错与系统时间偏差核对', href: '/articles/tls-certificate-errors-and-clock-skew/' },
      { label: 'HTTP CONNECT 与 SOCKS5 连接语义', href: '/articles/http-connect-vs-socks5-semantics/' },
      { label: '问题解答与排障中心', href: '/answers/troubleshooting/' },
      { label: '账号安全与风险边界问答', href: '/answers/account-and-risk/' }
    ],
    authorTeam: 'DAOYIBLOG 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-11'
  },

  'sing-box-route-domain-matching': {
    slug: 'sing-box-route-domain-matching',
    directAnswer:
      'sing-box 路由引擎提供 domain（精确）、domain_suffix（标签边界后缀）、domain_keyword（子串）、domain_regex（RE2 正则）四种内联匹配及 rule_set（.srs 二进制规则集）。规则自上而下短路求值，精确与后缀可走高效索引，海量规则应编译为 .srs 以控制移动端内存并降低首包延迟。',
    factsTable: [
      {
        dimension: 'domain（精确全等匹配）',
        fact: '仅匹配完全一致的主机名（大小写不敏感，不覆盖子域）',
        basis: '底层基于哈希查找，查询耗时接近 O(1)，适合锁定单个特定域名'
      },
      {
        dimension: 'domain_suffix（后缀匹配）',
        fact: '按 DNS 标签边界对齐匹配域本身及其全部下级子域',
        basis: '`example.com` 匹配 `a.example.com` 与主域，不会误伤 `myexample.com`'
      },
      {
        dimension: 'domain_keyword（关键字匹配）',
        fact: '对完整主机名执行纯子串包含检查，无标签边界隔离',
        basis: '易误匹配包含相同字母序列的无关站点，且无法享受字典树索引加速'
      },
      {
        dimension: 'domain_regex（正则表达式）',
        fact: '使用 Go RE2 线性时间正则引擎按规则逐条评估',
        basis: '规则条数过多时会在高并发新建连接期带来显著 CPU 开销'
      },
      {
        dimension: 'rule_set（.srs 二进制规则集）',
        fact: '挂载本地或远程预编译的紧凑前缀树与 CIDR 位图',
        basis: '1.8+ 官方推荐方案，替代高内存占用的全量 `geosite.db` 加载'
      },
      {
        dimension: '规则评估与布尔组合逻辑',
        fact: '数组自上而下短路求值；单规则内字段间 AND，同字段数组内 OR',
        basis: '支持 `invert: true` 反转单条结果，需严格控制窄范围规则前置'
      },
      {
        dimension: '1.11+ Rule Action 架构',
        fact: '统一 `sniff`、`resolve`、`route`、`reject`、`hijack-dns` 动作语义',
        basis: '区分终结与非终结动作，替代旧版分散在入站段的嗅探与解析开关'
      }
    ],
    sections: [
      {
        heading: '四种内联域名匹配器的语义边界与标签对齐机制',
        paragraphs: [
          '编写或审查 [sing-box 客户端](/software/sing-box/) 的 `route.rules` 配置时，最常见的分流错误源自混淆四种内联匹配器的边界。首先是 `domain`，它执行严格全等匹配（统一小写后比对）。若在规则中填入 `openai.com`，则只有目标主机名完全等于该字符串时才会命中，其下的 `api.openai.com` 等子域名均不会触发。因此 `domain` 只用于精确锁定极少数独立主机名。',
          '其次是日常主力 `domain_suffix`。不同于简单的字符串末尾匹配，sing-box 的后缀匹配严格按 **DNS 标签边界（以点号分隔）对齐**。配置 `google.com`（或兼容前导点写法）可以同时覆盖主域以及任意深度的子域，却绝不会误捕获 `mygoogle.com` 这类词根相近域名。这种按倒序标签构建的后缀结构兼顾了准确性与高并发查询效率。',
          '再次是 `domain_keyword` 与 `domain_regex`。关键字匹配只要在域名任意位置出现指定子串即算命中，极易在中文站或 CDN 域名上引发意料之外的误分流，生产配置应尽量避免依赖。正则表达式基于 Go 语言 RE2 引擎运行，虽然杜绝了指数级回溯风险，但仍属于逐条线性匹配，仅适合匹配具有固定编号规律的节点集群域名，不应代替成百上千条常规后缀。'
        ]
      },
      {
        heading: '规则列表的短路求值顺序与单条规则布尔逻辑',
        paragraphs: [
          'sing-box 路由层对 `route.rules` 数组采取自上而下的**短路求值（Short-circuit Evaluation）**。每当新连接进入，引擎从索引 0 开始依次检验规则。在单条规则对象内部，不同属性字段之间是逻辑与（`AND`）关系，而同一字段数组内的多个值之间是逻辑或（`OR`）关系；若附带 `invert: true`，则对整条规则的匹配结果取反。',
          '由于存在短路机制，规则编排必须严格遵循**「特例白名单前置、大类规则与兜底后置」**的原则。局域网内部后缀、特定需要强制直连的企业域名或广告屏蔽规则，必须排在宽泛的代理大类规则上方。一旦将宽泛的兜底条件或大体积规则集误置于顶部，引擎命中终结动作后就会立即停止向下扫描，导致后方所有精细分流规则全部沦为死代码。',
          '此外，当数据包遍历完整张规则表仍未命中任何条目时，系统会将其交由 `route.final` 指定的出站处理；若配置遗漏了 `final` 字段，默认将回落至 `outbounds` 数组里的第一个出站对象。迁移来自 [Clash Verge Rev](/software/clash-verge-rev/) 或 [Shadowrocket](/software/shadowrocket/) 的配置时，忽略这一默认回落行为极易导致预期外的全流量直连或绕行。'
        ]
      },
      {
        heading: 'sing-box 1.11+ Rule Action 架构演进与非终结动作',
        paragraphs: [
          '阅读或维护不同时期的 sing-box 配置模板时，必须识别内核在 **1.11.0 版本引入的 Rule Action（规则动作）体系**。在早期 1.8 至 1.10 版本中，规则条目主要负责决定路由去向，而协议嗅探与 DNS 解析策略则作为入站字段分散在 `inbounds` 内。',
          '进入 1.11+ 后，sing-box 将嗅探、解析与路由全部整合进了规则数组的 `action` 字段，并严格区分**非终结动作**与**终结动作**。当连接命中 `action: "sniff"` 时，内核会尝试窥探首包以提取 TLS SNI 或 HTTP Host，随后**带着新获取的域名继续向后匹配其余规则**；类似地，`action: "resolve"` 会在当前位置触发域名解析得到真实 IP，方便紧随其后的 IP 段规则接力判断。',
          '只有当连接命中 `route`、`reject` 或 `hijack-dns` 这类终结动作时，短路求值才正式结束。基于 sing-box 内核构建的 [Hiddify 客户端](/software/hiddify/) 与最新版 [v2rayN](/software/v2rayn/) 在升级内核后，均会逐步要求迁移至这套新规范；若继续混用已废弃的入站级嗅探字段，不仅会收到弃用告警，在后续主版本中还会直接校验失败。'
        ]
      },
      {
        heading: '从内联海量数组与 GeoSite 迁移至 .srs 二进制 rule_set',
        paragraphs: [
          '当分流需求膨胀到数万条直连域与广告黑名单时，继续把原始域名塞进内联 JSON 数组，或者沿用早期全量加载 `geosite.db` 的做法，会迅速耗尽设备内存并拖慢冷启动。尤其在 iOS `NetworkExtension` 仅约 50 MB 左右的严苛进程内存限额下，解析超大文本或完整地理数据库常常直接诱发扩展进程内存溢出闪退。',
          '为此，sing-box 推出了紧凑的 `.srs` 二进制规则集格式与 `rule_set` 挂载机制。通过官方编译命令，开发者可将 `domain`、`domain_suffix`、`domain_regex` 及 `ip_cidr` 预先打包为高度压缩的二进制查找树与位图，客户端运行时按需仅挂载业务所需的细分集合，大幅压低峰值内存占用与首包匹配延迟。',
          '这套按需拉取与本地缓存思路与 [Mihomo rule-providers 机制](/articles/mihomo-rule-providers-mechanism/) 十分接近：本地规则集适合静态规则即时生效，远程规则集则可通过 `download_detour` 指定更新通道（避免首次启动规则未就绪导致死锁），并借助 `experimental.cache_file` 实现重启秒级恢复。'
        ]
      },
      {
        heading: '无域名场景的匹配盲区：裸 IP 请求、Sniffer 与 Fake-IP 联动',
        paragraphs: [
          '不少配置维护者常遇到一个困惑：规则里明明写好了 `domain_suffix`，但部分桌面客户端访问目标站点时依然落入了末尾兜底规则。根因在于路由引擎能否匹配域名规则，完全取决于**连接进入路由层时元数据里是否带有域名**。具体跨应用行为差异也可结合 [浏览器与桌面应用代理结果为何不同](/articles/browser-vs-desktop-app-proxy-diff/) 辅助判断。',
          '如果软件通过显式 HTTP CONNECT 或 `socks5h://` 代理接入（见 [HTTP CONNECT 与 SOCKS5 语义](/articles/http-connect-vs-socks5-semantics/)），请求天然携带原始域名；但在 TUN 虚拟网卡模式下，若应用自己先调用系统 DNS 或内置 DoH 解析出了 IP 再建立连接，到达 TUN 入站的数据包目的地址便只剩裸 IP，此时所有纯域名规则都会直接跳过。',
          '解决该盲区必须依赖 **Sniffer 嗅探**与 **Fake-IP** 协同。开启 `sniff` 后，核心会在建连初期提取 TLS `ClientHello` 的明文 SNI 或 HTTP `Host` 头还原域名；而开启 Fake-IP 时，本地 DNS 模块会先给域名下发保留段虚拟地址，待应用连向该虚拟地址时再由核心反查映射还原出真实域名，确保在各种应用环境下都能稳妥命中 `domain_suffix`。'
        ]
      },
      {
        heading: '路由域名匹配与 dns.rules 分流配合及防泄漏边界',
        paragraphs: [
          '在完整的 sing-box 架构里，`route.rules` 的域名匹配必须与 `dns.rules` 保持严格对称，否则极易出现「流量走代理但 DNS 先在本地泄漏」或「DNS 污染后导致路由错判」的隐患。这一交互原理在 [代理连接中的 SNI 与 DNS 解析关系](/articles/proxy-sni-and-dns-resolution/) 中有详细拆解。',
          '规范的配合方式是让 `dns.rules` 复用同一批 `rule_set` 或 `domain_suffix` 列表：将确认直连的国内域名分配给低延迟本地 DNS，保证访问境内 CDN 就近接入；将需要走代理的境外域名与未匹配兜底请求交由走代理出站的无污染远端 DNS（`detour` 指向代理出站）解析，并开启独立缓存防止不同策略的解析结果互相污染。',
          '同时需要留意多栈环境下的 `strategy` 策略选择（如 `prefer_ipv4` 与 `ipv4_only`）。当某个直连域名同时具备 IPv4 和 IPv6 记录，而本地宽带或特定落地节点对 [原生 IP 与多栈出口](/network/native-ip/) 支持不均衡时，错误的解析策略即使在域名规则命中的情况下仍会导致建连超时卡顿。'
        ]
      },
      {
        heading: '路由与直连线路协同：跨网延迟与局域网隔离实践',
        paragraphs: [
          '精细化的域名匹配不仅关乎分流准确性，也直接影响日常使用的体感流畅度。例如当用户使用的是面向 [BGP 中转与直连线路差异](/network/direct-bgp-cn2/) 优化的混合订阅时，往往希望把特定大流量下载域名或低延迟直连域剥离出来单独调度，避免无谓消耗高价倍率节点额度。利用 `rule_set` 配合多条 `route` 出站规则，就能实现精细的域名级分流。',
          '在编写个人自定义域名列表时，还必须为本地局域网保留清晰的放行边界。除了通过 `ip_is_private: true` 兜底放行私网网段外，对于企业内网常用后缀（如 `.internal`、`.corp`、`.local`）以及打印机发现域名，应当利用 `domain_suffix` 放在 `route.rules` 最顶部明确指向 `direct`。若遗漏这一步，不仅可能导致内网服务不可达（相关排查见 [代理开启后局域网设备无法互访排查](/articles/lan-devices-unreachable-under-proxy/)），还可能把内部主机名泄漏到上游境外 DNS。'
        ]
      },
      {
        heading: '复杂分流排障方法、校验工具与 ECH 边界认知',
        paragraphs: [
          '修改完结构复杂的 JSON 配置后，切忌直接覆盖设备端配置并凭感觉试错。标准化的排障第一步是在终端执行 `sing-box check -c config.json`，利用官方内置校验器提前拦截字段拼写错误、已弃用配置项警告以及未闭合的 `outbound` 或 `rule_set` 标签引用。',
          '若静态校验通过但实际分流不符预期，可将 `log.level` 临时设为 `debug` 后复现一次请求。在日志流中依次核对三个关键信息：入站收到的原始目标、Sniffer 还原出的 `sniffed protocol` 与真实域名、以及最终打印的规则命中索引行（`match[i]`），以此精确确认是哪一条规则提前截胡或因缺少域名而漏判。若遇到偶发 HTTPS 连接中断而非分流错误，可参照 [TLS 证书报错与系统时间偏差核对](/articles/tls-certificate-errors-and-clock-skew/) 及 [排障问答中心](/answers/troubleshooting/) 进一步定位。',
          '最后必须认清两条协议边界：一是当浏览器开启 **ECH（Encrypted Client Hello）** 且绕过本地 DNS 直连外部 DoH 时，TLS 握手外层呈现的是通用掩护域名（如 `cloudflare-ech.com`）而非真实目标站点，此时单纯依靠流量嗅探的 `domain_suffix` 规则无法提取内层真实主机名，必须确保客户端通过 Fake-IP 接管浏览器的域名解析流程；二是部分桌面软件、实时通信工具或游戏客户端在底层直接硬编码目标 IP 地址发起连接，完全绕过系统 DNS 与标准 SNI 流程，这类无域名流量必须交由 `ip_cidr` 或 `process_name` 规则接管，避免把所有分流期望都压在域名匹配器上。'
        ]
      }
    ],
    limitations: [
      'sing-box 内核在 1.8、1.10 与 1.11+ 版本间对 `route` 与 `dns` 语法（如旧版入站嗅探开关与新版 `action` 模型）存在明确不兼容演进，配置须严格对应客户端内置内核版本。',
      '当浏览器使用内置加密 DNS 并启用 ECH 且未经过本地 Fake-IP 接管时，TLS 明文外层 SNI 将隐藏真实域名，导致基于嗅探的 `domain` 与 `domain_suffix` 匹配失效。',
      '部分应用直接硬编码目标服务器 IP 地址而不经过 DNS 查询或标准 SNI 握手，此类流量无法依靠域名匹配器分流，需结合进程名或 IP 网段规则处理。'
    ],
    sources: [
      { label: 'SagerNet / sing-box 官方路由规则配置文档', ref: 'https://sing-box.sagernet.org/configuration/route/rule/' },
      { label: 'sing-box Rule-Set (.srs) 规范与编译手册', ref: 'https://sing-box.sagernet.org/configuration/rule-set/' },
      { label: 'sing-box 1.11+ 迁移指南', ref: 'https://sing-box.sagernet.org/migration/' },
      { label: '站内 sing-box 客户端档案', ref: 'src/lib/data/clients.ts' }
    ],
    relatedLinks: [
      { label: 'sing-box 全平台客户端指南', href: '/software/sing-box/' },
      { label: 'Hiddify 跨平台客户端档案', href: '/software/hiddify/' },
      { label: 'Mihomo rule-providers 更新机制与原理', href: '/articles/mihomo-rule-providers-mechanism/' },
      { label: '代理连接中的 SNI 与 DNS 解析关系', href: '/articles/proxy-sni-and-dns-resolution/' },
      { label: '浏览器与桌面应用代理结果为何不同', href: '/articles/browser-vs-desktop-app-proxy-diff/' },
      { label: 'HTTP CONNECT 与 SOCKS5 的连接语义', href: '/articles/http-connect-vs-socks5-semantics/' },
      { label: 'v2rayN 客户端档案与内核支持', href: '/software/v2rayn/' },
      { label: '代理协议演进与对比', href: '/network/protocols/' },
      { label: '问题解答与排障中心', href: '/answers/troubleshooting/' }
    ],
    authorTeam: 'DAOYIBLOG 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-11'
  },

  'stash-script-permission-review': {
    slug: 'stash-script-permission-review',
    directAnswer:
      'Stash 的 JavaScript 扩展配合 HTTPS MITM 解密运行时，可完整读写匹配域名的请求头、Cookie、Authorization 令牌与响应体。启用任何第三方脚本或远程覆写（Overrides）前，必须完成源码明文审查、将 mitm.hostname 收敛至精确业务域，并以本地静态快照替代浮动远程链接。',
    factsTable: [
      {
        dimension: 'http-request / http-response 脚本',
        fact: '可完整读写并改写匹配 URL 的请求头、Cookie 与响应体',
        basis: '脚本运行于本地明文解密边界，直接接触会话凭据与业务载荷'
      },
      {
        dimension: 'MITM 根证书系统信任',
        fact: '开启完全信任后，客户端可在本地为受控域名动态签发伪造证书',
        basis: '实际解密白名单取决于配置 `http.mitm` 中列出的主机名范围'
      },
      {
        dimension: '$httpClient 外部网络通信',
        fact: '允许脚本向任意公网接口发起异步 HTTP GET/POST 请求',
        basis: '恶意脚本可藉此将截取到的 Cookie 或令牌静默外传至外部服务器'
      },
      {
        dimension: '$persistentStore 持久化区',
        fact: '提供跨运行周期的键值持久化存储空间',
        basis: '键名未隔离时存在读取或覆写同空间其他脚本缓存数据的潜在风险'
      },
      {
        dimension: 'http.rewrite / URL 重写',
        fact: '无需 JS 脚本即可直接改写请求 URL、路径或重定向目标',
        basis: '恶意重写可将认证请求暗中转发至第三方仿冒域名'
      },
      {
        dimension: 'cron 定时任务与 tile 磁贴',
        fact: '支持后台按周期执行脚本或探测网络与节点状态并外连',
        basis: '即使用户未主动访问目标站点，后台仍可能按定时触发外部请求'
      },
      {
        dimension: '远程 Overrides 自动更新',
        fact: '拉取外部覆写时可同步替换 `dns`、`rules`、`script` 与 `mitm`',
        basis: '未冻结的远程覆写地址等于长期让渡配置层最高控制权'
      }
    ],
    sections: [
      {
        heading: '理解本地 MITM 解密与脚本扩展的真实权限边界',
        paragraphs: [
          '在评估 [Stash 客户端](/software/stash/) 脚本风险前，必须分清常规代理分流与 HTTPS 中间人解密（MITM）的权限差异。在默认仅开启规则分流的情况下，应用与目标网站之间的 TLS 通道受到端到端加密保护，代理内核只能依据握手阶段的明文 SNI 域名和目标 IP 决定转发线路，无法读取具体的 HTTP 请求路径、表单密码、Cookie 凭证或网页正文内容。',
          '然而去广告、响应改写、面板磁贴或自动签到类脚本要求代理端必须「看懂并修改」加密通道内的 HTTP 报文。这就需要用户在苹果设备「设置 -> 通用 -> 关于本机 -> 证书信任设置」（或 macOS 钥匙串访问）中手动开启 Stash 本地 CA 根证书的完全信任，等同于授权客户端在本机动态充当任意受控域名的证书签发机构。',
          '一旦根证书生效且 `http.mitm` 列表涵盖了目标域名，端到端 TLS 链路就会在本机代理进程内部拆为两段：手机 App 与 Stash 之间使用本地伪造证书通信，Stash 再以客户端身份与远端服务器建立真实加密连接。此时所有命中 `script` 匹配模式的 `http-request` 和 `http-response` 脚本均站在明文应用层网关位置，不仅能调整页面元素，还能毫无阻碍地读取请求头里的 `Cookie`、`Authorization: Bearer` 令牌、表单 JSON 及服务端返回的全部业务数据。'
        ]
      },
      {
        heading: '恶意脚本如何串联敏感 API 形成凭证窃取链',
        paragraphs: [
          '单个接口权限本身不一定构成危害，真正的风险在于多组能力串联。在 Stash 的 JavaScript 运行环境中，最典型的高危组合是**宽泛触发正则 + 请求头读取 + `$httpClient` 异步外发**。若一份脚本仅在本地剔除响应体里的广告字段后便调用 `$done({ body })` 放行，虽然接触了明文流量，敏感数据并未离开本机沙盒。',
          '但只要脚本引入了 `$httpClient.post` 或 `$httpClient.get` 等外部发包调用，风险性质便彻底改变。被投毒的脚本可以静默监听高价值站点、电商或机场面板请求，读取登录后的授权 Cookie 或 Bearer Token，在后台异步将其投递至攻击者控制的远程统计服务器或 Webhook，紧接着照常调用 `$done({})` 放行原请求。用户看到网页或签到功能照常运行，根本无法察觉凭证已在毫秒间被复制外传。',
          '此外还需警惕 `cron` 定时任务、`tile` 磁贴脚本与 `argument` 传参注入。`cron` 能在后台按周期自动唤醒运行，读取 `$persistentStore` 中先前留存的会话参数或主动发起外部探测，无需等待用户打开网页；而部分脚本还会配合 `$notification.post` 弹出伪造的系统级过期提醒诱导点击。因此，在 [账号安全与风险问答](/answers/account-and-risk/) 中，我们始终将未经审查的第三方脚本与远程覆写视为个人网络边界的高敏风险源。'
        ]
      },
      {
        heading: '第三方 Stash 脚本的四步静态源码审查实战',
        paragraphs: [
          '导入任何公开频道、论坛或网盘流传的脚本前，应先执行一套标准的四步静态源码审查。**第一步：拒绝不可审计的混淆代码与动态执行。** 打开 `.js` 原文，凡出现大段十六进制数组拼接（如 `_0x` 前缀混淆变量）、JSFuck 编码、高度压缩的不可读逻辑，或包含 `eval(...)`、`new Function(...)` 及从远端拉取字符串动态执行的脚本，一律判定为不可信并拒绝导入。',
          '**第二步：全文检索外部通信与敏感存储关键字。** 在编辑器中搜索 `$httpClient`、`fetch`、`XMLHttpRequest`、`$persistentStore`、`headers`、`Cookie`、`Authorization` 与 `token`。对于每一处外部请求调用，必须逐行追踪目标 URL、上报载荷与触发条件；若一个宣称「仅用于本地界面去广告」的脚本向未知个人域名、短链或陌生 IP 发送 `$request.headers` 或设备标识，应立即淘汰。',
          '**第三步：严格核查 `match` 正则边界。** 在配置或覆写 YAML 中，确认触发正则是否准确锚定了协议头与具体主机名（例如 `^https://api\\.example\\.com/`），且正确转义了域名点号。如果出现 `^https?://.*`、通配路径或未锁定域名的泛匹配，意味该脚本会在你访问全网任意匹配接口时被唤醒，权限严重越界。',
          '**第四步：交叉检查伴随的 `http.rewrite`、`script-providers` 与 `mitm` 声明。** 不少风险覆写不会把恶意操作放进显眼的 JS 文件，而是利用 `http.rewrite` 将原本发往官方认证接口的请求暗中 `302` 重定向至仿冒后端，或把 `script-providers` 的更新间隔设为极短周期以规避初次导入时的检查。只有把配置声明与关联 JS 源码全部看完，才算完成静态审计。'
        ]
      },
      {
        heading: 'http.mitm.hostname 白名单收敛与系统证书排雷',
        paragraphs: [
          '即使脚本源码通过初审，收紧 `http.mitm.hostname` 白名单仍是不可省略的纵深防线。在 YAML 配置里，`hostname` 列表决定了哪些域名的 TLS 加密会在本地解开。导入第三方覆写时，必须手工剔除通配符 `*`、宽泛顶级域后缀以及与脚本功能无关的站点，只保留实现目标功能所必需的精确业务主机名。',
          '实践中有几类高敏域名必须列入**零信任黑名单**：网银与证券交易、第三方支付网关与加密资产平台、个人主邮箱与云盘同步接口、密码管理器与企业单点登录（SSO / OAuth）认证域，以及 Apple ID、Google 核心认证和机场管理面板域名。配置中应保留并核对类似 `-*.apple.com`、`-*.icloud.com` 的排除前缀，防止误截系统关键认证与推送流量，也可避免触发非预期的设备风控。',
          '需要顺带区分的一类现象是：开启 MITM 后若某些金融或高安全 App 突然断网报错，先不必急着按常规 [TLS 证书报错排查](/articles/tls-certificate-errors-and-clock-skew/) 去反复切换节点或怀疑网络被阻断，这往往是因为 App 启用了**证书固定（SSL Pinning）**机制并主动拒绝了本地伪造 CA 证书。遇到此类报错，正确做法是立即把该 App 相关域名移出 `mitm.hostname` 列表以恢复端到端原生验证，而非去寻找危险的绕过补丁。'
        ]
      },
      {
        heading: '审阅 Stash Overrides（覆写）配置中的结构篡改风险',
        paragraphs: [
          '与桌面端 [Clash Verge Rev](/software/clash-verge-rev/) 类似，Stash 允许通过 Overrides 覆写在不改动原始订阅的前提下修改配置顶层对象。由于覆写直接作用在整份配置之上，即使未开启任何 MITM 与脚本，恶意 Override 依然能通过篡改路由和 DNS 制造隐患。',
          '审阅第三方 YAML 覆写时，除脚本与 MITM 外，还需重点核查三个区域：一是 `dns` 段落，确认 `nameserver` 与 `fallback` 未被替换为来历不明的公共或私人解析 IP，避免解析记录被收集或投毒（原理见 [代理 SNI 与 DNS 解析关系](/articles/proxy-sni-and-dns-resolution/)）；二是 `rules` 段落，检查是否在前部插入了针对特定域名的高优先级劫持规则。',
          '三是 `proxy-providers` 与 `rule-providers` 段落，确保覆写没有偷偷挂载陌生外部节点并把高价值流量导向它们，或者将规则集拉取间隔设得过于激进。关于外部规则资源如何安全拉取与缓存，也可对照 [Mihomo rule-providers 更新机制](/articles/mihomo-rule-providers-mechanism/) 深入核对。'
        ]
      },
      {
        heading: '最小权限原则：本地静态快照与远程依赖剥离',
        paragraphs: [
          '今天审计通过的远程代码，不代表明天自动更新后依然可信。许多用户习惯直接挂载 GitHub 默认分支的 `raw` 链接或短链服务地址，并保持自动刷新。这种浮动依赖模式极易遭受作者账号失窃、仓库转让或过期域名抢注的连带打击，其机制与 [Surge 模块供应链安全问题](/articles/surge-module-supply-chain-security/) 完全一致。',
          '最稳健的防护策略是执行**本地快照固化**。将审阅完毕的覆写 YAML 与配套 JS 脚本保存至本地设备或个人受控的私有只读目录，把配置中的远程 `url` 全部改写为本地路径并关闭自动拉取。若确实需要跟进开源修复，应使用带 40 位 Git Commit SHA 的固定链接，并在合并前手动对比前后代码差异或校验哈希（参考 [开源发布页签名与哈希核验方法](/articles/oss-release-signature-checksum-verify/)）。',
          '在配置管理维度上，也可借鉴苹果生态其他工具如 [Shadowrocket](/software/shadowrocket/) 与 [Quantumult X](/software/quantumult-x/) 的隔离思路：在引入任何新覆写或调整脚本规则前，先从客户端导出一份已验证可用的当前配置快照保存至本地安全目录，确保异常发生时能秒级回滚。此外，对于企业办公设备或存储有敏感代码仓库的工作电脑，建议建立「实验配置文件」与「主力日常配置文件」的双配置隔离机制，只在实验配置中临时验证新脚本的请求改写行为，主力配置则保持纯分流规则与零脚本状态，从而从架构层面压缩潜在攻击窗口。'
        ]
      },
      {
        heading: '利用 Stash 请求记录面板监控运行时异常行为',
        paragraphs: [
          '完成静态审计后，运行期的动态观测同样不可或缺。Stash 内置了清晰的请求历史记录与详情面板，能够直观展现每条连接的流向、加密状态与脚本触发情况。',
          '每次启用新脚本或覆写后的观察期内，建议主动检索两类异常信号：第一，查看请求列表中是否频繁出现非当前交互触发的陌生外部 HTTP/HTTPS 请求，尤其是带着大量请求头载荷发往未知域名的 `POST` 请求；第二，核对带有 `MITM` 标记的连接域名清单，确认银行、邮箱或企业办公软件等本应直连加密的流量绝对没有落入本地解密列表。定期做一次简短的请求体检，可及早阻断潜伏脚本的越界行为。'
        ]
      },
      {
        heading: '怀疑凭据泄漏或导入风险脚本后的应急处置流程',
        paragraphs: [
          '一旦发现曾误装高度混淆的可疑脚本，或在日志里观测到未授权的 `$httpClient` 外连，务必按顺序执行彻底清理，切勿仅是关闭开关了事。',
          '第一步，在 Stash 中彻底删除可疑 Override、关联 JS 脚本与 `http.mitm` 列表，并清空 `$persistentStore` 持久化键值残留。第二步，进入苹果系统「证书信任设置」立即关闭并移除旧的本地 MITM 根证书；若日后仍需使用调试功能，务必在客户端重新生成全新密钥对的根证书。',
          '第三步，梳理挂载风险脚本期间在该设备上登录过的高敏账号（包括邮箱、代码托管平台、网盘、金融支付工具及机场管理后台），从另一台确认干净的可信终端依次执行「注销所有活跃会话（Revoke All Sessions）」并更换登录密码与两步验证恢复码；涉及机场账户时，登录官网用户面板同步重置订阅链接 Token 与底层节点连接密码，阻断已外泄参数继续被第三方同步。关于跨端安全边界与常规排障思路，可进一步查阅 [客户端选型指南](/choose/client/) 与 [排障问答中心](/answers/troubleshooting/) 完善日常防护基线。'
        ]
      }
    ],
    limitations: [
      '部分闭源或加密封装的第三方脚本在客观上无法进行人工明文代码审查，用户需在充分评估隐私边界后谨慎决定是否启用或严格隔离在非敏感测试设备。',
      '撤销本地 CA 根证书或从 `mitm.hostname` 中移除域名会导致依赖 HTTPS 明文改写的去广告与响应修改脚本失效，用户需在功能便利性与端到端安全间权衡。',
      '系统沙盒虽然限制了扩展进程对其他 App 私有文件的直接访问，但一旦用户主动授权 MITM 与脚本外部发包，沙盒无法替用户分辨正常改写与恶意上报。'
    ],
    sources: [
      { label: 'Stash 官方配置与脚本扩展文档', ref: 'https://stash.wiki/' },
      { label: 'Apple 支持：在 iOS/iPadOS 上信任手动安装的根证书', ref: 'https://support.apple.com/zh-cn/102390' },
      { label: '站内 Stash 客户端档案与安全提示', ref: 'src/lib/data/clients.ts' }
    ],
    relatedLinks: [
      { label: 'Stash 客户端指南与档案', href: '/software/stash/' },
      { label: 'Surge 模块来源与配置供应链安全', href: '/articles/surge-module-supply-chain-security/' },
      { label: 'Shadowrocket 客户端档案', href: '/software/shadowrocket/' },
      { label: 'Quantumult X 客户端档案', href: '/software/quantumult-x/' },
      { label: 'Clash Verge Rev 桌面客户端', href: '/software/clash-verge-rev/' },
      { label: 'Mihomo rule-providers 更新机制', href: '/articles/mihomo-rule-providers-mechanism/' },
      { label: 'TLS 证书报错与系统时间偏差核对', href: '/articles/tls-certificate-errors-and-clock-skew/' },
      { label: '开源发布页签名与哈希核验', href: '/articles/oss-release-signature-checksum-verify/' },
      { label: '账号安全与风险边界问答', href: '/answers/account-and-risk/' }
    ],
    authorTeam: 'DAOYIBLOG 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-11'
  },

  'surge-module-supply-chain-security': {
    slug: 'surge-module-supply-chain-security',
    directAnswer:
      'Surge 的 .sgmodule 模块本质上是支持远程热更新的增量配置补丁，具备向主配置注入 [MITM]、[Script]、[Rule] 与 [Host] 的最高控制权限。保障配置供应链安全的关键在于识别域名抢注与 script-path 二次依赖漂移，审阅后收敛 MITM 白名单，并将模块与外部 JS 本地静态化或锁定 Commit 哈希。',
    factsTable: [
      {
        dimension: '远程 .sgmodule 自动更新',
        fact: '触发更新外部资源时，客户端会按原 URL 重新拉取模块文本',
        basis: '远端内容任何变动都会在下一次配置重载时增量注入本地主配置'
      },
      {
        dimension: '[MITM] %APPEND% 与 %INSERT%',
        fact: '向主配置的 `hostname` 列表追加或前插需要 TLS 解密的主机名',
        basis: '支持 `-hostname` 排除，但通配符扩张与排序冲突仍可扩大解密范围'
      },
      {
        dimension: '[Script] script-path 二次依赖',
        fact: '模块内部 `script-path` 可指向另一个独立的远程 `.js` 地址',
        basis: '形成二级间接供应链依赖，主模块本身不变不代表外部 JS 安全'
      },
      {
        dimension: '[Rule] 与 [URL Rewrite]',
        fact: '可向主规则集顶部或尾部注入转发规则、阻断规则与请求重定向',
        basis: '`%INSERT%` 前插规则可抢在正常规则前劫持指定流量至未知出口'
      },
      {
        dimension: '[Host] 本地解析覆盖',
        fact: '允许在配置层强行把指定域名指向特定 IP 地址或别名',
        basis: '恶意模块可绕过正常 DNS 将关键域名静默导向钓鱼服务 IP'
      },
      {
        dimension: '托管源漂移与抢注风险',
        fact: '依赖个人域名、免费动态解析或短链托管模块存在失效易主风险',
        basis: '原作者停更退坑注销域名后，抢注者可直接向存量用户静默投毒'
      },
      {
        dimension: '本地静态化与哈希锁定',
        fact: '将审查后的 `.sgmodule` 与 `.js` 存至本地，或锁定 40 位 Git Commit SHA',
        basis: '彻底切断浮动分支更新链，保证每次变更均经过差异对比与确认'
      }
    ],
    sections: [
      {
        heading: '把 Surge 远程模块当作「配置即代码」的供应链边界',
        paragraphs: [
          '在苹果生态专业网络工具中，[Surge 客户端](/software/surge/) 设计的 `.sgmodule` 模块机制极大降低了复杂配置的维护门槛。用户无需直接编辑长达数千行的主配置文件，只需导入一条模块 URL，即可增量挂载接口重写、广告过滤、DNS 映射或网络增强功能。但从软件供应链安全（Supply Chain Security）视角审视，在网关级工具中订阅外部 `.sgmodule` 链接，相当于为自己的出站边界接入了一个持续自动更新的高权限配置代码包源。',
          '很多使用者仅凭安装界面展示的 `#!name` 与 `#!desc` 描述，或者看重社区过往口碑就放心导入，却忽略了远程模块的动态拉取特性。只要主配置中保留着指向公网 HTTPS URL 的模块引用，每次执行「更新全部外部资源」或触发配置同步时，Surge 都会重新向远端地址请求最新模块文本，并将其中的 `[Rule]`、`[Host]`、`[MITM]` 与 `[Script]` 指令直接合并进当前生效配置。',
          '尤其是当用户在 macOS 上开启 Surge 增强模式充当家庭或小型办公局域网的透明网关（Gateway）时，一次被污染的模块同步不仅波及本机浏览器与工作终端，还会连带影响同一网段下挂载该网关的电视、开发机与移动设备。因此在规划 [全站客户端安全矩阵](/software/) 时，高定制能力工具必须搭配严格的外部模块入库审查纪律。'
        ]
      },
      {
        heading: '三类高发供应链攻击路径：抢注、漂移与二级加载',
        paragraphs: [
          '纵观社区模块分发历史，配置供应链风险主要沿着三条路径演进。**第一条路径是个人域名过期抢注与短链接易主。** 许多早期热门模块为了便于传播，使用作者的个人小众域名、免费动态 DNS 或第三方短链服务分发 `.sgmodule`；数年后作者退坑停止续费，域名一旦被抢注者低价收回并在原有路径挂出表面功能正常、实则夹带恶意规则的新 `.sgmodule`，所有保留该链接的存量设备都会在下次常规更新时被静默接管。',
          '**第二条路径是 Git 浮动分支污染与公共 CDN 漂移。** 大量分享链接直接指向开源仓库的 `main` 或 `master` 默认分支。如果维护者账号遭遇盗号、仓库转手他人或经由不可信的公共加速镜像站中转，上游任何一次恶意推送都会顺着浮动链接立刻同步至终端，甚至镜像中转节点本身也具备在传输纯文本模块时动态注入恶意规则的能力。',
          '**第三条路径则是极易被忽略的二级间接依赖。** 哪怕你仔细审阅过 `.sgmodule` 文本并保存为本地文件，只要 `[Script]` 区块里的 `script-path` 参数依然写着一个外部 `https://.../*.js` 链接，Surge 在命中匹配规则时仍会持续从远端拉取并缓存该脚本载荷。安全边界的真实强度永远取决于整条依赖链上最薄弱、最不可控的那一环，而非主模块自身的静态外观。'
        ]
      },
      {
        heading: '逐区块最小权限审计实战：[MITM]、[Script]、[Host] 与 [Rule]',
        paragraphs: [
          '启用任何社区分享的 `.sgmodule` 前，应先用纯文本编辑器完整阅读全文件内容，逐区块核验其声明权限是否严格匹配宣称功能。这一审计纪律与 [Stash 脚本权限审查方法](/articles/stash-script-permission-review/) 一脉相承，但须额外留意 Surge 特有的 INI 区块与 `%APPEND%` / `%INSERT%` 合并修饰符语义。',
          '首要审计目标是 `[MITM]` 区块的 `hostname = %APPEND%` 或 `%INSERT%` 语句。务必确认其中不包含 `*` 全局通配符或明显越权的公共域名，严禁网银、支付、邮箱、云控制台及单点登录认证域混入清单；此外还需核对 `-hostname` 排除条目的先后位置，防止不同模块相互叠加或排序冲突导致高敏服务意外落入本地 TLS 解密范围。',
          '其次依次检查 `[Script]`、`[Host]` 与 `[Rule]` 区块：1）在 `[Script]` 中核查 `requires-body=1` 的必要性、`#!arguments` 默认参数是否包含可疑外部回调地址，以及 `pattern=` 匹配正则是否过度宽泛，并**顺着 `script-path` 打开对应 JS 源码通读一遍**，重点排查 `$httpClient` 外部汇报调用与隐蔽拼接域名；2）在 `[Host]` 中确认没有把常见公共站点、机场面板或软件更新域名强制指向陌生私有 IP；3）在 `[Rule]` 与 `[URL Rewrite]` 中高度警惕带有 `%INSERT%` 前插标志或指向陌生策略名（Policy）的条目，因为它能抢在主配置原有白名单或直连规则之前劫持流量去向。'
        ]
      },
      {
        heading: '切断浮动依赖：本地静态副本与不可变 Commit 哈希锁定',
        paragraphs: [
          '通过初次人工审计后，消除长期隐患的最有效做法是彻底切断浮动远程依赖。对于逻辑稳定、无需频繁追更的常用模块（如固定界面精简、常规去广告规则集或特定开发接口 Mock），建议执行**全量本地静态化**：把审计确认的 `.sgmodule` 与其关联 `.js` 脚本全部下载到 iCloud Drive 专属配置文件夹，手工将模块里的 `script-path` 改写为本地相对路径（例如 `scripts/audited-tool.js`），再从本地加载。',
          '对于确需跟踪上游网站改版的开源模块，也绝不能直接挂载 `main` 等浮动分支地址，而应切换为固定 **40 位 Git Commit SHA** 的不可变永久链接。每次主观决定需要升级时，先将新旧版本下载至桌面终端，利用 `diff` 工具逐行比对代码变动并核对文件 SHA-256 校验值（通用核验规范可参阅 [开源发布页签名与哈希核验方法](/articles/oss-release-signature-checksum-verify/)），确认每一行新增指令均在预期之内后再替换部署。',
          '这套「下载审阅 - 差异比对 - 静态锁定」的小闭环，在工程维护上几乎不增加负担，却能从根本上免疫上游仓库易主、短链劫持与域名抢注引发的批量投毒事件。'
        ]
      },
      {
        heading: '闭源模块、混淆脚本与高敏设备的隔离策略',
        paragraphs: [
          '在实际生态中，部分社区作者出于防抄袭或商业授权考虑会发布经过混淆的 JS 或加密封装模块。这类资产在客观上无法通过人工源码阅读验证内部行为，属于「不可审计」的黑盒代码。面对不可审计模块，应当严格执行设备分级与权限隔离，避免因贪图便利而让核心终端暴露在未知风险下。',
          '最基本的工作基线是：存放商业源码、公司内网凭据或绑定主力银行卡与双因素认证的日常主力设备，应当严禁安装不可审计的混淆脚本与来源不明模块。若确实出于测试目的需要评估某款扩展，宜在无重要数据的备用设备或独立隔离 Profile 中运行，并保持相关敏感业务的 MITM 处于关闭状态。',
          '同时还需注意跨客户端复用模块的兼容性陷阱。由于 [Shadowrocket](/software/shadowrocket/) 与 [Quantumult X](/software/quantumult-x/) 等同类工具在模块指令解析、排除前缀优先级及脚本环境变量细节上与 Surge 存在差异，直接套用外部平台模块可能导致排除规则失效或脚本报错，迁移前必须对照目标客户端官方文档逐条核验。'
        ]
      },
      {
        heading: '企业与家庭增强模式下的多端网关纵深防御',
        paragraphs: [
          '与单机运行的移动端工具不同，许多用户会在 macOS 桌面端或 Apple TV 上开启 Surge 增强模式（Enhanced Mode）或 Ponte 私有组网，使其承接整个家庭网络或团队子网的出口路由与 DNS 解析。在这一部署形态下，供应链污染的爆炸半径会被成倍放大。',
          '因此，在网关侧部署任何外部模块时必须额外加设两道纵深防线：第一，在网关主配置中将高安全业务设备、企业办公主机或特定内网网段保留在 `skip-proxy` 与 `bypass-tun` 白名单中，确保金融终端与研发主机的原始连接不经过第三方脚本改写路径；第二，定期对照 [客户端选型与安全规范](/choose/client/) 审视网关配置权限，绝不把非必要的个人实验性去广告脚本或未审计模块直接挂载到全家共享的网关配置文件里，做到个人实验环境与公共网关环境彻底解耦；第三，对网关设备启用独立的本地 DNS 与请求记录巡检机制，每周抽查是否存在非预期的外部脚本回调。'
        ]
      },
      {
        heading: '利用 Surge Recent Requests 与诊断时间线监控运行时异常',
        paragraphs: [
          '除静态文本审计外，[Surge 客户端](/software/surge/) 自身提供的全链路诊断面板是发现模块越界行为的另一道坚实防线。其内置的 Recent Requests（最近请求）与 Request Timeline（请求时间线）能完整呈现每条连接的 DNS 解析耗时、规则命中结果、代理节点流向及脚本执行细节。',
          '启用新模块后的观察期内，可定期检查四类核心运行指标：1）过滤请求列表中是否存在由 `Script` 引擎主动发起的陌生外部 HTTP/HTTPS 回调，特别是向未知域名发送 `POST` 请求的记录，并打开 Script Console 查看是否存在异常日志输出；2）检查标有 `MITM` 状态标签的域名，确认只有白名单内预期域名被本地解密，排除银行、邮箱或企业认证流量的误捕获。',
          '3）结合 DNS 日志确认 `[Host]` 与外部解析行为正常（若异常导致本地主机不可达，可参考 [局域网设备无法互访排查](/articles/lan-devices-unreachable-under-proxy/) 及 [SNI 与 DNS 解析机制](/articles/proxy-sni-and-dns-resolution/) 定位）；4）排查某些日常关键接口是否无故触发了额外的本地重写延迟或 [TLS 证书报错](/articles/tls-certificate-errors-and-clock-skew/)，及早清理潜在冲突。'
        ]
      },
      {
        heading: '多设备配置变更管理与供应链异常应急回滚',
        paragraphs: [
          '对于依托 iCloud Drive 在 Mac、iPhone 与 iPad 间同步同一套 Surge 配置的用户而言，任何模块篡改或规则误配都会在数分钟内放大同步至名下全部终端。因此，建议建立规范的个人配置备份与模块化拆解习惯。',
          '日常维护应尽量避免依赖外部维护的「大而全聚合模块」，而是按职能拆分为彼此解耦的本地小型模块，例如单纯的静态分流规则模块不挂载 JS 与 MITM，功能改写模块单独管理，并在每次重大调整前留存脱敏快照（脱敏准则可对照 [配置备份敏感字段处理方法](/articles/v2rayn-backup-sensitive-fields/)）。',
          '若怀疑某外部模块出现异常、托管域易主或存在窃密行为，应立即在所有终端执行闭环处置：首先停用并彻底删除该 `.sgmodule`，清除客户端外部资源缓存并重置 `[MITM]` 清单，防止残留缓存继续触发；其次在 Surge 与系统「证书信任设置」中彻底删除并注销旧的本地 CA 根证书，随后在客户端重新生成全新的根证书密钥对；最后在确认干净的网络环境下，对风险窗口期内登录过的重要账号密码、个人 API 令牌与机场订阅链接执行全量轮换及注销历史会话，并可参考 [账号安全与风险问答](/answers/account-and-risk/) 及 [排障中心](/answers/troubleshooting/) 核查系统完整性。'
        ]
      }
    ],
    limitations: [
      '部分第三方加密脚本或依赖特定宿主生态的模块客观上无法以纯文本源码形式进行本地审计与静态化复制，用户应自行评估并承担对应隐私风险。',
      '将模块全部本地静态化并停止自动更新后，若目标网站接口或页面结构调整导致功能失效，需由用户自行比对上游改动并手动同步更新。',
      'Surge 在 macOS 与 iOS 端及不同大版本间对增强模式、Ponte 内网穿透与部分脚本接口支持存在差异，实际部署需结合对应版本官方手册核验。'
    ],
    sources: [
      { label: 'Surge 官方文档：Modules 与脚本扩展规范', ref: 'https://manual.nssurge.com/others/module.html' },
      { label: 'Surge 官方文档：MITM 与安全指南', ref: 'https://manual.nssurge.com/overview/mitm.html' },
      { label: '站内 Surge 客户端档案与安全提示', ref: 'src/lib/data/clients.ts' }
    ],
    relatedLinks: [
      { label: 'Surge 客户端档案与功能边界', href: '/software/surge/' },
      { label: 'Stash 脚本扩展的权限风险与审查', href: '/articles/stash-script-permission-review/' },
      { label: '开源发布页签名与哈希核验方法', href: '/articles/oss-release-signature-checksum-verify/' },
      { label: 'Shadowrocket 客户端档案', href: '/software/shadowrocket/' },
      { label: 'Quantumult X 客户端档案', href: '/software/quantumult-x/' },
      { label: 'TLS 证书报错与系统时间偏差', href: '/articles/tls-certificate-errors-and-clock-skew/' },
      { label: '代理开启后局域网设备无法互访排查', href: '/articles/lan-devices-unreachable-under-proxy/' },
      { label: '全站客户端选型矩阵', href: '/software/' },
      { label: '账号安全与风险边界问答', href: '/answers/account-and-risk/' }
    ],
    authorTeam: 'DAOYIBLOG 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-11'
  },

  'http-connect-vs-socks5-semantics': {
    slug: 'http-connect-vs-socks5-semantics',
    directAnswer:
      'HTTP CONNECT（RFC 9110 §9.3.6）与 SOCKS5（RFC 1928）连接语义存在本质区别：CONNECT 基于 HTTP 文本握手建立单条透明 TCP 隧道，不支持原生 UDP 且恒由代理端解析域名；SOCKS5 是独立二进制协议，支持认证协商、通过 ATYP=0x03 显式控制远端 DNS 解析，并提供 UDP ASSOCIATE 中继能力。',
    factsTable: [
      {
        dimension: '标准规范与协议定位',
        fact: 'HTTP CONNECT 属 HTTP 隧道语义（RFC 9110）；SOCKS5 为独立会话层二进制协议（RFC 1928）',
        basis: 'SOCKS5 账密子协商另见 RFC 1929 标准规范'
      },
      {
        dimension: '握手格式与往返开销',
        fact: 'HTTP 为文本报文头单轮交互；SOCKS5 为紧凑二进制多阶段协商握手',
        basis: 'SOCKS5 首轮协商版本与认证方法，次轮发送指令与目标地址'
      },
      {
        dimension: '传输层承载能力',
        fact: 'HTTP CONNECT 仅承载 TCP 字节流；SOCKS5 支持 `CONNECT`、`BIND` 与 `UDP ASSOCIATE`',
        basis: 'QUIC (HTTP/3)、DNS over UDP 与联机游戏 UDP 包无法走常规 HTTP CONNECT'
      },
      {
        dimension: '域名解析位置 (DNS)',
        fact: 'HTTP CONNECT 恒由代理端解析；SOCKS5 依 `ATYP` 区分 `0x01/0x04` (IP) 与 `0x03` (域名)',
        basis: '配置 `socks5://` 常先在本地解析，显式 `socks5h://` 才强制使用 `ATYP=0x03`'
      },
      {
        dimension: '身份认证机制',
        fact: 'HTTP 使用 `Proxy-Authorization` 头部；SOCKS5 通过 `NMETHODS` 协商 `0x00`/`0x02`',
        basis: 'SOCKS5 认证在数据通道建立前以独立二进制阶段完成'
      },
      {
        dimension: '混合端口 (Mixed Port)',
        fact: '入站监听读取首字节（`0x05` vs `0x04` vs ASCII 字母）自动识别协议分流',
        basis: '主流客户端可凭单一本地端口同时兼容 HTTP 与 SOCKS5 入站'
      },
      {
        dimension: '生态兼容边界',
        fact: '常规 HTTPS 与 CLI 广泛支持 HTTP；需防 DNS 泄漏或原生 UDP 时选 `socks5h://` 或 TUN',
        basis: '多数仅认系统代理的桌面软件并未实现完整 SOCKS5 UDP 封装头'
      }
    ],
    sections: [
      {
        heading: '跳出「VPN vs 代理」泛科普：厘清本地接入层协议定位',
        paragraphs: [
          '讨论网络代理时，大众科普常停留在宏观概念对比，却忽视了本机应用与本地代理客户端之间每天高频交互的两大接入规范——**HTTP CONNECT** 与 **SOCKS5**。若无法分清两者的连接语义，在遇到「浏览器正常但终端报错」「网页飞快但语音与 QUIC 断流」时便很难精准下刀排查。',
          '无论是 [Clash Verge Rev](/software/clash-verge-rev/)、[v2rayN](/software/v2rayn/) 还是 [sing-box](/software/sing-box/)，均存在两个通信边界：面向境外节点的远端侧采用 Shadowsocks、VLESS 或 Hysteria2 等抗干扰加密协议（演进脉络见 [代理协议演进对照](/network/protocols/)）；而面向本机应用的内侧，在未启用三层虚拟网卡（TUN）时，浏览器、终端与开发工具正是通过本地回环端口上的 HTTP 或 SOCKS5 协议把请求递交给代理核心的。',
          '由于两者在状态机设计、传输层承载及地址字段语义上的差异，应用程序在环境变量或设置面板里填写了 `http://` 还是 `socks5://` / `socks5h://`，往往直接决定着本地是否发生 DNS 泄漏、域名分流规则能否命中以及 UDP 数据报是否能够顺利出站。'
        ]
      },
      {
        heading: 'HTTP CONNECT（RFC 9110 §9.3.6）的隧道语义与能力天花板',
        paragraphs: [
          '早期明文 HTTP 代理要求客户端把完整绝对 URI 直接发给代理转发，但在全网 HTTPS 化后，端到端 TLS 加密使代理服务器无法也不应窥探请求详情。为此，现行标准 **RFC 9110 第 9.3.6 节** 明确了 `CONNECT` 隧道方法。客户端只需向代理发出包含目标主机名与端口的明文 `CONNECT` 请求及可选的 `Proxy-Authorization` 认证头即可。',
          '代理服务器或本地核心依据目标主机完成路由评估并建立到上游节点的 TCP 连接后，便向客户端回传 `HTTP/1.1 200 Connection Established`。从收到该成功响应的一刻起，这条 TCP 连接就不再解析 HTTP 语义，而是立刻降级为**纯透明双向字节流管道**，客户端随即在管内独立完成与目标网站的 TLS 握手与业务传输。',
          '这种隧道设计只需一次文本往返，简洁且穿透性极强，但能力天花板同样明显：因为语义绑定在单条 TCP 连接上，**常规 HTTP/1.1 CONNECT 代理不支持原生 UDP 数据报转发**。尽管现代标准已有面向 HTTP/3 的 CONNECT-UDP 扩展，但桌面系统代理面板中的 HTTP 代理端口在工程实践中仍等同于纯 TCP 隧道。'
        ]
      },
      {
        heading: 'SOCKS5（RFC 1928）二进制握手状态机与指令集解析',
        paragraphs: [
          '与文本形态的 HTTP CONNECT 不同，**SOCKS5（RFC 1928）** 是一套工作在会话层与传输层之间的独立**二进制状态机协议**，它完全透传上层载荷而不关心内部是 HTTP、SSH 还是数据库协议。一次标准的 SOCKS5 连接建立划分为两个紧密衔接的二进制交互阶段。',
          '第一阶段为版本与认证协商：客户端先发出版本号 `0x05` 及自身支持的认证方法列表，例如 `0x00`（无认证）或 `0x02`（RFC 1929 账密认证）。服务端择一返回确认；若选定 `0x02`，双方随即完成一次二进制账密子校验。第二阶段为目标指令请求：客户端发送指令字 `CMD` 与地址类型 `ATYP` 及目标端口。',
          'SOCKS5 在 `CMD` 中提供了三种截然不同的通道语义：`0x01`（`CONNECT`）建立常规出站 TCP 隧道；`0x02`（`BIND`）供主动模式 FTP 等协议监听服务端反向回连；而 `0x03`（`UDP ASSOCIATE`）则允许客户端向代理申请一条独立的 UDP 数据报中继通道。服务端执行就绪后返回状态码 `0x00` 与绑定端口信息，正式开始流量转发。'
        ]
      },
      {
        heading: 'ATYP 字段与 socks5:// vs socks5h://：本地 DNS 泄漏陷阱',
        paragraphs: [
          '在日常开发与排障中，SOCKS5 最隐蔽的陷阱莫过于 **DNS 解析归属问题**。在 HTTP CONNECT 模式下，客户端将完整域名文本写入请求行，代理核心天然拥有域名上下文并接管远端解析；但在 SOCKS5 第二阶段报文里，地址类型 `ATYP` 字节明确切分了三种模式：`0x01` 为 4 字节 IPv4 地址，`0x04` 为 16 字节 IPv6 地址，只有 **`0x03`** 才表示携带长度前缀的域名字符串。',
          '大量命令行工具与网络库在接收 `socks5://` 参数时，默认采取「先在本机调用系统 DNS 解析出 IP，再以 `ATYP=0x01` 传给代理端口」的逻辑。这会立即带来双重负面后果：其一，本机向本地运营商发出了明文 DNS 查询，既泄漏访问意图又极易受本地污染返回假 IP；其二，代理核心入站仅收到一个裸 IP，导致内部依赖域名的 [sing-box 路由匹配](/articles/sing-box-route-domain-matching/) 与 Fake-IP 机制全部失灵，原理详见 [代理连接中的 SNI 与 DNS 解析关系](/articles/proxy-sni-and-dns-resolution/)。',
          '因此，在脚本、终端或客户端选项中配置 SOCKS5 时，务必显式使用 **`socks5h://`** 前缀（其中的 `h` 代表远端解析 Hostname）或开启客户端的「代理远程 DNS」开关，强制协议栈在握手阶段发送 `ATYP=0x03` 域名报文。'
        ]
      },
      {
        heading: 'UDP ASSOCIATE 的真实运作机制与桌面生态支持断层',
        paragraphs: [
          '虽然 RFC 1928 通过 `UDP ASSOCIATE` 在规范层面补齐了 UDP 中继能力，但其在跨平台桌面软件中的实际落地远不如 TCP 普及。协议要求客户端维持最初那条 TCP 控制连接存活（TCP 一旦断开即同步回收 UDP 映射），同时在发包时不能直接发送裸 UDP 载荷，而必须在每个数据包头部额外封装至少 10 字节包含 `RSV`、`FRAG`、`ATYP` 与目标地址的 SOCKS5 UDP 报头，再发往服务端响应指定的动态 UDP 端口。',
          '由于实现这一套控制面与数据面分离的状态机远比发起一条 `CONNECT` 复杂，市面上大量支持填写 SOCKS5 地址的桌面应用与插件实际仅实现了 `CMD=0x01` 的 TCP 转发，根本未实现 `UDP ASSOCIATE`。这解释了为何即便切到 SOCKS5 端口，浏览器的 HTTP/3 QUIC、实时语音或联机软件仍频繁回落或走直连。',
          '更进一步地说，本机应用与本地代理之间跑通了 UDP 封装，也不代表远端链路一定支持：部分机场服务商或中转服务器出于防放大攻击与负载均衡考量，会在服务端节点层面关闭 UDP 转发。'
        ]
      },
      {
        heading: '现代客户端「混合端口（Mixed Port）」单端口多协议识别原理',
        paragraphs: [
          '为避免用户同时记忆 HTTP 与 SOCKS5 两套端口号，以 [Mihomo 内核](/software/mihomo/)、sing-box 与最新版 v2rayN 为代表的现代工具普遍提供了**混合端口（Mixed Port）**，让单个本地端口同时接纳两类协议。',
          '其工程实现依赖**首字节窥探（Peek First Byte）**机制。当入站监听器接收一条新建的本机 TCP 连接时，先探测缓冲区第一个字节而不将其取出：若首字节为 `0x05`，连接立即移交 SOCKS5 状态机；若为 `0x04`，兼容转交老式 SOCKS4 处理；若首字节为可打印 ASCII 方法字母（如 `C`、`G`、`P` 等），则无缝转入 HTTP 请求解析器处理。',
          '借助混合端口，用户不论在环境里配置 `http://` 还是 `socks5h://` 指向同一端口均能正常建连。但排障时仍须注意，两种协议在触发密码认证失败时的状态码语义截然不同（HTTP 返回 `407` 状态行，而 SOCKS5 在二进制协商阶段返回错误方法字），查看报错时切莫混为一谈。'
        ]
      },
      {
        heading: '终端、编程语言 SDK 与浏览器对两类协议的兼容差异',
        paragraphs: [
          '排查 [浏览器与桌面应用代理结果为何不同](/articles/browser-vs-desktop-app-proxy-diff/) 时，不同语言运行库与终端工具链对环境变量的差异化解释常是故障根源。标准 `curl` 完整区分并支持 `http://`、`socks5://` 与 `socks5h://`；但在编程生态中，例如 Python 的 `requests` 库默认仅内置 HTTP 代理支持，若环境变量里传入 `socks5h://` 而未额外安装 `PySocks` 扩展包，程序会直接抛出缺失依赖异常。',
          '现代 Chromium 内核浏览器则呈现另一种特例：当同时存在系统 HTTP 与 SOCKS 代理时往往优先使用 HTTP；若通过命令行参数强制指定 `socks5://`，Chromium 内部默认采取远端域名解析（等效 `socks5h` 语义），却依然不会通过常规 SOCKS5 转发 QUIC/HTTP3，而是自动降级为走 TCP 的 TLS 传输。',
          '此外，Git 的 HTTPS 通道支持两种协议，而基于 SSH 协议拉取代码则完全忽略 `HTTP_PROXY` 环境变量，必须在 SSH 配置中配合 `ProxyCommand` 调用跳板命令。同样地，当开发机需要访问本机内网或公司测试集群时，务必配置准确的 `NO_PROXY` 例外列表，防止内网地址误走本地代理（相关排障可结合 [局域网设备无法互访排查](/articles/lan-devices-unreachable-under-proxy/)）。'
        ]
      },
      {
        heading: '工程选型与握手阶段故障排查实操清单',
        paragraphs: [
          '综合语义与生态兼容性，日常配置应按场景分层决策，不必迷信单一协议。对于常规 HTTPS 网页、Git 仓库同步、包管理器下载以及 [AI 服务调用场景](/choose/ai/) 等纯 TCP 流量，配置 `http://` 与 `socks5h://` 在代理核心内会进入一致的远端解析与规则引擎，而 `http://` 在企业级传统软件上的开箱兼容度往往更高。',
          '若业务确需依赖原生 UDP 传输（如 QUIC、语音通信或特定联机协议），与其强求应用自身实现冷门的 SOCKS5 `UDP ASSOCIATE`，最稳妥方案是在客户端启用 **TUN 虚拟网卡模式**，直接从操作系统三层接管全部 TCP 与 UDP 数据报，彻底消除应用层支持断层。',
          '排查终端代理异常时，建议使用 `curl -v` 分别对本地 HTTP 与 `socks5h://` 接口发起对比验证：如果命令在 `Connected to 127.0.0.1` 之后立即断开或返回错误，说明问题出在本地接入层（例如端口未启动、客户端监听协议不匹配、或因开启认证导致 HTTP `407` 与 SOCKS5 `0x02` 认证拒绝）；如果日志显示已顺利收到 `HTTP/1.1 200 Connection Established` 或 SOCKS5 `0x00` 成功响应，却紧接着在远端 TLS 握手阶段超时或报证书错误，则证明本地接入层协议语义已经打通，故障位于上游节点路由、时钟偏差或目标站点风控（此时可转向核对 [TLS 证书与时间偏差](/articles/tls-certificate-errors-and-clock-skew/)、[排障中心](/answers/troubleshooting/) 及 [基础知识问答](/answers/basics/) 进一步定位）。'
        ]
      }
    ],
    limitations: [
      '部分传统工业软件、老旧 SDK 或未安装 `PySocks` 扩展的 Python 运行环境无法解析 `socks5h://` 与 `socks5://` 前缀，实际接入仍需回退至标准 `http://` CONNECT 隧道。',
      '本地回环端口上的 HTTP CONNECT 或 SOCKS5 仅约束本机应用至客户端核心的第一跳；即便本机接受了 `UDP ASSOCIATE`，远端落地服务器仍可能按策略禁用 UDP 转发。',
      '基于 HTTP/3 的 CONNECT-UDP（RFC 9298）虽已在部分前沿浏览器中展开探索，但现阶段桌面通用代理客户端的本地入站仍以传统 HTTP/1.1 CONNECT 与 SOCKS5 为核心标准。'
    ],
    sources: [
      { label: 'IETF RFC 9110: HTTP Semantics (§9.3.6 CONNECT)', ref: 'https://www.rfc-editor.org/rfc/rfc9110#section-9.3.6' },
      { label: 'IETF RFC 1928: SOCKS Protocol Version 5', ref: 'https://www.rfc-editor.org/rfc/rfc1928' },
      { label: 'IETF RFC 1929: Username/Password Authentication for SOCKS V5', ref: 'https://www.rfc-editor.org/rfc/rfc1929' },
      { label: '站内代理协议演进与对比档案', ref: 'src/lib/data/network-topics.ts' }
    ],
    relatedLinks: [
      { label: '代理协议演进与语义对照', href: '/network/protocols/' },
      { label: '浏览器与桌面应用代理结果为何不同', href: '/articles/browser-vs-desktop-app-proxy-diff/' },
      { label: '代理连接中的 SNI 与 DNS 解析关系', href: '/articles/proxy-sni-and-dns-resolution/' },
      { label: 'sing-box 路由规则中的域名匹配方式', href: '/articles/sing-box-route-domain-matching/' },
      { label: 'TLS 证书报错与系统时间偏差核对', href: '/articles/tls-certificate-errors-and-clock-skew/' },
      { label: '代理开启后局域网设备无法互访排查', href: '/articles/lan-devices-unreachable-under-proxy/' },
      { label: 'Clash Verge Rev 客户端档案', href: '/software/clash-verge-rev/' },
      { label: 'sing-box 全平台指南', href: '/software/sing-box/' },
      { label: '问题解答与排障中心', href: '/answers/troubleshooting/' }
    ],
    authorTeam: 'DAOYIBLOG 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-11'
  }
};
