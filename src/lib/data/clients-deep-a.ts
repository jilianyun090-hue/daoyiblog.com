import type { ArticleRelatedLink, ArticleSection } from './article-types';

export const CLIENTS_DEEP_A: Record<
  string,
  { sections: ArticleSection[]; relatedLinks: ArticleRelatedLink[] }
> = {
  'clash-verge-rev': {
    sections: [
      {
        heading: '一、Tauri 桌面壳与 Mihomo Sidecar 的三层解耦架构',
        paragraphs: [
          '在[原版 Clash 生态停更归档](/software/clash/)之后，Clash Verge Rev 之所以成为桌面端事实上的主线继承者，核心在于其底层技术栈的彻底重构。应用界面基于 Tauri 框架构建，调用操作系统原生的 WebView 组件渲染交互层，而非像老旧 Electron 客户端那样捆绑整套 Chromium 运行时。这种设计使常驻内存与安装包体积明显下降，同时将 UI 界面与核心网络转发完全剥离，形成“前端界面—Rust 宿主胶水层—Mihomo Sidecar 子进程”的三层解耦架构。',
          '在实际运行过程中，真正承担加密握手、分流路由与连接池调度的并非界面本身，而是由宿主进程拉起的 `verge-mihomo` 核心进程。前后端之间通过本地回环 RESTful API 以及命名管道（Windows Named Pipe）或 Unix Domain Socket 交换节点测速、实时流量图谱与连接状态。即便用户在排查故障时关闭或重启前端界面，只要后台服务或常驻核心仍在运行，正在进行的 TCP 长连接与 SSH 会话就不会被粗暴中断。',
          '对于涉及内核升级的日常维护，Clash Verge Rev 允许在发布版（Release）与预览版（Alpha）之间切换核心二进制。工程实践上并不建议生产主力设备盲目追新 Alpha 核心，除非急需适配最新提交的协议修复；在需要排查特定内核 Bug 时，应先核对核心版本号并在[代理客户端矩阵](/software/)中对比同源分支表现，确保底层故障不会与界面层配置冲突混为一谈。'
        ]
      },
      {
        heading: '二、订阅拉取机制、Merge 与 JavaScript 全局覆写实战',
        paragraphs: [
          '很多用户习惯直接点击编辑当前配置文件来增删分流规则，却在下次点击更新订阅时发现所有改动瞬间被覆盖重置。这是因为机场面板下发的 YAML 订阅本质上是远端只读快照，每次触发定时或手动拉取时，客户端都会以最新响应替换本地缓存。真正符合工程规范的做法，是在订阅节点与最终生效配置之间建立一层只读叠加管道，即 Clash Verge Rev 提供的 Merge（YAML 合并）与 Script（JavaScript 函数式覆写）。',
          '执行订阅拉取时，客户端首先携带 `User-Agent` 标识（如 `clash-verge/v2.x` 或可自定义伪装值）请求订阅地址，并读取响应头中的 `Subscription-Userinfo` 字段来解析已用流量、总流量与到期时间戳。若上游响应被 CDN 拦截或返回 HTML 登录页，解析器会直接报 YAML 格式错误，此时可排查系统代理是否陷入“更新订阅走故障节点”的死锁，并对照[客户端配置指南](/answers/client-setup/)确认导入流程无误。',
          '在覆写阶段，全局 Merge 适合声明静态字段（例如追加统一的 `dns` 结构或覆盖 `tun` 开关），而 JavaScript 覆写函数 `main(config)` 则拥有完整的编程控制权：你可以在脚本内部遍历 `config.proxies` 自动过滤高倍率名称，向 `config.rules` 头部精确注入公司内网域名直连规则，或者结合[Mihomo 规则集机制](/articles/mihomo-rule-providers-mechanism/)动态挂载外部规则集，实现上游更新节点而本地策略永不丢失的自动化闭环。'
        ]
      },
      {
        heading: '三、Rule-Providers 外部规则集与 GEO 数据库热更新逻辑',
        paragraphs: [
          '现代跨境分流规则往往包含数万条域名与 IP CIDR 前缀，如果全部硬编码进机场下发的单份 YAML 文件，不仅会导致订阅体积膨胀，还会在规则变更时强迫用户频繁拉取全量节点。通过 `rule-providers` 字段，Clash Verge Rev 将路由规则拆分为独立托管的远程数据集，并按 `behavior` 划分为 `domain`、`ipcidr` 与 `classical` 三种解析行为，使内核能够针对不同数据结构构建专用前缀树或基数树检索索引。',
          '当你在策略组中引入 `.mrs` 二进制格式规则集时，Mihomo 内核无需在启动瞬间逐行词法解析数万条文本规则，内存峰值与冷启动耗时显著低于传统文本模式。同时，配合 `geosite.dat` 与 `geoip.dat` 本地数据库，客户端能够按国家代码或常见服务类别快速命中直连或代理出口，避免重复维护繁琐的手工列表。',
          '实际排错中常遇到规则集长期不更新或启动卡死的问题，原因大多在于默认的规则源托管在 GitHub Raw，而本机尚未建立可用代理通道时无法拉取规则文件。工程上的稳妥方案是为 `rule-providers` 设置合理的 `interval`（如 `86400` 秒），并在初始导入或更换网络环境后，手动核验外部资源的更新时间戳，确保规则树不会回落到过期的本地兜底快照。'
        ]
      },
      {
        heading: '四、系统代理与 TUN 虚拟网卡双模式流量接管差异',
        paragraphs: [
          '在桌面操作系统中，“开启系统代理”并不等于“接管整机全部流量”。开启系统代理的本质，仅仅是向 Windows Internet 设置或 macOS 网络偏好写入本地监听端口（如 `127.0.0.1:7897`）。现代浏览器大多会主动读取该参数，但命令行终端、`git`、游戏启动器、容器工具以及众多跨平台桌面客户端往往直接忽略系统代理设置，继续尝试直连目标服务器，这也是为什么用户常疑惑“浏览器能打开网页，终端却一直超时”，其底层机理详见[浏览器与桌面应用代理差异](/articles/browser-vs-desktop-app-proxy-diff/)。',
          '要彻底消除这类旁路漏流，必须启用 TUN（虚拟网卡）模式。在 Windows 上通过 `wintun` 驱动、在 macOS 上通过内核 `utun` 接口，Clash Verge Rev 会在操作系统路由表中插入高优先级的默认接管路由，在 IP 层捕获本机发出的全部 TCP、UDP 乃至 ICMP 数据包，再交由 Mihomo 内核按域名嗅探与 IP 规则执行分流转发。',
          '需要注意的是，创建虚拟网卡并改写系统级路由表属于高特权操作。Windows 端必须点击安装“服务模式（Service Mode）”系统服务以获得 SYSTEM 权限托管，macOS 端则需对内核可执行文件执行一次管理员密码提权授权。如果未完成提权就直接打开 TUN 开关，界面通常仅表现为主网卡接管失败或系统断网，排查流程可参考[常见故障排查汇总](/answers/troubleshooting/)逐步定位服务进程是否存活。'
        ]
      },
      {
        heading: '五、Fake-IP 解析机制、Sniffer 嗅探与局域网冲突避坑',
        paragraphs: [
          '在 TUN 模式下，内核通常拦截到的是应用向目标 IP 发起的连接请求，而不是原始域名。为了在 IP 层高效执行基于域名的精细分流，Clash Verge Rev 默认协同 Mihomo 启用 `Fake-IP` 增强模式：当本地应用发起 DNS 查询时，内置 DNS 模块不会立刻等待远端解析结果，而是瞬间从保留地址段 `198.18.0.0/16` 中分配一个虚拟 IP 返回给应用，同时在内存中记录“虚拟 IP ↔ 真实域名”的映射表。',
          '当应用紧接着向该 `198.18.x.x` 地址发起 TCP/UDP 握手时，TUN 网卡拦截数据包并反查映射表即可直接获知真实域名并匹配 `DOMAIN-SUFFIX` 规则，大幅减少 DNS 往返延迟并彻底消除本地 DNS 泄露。然而，Fake-IP 也有典型副作用：部分局域网设备发现、内网单点登录域名、游戏反作弊校验或企业 VPN 无法接受保留网段地址。此时必须在 `dns.fake-ip-filter` 中将其精准排除，使它们回落到真实解析。',
          '若遇到局域网打印机无法打印或 NAS 访问失联，通常是因为虚拟网卡路由优先级或 Fake-IP 拦截了 `.local` 与内网主机名解析，具体处理路径可参照[分流规则与局域网打印机冲突](/articles/routing-rules-vs-lan-printer-conflict/)与[代理环境下局域网设备不可达排查](/articles/lan-devices-unreachable-under-proxy/)。此外，配合开启 `sniffer` 流量嗅探功能，还能从已绕过本地 DNS 的直连 TLS `ClientHello` SNI 字段中反推出真实域名，进一步堵住应用内置硬编码 DNS 造成的分流盲区。'
        ]
      },
      {
        heading: '六、供应链安全校验、控制面鉴权与脚本权限审查',
        paragraphs: [
          '作为需要接管全机网络流量并可能获得系统服务提权的桌面工具，Clash Verge Rev 的安全性必须从下载源头抓起。务必仅通过官方 GitHub Releases 下载安装包，并在安装或覆盖升级前严格比对发布页提供的 SHA256 哈希校验值，完整核验步骤建议对照[开源版本签名与哈希校验指南](/articles/oss-release-signature-checksum-verify/)执行，绝不下载第三方网盘打包的所谓“整合破解版”或“内置节点绿化版”。',
          '在运行时安全层面，需要重点审计两个高危暴露面：其一是 JavaScript 覆写脚本的来源。由于自定义 Script 在构建配置时拥有改写 `dns`、`proxies` 与底层路由的能力，盲目导入社区陌生人分享的“一键神机脚本”极有可能被植入恶意 DNS 劫持服务器或悄悄追加透明转发节点；任何第三方脚本在激活前都应逐行审查其网络修改逻辑。',
          '其二是本地控制面端口与局域网共享边界。当你为了给同一 Wi-Fi 下的手机或电视共享代理而开启 `Allow LAN`（允许局域网连接）时，务必检查默认监听地址与访问权限。Mihomo 的 `external-controller` RESTful 接口允许动态切换节点甚至读取运行时连接日志，在公共无线网络下应当关闭局域网允许连接，或在配置中明确设置 `secret` 控制密钥与代理认证账密，防止同网段恶意主机横向枚举或探测。'
        ]
      },
      {
        heading: '七、机场订阅兼容排查与跨平台协同选型',
        paragraphs: [
          '在搭配机场服务使用时，Clash Verge Rev 几乎能直接通吃所有输出标准 Clash YAML 或 Mihomo 扩展订阅的服务商。从站内 57 家建档品牌的结构化数据来看，绝大多数正常运营服务均已适配现代多协议内核，例如支持 Trojan 与 Shadowsocks 的[极连云](/service/jilianyun/)，以及采用 BGP 三网优化并原生覆盖 VLESS 协议的神行加速，均可通过标准订阅方式在 Clash Verge Rev 中快速拉取节点并启用分组测速。',
          '不过在购前筛选阶段，仍须留意部分服务商的通用客户端策略限制。例如台账记录中[光年梯](/service/guangnianti/)存在高严重度冲突报告，指其常规套餐倾向转向专用客户端并限制通用 Clash 订阅导出；而快狸与速界在宣传定位上也侧重自研一键客户端体验。如果某家服务商拒绝提供标准 Clash 订阅地址或对非官方 User-Agent 拦截下发，即便本地安装了功能完善的 Clash Verge Rev 也无法直接导入。',
          '因此，坚持使用开源桌面端且注重配置可控性的用户，应在下单前通过[支持通用客户端筛选器](/choose/client/)核对冲突标记，并优先选择月付周期做真实环境测试。同时，由于 Clash Verge Rev 产出的 YAML 规则与覆写思想与苹果端的 Stash 高度同源，桌面端调校成熟的策略集可以低成本复用到移动端，构建一套一致的跨设备分流体系。'
        ]
      }
    ],
    relatedLinks: [
      { label: 'Clash 生态兼容与停更迁移指南', href: '/software/clash/' },
      { label: 'Mihomo (Clash Meta) 与 Clash Party', href: '/software/mihomo/' },
      { label: 'Stash (iOS/macOS Clash 兼容端)', href: '/software/stash/' },
      { label: 'Mihomo Rule-Providers 机制长文', href: '/articles/mihomo-rule-providers-mechanism/' },
      { label: '开源发布签名与 SHA256 校验规范', href: '/articles/oss-release-signature-checksum-verify/' },
      { label: '代理环境下局域网设备不可达排查', href: '/articles/lan-devices-unreachable-under-proxy/' },
      { label: '筛选支持通用客户端的机场候选', href: '/choose/client/' },
      { label: '极连云品牌详情与套餐核查', href: '/service/jilianyun/' }
    ]
  },

  clash: {
    sections: [
      {
        heading: '一、原版 Clash 归档事件与内核演进谱系梳理',
        paragraphs: [
          '在中文技术社区中，“Clash”早已超越了单一软件的含义，演变成一套以 YAML 配置文件为核心的代理规则标准。然而工程实践中必须明确一个关键历史节点：原版 Clash 内核（`Dreamacro/clash`）及其衍生桌面端代表 Clash for Windows、Clash for Android 已于 2023 年底全面停止维护并归档删库。这意味着任何在当前仍打着“原版 Clash 最新更新”旗号流出的二进制安装包，都绝非原作者发布。',
          '从技术谱系来看，原版归档并未让 Clash YAML 生态消亡，而是促使社区算力与开发重心彻底转向了兼容分支——其中最核心的承接者正是基于原版内核深度扩展并持续迭代的 [Mihomo (Clash Meta)](/software/mihomo/) 内核，以及另一条走全新 JSON 架构路线的 sing-box。因此，今天人们口中常说的“Clash 机场客户端”，在工程实质上指的是以 Mihomo 为底层引擎的现代客户端矩阵。',
          '对于仍停留在旧版软件上的存量用户而言，继续延用停更客户端不仅是功能落后的问题，更涉及协议断代与已知安全漏洞无法修补的隐患。想要理清整个代理工具生态的替换路线，可以先在[客户端推荐矩阵](/software/)总览各平台现役主力工具，再对照自身常用的机场协议栈完成有序迁移。'
        ]
      },
      {
        heading: '二、协议栈断代：旧版内核为何无法兼容现代抗封锁传输',
        paragraphs: [
          '近两年跨境传输协议发生了显著迭代，从早期的 Shadowsocks、VMess 和传统 Trojan，逐步升级到抗主动探测能力更强的 VLESS-XTLS-Vision、VLESS-Reality，以及基于 UDP/QUIC 的 Hysteria2 与 TUIC。你可以前往[核心代理协议演进对照](/network/protocols/)查看各代协议的握手差异。遗憾的是，原版 Clash 内核在归档前夕早已冻结了对激进新协议的支持，代码中压根没有对应的解析器实现。',
          '当用户拿着一份包含 `vless` 节点或 `hysteria2` 节点的现代机场订阅导入旧版 Clash for Windows 时，最常见的现象有两种：要么客户端在反序列化 YAML 时直接弹出 `unsupported proxy type` 致命报错并拒绝加载整份配置；要么解析器静默跳过不认识的节点字段，导致界面上显示节点列表残缺不全甚至节点数归零。',
          '此外，现代抗封锁参数（例如 Reality 所需的服务器 `public-key` 与 `short-id`、指纹伪装 `client-fingerprint`，以及 Hysteria2 的带宽拥塞申报 `up`/`down` 与 `obfs` 混淆密码）在原版内核中均无对应数据结构。想要跑通这些协议，没有任何“打补丁”或“改配置文件”的偏方，唯一正确的工程解就是将底层核心替换为支持全栈扩展的现代实现。'
        ]
      },
      {
        heading: '三、YAML 配置兼容边界与 Parser 迁移对照',
        paragraphs: [
          '尽管底层协议大幅扩张，Mihomo 生态在配置文件顶层结构上依然保持了极高的向后兼容性。原版 Clash 时代积累的 `proxies`、`proxy-groups`（如 `select`、`url-test`、`fallback`、`load-balance`）以及常规 `rules` 语法在现代客户端中几乎都可以直接读取，这大幅降低了老用户的迁移心理门槛。',
          '不过在精细化字段上，仍存在若干必须修正的语法边界。例如早期 Clash for Windows 用户高度依赖其特有的 `Parsers` YAML 预处理脚本，而这套私有钩子机制并不直接通用于其他壳端；迁移到 [Clash Verge Rev](/software/clash-verge-rev/) 时，需要将原 `Parsers` 中的增删逻辑改写为标准 `Merge` 合并文件或 `Script` JavaScript 覆写函数。同时，部分早已废弃的 `experimental` 试验字段与旧式 `fallback-filter` 语法在新内核中也已被更明确的 `sniffer` 与 `nameserver-policy` 所替代。',
          '对于本地规则文件，如果过去习惯将成千上万条规则直接内联到主配置文件中，建议借迁移之机重构为标准的 `rule-providers` 外部挂载模式。这样不仅能消除单文件冗余，还能利用现代内核对二进制 `.mrs` 规则集与动态热更新的支持，彻底告别每次改规则都要重启整套代理服务的工作方式。'
        ]
      },
      {
        heading: '四、停更软件安全风险与“第三方复活版”投毒陷阱',
        paragraphs: [
          '停更软件在安全领域有一个残酷定律：功能可以停在过去，但漏洞暴露窗口会随着时间不断扩大。旧版 Clash for Windows 捆绑的早期 Electron 与 Chromium 运行时早已存在多项公开的高危渲染进程逃逸漏洞；一旦浏览器或本地页面通过恶意网页脚本尝试与未设防的本地控制接口 `127.0.0.1:9090` 交互，若当时未设置强壮的 `secret` 鉴权，攻击者甚至能通过 CSRF 或跨域探测枚举用户当前代理配置并篡改路由规则。',
          '比旧版本身漏洞更危险的，是搜索引擎结果与国内网盘里泛滥的“Clash 复活版”“Clash for Windows 汉化最新版”或“一键绿色整合包”。由于官方仓库已彻底关闭，普通用户在搜索引擎检索名称时，极易误入高度仿冒的下载钓鱼站。这些篡改包往往在保留正常代理界面的同时，在后台植入键盘记录、浏览器 Cookie 窃密模块或将系统 DNS 劫持到恶意服务器，相关防骗常识可在[账号安全与风险防坑](/answers/account-and-risk/)进一步查阅。',
          '防范这类供应链攻击的铁律只有一条：严禁从任何第三方下载站、视频简介网盘链接或群文件获取停更软件的历史归档包。无论选择哪一款现代替代客户端，都必须追溯其活跃维护的官方 GitHub 组织主页或正规应用商店渠道，并在本地校验二进制安装包的哈希值，具体验证操作可遵循[开源发布签名与校验规范](/articles/oss-release-signature-checksum-verify/)。'
        ]
      },
      {
        heading: '五、桌面端平滑迁移路线：CVR、Clash Party 与多内核方案',
        paragraphs: [
          '完成风险认知后，桌面端用户的迁移路径非常清晰。对于 Windows、macOS 与 Linux 用户，如果想零成本沿用 Clash 配置习惯且兼顾界面美观与轻量性能，首选推荐是 [Clash Verge Rev](/software/clash-verge-rev/)。它依托 Tauri 构建，原生托管 Mihomo 内核，支持服务模式下的全系统 TUN 虚拟网卡，并且具备完善的全局覆写工作流。',
          '如果你偏好功能开箱即用、内置可视化规则编辑与 Sub-Store 订阅管理，同源基于 Mihomo 内核的 Clash Party（原 Mihomo Party）同样是极佳选择，其对核心最新特性的跟进速度通常非常迅速。而如果你的使用场景偏向高度定制化的 Xray/VLESS-Reality 协议或需要同时调度多个独立核心，也可以评估开源老牌工具 [v2rayN](/software/v2rayn/)；追求全平台统一配置体验与极低内存占用的进阶用户，则可以考虑直接迈向 sing-box 或 Hiddify。',
          '实际迁移时建议采用“先并行验证、再彻底卸载”的稳妥步骤：先从官方仓库安装新客户端并导入原有订阅链接，核对节点协议解析、测速延迟与分流规则全部正常；随后在旧版 Clash 客户端中关闭“系统代理”和“开机自启”（如曾安装旧版 TUN 服务应先点击卸载服务清理残留虚拟网卡），最后彻底移除旧软件目录，避免两个客户端同时抢占 `7890`/`7897` 本地端口引发监听冲突。完成替换后，若发现少数老旧桌面软件仍不走代理，可进一步开启现代内核的 TUN 虚拟网卡模式接管全栈流量。'
        ]
      },
      {
        heading: '六、移动端与家用网关场景的对应替代矩阵',
        paragraphs: [
          '原版 Clash 停更同样波及了移动端与软路由生态。在 Android 平台上，原有的 Clash for Android 已停止迭代，虽然民间存在衍生维护版，但从长期安全与协议跟进角度，更建议转向兼容现代内核的 Clash Meta for Android、支持全平台通用架构的 Hiddify 或极度轻巧省电的 [v2rayNG](/software/v2rayng/)，后者在按应用分流与国内支付类 App 直连保护上尤为成熟。',
          '在 iOS 与 iPadOS 生态中，虽然没有名为原版 Clash 的官方客户端，但希望沿用 Clash YAML 订阅与规则结构的用户可以直接选用 [Stash](/software/stash/)。Stash 完美兼容标准 Clash 配置文件并支持 Overrides 覆写，体验最接近桌面端；若不拘泥于 YAML 语法且追求更广泛的协议兼容与性价比，Shadowrocket 是普及度最高的选择，而进阶抓包与规则玩家则偏爱 Quantumult X 或工程级工具 Surge。',
          '对于部署在旁路由或主路由上的 OpenWrt 家庭网关用户（如使用 OpenClash、ShellCrash 插件），迁移核心动作在于进入插件内核管理界面，将已停止更新的 `Dev`/`Tun` 旧核彻底切换为 `Meta`（Mihomo）核心，同时关闭不兼容的旧版兼容选项并更新最新的 GeoData 数据库。需要注意的是，在路由器侧启用 Meta 核心并加载大量规则集时，应同步评估设备的闪存剩余空间与物理内存水位（建议至少预留 256MB 以上可用内存），防止因规则集膨胀导致网关进程崩溃并影响全屋电视盒子与局域网终端接入。'
        ]
      },
      {
        heading: '七、机场订阅兼容排错与服务商准入核验',
        paragraphs: [
          '完成替换后迁移到现代客户端，偶尔仍会遇到“订阅导入成功但节点不可用”或“无法导出 Clash 订阅”的情况。第一步应排查服务商下发的订阅格式与本地系统时钟：例如开启 TLS 或 Reality 握手时，若本地系统时间与标准网络时间误差超过 90 秒，握手校验将直接失败，具体机制可参看[TLS 证书错误与时钟偏移排查](/articles/tls-certificate-errors-and-clock-skew/)。此外，也应检查订阅转换接口是否把新协议节点过滤或回退成了不匹配的加密算法，避免因面板缓存旧模板而产生隐性断流。',
          '第二步则需回归上游服务商的通用客户端准入策略。并非所有机场都持续欢迎通用开源客户端接入：据站内台账收录的第三方报告显示，[光年梯](/service/guangnianti/)存在高严重度冲突记录，常规套餐可能限制通用 Clash 订阅并引导转向自研专用客户端；同理，定位一键傻瓜化的快狸与速界也以自研端为核心卖点。相反，明确支持标准协议订阅的极连云等品牌则能平稳对接 Mihomo 系客户端。',
          '因此，在选购任何新机场或调整现有订阅前，建议利用支持通用客户端选购专题先排查历史兼容性冲突，并在多维套餐对比中核实所选套餐的计费周期与协议说明。先用纯月付验证通用订阅链接能否在 Clash Verge Rev 或 Mihomo 中顺利拉取并握手，再决定是否长期主力使用，是避免资金与折腾时间双损耗的最优防线。',
          '除了首次迁移时的常见故障，日常使用中若发现原版 Clash 时代保留的本地 `dns` 配置导致内网 NAS 或无线打印机无法连接，也建议顺便切入 Mihomo 的 `fake-ip-filter` 白名单机制并验证本地私有网段是否已处于规则顶部直连序列。'
        ]
      }
    ],
    relatedLinks: [
      { label: 'Clash Verge Rev 桌面端实战指南', href: '/software/clash-verge-rev/' },
      { label: 'Mihomo (Clash Meta) 与 Clash Party', href: '/software/mihomo/' },
      { label: 'sing-box 新一代全平台内核指南', href: '/software/sing-box/' },
      { label: 'v2rayN 多内核桌面客户端指南', href: '/software/v2rayn/' },
      { label: '核心代理协议演进对照 (SS/Trojan/Reality/Hy2)', href: '/network/protocols/' },
      { label: 'TLS 证书错误与本地时钟偏移排查', href: '/articles/tls-certificate-errors-and-clock-skew/' },
      { label: '光年梯品牌档案与冲突报告核查', href: '/service/guangnianti/' },
      { label: '代理客户端通用选型导航', href: '/choose/client/' }
    ]
  },

  mihomo: {
    sections: [
      {
        heading: '一、Mihomo 内核独立演进与 Clash Party 图形前端定位',
        paragraphs: [
          'Mihomo（原名 Clash.Meta）是由 MetaCubeX 团队在原版 Clash 内核基础上深度重构并持续活跃维护的 Go 语言开源代理核心。与仅追求基础兼容的旧内核不同，Mihomo 在保持 Clash YAML 配置易读性的同时，全面引入了现代抗封锁协议栈、高性能二进制规则集、流量嗅探引擎与细粒度 DNS 策略，成为当前整个 Clash 兼容生态真正的算力心脏。',
          '由于 Mihomo 本身是一个无界面的命令行守护进程，普通桌面用户通常需要搭配图形前端来管理订阅与系统代理。除了广受好评的 [Clash Verge Rev](/software/clash-verge-rev/) 之外，专注于把 Mihomo 全部进阶特性可视化呈现的代表前端便是 Clash Party（原 Mihomo Party）。它同样基于跨平台桌面技术构建，但更强调对内核原生参数面板的直接暴露、覆写工具箱以及内建 Sub-Store 订阅编排能力。',
          '理解“核心与壳端分离”的定位对日常排错大有裨益：无论是规则不命中、TUN 断流还是 Hysteria2 握手异常，真正决定数据包命运的是底层 `mihomo` 进程与生效的 `config.yaml` 运行时配置；图形界面只是生成最终配置并调用 RESTful API 查看日志与切换策略组的控制面板，详细原理也可比对[原版 Clash 迁移指南](/software/clash/)中的谱系演变。'
        ]
      },
      {
        heading: '二、MRS 二进制规则集、GEOSITE 与复合路由引擎解析',
        paragraphs: [
          '在传统的代理分流配置中，维护数万条 `DOMAIN-SUFFIX` 文本规则不仅会造成配置文件动辄数兆字节，还会让客户端在每次重载配置时消耗大量 CPU 与内存去逐行构建匹配树。Mihomo 针对这一性能瓶颈推出了自研的 `.mrs`（Mihomo Rule Set）二进制规则集格式，将海量域名或 IP 前缀预先编译为高度压缩的紧凑数据结构。',
          '当 `rule-providers` 指定 `format: mrs` 时，内核可以直接将其映射加载进内存查找结构，查询复杂度仅与域名长度或 IP 掩码位数线性相关，几乎不受规则总条数膨胀的影响，其底层设计逻辑在[Mihomo Rule-Providers 深度剖析](/articles/mihomo-rule-providers-mechanism/)中有完整展开。配合官方维护的 `geosite.dat`（内置常见站点分类如 `cn`、`geolocation-!cn`、`openai`、`netflix`）与 `geoip.dat` 数据库，用户用寥寥数十行规则即可实现极高精度的全球流量分发。',
          '在构建复杂路由链时，必须留意 Mihomo 规则自上而下的匹配顺序以及非域名规则的隐式触发风险。例如 `PROCESS-NAME`（进程名匹配）仅在本机流量且非外部局域网转发时有效；而 `GEOIP` 或 `IP-CIDR` 规则如果未附加 `no-resolve` 修饰符，会迫使内核先对未知域名执行一次本地 DNS 解析以获取目标 IP，在境外域名场景下不仅白白增加数十毫秒延迟，还可能引发本地 DNS 泄露。'
        ]
      },
      {
        heading: '三、现代协议支持与 Dialer-Proxy 链式拓扑编排',
        paragraphs: [
          '作为当前协议支持最完备的开源核心之一，Mihomo 原生打通了从传统 Shadowsocks（含 `2022-blake3` 新加密标准）、VMess、Trojan 到现代 VLESS（支持 `xtls-rprx-vision` 流控与 `Reality` 无证书伪装）、Hysteria2（QUIC 拥塞与 `salamander` 混淆）、TUIC v5 乃至 WireGuard 出站的全链路能力。用户可在[核心协议技术对比](/network/protocols/)中检视各类协议对晚高峰丢包的抵抗差异。',
          '在工程级玩法中，Mihomo 最具威力的特性之一是 `dialer-proxy` 链式代理（前置代理）机制。当用户手中同时拥有“国内 BGP 中转或高速低延迟香港入口节点”以及“纯净原生住宅 IP 落地节点（例如自建 VPS 或用于解锁严格 AI 风控的冷门地区落地）”时，传统客户端只能二选一：直连落地节点丢包严重，走机场节点又可能因出口 IP 共享度高而触发风控。',
          '通过在落地节点配置中添加一行 `dialer-proxy: 香港中转组`，Mihomo 能够让数据包先经由高速稳定节点完成跨境隧道传输，再把香港节点当作跳板向最终落地服务器发起二次加密握手。这一机制与[原生 IP 与住宅 IP 边界科普](/network/native-ip/)中的风控需求高度契合，使你在无需服务器端配合修改拓扑的前提下，在客户端侧灵活拼装出兼顾高速跨境段与纯净出口 IP 的复合链路。'
        ]
      },
      {
        heading: '四、Sniffer 流量嗅探、DNS 并发分流与防泄露策略',
        paragraphs: [
          '在透明网关或部分应用内置硬编码 DNS（如 Chrome DoH 或某些客户端绕过系统解析直接向 `8.8.8.8` 发起连接）的场景下，客户端收到的往往只有一个冰冷的目标 IP 而没有任何域名上下文。若不加干预，所有域名分流规则都将直接跳过并落入兜底策略。Mihomo 内置的 `sniffer` 模块正是为了解决这一盲区而生：它会在连接建立初期读取前几个字节的明文负载，提取 HTTP 请求的 `Host` 头或 TLS `ClientHello` 握手里的 SNI 域名字段。',
          '嗅探还原出真实域名后，内核即可重新触发 `DOMAIN-SUFFIX` 与 `GEOSITE` 规则评估，将原本误判为纯 IP 直连的海外流量精准拉回代理轨道，关于握手阶段域名传递的细节可深入阅读[代理连接中的 SNI 与 DNS 解析机制](/articles/proxy-sni-and-dns-resolution/)。不过配置 `sniffer` 时必须谨慎对待 `override-destination` 与 `skip-domain` 白名单，防止某些自定义端口的私有协议或本地内网通信被误嗅探而中断。',
          '在 DNS 子系统设计上，Mihomo 区分了用于解析代理服务器域名的 `proxy-server-nameserver`、默认查询通道 `default-nameserver`、主解析列表 `nameserver` 以及基于域名策略分流的 `nameserver-policy`。工程推荐结合 `enhanced-mode: fake-ip` 与 `respect-rules: true` 配置，让需要直连的国内域名交由本地或国内加密 DoH 解析并直连，境外域名则不走本地递归而直接交由远端节点解析，兼顾极速响应与零 DNS 泄露。'
        ]
      },
      {
        heading: '五、TUN 协议栈（System / gVisor / Mixed）与内核网络调优',
        paragraphs: [
          '启用虚拟网卡后，Mihomo 允许通过 `tun.stack` 参数在 `system`、`gvisor` 与 `mixed` 三种用户态/内核态网络协议栈之间切换，这是直接影响高并发下载吞吐与 CPU 占用的关键开关。其中 `system` 栈借助操作系统内核自身的 TCP/IP 协议栈处理数据流，吞吐性能极高且延迟开销最小，但依赖系统底层接口稳定性；`gvisor` 栈则完全在用户空间用 Go 实现了一套完整的 TCP/IP 栈，对异构系统兼容性极好但高带宽下 CPU 占用略高。',
          '因此，在日常桌面环境或家用软路由上，`mixed` 模式（即 TCP 流量走高性能 `system` 栈，而并发复杂且易出路由回环的 UDP 流量走稳定隔离的 `gvisor` 栈）往往是最平衡的默认方案。此外，配合 `auto-route: true` 与 `auto-detect-interface: true`，内核能够自动接管全局默认路由并避开物理网卡出口自环。',
          '如果在高并发场景或特定宽带环境下遇到网页大图片加载缓慢、SSH 交互敲击卡顿等疑似分片丢包现象，可以在保证虚拟网卡 `mtu` 参数（通常维持 `1500` 或针对特定隧道下调至 `1400`/`9000`）合理的前提下，排查是否启用了过于激进的 UDP 并发规则，或对照[网络故障排错问答](/answers/troubleshooting/)验证是否为本地多虚拟网卡（如同时运行了企业 VPN 或 Docker 网桥）造成的路由表优先级打架。'
        ]
      },
      {
        heading: '六、Sub-Store 集成、Allow-LAN 鉴权与防泄密规范',
        paragraphs: [
          '像 Clash Party 这类现代 Mihomo 前端的一大特色，是直接将开源订阅管理工具 Sub-Store 集成到了客户端内部，支持本地对多条机场订阅执行节点重命名、正则过滤、格式互转与去重聚合。然而便利性的另一面是高敏感数据高度集中——Sub-Store 数据库与 Mihomo 运行时配置文件中包含了完整的机场订阅 Token、节点密码与 UUID。',
          '在日常运维与社区求助时，必须坚守严格的脱敏防线：绝对不要将启用云端备份或含有明文订阅链接的配置文件直接推送到公开的 GitHub 仓库或公共 Gist，哪怕设为私有仓库也应防范密钥意外暴露；向论坛发送日志截图或排查配置文件片段前，务必抹除 `proxies` 下的真实服务器域名、端口、密码以及 `secret` 字段，具体敏感字段清单可比对[客户端备份脱敏自检规范](/articles/v2rayn-backup-sensitive-fields/)中的通用原则。',
          '同时，Mihomo 默认通过 `external-controller` 监听本地 `9090` 端口提供控制面。如果出于跨设备共享目的开启了 `allow-lan: true`，且将控制器绑定到了 `0.0.0.0`，则同一局域网下的任何设备都可以调用接口查看你的实时访问记录甚至切换流量出口。稳妥做法是只绑定 `127.0.0.1` 供本机前端读取，局域网共享仅放行受密码保护的混合代理端口（`authentication`），杜绝非受控设备接入。'
        ]
      },
      {
        heading: '七、机场订阅排错与多协议选型实战匹配',
        paragraphs: [
          '面对实际采购的机场订阅，Mihomo 用户最常碰到的故障集中在“首次启动规则集拉取失败”与“自动测速频繁误判”。当一份配置引用了托管在 GitHub 上的 `rule-providers`，而用户刚装好软件尚未连上任何节点时，客户端向 GitHub 发起规则下载会因为直连被阻断而陷入超时循环，导致整个配置初始化受阻。解决之道是利用客户端内置的“使用已连接代理更新规则”选项，或先切入全局默认节点拉通规则集后再切回规则模式。',
          '在机场产品匹配度上，Mihomo 能够充分发挥那些支持多协议、全节点规范输出的品牌优势。例如台账中标称采用 BGP 三网优化及 VLESS 协议的[神行加速](/service/shenxingjiasu/)，覆盖香港、台湾、日本、新加坡、美国等 50 余节点，在 Mihomo 中配合正则分地区 `url-test` 策略组即可实现无缝的 AI 与流媒体分流；同样输出标准 Trojan 与 Shadowsocks 订阅的[极连云](/service/jilianyun/)也能以极低的规则修改成本直接导入运行。',
          '反之，若你正在评估的新服务商在[多维套餐对比](/compare/)或渠道说明中偏向绑定封闭专用客户端（例如存在通用订阅限制报告的品牌），或者你更倾向追求极致原生全平台二进制与最小内存 footprint，则可以同步评估 [sing-box](/software/sing-box/) 与 Hiddify，通过 AI 与高并发专线筛选器先确定业务诉求与协议边界，再锁定最顺手的核壳组合。对于需要跨桌面和移动端保持策略同步的进阶用户，也可以将已经验证稳定的 YAML 配置导出脱敏版本，定期比对核心版本变更日志以防语法弃用引发意外掉线。'
        ]
      }
    ],
    relatedLinks: [
      { label: 'Clash Verge Rev 桌面端实战指南', href: '/software/clash-verge-rev/' },
      { label: 'Clash 生态兼容与停更迁移指南', href: '/software/clash/' },
      { label: 'sing-box 全平台内核配置指南', href: '/software/sing-box/' },
      { label: 'Stash (Apple 生态 Clash 兼容端)', href: '/software/stash/' },
      { label: 'Mihomo Rule-Providers 机制剖析', href: '/articles/mihomo-rule-providers-mechanism/' },
      { label: '代理 SNI 与 DNS 解析机制长文', href: '/articles/proxy-sni-and-dns-resolution/' },
      { label: '原生 IP 与住宅 IP 风控边界', href: '/network/native-ip/' },
      { label: '神行加速品牌详情与套餐档案', href: '/service/shenxingjiasu/' }
    ]
  },

  shadowrocket: {
    sections: [
      {
        heading: '一、iOS Network Extension 沙盒机制与 50MB 内存红线',
        paragraphs: [
          'Shadowrocket（俗称小火箭）长期稳居 iOS 与 iPadOS 平台代理工具普及率首位，但在配置调优前必须先理解苹果移动操作系统的底层约束。与桌面端客户端拥有自由的进程调度与 GB 级内存空间不同，iOS 上所有第三方代理软件都必须依托苹果官方提供的 `Network Extension` 框架（具体为 `NEPacketTunnelProvider` 扩展）以系统级 VPN 虚拟网卡形态运行。',
          '苹果操作系统为 `NEPacketTunnelProvider` 网络扩展进程划定了一道极其严苛的硬件天花板——大约 50MB 的驻留内存上限。一旦核心扩展在解析超大规模正则表达式、缓存海量域名规则树或处理高并发 HTTPS 解密负载时突破这道内存红线，iOS 内核会毫不留情地将其 OOM 强制终止。用户在手机上的直观感受就是：通知栏右上角的 VPN 图标突然消失，几秒后又尝试自动拉起，造成周期性断网与页面加载卡死。',
          '正因为这道沙盒限制，Shadowrocket 在内核设计上极度克制而高效，采用自研轻量闭源引擎直接处理数据包调度。因此，在配置分流规则时应树立“精简高效”的工程原则：避免盲目订阅动辄包含十万条无效广告正则的臃肿全量规则库，更不要开启无差别的全域名解析记录，这样才能确保在长期后台常驻下始终稳稳压在内存安全线以内，更多跨端平台对比可查阅[客户端推荐总览](/software/)。'
        ]
      },
      {
        heading: '二、全能订阅解析矩阵与通用节点格式兼容性',
        paragraphs: [
          'Shadowrocket 在日常消费级市场拥有极高粘性的原因之一，在于其订阅解析器拥有惊人的杂食能力。绝大多数机场面板无需专门为小火箭开发私有 API，只需输出常规的 Base64 编码节点列表（包含 `ss://`、`trojan://`、`vmess://`、`vless://`、`hysteria2://`、`tuic://` 等标准 URI 方案），或者提供兼容的 Clash YAML / Surge 配置片段，Shadowrocket 都能自动解码并渲染为清晰的节点列表。',
          '当服务端在响应头中附带标准的 `Subscription-Userinfo` 字段或通过首行伪装节点注入流量提醒时，客户端能够自动解析并在订阅标题下方展示剩余流量与套餐到期日。如果导入某家机场订阅后发现列表为空或节点全灰，通常源于三个原因：一是机场面板返回了防爬虫人机验证 HTML 页面而非纯文本；二是配置中使用了老版本客户端尚未支持的新协议参数；三是本地启用了无效代理导致拉取订阅自身失败。',
          '需要注意的是，部分新兴服务商开始全面转向仅向自研客户端开放的私有混淆通道，例如快狸与速界都主打专属一键客户端体验，而[光年梯](/service/guangnianti/)在台账中存在限制通用订阅导出的第三方冲突报告。在购买机场前若打算主力使用小火箭，应先通过[支持通用客户端筛选器](/choose/client/)核对兼容性，或优先选用明确开放标准多协议订阅的[极连云](/service/jilianyun/)或神行加速等方案。'
        ]
      },
      {
        heading: '三、Config 配置文件结构、Rule-Set 与 no-resolve 关键作用',
        paragraphs: [
          '安装 Shadowrocket 后如果仅使用默认的“全局路由 → 配置”规则而从不维护本地 `.conf` 文件，往往会出现国内视频 App 偷跑机场流量或冷门海外站点误走直连的问题。小火箭的完整配置采用清晰的分区文本格式，由 `[General]`、`[Rule]`、`[Host]`、`[URL Rewrite]` 与 `[MITM]` 等段落构成，同时支持通过 `RULE-SET` 关键字按需挂载社区维护的远程流媒体、AI 服务或中国大陆直连规则清单。',
          '在排查分流慢或 DNS 卡顿故障时，`[Rule]` 区块里最常被新手忽视的参数是 `no-resolve`。在一条基于 IP 判定的规则（例如 `GEOIP,CN,DIRECT` 或 `IP-CIDR,192.168.0.0/16,DIRECT`）末尾，如果忘记追加 `,no-resolve`，客户端在遇到前面未匹配到的任何域名请求时，都会先强制在本地发起一次 DNS 查询以确定该域名是否落入该 IP 段。',
          '想象一下，每次访问一个完全需要走代理的境外新域名，手机本地却先阻塞去查一遍国内 DNS 等待结果，这不仅直接拖慢首字节响应时间（TTFB），更会造成严重的 DNS 查询信息泄露。因此，所有放置在域名规则之后、位于 `FINAL` 兜底之前的 `IP-CIDR` 与 `GEOIP` 规则（除个别确实需要先解 IP 的特殊局域网判定外），原则上都应标准附上 `no-resolve` 标记，彻底交由远端节点完成最终解析，原理解析可拓展阅读[代理连接与 DNS 解析路径](/articles/proxy-sni-and-dns-resolution/)。'
        ]
      },
      {
        heading: '四、按需连接（On Demand）、Ping 算法与切网保活调优',
        paragraphs: [
          '移动设备最考验网络工具韧性的瞬间，往往发生在走出家门从 Wi-Fi 切换至 5G 蜂窝网络、进出电梯信号短暂失联或长按锁屏数小时之后。在 Shadowrocket 的「设置 → 按需连接（On Demand）」中，开启“按需连接”并勾选“无线局域网”与“蜂窝数据”后，每当底层网络接口发生变化或系统检测到特定域名请求，iOS 会自动无缝拉起隧道重连，避免手动切回 App 点开关的繁琐操作。',
          '在节点延迟测速体验上，新手常被“测速全超时（Timeout）”误导而以为机场跑路。打开小火箭的「设置 → 测速方法」，默认的测速方式如果设为纯 `ICMP` Ping，只要机场入口或落地服务器防火墙为了防探测禁用了 ICMP 回显包，所有节点延迟都会显示刺眼的红字超时。将其调整为 `TCP` 连接测试或 `HTTP URL`（如对 `gstatic` 的 `204` 探测）后，才能真实反映 TCP/TLS 握手到远端的可用延迟。',
          '如果依然遇到某些特定公共 Wi-Fi（如机场、酒店需要弹出 Captive Portal 网页认证）因提前接管 VPN 而无法弹出认证页的问题，可在「按需连接」的规则列表中把需要直连认证的 `SSID` 加入断开例外，或者在完成认证瞬间再开启隧道连接；其余常规断流排错步骤可系统参考[网络问题排错大全](/answers/troubleshooting/)。'
        ]
      },
      {
        heading: '五、DNS 加密配置、Skip-Proxy 与局域网设备互访',
        paragraphs: [
          '为了解决家庭宽带运营商偶发 DNS 污染以及部分地区不完善的 IPv6 路由导致的网页加载白屏，在 Shadowrocket 的配置文件 `[General]` 段落与全局「设置 → DNS」中做好参数隔离至关重要。建议在国内网络环境下默认关闭无实际收益的强行 IPv6 隧道（除非确认本地宽带与机场落地均提供完整高速双栈），并在默认 DNS 服务器中配置国内加密 DoH（如阿里或腾讯公共 DoH）配合系统本地网关解析，兼顾国内软件响应速度与稳定性。',
          '当手机与局域网内的 Apple TV、HomeKit 智能家居、无线打印机或 NAS 设备在同一 Wi-Fi 下协同工作时，若配置不当，隔空投送（AirDrop）或局域网发现可能会莫名失效。此时需要检查配置中的 `skip-proxy` 字段，确保 `127.0.0.1`、`192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12`、`localhost` 以及 `*.local` 等全部保留内网网段与本地组播域名被明确排除在 HTTP 代理接管之外，深入逻辑见[代理与局域网设备访问冲突分析](/articles/lan-devices-unreachable-under-proxy/)。',
          '如果你还习惯使用小火箭自带的「代理共享」功能（开启 `allow-other` 将手机 VPN 热点共享给同局域网下的主机或平板），请务必记住 iOS 沙盒规则限制：开启共享期间，手机屏幕若长期休眠或该 App 被系统切入后台回收，热点代理转发极易中断，此功能更适合短时应急调试或测试流媒体，长期主机分流仍推荐交给桌面端 Clash Verge Rev 或网关端 Surge。'
        ]
      },
      {
        heading: '六、App Store 合规购入、账号安全隔离与 MitM 审计',
        paragraphs: [
          'Shadowrocket 是一款未在中国大陆区 App Store 上架的买断制商业软件，购买与安装过程本身就是第一道安全考场。唯一合规的获取途径是使用个人注册并绑定合法支付方式的非大陆区 Apple ID（如美区、港区账号）在官方 App Store 内一次性购入下载，并确认开发者名称与官方商店页一致。',
          '绝对不要在设备上登录陌生人发布的“免费共享已购 Apple ID”——尤其是**千万不要在系统「设置」顶部的 iCloud 账户栏登录他人账号**，仅仅打开 App Store 商店内切换都不建议使用陌生来源共享号。一旦不法分子远程开启「查找我的 iPhone」抹除或锁死设备，你的手机将沦为砖头并面临勒索风险。关于海外区账号保护与安全红线，建议必读[账号合规与风险防范手册](/answers/account-and-risk/)。',
          '同样需要高度警惕的是功能强大的 `Module`（模块）与 `MITM`（中间人解密）开关。部分网络社区流出的“去广告/会员破解脚本”要求用户在手机系统描述文件中安装并完全信任 Shadowrocket 生成的根证书，一旦将未知 JS 脚本与通配符 `hostname = *` 结合使用，脚本作者理论上即可窥探你在该域名下的明文 Cookie、账户凭据甚至金融报文。工程铁律是：仅为你亲自逐行审阅过源码的极少数工具域名开启 `MITM`，绝不信任来源不明的加密混淆模块。'
        ]
      },
      {
        heading: '七、iOS 生态客户端对比与机场流媒体/AI 实战搭配',
        paragraphs: [
          '在苹果移动终端的三强格局中，Shadowrocket、[Quantumult X](/software/quantumult-x/) 与 [Stash](/software/stash/) 各有清晰边界。如果你希望以最低的学习成本买断一款协议最全（及时跟进 Reality/Hysteria2）、兼容性最强且开箱即用的工具，Shadowrocket 几乎是毫无争议的基准答案；如果你的主力桌面端已深度定制 Clash YAML 覆写且不想维护两套规则，选择同宗的 Stash 会更加省心；而如果你热衷 HTTP 报文调试、自动化 Task 签到与精美策略图标，Quantumult X 则更能满足折腾乐趣。',
          '针对近期高频需求的流媒体解锁（如 Netflix、Disney+）与跨境 AI 访问（ChatGPT、Claude），单纯拥有小火箭还不够，必须在配置文件中为目标服务建立独立的策略分组。例如在 `[Rule]` 中将 OpenAI 与 Anthropic 相关域名定向分配至支持纯净线路的美国、日本或新加坡分组，避免与国内站点混走自动测速组导致节点频繁漂移触发账号风控，详尽的线路策略规划可参考[AI 服务专项筛选器](/choose/ai/)与流媒体解锁选型指南。',
          '在连接故障排查的最后一步，如果遇到“节点延迟正常但所有 HTTPS 网页报证书错误或无法握手”，除了排查节点本身是否到期或流量耗尽外，请顺手核查手机「设置 → 通用 → 日期与时间」是否开启了“自动设置”。只要设备时间因为手动调试游戏等原因偏差超过 90 秒，基于时间窗口验证的 TLS 1.3 与 Reality 握手就会瞬间拒绝连接，详细机理可参考[TLS 证书错误与时钟偏移专题](/articles/tls-certificate-errors-and-clock-skew/)。'
        ]
      }
    ],
    relatedLinks: [
      { label: 'Quantumult X 圈 X 精细分流指南', href: '/software/quantumult-x/' },
      { label: 'Stash (Apple 生态 Clash 兼容端)', href: '/software/stash/' },
      { label: 'Surge (iOS/macOS 专业网络调试端)', href: '/software/surge/' },
      { label: '代理 SNI 与 DNS 解析机制长文', href: '/articles/proxy-sni-and-dns-resolution/' },
      { label: 'TLS 证书错误与本地时钟偏移排查', href: '/articles/tls-certificate-errors-and-clock-skew/' },
      { label: '账号安全、合规采购与风险防坑', href: '/answers/account-and-risk/' },
      { label: 'AI 业务专用节点与线路筛选器', href: '/choose/ai/' },
      { label: '流媒体平台解锁选型与客户端指南', href: '/choose/streaming/' }
    ]
  },

  'quantumult-x': {
    sections: [
      {
        heading: '一、QX 在 iOS 生态中的独特站位与引擎架构',
        paragraphs: [
          '在苹果移动端代理工具序列中，Quantumult X（俗称圈 X，简称 QX）从来不只是一个单纯的流量转发壳，它从诞生起就定位于“精细化网络分流规则编排与 HTTP/HTTPS 实时调试平台”。如果说 [Shadowrocket](/software/shadowrocket/) 追求的是协议最全、零门槛导入与轻快稳定，那么 Quantumult X 吸引资深规则玩家与开发者群体的核心魅力，则在于高度可编程的报文改写管道、策略组可视化编排与 Task 定时调度系统。',
          '在底层运行机制上，Quantumult X 严格遵循苹果 `Network Extension` 沙盒架构，以 `NEPacketTunnelProvider` 扩展形式在后台承担数据包接管、DNS 解析劫持与 TLS 中间人解密任务。为在苹果系统划定的约 50MB 扩展进程内存红线下维持长期稳定运行，QX 在规则匹配表与日志缓冲区设计上采用了高密度内存编码，允许用户同时挂载多个远程分流清单与重写库而不轻易触发系统 OOM 强制杀进程。',
          '对于刚开始接触跨境网络工具的新手而言，QX 的配置曲线确实比常规工具陡峭一些——它并不适合“复制 Clash 链接粘贴进去直接点连接”的傻瓜式交互。但一旦理解了它的分段式配置文件逻辑，你就能在同一套配置中无缝驾驭流媒体地区分流、请求头伪装、广告资源屏蔽与接口调试，在[客户端矩阵对比](/software/)中属于典型的进阶效率型工具。'
        ]
      },
      {
        heading: '二、专属 INI 配置体系、server_remote 与订阅格式转换',
        paragraphs: [
          '新接触 Quantumult X 的用户常踩的第一个坑，是把从机场面板复制的 Clash 订阅链接直接粘贴进 QX 的节点资源里，结果提示格式错误或节点数为零。这是因为 Clash 生态使用缩进敏感的 YAML 语法，而 Quantumult X 坚持采用自研的分段式 INI 风格配置文件架构。整份主配置文件由 `[general]`、`[dns]`、`[policy]`、`[server_local]`、`[server_remote]`、`[filter_local]`、`[filter_remote]`、`[rewrite_local]`、`[rewrite_remote]`、`[task_local]` 与 `[mitm]` 等明确区块组成。',
          '向 `[server_remote]` 导入机场订阅时，服务端必须返回 QX 专属节点格式（每一行类似于 `shadowsocks=...` 或 `trojan=...` 键值对），而不是 YAML 文本或常规 Base64 URI 集合。主流面板通常支持通过 URL 末尾参数（如 `&flag=quantumultx`）输出对应格式，若服务商仅提供通用订阅或 Clash YAML，则需借助面板自带转换端点或本地/自建 Sub-Store 服务做一次无损格式映射。',
          '此外，在 `[server_remote]` 的每条订阅参数中，QX 还提供了 `tag` 标签、`update-interval` 更新周期、`opt-parser`（是否启用资源解析器脚本）以及 `img-url` 图标绑定等精细开关。善用 `tag` 命名规范，能在后续建立自动选路策略组时精确引用特定机场节点集合，实现多机场主备切换而互不串味，更多前置导入思路也可参照[客户端快速入门指南](/answers/client-setup/)。'
        ]
      },
      {
        heading: '三、Policy 策略组编排与资源解析器机制',
        paragraphs: [
          'Quantumult X 界面最富辨识度的设计，是整齐直观的策略组卡片与自定义彩色图标系统。在 `[policy]` 区块中，常用动态控制策略涵盖三种：`static`（纯手动切换，适合明确指定某地区解锁流媒体或固定 AI 出口节点）、`available`（按顺序优先使用第一个可用节点，适合主备容灾切换）以及 `url-latency-benchmark`（定期向指定测试 URL 并发测速并自动锁定最低延迟节点）。',
          '在策略组引用语法上，QX 支持通过 `server-tag-regex` 正则筛选，跨多个 `[server_remote]` 机场订阅自动聚合包含“香港”“日本”“美国”或“IEPL”关键词的节点归入对应分组。这意味着无论上游随时增减了哪些具体服务器，本地策略组都能在刷新订阅后自动重分组，将核心业务组与[IPLC 与 IEPL 专线](/network/iplc-iepl/)节点精准绑定，发挥最佳调度效率。',
          '值得一提的高级特性是 `[general]` 中的 `resource-parser`（资源解析器）。它实质上是一段在订阅拉取后运行的 JavaScript 后处理脚本，用于自动转换非标准节点格式、提取节点国旗并重命名或过滤提示信息。但由于解析器直接接管订阅原文解析，任何未经审计的第三方远程 `resource-parser` 都存在篡改目标地址或注入隐藏节点的潜在风险，务必仅采用代码公开且经过长期检验的脚本源。'
        ]
      },
      {
        heading: '四、Filter 精细化分流、User-Agent 规则与 DNS 并发避坑',
        paragraphs: [
          '在流量分发层，Quantumult X 的 `[filter_local]` 与 `[filter_remote]` 除了常规的 `host`、`host-suffix`、`host-keyword`、`ip-cidr`、`ip6-cidr` 与 `geoip` 外，最具特色的是原生支持 `user-agent`（基于应用 HTTP User-Agent 标识进行分流）。当某些手机应用与系统共用同一个 CDN 域名导致按域名一刀切失灵时，按特征 `user-agent` 精确区分客户端类型往往能收到奇效。',
          '在 `ip-cidr` 与 `geoip` 规则写法上，同样需要注意尾部修饰参数对本地 DNS 的影响：对明确用于纯 IP 判定、不希望在遇到未知域名时触发阻塞性本地 DNS 预查询的规则，应确保遵循 `no-resolve` 语义，防止未命中域名规则的境外请求在手机本地先阻塞查询一次国内 DNS。同时，在 `[dns]` 区块合理配置 `server` 与 `doh-server`，利用 `prefer-doh` 与 `excluded-routes` 兼顾国内直连解析速度与敏感域名防污染。',
          '如果在使用过程中遇到连接局域网路由器后台、NAS 共享或无线打印机不可达，多半是分流规则未放行私有内网段或拦截了 `.local` 本地域名解析。排查时应确保 `[filter_local]` 头部保留内网段直连规则，并在 `[general]` 的 `excluded-routes` 中排除冲突网段，详细模板可对照[代理环境下局域网设备不可达排查](/articles/lan-devices-unreachable-under-proxy/)与[分流规则与局域网打印机冲突](/articles/routing-rules-vs-lan-printer-conflict/)处理。'
        ]
      },
      {
        heading: '五、URL Rewrite 重写管道与 Task 自动化调度机制',
        paragraphs: [
          '让 Quantumult X 兼具调试与自动化能力的核心，在于内置的 `[rewrite_local]`/`[rewrite_remote]` 重写管道与 `[task_local]` 定时任务引擎。在 HTTP 请求或响应经过代理层时，重写规则可执行 `302`/`307` 地址重定向（如清洗分享链接中的追踪参数）、用 `reject-200` 与 `reject-img` 以极低开销拦截开屏与静态资源，并通过 `script-request-header` 或 `script-response-body` 注入轻量 JavaScript 实时修改响应 JSON。',
          '对于移动端开发人员而言，这套管道相当于随身携带的轻量化抓包改包器，无需每次打开电脑端调试工具即可复现异常接口返回码。不过需要记住：任何涉及读取或修改 HTTPS 报文正文的操作，都强依赖于 MitM 解密开启与精确的主机名白名单配置，否则只能捕获到加密密文或域名握手表层字段。',
          '至于 `[task_local]` 模块，它充当了一个轻量级 cron 定时任务调度器，支持按固定间隔、每天特定时刻甚至结合 `event-interaction` 策略面板点击触发 JS 脚本，常用于外部状态监控或轻量定时查询。但在移动设备上应节制后台任务频率，避免高频唤醒耗电或触发风控，常见连接故障排查可查阅[常见故障与排错问答](/answers/troubleshooting/)。'
        ]
      },
      {
        heading: '六、HTTPS MitM 根证书信任边界与供应链防投毒审计',
        paragraphs: [
          '在深入使用重写与脚本调试之前，必须对 `MitM`（中间人解密）建立极高的安全敬畏。开启 MitM 后，用户需将 QX 生成的自签名 CA 根证书安装至 iOS 描述文件并在「关于本机 → 证书信任设置」中手动启用完全信任；此后列在 `[mitm]` `hostname` 里的 HTTPS 流量都会被动态签发本地证书来拆解原本端到端加密的明文负载。',
          '正因如此，**绝对禁止在 `hostname` 中填写无差别通配符 `*`**，也严禁将银行、证券、支付平台、密码管理器以及 `apple.com` 等关键身份域名列入解密清单。即便部分金融应用内置了证书绑定（SSL Pinning）会直接阻断 MitM 连接，多余的解密暴露依然会人为扩大攻击面。',
          '与此同时，当从社区导入他人分享的远程重写合集（`rewrite_remote`）或懒人配置时，必须严格审查供应链安全：先用文本编辑器查看远程 JS 与配置内容，确认其中仅针对明确需要调试的域名声明 `hostname`，不存在暗中劫持请求或向外回传 `Cookie`、`Authorization` 凭据的后门。标准权限审计方法可参考[Stash 脚本权限审计规范](/articles/stash-script-permission-review/)与[Surge 模块供应链安全评估](/articles/surge-module-supply-chain-security/)。'
        ]
      },
      {
        heading: '七、新协议演进滞后应对与机场选型适配建议',
        paragraphs: [
          '尽管 Quantumult X 在规则编排与重写领域依然稳居第一梯队，但客观评估仍须指出它的协议兼容性边界：作为长期保持架构稳健的闭源商业软件，QX 对前沿激进传输协议的适配节奏往往慢于开源内核。Shadowsocks、Trojan 与传统 VMess 在 QX 上运行极其稳健；但面对近期机场推广的 `VLESS-Reality` 复杂参数组合、最新版 `Hysteria2` 或 `TUIC` 变体时，QX 可能出现支持不完整或滞后情况。',
          '因此，若计划以 QX 作为唯一移动端主力工具，购前务必要求核实两项条件：第一，服务商是否保留可用的经典协议节点；第二，面板是否支持输出 QX 专属订阅格式。从台账客观资料来看，支持 Trojan 与 Shadowsocks 的[极连云](/service/jilianyun/)适配较为直接；而主打 VLESS 的神行加速或偏重自研客户端的快狸、速界，则在导入 QX 前需先验证转换可行性或准备备用客户端。',
          '对于已经重度依赖 Hysteria2 或希望与桌面端 Clash 配置完全统一的苹果用户，也不必强求单端死磕：可以在同台设备上保留小巧的 Shadowrocket 或兼容 Clash YAML 的 [Stash](/software/stash/) 专门承接现代协议订阅，或用跨端统一的 sing-box 作为补充，先通过[客户端选购导航](/choose/client/)核实协议与平台边界再合理组合。'
        ]
      }
    ],
    relatedLinks: [
      { label: 'Shadowrocket (小火箭) 实战指南', href: '/software/shadowrocket/' },
      { label: 'Surge (iOS/macOS 专业网络调试端)', href: '/software/surge/' },
      { label: 'Stash (Apple 生态 Clash 兼容端)', href: '/software/stash/' },
      { label: 'sing-box 全平台内核配置指南', href: '/software/sing-box/' },
      { label: 'Stash 脚本权限与 MitM 安全审查', href: '/articles/stash-script-permission-review/' },
      { label: 'Surge 模块供应链安全评估长文', href: '/articles/surge-module-supply-chain-security/' },
      { label: 'IPLC 与 IEPL 专线传输架构解析', href: '/network/iplc-iepl/' },
      { label: '筛选支持通用客户端的机场候选', href: '/choose/client/' }
    ]
  }
};
