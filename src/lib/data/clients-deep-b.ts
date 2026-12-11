import type { ArticleRelatedLink, ArticleSection } from './article-types';

export const CLIENTS_DEEP_B: Record<
  string,
  {
    sections: ArticleSection[];
    relatedLinks: ArticleRelatedLink[];
  }
> = {
  surge: {
    sections: [
      {
        heading: '苹果生态双端接管架构：Network Extension 与 macOS 增强模式',
        paragraphs: [
          '在 iOS 与 iPadOS 平台上，代理客户端无法直接修改底层路由表，必须依托苹果 `Network Extension` 沙盒框架运行 `NEPacketTunnelProvider` 扩展进程。Surge 自研内核在沙盒内创建虚拟隧道接口，将离开设备的三层 IP 数据报重定向至用户态协议栈进行重组、域名嗅探与策略分流。针对系统对网络扩展进程施加的约 50MB 物理内存硬上限，Surge 通过紧凑内存池与延迟加载控制规则树开销，防止高并发下触发 `Jetsam` 强杀。',
          '在桌面端，Surge Mac 提供标准本地代理与**增强模式（Enhanced Mode）**两套接管通路。传统系统代理仅修改 HTTP 与 SOCKS5 字段，命令行及忽略系统代理的桌面软件会直接绕行；开启增强模式后，Surge 向系统提权创建 `utun` 虚拟网卡并改写默认路由，在网络层接管全机 TCP、UDP 与 ICMP 流量，两者边界可参照[浏览器与桌面应用代理机制差异](/articles/browser-vs-desktop-app-proxy-diff/)。',
          '更具工程价值的是 Surge Mac 作为局域网透明网关（Gateway）的能力。面对 Apple TV 或游戏主机等无法安装复杂分流软件的终端，只需将 Surge Mac 设为局域网静态网关或启用 DHCP 转发，所有经过虚拟网卡的异构终端数据包即可共享同一套分流策略、DNS 缓存与请求观测视图，彻底消除多设备重复维护规则的割裂感。'
        ]
      },
      {
        heading: 'INI 分段配置模型：`[General]`、`[Rule]` 与短路匹配机制',
        paragraphs: [
          '与开源客户端普遍采用 YAML 或 JSON 不同，Surge 坚持使用语义直白的 INI 分段文本架构，将全局开关、节点、策略组、规则、主机映射与模块分别隔离在 `[General]`、`[Proxy]`、`[Proxy Group]`、`[Rule]`、`[Host]` 与 `[Module]` 区块中。行级隔离使单条语法瑕疵不会导致整份配置反序列化失败，客户端可在日志中精准标注报错行号并跳过异常条目维持连通。',
          '在 `[Rule]` 区块中，Surge 遵循自上而下的**短路优先匹配原则**：每条新建会话依次比对 `DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`IP-CIDR`、`GEOIP` 与 `FINAL` 兜底策略，命中即停止遍历。对于基于 IP 的规则（如 `GEOIP,CN,DIRECT`），内核默认先向本地 DNS 解析目标 IP；为高频规则追加 `no-resolve` 参数，则可在域名阶段跳过本地 DNS 往返，直接交由远端节点解析，减少首屏阻塞。',
          '开启增强模式后，务必正确配置 `[General]` 中的 `skip-proxy` 与 `bypass-tun` 字段。前者指示系统代理豁免域名或网段，后者负责从虚拟网卡路由表中彻底剔除指定网段。若遗漏 `192.168.0.0/16`、`10.0.0.0/8` 或 `.local` 组播域名，极易引发办公打印机离线或隔空投送失灵，排查方法见[代理规则与局域网打印机冲突排查](/articles/routing-rules-vs-lan-printer-conflict/)与[代理开启后局域网设备不可达问题定位](/articles/lan-devices-unreachable-under-proxy/)。'
        ]
      },
      {
        heading: 'DNS 分流引擎：加密上游、`always-real-ip` 与防环路保护',
        paragraphs: [
          '增强模式下，Surge 集成并发 DNS 引擎与 **Fake-IP 地址池（`198.18.0.0/16`）**。应用请求域名解析且命中代理规则时，Surge 立即返回保留段虚拟 IP 让其迅速触发握手；载荷到达虚拟网卡后，内核再将虚拟 IP 还原为原始域名写入代理请求头，实现远端解析。SNI 与 DNS 协同机理可对照[代理环境下的 SNI 与 DNS 解析机理](/articles/proxy-sni-and-dns-resolution/)。',
          '并非所有业务都适配 Fake-IP。部分游戏反作弊组件、企业单点登录网关及运维工具收到 `198.18.0.0/16` 后会报路由异常。针对这类目标，应在 `[General]` 配置 `always-real-ip` 列表（建议含 `*.msftconnecttest.com`、网银及公司内网域名），强制向加密上游（如 `doh-server`）取得真实记录。',
          '多链路部署最易踩中 **DNS 解析死锁**。若配置了境外加密 DNS 却未为机场节点域名预留直连解析，隧道启动瞬间将无法解出节点 IP。务必在 `dns-server` 保留 `system` 回退并结合 `proxy-server-addresses` 放行节点网段与认证门户，规避[Captive Portal 认证门户与代理启动冲突](/articles/captive-portal-vs-proxy-startup/)。'
        ]
      },
      {
        heading: 'Snell 原生协议与多协议栈协同：订阅托管与节点调度',
        paragraphs: [
          'Surge 团队早年主导设计了专门面向自建场景的轻量代理协议 **Snell**。与功能繁杂、依赖完整 TLS 证书体系的传统传输协议不同，Snell 采用预共享密钥（PSK）认证与精简的头部混淆机制，省去了冗余的明文特征字节并支持高效的 TCP 连接复用与 UDP 转发。在后续 v4 与 v5 迭代中，Snell 进一步强化了零握手开销与抗主动探测特性，配合 Surge 客户端内建的连接池管理，在低延迟中转服务器上能够呈现出极高的单连接响应干脆度。',
          '面对商业机场，Surge 兼容 Shadowsocks、Trojan、VMess 与 WireGuard，现代版本也完善了对 **Hysteria2** 与 **TUIC** 的支持。但 Surge 对 VLESS-Reality 并未全面开放原生支持；若主力机场（例如台账记录采用 VLESS 协议的神行加速）仅分发 VLESS 节点，选购前须确认面板是否同步输出 Trojan 或 SS 订阅。',
          '在订阅自动化方面，Surge 支持**托管配置（Managed Configuration）**规范以定时刷新节点而不破坏局部设定；更灵活的工程做法是在 `[Proxy Group]` 利用 `policy-path` 挂载外部节点列表，将商业机场（如支持 Trojan 与 Shadowsocks 的[极连云](/service/jilianyun/)或主打 IPLC/IEPL 专线的大佬云）提供的节点作为纯数据源，从而守住本地分流规则的控制权。'
        ]
      },
      {
        heading: '`.sgmodule` 模块覆盖机制、HTTP Rewrite 与 MITM 安全边界',
        paragraphs: [
          'Surge 的强大可扩展性很大程度上源于 `.sgmodule` 模块机制。模块文件本质上是一份针对主配置的**增量补丁（Patch）**，允许开发者在不直接修改用户完整配置文件的前提下，动态向主配置注入新的 `[Host]`、`[Rule]`、`[URL Rewrite]`、`[Map Local]` 与 `[Script]` 条目。例如用户只需一键启用去广告或流媒体解锁检测模块，Surge 便会自动合并这些规则并在关闭开关时无损回滚，极大降低了维护长篇配置文件的耦合度。',
          '当模块涉及改写 HTTPS 请求头、替换 API 响应体或执行 JavaScript 脚本逻辑时，客户端必须开启 **MITM（中间人解密）**。其工作原理是用户在设备系统中手动安装并完全信任 Surge 生成的根证书（Root CA），随后客户端动态签发目标域名的伪造叶子证书以截获明文 HTTP 报文。这一过程在技术上打破了端到端加密验证，一旦恶意脚本或宽泛的 `hostname = *` 通配符混入生产环境，用户的登录凭证、Cookie 乃至支付会话均将暴露在脚本上下文中。',
          '因此，在工程安全审查上必须坚持“最小权限”与“白名单收敛”铁律：任何来源不明的第三方 `.sgmodule` 模块，导入前必须人工通读其 `[MITM]` 区块内的 `hostname` 列表与外部 `script-path` 链接，坚决禁止将银行、电商及个人云盘域名纳入解密范畴，同时优先选择源码完全可见、禁止混淆加密脚本的模块源。关于模块加载链路中的具体风险点与审计清单，建议精读[Surge 模块供应链安全审计指南](/articles/surge-module-supply-chain-security/)。'
        ]
      },
      {
        heading: 'Surge Ponte 异地穿透与全链路 Request Timeline 排障实战',
        paragraphs: [
          '从 Surge 5 起引入的 **Surge Ponte** 为苹果生态内部构建了一套零配置异地组网方案。只要家中有一台常驻运行的 Mac 开启 Surge Mac 增强模式并登录同一 iCloud 账号，Ponte 便会利用内置的 NAT 穿透与中继协助机制，在外出的 iPhone 或 iPad 上建立一条指向家庭内网的加密回传通道。用户无需配置复杂的动态域名解析（DDNS）或在光猫侧暴露公网端口，即可直接通过 `.ponte` 内部域名安全访问家中的 NAS 存储、Git 仓库或内网监控面板。',
          '在日常网络排障中，Surge 最令网络工程师称道的资产是极其详尽的 **Request Timeline（请求时间线）**。任意点击一条历史连接记录，界面都会清晰拆解出 `DNS Lookup`（域名解析耗时）、`TCP Handshake`（本地到代理节点握手耗时）、`TLS Handshake`（外层或内层加密协商耗时）以及 `Waiting / TTFB`（等待远端首字节返回耗时）四个连续阶段，并精确标注命中的规则条款、实际出站策略以及上下行数据包重传状况。',
          '借助这份全链路时间线，排障不再依赖玄学猜测。若观测到 `DNS` 耗时超过数百毫秒且伴随反复重试，应立即检查上游 DoH 服务器是否被限速或存在 IPv6 优先解析拖慢；若本地到机场入口的 `TCP Handshake` 波动剧烈，问题多半出自本地运营商晚高峰拥塞或[移动基站切换引发的连接中断](/articles/cellular-handover-connection-drops/)；反之若前半程极快而 `TTFB` 异常漫长，则表明机场落地出口到目标网站之间存在负载过载或限流，此时切换同机场不同地区落地节点远比更换客户端有效。'
        ]
      },
      {
        heading: '商业授权定价模型与同生态选型收敛建议',
        paragraphs: [
          '作为典型的商业闭源专业软件，Surge 的授权费用在所有代理客户端中处于最高梯队：Surge Mac 按授权设备数量（单设备、三设备、五设备）采取买断制并包含首年功能更新，后续若需获取跨年新特性需按年续订版本升级权限；而 iOS 端 Surge 5 采用应用内一次性买断或订阅解锁高级功能。对于仅需稳定连通海外学术资源与日常流媒体播放的轻度用户而言，动辄数百元人民币的授权支出在投入产出比上并不占优。',
          '在客户端横向选型决策中，若仅需导入机场订阅并保持轻量后台保活，买断价格低廉的 [Shadowrocket](/software/shadowrocket/) 或兼容开源 YAML 体系的 [Stash](/software/stash/) 足以胜任；若需跨 Windows、Linux 与 macOS 部署统一规则，免费开源的 Clash Verge Rev 与 sing-box 在协议前沿性上更具优势，可结合[客户端选型决策向导](/choose/client/)评估。',
          '反之，如果你是深度扎根苹果全家桶的软件开发者、运维工程师或网络协议研究者，频繁需要利用局域网透明网关接管测试设备、用请求时间线定位接口延迟瓶颈、或依赖脚本与 Ponte 打通家庭内网工作流，Surge 所提供的极高系统稳定性与精细可观测性便能迅速转化为每日节省的排障工时。建议先在官网下载免费试用版本充分验证现有订阅格式兼容性后，再依据实际设备数量规划授权采购。'
        ]
      }
    ],
    relatedLinks: [
      { label: 'Surge 模块供应链安全审计指南', href: '/articles/surge-module-supply-chain-security/' },
      { label: '代理规则与局域网打印机冲突排查', href: '/articles/routing-rules-vs-lan-printer-conflict/' },
      { label: '代理环境下的 SNI 与 DNS 解析机理', href: '/articles/proxy-sni-and-dns-resolution/' },
      { label: '浏览器与桌面应用代理机制差异', href: '/articles/browser-vs-desktop-app-proxy-diff/' },
      { label: 'Stash 苹果端 Clash 兼容客户端指南', href: '/software/stash/' },
      { label: 'Shadowrocket (小火箭) iOS 配置详解', href: '/software/shadowrocket/' },
      { label: '代理客户端选型向导与场景对照', href: '/choose/client/' },
      { label: '极连云机场档案与协议兼容性详情', href: '/service/jilianyun/' }
    ]
  },

  stash: {
    sections: [
      {
        heading: 'Clash 规则体系的苹果原生复刻与内存红线博弈',
        paragraphs: [
          'Stash 诞生的核心使命，是在 iOS、iPadOS、tvOS 与 macOS 生态中完整复刻开源 Clash/Mihomo 的 YAML 配置语法。与桌面端直接托管 Go 二进制内核不同，Stash 底层核心基于 Swift 与自研网络引擎重构，运行在苹果 `NEPacketTunnelProvider` 沙盒内。这一设计让原本在 Windows 或 Linux 上维护的分流配置，无需重写即可迁入 iPhone 与 iPad。',
          '苹果对 `Network Extension` 进程施加了约 **50MB 物理内存上限**，直接加载庞大正则规则或全量 `GeoIP` 库极易招致系统强杀。为此，Stash 在解析阶段对文本规则采用字典树（Trie）与紧凑哈希索引压缩，并将大型 `rule-providers` 拆分为按需加载分片，确保高并发下内存水位依然安全。',
          '在后台保活方面，Stash 接入了苹果按需连接（On Demand）与路径监视器接口。当设备从无线网走入地铁切换至蜂窝数据时，内核自动感知路径变更并回收半开套接字，缓解切网瞬间的流量卡死，详细机理见[基站切换导致连接中断的底层机制](/articles/cellular-handover-connection-drops/)。'
        ]
      },
      {
        heading: '订阅格式兼容边界：从标准 Clash 到 Mihomo 现代扩展协议',
        paragraphs: [
          '目前主流机场面板均提供 Clash YAML 订阅端点，但随着原版 Clash 核心于 2023 年底归档停更，当前机场普遍输出面向 **Mihomo (Clash Meta)** 的扩展配置（含 `VLESS`、`Hysteria2`、`TUIC` 与 `Reality` 参数）。关于原版核心归档后的迁移脉络，可对照[Clash 生态兼容与停更迁移指南](/software/clash/)与 Mihomo 内核体系。',
          'Stash 在迭代中紧跟 Mihomo 协议步伐，原生支持解析 `VLESS`（含 Vision 流控与 Reality 参数）、`Hysteria2` 与 `TUIC v5`。因此，当用户在台账记录采用 VLESS 协议的[神行加速](/service/shenxingjiasu/)或支持 Trojan/SS 专线的[极连云](/service/jilianyun/)获取标准 Clash Meta 订阅时，Stash 可直接解析全量节点。',
          '实战中仍须留意两类兼容性坑点：其一，部分老旧面板识别到 User-Agent 为 `Stash` 时可能错误下发精简旧版配置并隐藏新协议节点；其二，极少数服务商（例如档案注明主推自研傻瓜客户端的快狸，或第三方报告提及转向专用客户端而限制通用 Clash 订阅的光年梯）收窄了标准 YAML 导出，购买前须逐家核实。'
        ]
      },
      {
        heading: 'Overrides 覆写系统：不修改远程订阅实现个性化改造',
        paragraphs: [
          '长期使用商业机场的进阶用户常面临一个两难困境：机场远端订阅每隔几天就会更新节点 IP 或端口，如果直接在本地手动编辑下载后的 YAML 文件，一旦触发订阅刷新，精心调校的自定义分流规则、DNS 上游或流媒体策略组就会被远端配置无情覆盖；而若长期关闭订阅更新，又会因节点过期而彻底失联。Stash 引入的 **Overrides（覆写）** 引擎正是解决这一痛点的核心工程利器。',
          '覆写机制允许用户在本地或私有仓库中编写独立的小型 YAML 合并模板或 JavaScript 覆写函数，挂载到主订阅配置文件之上。每当 Stash 从机场服务器拉取最新的远程节点列表后，会在内存中自动按照预设顺序执行覆写管线：例如利用 `prepend` 在 `rules` 顶部优先插入公司内网直连规则、动态重写 `dns.nameserver-policy` 将国内域名锁定至阿里云或腾讯 DoH、或者通过脚本向指定策略组追加自建落地节点作为链式代理出口（`dialer-proxy`）。',
          '与桌面端 [Clash Verge Rev](/software/clash-verge-rev/) 的 Merge/Script 覆写体系一脉相承，Stash 的覆写设计极大提升了多端配置管理的一致性。工程师只需将机场订阅维持在纯净的“只读节点源”状态，把所有涉及隐私安全、开发端口直连与分流偏好的逻辑全部收敛在受版本控制的几百行覆写文件中，即便日后更换机场服务商，整套分流心血也能在五分钟内无损迁移。'
        ]
      },
      {
        heading: 'Fake-IP 地址池与 DNS 防污染解析链路',
        paragraphs: [
          '在默认的增强型接管流程下，Stash 强烈依赖 Clash 生态标志性的 `enhanced-mode: fake-ip` 模式运转。客户端在内存中划出一块 `198.18.0.0/16` 的保留 IP 段作为虚拟地址池；每当设备上任意应用发起 DNS 请求且未命中直连白名单时，Stash 立刻在微秒级内分配一个对应虚拟 IP 返回给应用，同时在内部映射表中记下该虚拟 IP 与真实域名的绑定关系。紧接着应用向该虚拟 IP 发起连接，数据包进入隧道后由客户端剥离虚拟地址，改以原始域名连同 SNI 信息一并送往远端代理节点进行真正解析。',
          '这种**“本地零真实解析、远端按需解析”**的设计一方面彻底消灭了传统本地 DNS 投毒与跨境解析往返延迟，另一方面也是节省 iOS 扩展进程内存、避免同时维护海量真实 IP 路由表的高效策略。但 Fake-IP 机制同样存在天然边界：某些底层硬件调试工具、局域网设备发现协议、以及自带硬编码 IP 检测的办公软件无法正确理解保留网段地址。',
          '因此，在任何 Stash 配置的 `dns.fake-ip-filter` 列表中，务必确保涵盖 `*.lan`、`*.local`、NTP 时间同步域名（如 `time.*.com`）、苹果推送与连接检测域名（如 `*.push.apple.com`、`captive.apple.com`）以及常见在线游戏联机域名。此外，若切换节点后遇到特定网页提示证书错乱或一直尝试连接过期缓存，可在 Stash 诊断面板执行手动清理 Fake-IP 缓存并确认 `sniff`（域名嗅探）处于启用状态。关于代理配置如何精确协同 SNI 与 DNS 解析，可参考[代理环境下的 SNI 与 DNS 解析机理](/articles/proxy-sni-and-dns-resolution/)。'
        ]
      },
      {
        heading: 'Script 脚本引擎、Tile 磁贴与 MITM 权限收敛',
        paragraphs: [
          '除了常规分流，Stash 还集成了完整的 HTTP Rewrite、JavaScript 脚本执行引擎以及桌面/移动端极具辨识度的 **Tile（信息磁贴）** 面板。磁贴功能实质上是受限周期运行的轻量脚本，用于在主界面实时展示当前机场的剩余流量、到期时间、本机外网出口归属地或流媒体解锁探测结果。在日常运维中，合理利用磁贴可以避免频繁打开浏览器登录机场后台面板，将核心链路状态收拢在单一界面内。',
          '当涉及到 HTTP 请求/响应改写与复杂脚本触发时，与 Surge 类似，Stash 同样需要开启 **MITM** 并安装受系统信任的自签名 CA 根证书。由于 iOS 的证书信任开关隐藏在系统设置深处的“关于本机 → 证书信任设置”中，许多新手在开启抓包或启用第三方脚本后常遗忘风险边界，甚至为了图省事导入包含全域名匹配（`hostname: ["*"]`）的来路不明配置文件。',
          '在网络安全审计视角下，开放全域名 MITM 等于允许任何接入脚本以明文形式截获网银密码、开发者 API Token 与个人隐私通信。请务必建立严格的配置审计习惯：每次引入社区分享的覆写或远程脚本前，逐行检查 `script` 挂载的外部 JS 地址是否可信、是否使用了无法阅读源码的混淆脚本，并将 `mitm.hostname` 严格收敛到必需的几个明确域名。系统化的风险核查清单可精读[Stash 脚本权限审查与安全边界](/articles/stash-script-permission-review/)。'
        ]
      },
      {
        heading: 'macOS 与 Apple TV（tvOS）跨端协同及规则热更新',
        paragraphs: [
          '随着苹果发布 tvOS 17 并首次向第三方开发者开放 `Network Extension` 接口，Stash 成为首批原生登陆 Apple TV 大屏端的 Clash 系客户端之一。过去客厅大屏播放流媒体往往不得不折腾复杂的软路由旁网关或共享 Mac 网络，如今用户只需在同一 Apple ID 下购买一次应用，即可通过 iCloud 同步将 iPhone 上调校成熟的 YAML 配置文件与覆写模板一键投送到 Apple TV 上运行，极大降低了客厅网络维护门槛。',
          '在 macOS 端，Stash 同样支持作为系统代理或开启虚拟网卡接管桌面流量，同时保留了直观的可视化连接监视器与规则命中测试工具。针对开发者的多环境切换场景，可在本地定义多个独立的 Profile 并结合脚本切换公司内网与家庭网络配置文件，避免不同环境间的分流规则相互污染。',
          '值得注意的是远程 `rule-providers` 规则集的更新可靠性问题。很多用户将 GitHub Raw 作为规则集源地址，但在刚开启代理或网络受限的环境中，规则集拉取经常因直连超时而停留在数月前的旧版本，造成新晋热门 AI 工具或海外新域名误走直连。建议在配置中合理设置 `interval` 更新周期（如 `86400` 秒），利用稳定节点完成首次全量拉取与本地持久化缓存，并深入理解[Mihomo 规则提供者加载与缓存机制](/articles/mihomo-rule-providers-mechanism/)以避免规则失效盲区。'
        ]
      },
      {
        heading: '高频排障实操与苹果端竞品取舍指南',
        paragraphs: [
          '在排查 Stash 连通性异常时，建议遵循“连接日志 → DNS 状态 → 覆写隔离”三步法。首先打开连接监控页面观察目标域名是否命中 `Rule` 以及走了哪个策略组；若无记录，说明请求可能被系统绕过或卡在代理生效前的[Captive Portal 门户认证冲突](/articles/captive-portal-vs-proxy-startup/)；若命中代理但下行字节为零，则需排查节点可用性或系统时间误差是否超过 90 秒。',
          '第二步应当暂时禁用第三方 Overrides 覆写与 Script 脚本，仅用纯净基础配置测试。工程实践表明，超过半数的疑难断流与局域网失联源于过时覆写规则错误劫持了认证域名或改写了 HTTP 头部。复杂故障核查亦可参考排障问答中心交叉验证。',
          '最终在苹果生态内选型时：追求极简上手、需要解析纯 V2Ray/SS 分享链接且预算有限，Shadowrocket 是高性价比入口；重度脚本调试玩家且偏好 INI 体系与深度时间线分析，[Surge](/software/surge/) 更专业；若已在桌面端深度使用 [Clash Verge Rev](/software/clash-verge-rev/)，希望苹果手机、平板与客厅电视共用同一套 YAML 规则资产，Stash 则是顺滑的闭环选择。'
        ]
      }
    ],
    relatedLinks: [
      { label: 'Stash 脚本权限审查与安全边界', href: '/articles/stash-script-permission-review/' },
      { label: 'Mihomo 规则提供者加载与缓存机制', href: '/articles/mihomo-rule-providers-mechanism/' },
      { label: 'Clash Verge Rev 桌面端配置详解', href: '/software/clash-verge-rev/' },
      { label: 'Clash 生态兼容与停更迁移指南', href: '/software/clash/' },
      { label: 'Mihomo (Clash Meta) 内核特性指南', href: '/software/mihomo/' },
      { label: 'Shadowrocket (小火箭) iOS 配置详解', href: '/software/shadowrocket/' },
      { label: '基站切换导致连接中断的底层机制', href: '/articles/cellular-handover-connection-drops/' },
      { label: '神行加速档案与 VLESS 协议支持情况', href: '/service/shenxingjiasu/' }
    ]
  },

  v2rayn: {
    sections: [
      {
        heading: '多内核调度前端：Xray-core、sing-box 与 Mihomo 协同机制',
        paragraphs: [
          '与内置单一大核的传统工具不同，v2rayN 在架构定位上是一款解耦的**开源多内核调度器与图形前端**。其自身并不直接处理 TLS 握手或数据转发，而是依据节点协议与“核心类型”设定，在后台动态生成临时 JSON 或 YAML 运行配置，并通过独立子进程拉起 `xray.exe`、`sing-box.exe` 或 `mihomo.exe` 执行实际转发。',
          '这种前端与核心解耦的架构赋予了 v2rayN 极强的协议生命力。每当上游社区发布抗封锁特性（例如 Xray-core 率先支持 `XTLS-Vision` 与 `REALITY`，或 sing-box 优化虚拟网卡兼容），用户无需等待大版本 UI 重写，直接通过内置内核更新或替换目录二进制文件即可用上最新特性。',
          '在多内核分工实践中，建议由 `Xray-core` 承载纯 VLESS/VMess/Trojan 节点与精细路由；当需要开启虚拟网卡（TUN 模式）接管全机流量，或节点包含大量 Hysteria2 与 TUIC 协议时，将核心或 TUN 承载内核切换为 `sing-box` 往往更稳定。'
        ]
      },
      {
        heading: 'VLESS-Reality 与 XTLS-Vision 核心字段工程解析',
        paragraphs: [
          'v2rayN 在开发者与自建用户群体中长期保持极高装机量，关键原因之一便是对 **VLESS-Reality** 协议栈提供了最快且最完整的表单级参数支持。传统加密代理在建立外层 TLS 隧道时，需要自建服务器拥有真实域名与合法 SSL 证书，而主动探测防火墙仍可能通过检查特定端口指纹或证书异常识别出代理特征；Reality 协议则彻底省去了服务端自有证书，通过向真实的第三方大型网站（Target/Dest）发起“借用”握手来完成身份隐匿。',
          '在配置或排查 VLESS-Reality 节点时，必须准确理解几个核心字段的工程语义：`flow` 字段应设置为 `xtls-rprx-vision` 以消除内层 TLS 套外层 TLS 产生的特征数据包长度规律；`fingerprint`（基于 uTLS 库）用于模拟真实 Chrome、Firefox 或 Safari 浏览器的 ClientHello 密码套件指纹；`publicKey` 与客户端持有的唯一 `shortId` 共同完成无证书双向密码学验证；而 `serverName`（SNI）则必须与目标伪装站点实际支持的域名严格一致。',
          '即便面对商业机场（例如站内台账显示采用 BGP 三网优化专线与 VLESS 协议的[神行加速](/service/shenxingjiasu/)，或同时支持多格式订阅的通用机场），当导入 Base64 通用订阅时，v2rayN 会自动解析 URI 中的查询参数并填入上述表单。若发现部分节点导入后无法握手，重点核查本地系统时钟与标准网络时间的误差是否超过 **90 秒**——由于 Reality 与 VMess 的动态认证高度依赖时间戳窗口，主板电池电量耗尽引发的系统时间漂移是桌面端连接失败最隐蔽的元凶之一。'
        ]
      },
      {
        heading: '系统代理（WinINET）与 TUN 虚拟网卡接管边界对比',
        paragraphs: [
          '初次在 Windows 上启动 v2rayN 时，许多用户容易困惑“为何浏览器已能顺畅打开海外网页，但终端里的 Git、Python `pip`、Node 包管理器或桌面开发工具依然报错连接超时”。根本原因在于 v2rayN 默认的“自动配置系统代理”仅仅修改了 Windows 注册表中面向 `WinINET` 接口的代理键值（通常指向本机 `127.0.0.1:10809` HTTP 或 `10808` SOCKS5 端口）。',
          '浏览器与部分遵循系统设定的办公软件会自动读取这些本地端口转发请求；然而大量跨平台命令行工具、编程语言运行时以及使用独立网络库的桌面应用（如 Discord 部分更新模块、Docker 客户端、PC 游戏联机进程）根本无视 Windows 系统代理注册表，直接尝试通过物理网卡向远端 IP 发起直连。关于这两类流量入口的技术分界，可深入参考[浏览器与桌面应用代理机制差异](/articles/browser-vs-desktop-app-proxy-diff/)。',
          '解决桌面软件绕行痛点的终极方式是开启 v2rayN 底部状态栏的 **Enable Tun（开启虚拟网卡）** 功能，并按提示以管理员权限运行（或启动提权服务）。开启 TUN 后，后端 `sing-box` 内核会在操作系统内核态注入一块虚拟网络适配器接管全部三层数据包，实现无视应用自身代理偏好的全流量透明分流。但启用 TUN 后务必确认路由器局域网段与公司 VPN 网段已被正确纳入路由绕过列表，否则极易触发内网失联与[局域网设备不可达异常](/articles/lan-devices-unreachable-under-proxy/)。'
        ]
      },
      {
        heading: '路由规则集、`geoip.dat` 与域名解析策略（`domainStrategy`）',
        paragraphs: [
          'v2rayN 强大的可控性不仅体现在协议支持上，还反映在底层的 **Routing 路由控制面板**。与 Clash 依靠单一扁平规则列表不同，Xray-core 的路由规则由 `domain`、`ip`、`port`、`network`、`protocol` 等多维条件数组联合触发，并依赖同目录下的 `geosite.dat` 与 `geoip.dat` 规则数据库文件定期更新维护国内外站点与 IP 归属。',
          '在配置基础路由策略（如“绕过大陆”）时，决定分流精准度与防 DNS 泄露的核心参数是 `domainStrategy`（域名策略），主要包含 `AsIs`、`IPIfNonMatch` 与 `IPOnDemand` 三种模式。`AsIs` 仅依据域名文本匹配规则，若域名未收录在 `geosite` 中则会直接交由默认出口，速度最快但容易导致未收录的国内冷门网站误走代理流量；而 `IPIfNonMatch` 则在域名规则未命中时先由本地/内置 DNS 解析为目标 IP，再依据 `geoip` 数据库精准判断该 IP 是否属于国内归属地。',
          '然而 `IPOnDemand` 与 `IPIfNonMatch` 如果搭配了错误的本地 DNS 顺序，同样会产生意外的污染问题：假如本地向运营商明文 DNS 请求了一个未收录的海外新域名，遭到抢答污染后返回了伪造 IP，路由引擎就可能误判并将其直连放行。因此合理的工程实践是在 v2rayN 的“DNS 设置”中配置国内外分流 DNS（国内走阿里/腾讯 DoH，海外走经过代理出站的加密 DNS），同时启用路由规则中的域名嗅探（Sniffing）以纠正仅携带 IP 的直接连接请求。'
        ]
      },
      {
        heading: '多维度测速机理与 Windows 端口占用深度排查',
        paragraphs: [
          '导入包含数十个节点的机场订阅后，用户习惯一键执行全选测速以筛选低延迟节点。v2rayN 内置了两种截然不同的测速方法：**Tcping** 与 **真连接延迟（Real Ping）**。Tcping 仅向机场服务器 IP 的指定端口发起最基础的 TCP 三次握手，只能证明中转入口链路在物理上可达，却无法反映服务器核心是否正常运转、密码是否有效以及节点到最终目标网站之间的落地带宽是否拥堵；而真连接延迟则真正通过代理隧道向设定的测试网址（如 `gstatic` 或 Cloudflare 检测端点）发起一次完整的 HTTP 请求，其数值更贴近网页首屏真实体验。',
          '但高频并发执行真连接测速有时也会带来副作用：部分机场为了防御恶意扫描或端口探测，会在防火墙层面对短时间内来自同一来源 IP 的连续多端口握手或并发测试请求实施临时限流甚至拉黑。当测速结果显示大面积 `-1` 超时而手动单独启用某个节点却能正常浏览网页时，通常并非节点全部宕机，而是触发了机场测速频控或本地同时开启了代理导致的测速嵌套。',
          '桌面端另一高频启动报错是“核心进程启动失败”或“端口 `10808` 被占用”。在 Windows 10/11 环境下，开启了 Hyper-V、WSL2 或 Docker Desktop 的开发机器，系统内部的 `winnat` 服务会动态划拨大量**保留端口范围（Excluded Port Range）**，经常恰好将 `10808` 锁死。工程师可在管理员终端运行 `netsh interface ipv4 show excludedportrange protocol=tcp` 核对端口是否落入保留区间；若是，只需在 v2rayN 参数设置中将本地监听端口修改为高位冷门端口（如 `20808`）或重启 `winnat` 服务即可根治。'
        ]
      },
      {
        heading: '配置文件敏感字段脱敏与开源包供应链防毒防线',
        paragraphs: [
          '由于 v2rayN 常以绿色压缩包运行，所有凭据与历史配置都保存在根目录 `guiConfigs` 文件夹中（包括 `guiNConfig.json` 与 `guiNDB.db`）。最容易被忽视的安全隐患在于：**配置文件与日志中往往以明文或 Base64 形式完整存放着机场订阅链接 Token、节点 `uuid`、密码与网关地址**。',
          '在论坛或工单求助排障时，切忌直接打包上传 `guiConfigs` 文件夹或整屏未打码截图。一旦包含订阅 Token 的完整 URL 泄露，任何第三方都能消耗你的套餐流量。规范脱敏方法与核查清单，务必对照[v2rayN 备份文件中的敏感字段与脱敏规范](/articles/v2rayn-backup-sensitive-fields/)。',
          '此外，搜索引擎竞价广告中充斥着伪装成“v2rayN 中文官网”的钓鱼站，安装包常被捆绑挖矿木马。下载或升级时，务必直接访问 GitHub 官方仓库 `2dust/v2rayN` Releases 页面并比对 SHA256 校验值，具体步骤见[开源客户端发布签名与校验值核验指南](/articles/oss-release-signature-checksum-verify/)。'
        ]
      },
      {
        heading: '桌面端选型收敛：v2rayN 与 Clash Verge Rev / sing-box 的边界',
        paragraphs: [
          '经过多年演进，v2rayN 已经从早期的纯 V2Ray 简易前端成长为覆盖 Windows、Linux 与 macOS 的全能调度工具。如果你的机场主推通用 Base64 订阅（例如大量提供 VLESS-Reality、Trojan 或原生 Shadowsocks 单链的服务商），或者你自身维护着自建 VPS 节点并习惯对单条节点的流控参数、uTLS 指纹与传输层伪装做精细化微调，v2rayN 在调试颗粒度与协议同步速度上依然是难以替代的首选。',
          '相反，如果你的日常工作流高度依赖机场预先编排好的复杂策略组（如香港自动测速组、日本流媒体解锁组、OpenAI 专用分组与基于 `rule-providers` 的远程热更新规则集），手动在 v2rayN 中复刻这些多层级分组的维护成本会显著高于直接导入 YAML 配置。此时，原生围绕 Mihomo 内核构建的 [Clash Verge Rev](/software/clash-verge-rev/) 或 [Mihomo Party](/software/mihomo/) 会提供更符合直觉的规则管理体验。',
          '至于需要在多台异构终端（包含桌面端与移动端）间保持完全相同的底层路由动作，或是希望彻底告别多内核切换带来的配置格式割裂感，则可以将目光投向底层全统一的 [sing-box](/software/sing-box/) 及其跨平台简化前端 [Hiddify](/software/hiddify/)。更多跨平台桌面工具与节点服务商的适配关系，可进入[客户端选型向导](/choose/client/)与[支持 VLESS 与多协议机场对比目录](/catalog/)综合比对。'
        ]
      }
    ],
    relatedLinks: [
      { label: 'v2rayN 备份文件中的敏感字段与脱敏规范', href: '/articles/v2rayn-backup-sensitive-fields/' },
      { label: '开源客户端发布签名与校验值核验指南', href: '/articles/oss-release-signature-checksum-verify/' },
      { label: '浏览器与桌面应用代理机制差异', href: '/articles/browser-vs-desktop-app-proxy-diff/' },
      { label: '代理开启后局域网设备不可达问题定位', href: '/articles/lan-devices-unreachable-under-proxy/' },
      { label: 'v2rayNG Android 移动端配置指南', href: '/software/v2rayng/' },
      { label: 'Clash Verge Rev 跨平台桌面指南', href: '/software/clash-verge-rev/' },
      { label: 'sing-box 通用代理内核与规则集实战', href: '/software/sing-box/' },
      { label: '神行加速档案与 VLESS 协议兼容性', href: '/service/shenxingjiasu/' }
    ]
  },

  v2rayng: {
    sections: [
      {
        heading: 'Android `VpnService` 虚拟网卡机制与隧道环路免疫原理',
        paragraphs: [
          '在未获取 Root 权限的普通 Android 设备上，代理软件无法修改底层 `iptables` 或 `nftables` 防火墙规则。Android 官方开放了受控的 `VpnService` 接口：首次点击连接并确认授权后，v2rayNG 通过 `VpnService.Builder` 创建 `tun0` 虚拟网卡，设置默认路由 `0.0.0.0/0` 与虚拟 DNS，将全机 IP 数据报引流至用户态进程。',
          '接管全机流量后必须避免**路由环路死锁**：既然 `0.0.0.0/0` 已把出站流量导流进 `tun0`，v2rayNG 自身向机场发起的加密隧道数据包若不加区分就会重新被自己拦截。为此，建立物理套接字时必须显式调用 `VpnService.protect(socket)`（或排除自身包名），请求内核放行该套接字直接通过 Wi-Fi 或蜂窝基站出站。',
          '这种基于用户态虚拟网卡与 `tun2socks` 协议栈的封装既保障了免 Root 运行的安全性，也会带来额外的数据拷贝开销。高带宽下载出现机身发热时，合理调优规则绕过比盲目更换协议更有效。'
        ]
      },
      {
        heading: 'AndroidLibXrayLite 内核裁剪与现代协议支持演进',
        paragraphs: [
          '早期移动端直接移植桌面端完整 Go 语言内核时，常常面临包体积臃肿、GC 垃圾回收频繁引发的内存抖动问题。现代版本的 v2rayNG 深度整合了针对移动 ARM64 架构专项优化的 `AndroidLibXrayLite` 编译核心（并在最新演进版本中引入了对 `Hysteria2`、`WireGuard` 与部分 `sing-box` 能力的支持），在剔除移动端用不到的服务端监听组件的同时，完整保留了客户端所需的 `VLESS-Reality`、`XTLS-Vision`、`VMess`、`Trojan` 与 `Shadowsocks` 协议栈。',
          '正因为底层与桌面端 `Xray-core` 保持高度同源，Android 手机用户可以直接无缝复用来自机场后台的通用 V2Ray Base64 订阅链接，或直接扫描桌面端 [v2rayN](/software/v2rayn/) 生成的节点二维码完成快速部署。当使用诸如在站内台账中明确标注提供 VLESS 协议的[神行加速](/service/shenxingjiasu/)或兼容经典 Trojan/SS 的[极连云](/service/jilianyun/)时，移动端无需经历繁琐的格式转换即可完整识别节点参数。',
          '当然，协议同源并不意味着在订阅管理体验上与 Clash 体系完全一致。由于通用 V2Ray 订阅本质上只是平铺的节点数组，缺乏标准化的多层策略组描述规范，v2rayNG 无法像 Clash 客户端那样自动生成按地区测速或按流媒体平台自动切换的策略组树，用户在面对几十个节点时仍需结合测速排序手动选定当前主力出口。'
        ]
      },
      {
        heading: '分应用代理（Per-App Proxy）的白名单与黑名单工程取舍',
        paragraphs: [
          'Android 系统赋予 `VpnService` 一项令 iOS 用户艳羡的原生精细化控制能力——**分应用代理（Per-App Proxy）**。通过调用系统接口的 `addAllowedApplication`（仅代理勾选应用，即白名单模式）或 `addDisallowedApplication`（绕过勾选应用，即黑名单模式），v2rayNG 可以在报文进入虚拟网卡之前就从进程 UID 维度完成彻底分流，绕过的应用根本不会触发本地代理隧道与加密开销。',
          '在日常实际配置中，采用白名单还是黑名单取决于使用习惯与风控敏感度。对于以国内日常使用为主、仅在工作学习时访问少数几个海外浏览器、AI 客户端与开发文档的用户，**白名单模式**最为省心省电：只勾选 Chrome、Telegram、ChatGPT 等明确需要代理的应用，国内银行 App、政务服务、网盘下载与本地视频软件完全直连，从根源上杜绝国内支付风控弹窗与套餐流量误耗。',
          '反之，如果你希望系统底层大部分海外框架都处于接管状态而选择**黑名单绕行模式**，则务必注意两处高频漏网点：第一，系统级的 `Android System WebView`、Google 服务框架以及部分第三方厂商的“系统推送服务”并不隶属于特定业务 App 的包名，配置白名单时如果遗漏，可能导致部分海外应用内置网页打不开；第二，许多国内音视频与网盘客户端在手机本地开启了高并发 P2P 缓存进程，务必将其完整勾选进绕行名单，防止国内大流量下载挤占脆弱的跨境代理隧道。'
        ]
      },
      {
        heading: 'Work Profile（工作资料）与应用双开带来的 VPN 隔离陷阱',
        paragraphs: [
          '大量国产手机品牌（如小米、华为、OPPO、vivo）内置了“应用分身/双开”功能，或者企业用户在设备上启用了基于 Android Enterprise 的 **Work Profile（工作资料空间）**。在排查移动端代理故障时，一个极高频却常被忽略的现象是：主空间浏览器明明能顺畅访问海外资源，但双开出来的社交软件或工作资料里的海外办公 App 却始终显示无网络连接。',
          '这种现象并非 v2rayNG 的规则配置失灵，而是 Android 操作系统的多用户安全隔离机制在起作用。在系统底层实现中，主空间（User 0）与工作资料空间（通常为 User 10 及以上）拥有各自独立的软件清单、独立文件系统以及**完全隔离的网络命名空间与 VPN 路由表**。运行在主空间内的 v2rayNG 通过 `VpnService` 建立的 `tun0` 隧道，默认作用域仅限当前用户空间，无法自动跨界接管工作资料内部发起的流量。',
          '应对这一隔离边界有两种标准工程方案：若你在双开或工作资料内有强烈的跨境访问需求，应当在工作资料应用抽屉内单独安装一份客户端并配置独立节点（或在分应用列表检查系统是否合并显示了工作空间包名）；若工作资料仅用于接入公司内网邮箱或合规内网系统，这种天然隔离反而是一道极佳的安全护栏，能够彻底防止工作敏感数据误入个人代理节点。关于账号权限与移动端风险边界，可参阅[账号安全与客户端合规使用指引](/answers/account-and-risk/)。'
        ]
      },
      {
        heading: '国产 ROM 后台查杀、Doze 休眠与切网断流调优',
        paragraphs: [
          '手机端代理体验最令人抓狂的莫过于“息屏放进口袋十分钟，重新点亮屏幕后状态栏钥匙图标消失，或者图标还在但网页转圈十几秒无响应”。这一顽疾的幕后推手通常是两重机制的叠加：一方面，Android 原生引入的 Doze 深度休眠机制及各家国产 ROM 魔改的“智能省电/后台冻结”策略，一旦监测到某个进程长时间仅在后台持有套接字而无前台交互，便会直接切断其后台网络权限甚至强杀 `VpnService` 服务进程。',
          '另一方面，移动场景下用户频繁在公司 Wi-Fi、电梯盲区与 4G/5G 基站之间移动，每次物理出口 IP 改变都会导致外层连接四元组瞬间失效。关于基站切换引发会话僵死的具体报文机制，可对照[基站切换导致连接中断的底层机制](/articles/cellular-handover-connection-drops/)全面排查。为此，务必进入手机“应用信息 → 耗电管理”中，将 v2rayNG 显式设为**“无限制（允许后台高耗电与自启动）”**，并在系统最近任务多任务卡片中将其锁定保护。',
          '在客户端内部参数维度，建议开启“Sniffing（流量探测/域名嗅探）”功能以准确识别未携带域名的直连请求，并合理开启“碎片（Fragment）”或检查机场连接保持参数；同时当你在户外连入需要弹出网页登录的公共免费 Wi-Fi（如机场高铁、商场酒店）时，切记先关闭 v2rayNG 完成网页认证后再启动隧道，规避[Captive Portal 门户认证与代理启动冲突](/articles/captive-portal-vs-proxy-startup/)导致的假死状态。'
        ]
      },
      {
        heading: 'MUX 多路复用误区、Local DNS 与 FakeDNS 权衡',
        paragraphs: [
          '在 v2rayNG 高级设置中，许多新手误开“MUX 多路复用”。在现代协议演进中，**对于原本就运行在流控优化协议（如 `VLESS-XTLS-Vision`）或基于 QUIC 多路复用协议（如 `Hysteria2`、`TUIC`）的节点，绝对禁止开启传统 TCP MUX**。外层再套一层多路复用会引发双层队头阻塞，单包丢包即拖垮整条复用信道。',
          'DNS 解析方面，v2rayNG 通过虚拟 DNS 网关将域名请求接管至路由引擎，配合 `geosite:cn` 实现国内外分流。若处于严苛公共 DNS 劫持网络，或开启绕过大陆后仍有海外域名解析缓慢，应检查远程与国内加密 DNS 端点，并在路由域名策略中保持推荐的 `IPIfNonMatch`。',
          '至于 `FakeDNS` 实验开关，它通过返回虚拟保留 IP 换取零本地 DNS 延迟并加速部分 UDP 游戏转发，但频繁切换 Wi-Fi 时缓存未过期易导致部分 App 短暂打不开网页。日常使用维持标准加密分流 DNS 通常更为稳健。'
        ]
      },
      {
        heading: '官方 APK 签名核验与安卓生态客户端横向比较',
        paragraphs: [
          '由于无法通过未开放服务区的预装应用商店直接检索，大量 Android 用户习惯通过网盘分享链接或第三方镜像站搜索下载 v2rayNG 安装包，这使移动端成为假冒木马与恶意广告植入的重灾区。最稳妥的获取原则是**仅从 GitHub 官方仓库 `2dust/v2rayNG` 的 Releases 页面或权威开源商店 F-Droid 下载**，切勿轻信任何标注“汉化增强版”、“内置免费节点版”或“极速去广告修改版”的第三方打包 APK。',
          '在安装覆盖升级或首次部署前，可通过终端工具或文件管理器提供的哈希检测功能比对官方发布页附带的 `.sha256` 校验码；如果在更新时系统弹出“签名冲突无法覆盖安装”，说明你设备上此前安装的版本极可能出自非官方重打包渠道，应当立即彻底卸载旧包并重新审查订阅链接安全，具体校验流程可参照[开源客户端发布签名与校验值核验指南](/articles/oss-release-signature-checksum-verify/)。',
          '在 Android 平台整体客户端选型上，v2rayNG 凭借开源纯粹、极度轻量与对 VLESS/Xray 生态的完美支撑，是通用订阅与自建用户的常青树；若你购买的机场仅提供标准 Clash YAML 策略组，希望像桌面端一样一键切换自动测速与流媒体分组，使用基于相同核心架构的 [sing-box](/software/sing-box/) 官方客户端（SFA）、[Mihomo](/software/mihomo/) 移动端适配分支或跨平台一键上手的 [Hiddify](/software/hiddify/) 会显著降低规则维护复杂度，具体可参考[客户端选型决策指南](/choose/client/)。'
        ]
      }
    ],
    relatedLinks: [
      { label: '开源客户端发布签名与校验值核验指南', href: '/articles/oss-release-signature-checksum-verify/' },
      { label: '基站切换导致连接中断的底层机制', href: '/articles/cellular-handover-connection-drops/' },
      { label: 'Captive Portal 门户认证与代理冲突', href: '/articles/captive-portal-vs-proxy-startup/' },
      { label: 'v2rayN 桌面端多内核调度详解', href: '/software/v2rayn/' },
      { label: 'sing-box 全平台通用内核实战', href: '/software/sing-box/' },
      { label: 'Hiddify 跨平台自动配置客户端', href: '/software/hiddify/' },
      { label: '代理客户端入门配置基础教程', href: '/answers/client-setup/' },
      { label: '神行加速档案与 VLESS 节点支持情况', href: '/service/shenxingjiasu/' }
    ]
  },

  'sing-box': {
    sections: [
      {
        heading: '新一代通用代理平台内核与全平台原生前端架构',
        paragraphs: [
          '由 SagerNet 团队开发的 **sing-box** 是一个从底层重新设计的**通用代理平台（Universal Proxy Platform）**。传统生态中用户需在 Windows 折腾 Xray JSON、在 macOS 维护 Clash YAML、在 iOS 适配其他规则语法，配置难以流转且边缘行为各异。',
          'sing-box 通过强类型校验的 Go 核心，将入站监听、协议嗅探、路由分发（Route）、DNS 与多出站隧道统一在单一进程模型中，并构建了跨平台原生前端——包括 Android 端 **SFA**、macOS 端 **SFM** 与 iOS/tvOS 端 **SFI**，共享完全一致的配置解析与执行逻辑。',
          '这种“一核多端”的架构消除了跨端迁移偏差，也在内存控制上极为克制。面对 iOS `Network Extension` 苛刻的内存红线，sing-box 凭借紧凑内存调度稳定承载复杂分流，并成为 [v2rayN](/software/v2rayn/) 与 [Hiddify](/software/hiddify/) 等第三方前端的首选托管内核。'
        ]
      },
      {
        heading: '严格 JSON 路由引擎：`route.rules` 与 `route.final` 匹配逻辑',
        paragraphs: [
          '在 sing-box 的配置哲学中，一切路由决策都必须表达为结构严谨、无二义性的 JSON 对象数组。流量从 `inbounds`（例如 `tun` 虚拟网卡或 `mixed` 混合代理端口）进入内核后，首先经历由规则或嗅探模块主导的上下文提取阶段：内核依据报文特征识别出目标真实域名、应用层协议类型（如 `tls`、`http`、`quic`、`bittorrent`）以及目标端口与 IP 段。',
          '随后数据包正式进入 `route.rules` 列表，严格按照从头到尾的顺序依次评估每一条匹配规则。与部分允许模糊简写的文本格式不同，sing-box 要求明确区分 `domain`（精确完整域名匹配）、`domain_suffix`（后缀匹配）、`domain_keyword`（关键字匹配）、`domain_regex`（正则匹配）以及 `ip_cidr` 与 `rule_set` 引用。任何连接只要在某一条规则中全部条件同时满足，即刻路由至对应的出站标识（`outbound`）或执行新的 `action` 动作，不再继续向下比对；若遍历完整张列表均未命中，则全部收敛落入 `route.final` 指定的默认兜底出口。',
          '在实际分流工程中，合理利用协议嗅探字段与 `ip_is_private: true` 是防止内网失联的关键第一步。把私有网段与本地组播协议置于 `route.rules` 最顶端指向 `direct` 出站，既能保障办公网盘、NAS 与局域网打印服务不受干扰，又能防止内部流量错误触发无意义的跨境 DNS 解析。对于域名匹配顺序与常见边缘碰撞案例，建议精读[sing-box 路由域名匹配深度解析](/articles/sing-box-route-domain-matching/)。'
        ]
      },
      {
        heading: '二进制规则集 `.srs` 编译机制与移动端内存优化',
        paragraphs: [
          '长期以来，移动代理端面临的一大隐形瓶颈是庞大的规则数据库占用。传统方案往往将包含数万条域名后缀与数千段 IP 掩码的 `geosite.db` 和 `geoip.db` 完整读入进程内存构造文本前缀树，不仅拖慢冷启动速度，在内存限定数十兆的 iOS 设备上更频频触发系统崩溃。',
          '为根除这一瓶颈，sing-box 自 1.8.0 起引入了 **Rule Set 与 `.srs` 二进制编译格式**。规则维护者可通过 `sing-box rule-set compile` 将冗长 JSON 离线编译为紧凑、带只读索引的 `.srs` 二进制文件；客户端按需加载体积仅数十到数百 KB 的专项规则集（如 `geosite-cn`、`geoip-cn`）。',
          '运行态下，内核不再背负全量无关规则字典，内存峰值断崖下降且查询耗时维持微秒级。每个 `rule_set` 还可独立配置 `update_interval` 与 `download_detour` 指定经由某出站拉取更新，避免规则源被屏蔽后直连永远更新失败的困局。'
        ]
      },
      {
        heading: '新版 DNS 架构：`servers` 策略、FakeIP 与防环路设计',
        paragraphs: [
          '在代理内核领域，最容易让配置初学者陷入死锁或出现间歇性断网的模块往往不是出站节点本身，而是 `dns` 与 `route` 之间的相互纠缠。sing-box 将 DNS 引擎完全作为一等公民独立建模：在 `dns.servers` 中定义多台不同链路属性的上游解析器（例如通过 `proxy` 出站查询的境外加密 DoH、强制通过 `direct` 出站查询的国内阿里/腾讯 DNS、以及仅返回虚拟段地址的 `fakeip` 服务），再由 `dns.rules` 决定不同域名究竟应当投递给哪一台上游。',
          '配置这套精细解析链时，**防环路（Anti-Loop）是绝对不可逾越的铁律**。假设你购买的商业机场服务器是以域名形式填写在出站配置中的（例如 `node1.example.com`），当 sing-box 启动并试图连接该节点时，如果 `dns.rules` 中没有为所有节点自身域名（或者直接对所有 `outbound: any` / `clash_mode` 底层连接）配置一条优先匹配并指定通过 `direct` 直连本地 DNS 解析的规则，那么“节点域名解析请求”就会被试图转发给“尚未连上的代理出口”，瞬间引发死循环卡死。',
          '因此，规范的 sing-box 配置必须确保两点：第一，为直接出站连接的本地/国内加密 DNS 服务器设定纯粹的 IP 地址上游（如 `223.5.5.5`）或指定初始引导解析器，避免解析国内 DoH 域名时再度依赖 DoH 本身；第二，在 `dns.rules` 顶部显式加入 `outbound: any` 指向直连 DNS 解析器（或在节点解析后结合 `strategy: prefer_ipv4` 控制双栈回退），关于 SNI 嗅探与加密 DNS 协同的底层细节，亦可参考[代理环境下的 SNI 与 DNS 解析机理](/articles/proxy-sni-and-dns-resolution/)。'
        ]
      },
      {
        heading: '1.8 至 1.11+ 版本 Schema 演进与老旧订阅迁移避坑',
        paragraphs: [
          '相比长期兼容旧语法的传统软件，sing-box 在迭代中表现出强烈的架构洁癖，1.8 至 1.11+ 连续大版本对核心 JSON Schema 实施了结构性清理与废弃。不核对变更日志而盲目升级内核，极易在重启时遭遇字段非法报错。',
          '典型演进包括：1.8.0 起内置 `geosite` 与 `geoip` 路由字段逐步废弃并全面转向 `rule_set`；1.11.0 之后更引入基于 `route.rules` 中 `action: sniff`、`action: resolve`、`action: hijack-dns` 的显式动作流，取代早期分散在 `inbounds` 和 `special-outbounds` 中的隐式字段。',
          '因此使用商业机场时须关注服务商面板的模板跟进速度。目前支持 sing-box 的服务商（如采用 VLESS 协议的[神行加速](/service/shenxingjiasu/)等）需及时更新输出格式；若旧订阅在新版 SFA/SFM 报错，可开启面板兼容转换或暂用自动适配的 Hiddify 过渡。'
        ]
      },
      {
        heading: 'ShadowTLS、Hysteria2 混合协议栈与 `urltest` 自动选优',
        paragraphs: [
          '协议生态的极大丰富是 sing-box 得以迅速取代众多传统工具的核心驱动力。它原生集成了几乎所有现代高抗封锁与传输优化协议：既有面向高延迟丢包网络、通过自研 Brutal 拥塞控制榨干物理带宽的 **Hysteria2** 与 **TUIC v5**，也有通过劫持真实第三方 TLS 握手来对抗主动探测的 **VLESS-Reality** 与 **ShadowTLS v3**，甚至可以直接作为高性能标准 **WireGuard** 客户端串联进多层链式代理（`detour`）架构中。',
          '在多节点商业机场调度场景下，sing-box 内建了 `selector`（手动策略组）与 `urltest`（自动测速优选组）两类虚拟出站容器。通过配置 `urltest` 的 `url` 检测端点、`interval` 轮询间隔以及关键的 **`tolerance`（容忍度，单位毫秒）** 参数，系统能够定期对一组香港或日本节点并发探测真实连接可用性。',
          '工程师在配置 `tolerance` 时切忌将其设为 `0` 或过小值：若设为 `0`，哪怕节点 A 延迟为 `52ms` 而节点 B 为 `54ms`，微小抖动就会导致活跃连接频繁在两个节点间来回切换，从而打断长连接或触发流媒体风控锁定。通常将 `tolerance` 设定在 `50ms` 到 `80ms` 之间，既能在主力节点宕机或严重拥塞时果断切往备用线路，又能在正常波动区间保持出口 IP 的长久稳定。更多关于底层协议特性与线路选型的交叉对照，可参阅[代理协议演进与底层机理](/network/protocols/)及[中转与专线线路架构区别](/network/transit/)。'
        ]
      },
      {
        heading: '调试日志追踪与跨生态客户端定位取舍',
        paragraphs: [
          '面对复杂的 JSON 路由与 DNS 嵌套，盲目修改配置往往事倍功半，最高效的排障武器是合理开启 sing-box 的分级运行日志。将配置文件顶层的 `log.level` 临时调整为 `debug` 或 `trace`，重启隧道后访问目标网站，控制台将逐行打印出每一个入站请求被嗅探出的真实域名、命中的 `dns.rules` 编号、实际投递的上游解析器、最终落入的 `route.rules` 条目以及具体转发的出站标签。只需三十秒阅读日志，便能百分之百确认问题究竟出在规则漏配、DNS 污染还是远端节点断流。',
          '当然，sing-box 原生图形端（SFA/SFM/SFI）也存在明确的使用门槛：其高度克制的极简界面并不鼓励用户在移动端频繁拖拽复杂策略组，且部分第三方机场面板对最新版 sing-box Schema 的原生支持远不如对 Clash YAML 那样普及。对于偏好图形化可视化编排、重度依赖远程覆写脚本以及精细化 HTTP 抓包改写的用户，桌面端 [Clash Verge Rev](/software/clash-verge-rev/) 与苹果端 [Stash](/software/stash/) 依然有着更高的操作效率。',
          '然而对于追求极客级统一架构、同时拥有 Windows/Linux/macOS/Android/iOS 全家桶并希望亲手掌控每一条数据报流向的开发者，或是依赖自建 VPS 搭建混合协议栈的用户而言，sing-box 无疑是当前开源代理领域工程完整度最高的基石平台。日常使用遇到常规启动或网络异常，亦可查阅[客户端排障中心](/answers/troubleshooting/)与[客户端选型决策指南](/choose/client/)进一步对照排查。'
        ]
      }
    ],
    relatedLinks: [
      { label: 'sing-box 路由域名匹配深度解析', href: '/articles/sing-box-route-domain-matching/' },
      { label: '代理环境下的 SNI 与 DNS 解析机理', href: '/articles/proxy-sni-and-dns-resolution/' },
      { label: 'Hiddify 基于 sing-box 的跨平台指南', href: '/software/hiddify/' },
      { label: 'v2rayN 桌面端多内核切换配置', href: '/software/v2rayn/' },
      { label: 'Mihomo (Clash Meta) 内核生态对比', href: '/software/mihomo/' },
      { label: '代理协议演进与底层机理科普', href: '/network/protocols/' },
      { label: '代理中转与 IPLC/IEPL 专线边界', href: '/network/transit/' },
      { label: '排障与常见问题解答总汇', href: '/answers/troubleshooting/' }
    ]
  },

  hiddify: {
    sections: [
      {
        heading: 'sing-box 内核的跨平台统一封装与交互收敛哲学',
        paragraphs: [
          '对于绝大多数非网络工程背景的普通用户而言，代理软件生态最令人望而生畏的门槛在于“跨设备割裂”：Windows 上一套界面逻辑、Android 上换一种菜单结构、到了 iPhone 或 macOS 又得从头摸索一套陌生的名词术语。**Hiddify**（早期常称为 Hiddify Next）正是为了彻底抹平这种学习成本而诞生的开源跨平台客户端。',
          '在技术栈选型上，Hiddify 采用 Flutter 框架构建了一套贯穿 Windows、macOS、Linux、Android 与 iOS 五大主流操作系统的完全统一图形界面，而在底层则通过 CGO 与 FFI 绑定直接内嵌了业界公认高性能的 **sing-box 通用代理内核**。这意味着用户在台式机上看到的开关命名、区域分流预设、测速面板与运行模式选项，在手机端几乎拥有一模一样的视觉位置与底层执行结果。',
          '更深一层的工程意义在于“配置黑盒化减负”。不同于原生 [sing-box](/software/sing-box/) 客户端要求用户自行编写严格的 JSON 路由表与 DNS 上游数组，Hiddify 将复杂的 `route.rules`、`rule_set` 二进制数据库以及防环路 DNS 逻辑全部封装进底层配置生成器中，只需用户输入一条订阅链接或点击几个高抽象度的地区选项，便能自动编译出完整的现代高性能运行配置。'
        ]
      },
      {
        heading: '多格式订阅自动识别与本地规范化编译管线',
        paragraphs: [
          '商业机场与自建工具所输出的订阅格式五花八门，新手常常因为分不清自己拿到的到底是 V2Ray Base64 链接、Clash YAML 还是 sing-box JSON 而频频导入失败。Hiddify 在客户端内部设计了一套强大的**多格式订阅解析与本地转换管线**：每当粘贴剪贴板内容或远程拉取订阅 URL 时，解析器会自动检测响应体的编码特征与数据结构，无论是单条 `vless://`、`hy2://`、`trojan://` 分享链接，还是完整的通用 Base64 节点列表、标准 Clash YAML 配置文件乃至原生 sing-box 配置，均能被无感吸纳并统一转换为本地核心可执行的结构。',
          '这一原生容错能力显著降低了跨机场切换成本。用户在同时使用提供 Trojan/SS 订阅的[极连云](/service/jilianyun/)和输出 VLESS 订阅的[神行加速](/service/shenxingjiasu/)时，无需借助存在 Token 泄露风险的第三方在线订阅转换站，全部适配均在本地沙盒内存完成。',
          '实战中也需明确边界：若机场在 YAML 中写入复杂 JS 策略或强依赖特定私有客户端（如档案注明主打专属自研傻瓜客户端的快狸，或限制通用订阅导出的服务），Hiddify 的自动转换管线可能仅提取基础节点，此时需核验机场官方说明。'
        ]
      },
      {
        heading: '区域预设（Region Preset）分流与抗封锁特性集成',
        paragraphs: [
          '为了免去用户手动寻找与维护外部规则集的繁琐工作，Hiddify 在核心配置选项中抽象出了直观的 **Region（区域预设）** 概念（例如选择 `China`、`Iran`、`Russia` 或 `Other`）。当用户选定对应区域后，客户端会自动加载并定期更新面向该地区的编译版 `.srs` 域名与 IP 规则集，自动生成“本地私有局域网与常见本土站点/IP 直连绕过、海外未命中流量统一走代理”的默认路由结构，并同步匹配对应的本土直连 DNS 与加密海外 DNS 策略。',
          '除了常规分流，Hiddify 还在图形配置面板中直接集成了若干面向极端严苛网络环境的底层增强选项，主要包括 **TLS Fragment（TLS 分片）** 与 **Warp 链式落地** 等实用特性。TLS Fragment 能够在建立外层加密连接时，将携带明文 SNI 主机名的 ClientHello 初始数据包在 TCP 层拆分为若干个极小的数据分片并引入微秒级发包间隔，从而在不改变加密强度的前提下绕过部分仅检测单包完整特征的传统深度包检测设备。',
          '而针对部分落地 IP 被海外 AI 平台或流媒体标记为高风控段的问题，Hiddify 允许开启内置扩展尝试叠加清洁出口，但**双层隧道会增加延迟**。长期重度使用 AI 与跨境业务，优先挑选提供高纯净度[原生 IP 与流媒体解锁节点](/network/native-ip/)的机场（如台账标注原生 IP 解锁的大佬云）往往更稳健。'
        ]
      },
      {
        heading: '运行模式解剖：System Proxy、VPN (TUN) 与内核服务权限',
        paragraphs: [
          '在桌面端主界面，Hiddify 提供了清晰的三档运行模式供快速切换：**仅代理（Proxy Only）**、**系统代理（System Proxy）** 以及 **VPN（即全系统 TUN 虚拟网卡模式）**。当处于“仅代理”模式时，核心仅在本机开放本地混合代理监听端口（默认为 `12334` 或常见自定义端口），完全不改动操作系统全局网络配置，极适合开发者仅在特定浏览器插件或命令行环境变量中显式调用。',
          '切换至“系统代理”后，客户端会自动修改 Windows 或 macOS 的系统全局代理配置，满足绝大部分浏览器网页浏览需求，且无需申请管理员提权，开关响应几乎瞬时完成。但正如前文探讨桌面端软件时反复印证的规律，命令行工具、虚拟化软件以及游戏启动器等往往直接无视系统代理设置；关于为何必须区分这两类入口，可进一步对照[浏览器与桌面应用代理机制差异](/articles/browser-vs-desktop-app-proxy-diff/)。',
          '因此，在遇到“网页能开但桌面软件无法联网”时，需切换至 **VPN（TUN）模式**，并通过系统提权或后台服务创建虚拟网卡。开启 TUN 后若发现内网失灵，可参考[代理规则与局域网打印机冲突排查](/articles/routing-rules-vs-lan-printer-conflict/)核查绕过网段。'
        ]
      },
      {
        heading: '延迟测试、节点自动优选与常见连通故障排查',
        paragraphs: [
          '导入机场订阅并开启连接后，Hiddify 允许用户在节点列表视图中针对各条线路执行真连接延迟测速，或启用 `Auto`（自动优选）分组交由底层 `sing-box` 的 `urltest` 机制自动挑选当前延迟最低的可用出口。如果在测速过程中发现部分或全部节点显示超时，切勿第一时间断定机场跑路，应当先核实两项基础前提：本地设备系统时间是否处于自动网络校准状态，以及客户端当前是否已启用系统代理且正在“代理下测速”导致链路自环。',
          '另一类高频反馈是“订阅里明明有几十个节点，连接后却感觉某些海外网站打不开或部分冷门 App 走了直连”。排查此类故障的核心步骤是检查“设置 → 配置选项”中的 **Region 区域预设**、**Strict Route（严格路由）** 与 **IPv6 模式**。如果在国内纯 IPv4 家庭宽带或未打通 IPv6 出口的校园网环境下将 IPv6 策略错误设为 `Prefer` 或 `Only`，浏览器就会耗费大量时间等待无响应的 AAAA 地址连接超时回退；此时将其调整为 `Disable`（禁用 IPv6）通常能立刻恢复网页秒开手感。',
          '此外，在酒店、机场或咖啡馆连接公共无线网络时，如果发现开启 Hiddify 后全机处于“连上但任何网页都加载不出”的假死状态，多半是尚未通过本地热点的浏览器认证页面便抢先拉起了加密隧道。遇到此类困境，遵循标准排查动作即可快速脱困：先关闭代理完成认证放行，待正常访问本地页面后再重新打开 VPN 开关，详细机理见[Captive Portal 门户认证与代理启动冲突](/articles/captive-portal-vs-proxy-startup/)。'
        ]
      },
      {
        heading: '开源获取防伪校验、商店下架应对与多端订阅安全',
        paragraphs: [
          '作为完全开源（GPL-3.0 协议）的跨平台热门项目，Hiddify 的官方源码与各平台构建产物统一托管在 GitHub 仓库 `hiddify/hiddify-app` 的 Releases 页面，同时提供官方 Apple App Store 与 Google Play 商店入口。但由于地区政策或审核规则变动，官方应用商店的可见性可能出现阶段性波动，这导致不少网络检索结果中涌现出大量伪造的“官方下载镜像站”或第三方网盘打包文件。',
          '下载桌面端安装程序或 Android APK 时，务必坚持最底线的供应链安全原则：**仅从 `hiddify/hiddify-app` 官方 Releases 页面获取安装包，并严格核对构建校验值（SHA256）或开发者签名**。绝不运行任何来历不明的“一键集成免费节点版”或他人转发的未知二进制包，以免遭遇剪贴板加密货币地址劫持或本地浏览器凭证窃取。完整核验步骤请参照[开源客户端发布签名与校验值核验指南](/articles/oss-release-signature-checksum-verify/)。',
          '在多设备同步与求助时也需注意脱敏。Hiddify 的二维码或剪贴板分享配置包含完整订阅 URL 与密钥，贴入公开群聊等同于泄露套餐流量，必要时应参照[账号安全与客户端合规使用指引](/answers/account-and-risk/)及时在面板重置订阅链接。'
        ]
      },
      {
        heading: '适用人群边界：零门槛统一体验 vs 高阶精细定制',
        paragraphs: [
          '没有任何一款客户端能够同时在“零配置门槛”与“极客级自定义自由度”两个极端做到绝对满分，清晰界定 Hiddify 的定位有助于避免后期反复折腾换端。对于需要同时在公司 Windows 电脑、家中 MacBook、通勤 Android 手机乃至 iPad 上使用同一款软件，且不希望耗费精力去研究 YAML 缩进语法、手写 JS 覆写脚本或调试复杂 JSON 路由树的普通用户与团队成员，Hiddify 的“开箱即用 + 跨端统一体验”具有极高的性价比。',
          '相反，一旦你的需求超出基础连网与常见区域分流，迈向了以下高阶场景——例如需要针对上百个特定 API 域名实施极其细碎的多级策略组嵌套、习惯通过本地 HTTP Rewrite 改写应用接口、依赖 Request Timeline 分析各阶段毫秒级握手瓶颈、或者需要作为软路由透明网关长期稳定承载全家流媒体设备——那么 Hiddify 高度简化的黑盒配置界面反而会成为制约你微调参数的束缚。',
          '在这些高阶场景下，桌面端可转向规则控制力更强的 [Clash Verge Rev](/software/clash-verge-rev/) 或原生 [sing-box](/software/sing-box/)；苹果端可迁移至 Stash 或 Surge；Android 轻量用户则可对照 v2rayNG 评估。尚未确定设备组合最佳方案的读者，可前往[客户端选型向导](/choose/client/)与 AI 办公网络指引做一次全面梳理。'
        ]
      }
    ],
    relatedLinks: [
      { label: 'sing-box 底层核心与规则集机制', href: '/software/sing-box/' },
      { label: '开源客户端发布签名与校验值核验指南', href: '/articles/oss-release-signature-checksum-verify/' },
      { label: '浏览器与桌面应用代理机制差异', href: '/articles/browser-vs-desktop-app-proxy-diff/' },
      { label: 'Captive Portal 门户认证与代理冲突', href: '/articles/captive-portal-vs-proxy-startup/' },
      { label: '代理规则与局域网打印机冲突排查', href: '/articles/routing-rules-vs-lan-printer-conflict/' },
      { label: '原生 IP 与流媒体/AI 解锁科普', href: '/network/native-ip/' },
      { label: 'Clash Verge Rev 跨平台桌面指南', href: '/software/clash-verge-rev/' },
      { label: 'AI 工具与海外协同办公选型建议', href: '/choose/ai/' }
    ]
  }
};
