import type { Phase1ArticleContent } from '../article-types';

export const BATCH_4_ARTICLES: Record<string, Phase1ArticleContent> = {
  'as-peering-vs-ip-transit': {
    slug: 'as-peering-vs-ip-transit',
    directAnswer:
      '互联网由数万个自治系统（AS）通过 IP Transit 付费转接与 Peering 对等互联构成：Transit 向上游购买全网 BGP 可达性，Peering 则在 IXP 或 PNI 链路互换双方及客户流量。境外落地机房的商业互联政策，直接决定节点到达目标站点的实际跳数、Anycast 命中位置与晚高峰稳定性。',
    factsTable: [
      {
        dimension: 'IP Transit（付费转接）',
        fact: '下游 ASN 向 Tier-1 或大型运营商按承诺带宽购买通往全网 BGP 路由表的转接能力，常见 95th 峰值计费。',
        basis: '廉价机房为压低 95 峰值账单，往往只采买单线低价上游或在晚高峰绕走拥塞路径。'
      },
      {
        dimension: 'Public Peering（IXP 对等）',
        fact: '机房接入 HKIX、JPNAP、SGIX、Equinix 或 DE-CIX 等交换中心，通过 Route Server 多边互换客户前缀。',
        basis: '不承担全网路由转接义务，但可使机房至 Cloudflare、Google 等内容网络缩短为 1–2 跳。'
      },
      {
        dimension: 'PNI（私有网络互联）',
        fact: '当两家 ASN 间吞吐超越公共交换端口容量时，在同机房配线架直接拉设点对点物理光纤直通核心网。',
        basis: '避开共享交换矩阵队列微突发丢包，为大流量内容分发提供最高确定性的低抖动带宽。'
      },
      {
        dimension: 'Gao-Rexford 无谷路由',
        fact: '商业 BGP 遵循「只帮付费客户转接，不将免费 Peer 路由广播给上游或其他 Peer」的商业铁律。',
        basis: '对等互联仅覆盖双方与直系客户网络，冷门海外目的地仍完全依赖高质量 Transit 兜底。'
      },
      {
        dimension: '两段式传输边界',
        fact: '境内 IPLC/IEPL 专线仅保证「境内入口到境外落地机房」的前半段，不控制「落地到目标网站」的后半段。',
        basis: '若落地机房国际 Transit 贫瘠，专线节点访问欧美冷门 API 依然可能绕路或高延迟。'
      },
      {
        dimension: 'Anycast CDN 与风控漂移',
        fact: '缺乏本地 IXP Peering 的落地 ASN 常把发往 Anycast 网络的请求引向邻国甚至跨洲边缘节点。',
        basis: '易造成地理定位漂移、流媒体区域误判以及出口特征与边缘时区不符触发的人机验证。'
      },
      {
        dimension: '公开拓扑核验手段',
        fact: '提取落地出口 IP 的 ASN 后，可借助 PeeringDB 核查 IXP 端口容量，并结合 BGP.he.net 与 MTR 验证路径。',
        basis: 'PeeringDB 的接入规模、策略开放度与上游供应商数量能客观反映机房的互联冗余度。'
      }
    ],
    sections: [
      {
        heading: 'BGP 商业关系三元组与无谷路由法则',
        paragraphs: [
          '现代互联网由超过七万个拥有独立自治系统号（ASN）的运营商、云厂商与内容网络通过 BGP-4 协议动态编织而成。在这些自治系统之间，流量调度并非只看物理距离，而是严格受制于三种商业契约：**Customer-Provider（付费转接，即 IP Transit）**、**Peer-to-Peer（对等互联，即 Peering）**，以及互联网顶层 **Tier-1 运营商** 之间执行的无结算全网对等（Settlement-Free Peering）。',
          '维系整个 BGP 生态不发生死循环与商业套利的核心规则，是工程界公认的 **Gao-Rexford 无谷路由模型（Valley-Free Routing）**。该准则规定：一个自治系统只允许通过付费下游或付费上游转发过境流量，绝不允许把从某一个免费对等伙伴（Peer）或上游（Provider）学到的路由前缀，再免费转播给另一个对等伙伴或上游。因此，Peering 仅是一条双方互惠的封闭走廊——A 网络与 B 网络在香港交换中心建立 Peering 后，仅互相交付彼此及各自直系客户的网段；一旦目的地属于无直接对等关系的第三方网络，数据包就必须走回付费采购的 [IP Transit 商业转接链路](/network/transit/)。',
          '这一机制直接打破了「只要机房接入某知名 IXP 就万事大吉」的误区。IXP 确实能高效消化 Google、Cloudflare、AWS、Microsoft 等巨头网络的流量，但全球仍有海量独立托管服务器、垂直行业 API 及科研机构并未接入公共多边交换，访问这些长尾目的地时的延迟与稳定性，完全取决于落地机房自身采购的 Transit 质量。'
        ]
      },
      {
        heading: 'IP Transit 的 95 计费法与廉价机房的压缩陷阱',
        paragraphs: [
          '理解同城落地机房之间为何体验悬殊，关键在于数据中心带宽采购的财务核心——**95th Percentile（95 峰值计费）**。上游运营商向托管机房交付全网路由转接时，通常每 5 分钟采样一次端口速率，月末剔除最高的 5%（约 36 小时）突发尖峰，按第 95 百分位的速率结算全月账单。',
          '不同等级的上游运营商单位报价差距悬殊：低价广覆盖运营商（如 Cogent、Hurricane Electric）的单位带宽成本常仅为高规格综合运营商（如 NTT、Arelion、PCCW Global）的数分之一。低价机房或廉价共用落地宿主为压低成本，往往只采购单一低价上游，甚至在夜间高峰期通过下调高价链路的 BGP `Local-Preference` 或追加 `AS-PATH Prepend`，主动把大流量推往廉价绕远路的上游，避免高质量端口突破 95 峰值阈值。',
          '这种基于财务账单而非物理最短路径的调度，直接导致了用户最痛恨的晚高峰「同区劣化」：同一节点白天直连亚太海缆仅 140 毫秒即可抵达美西，夜间一旦切入低价上游，数据包极可能绕经新加坡、印度乃至欧洲大西洋回路再折返，延迟翻倍并伴随路由器队列丢包。这也说明选型时不能仅看城市名，更需分辨背后的 [出口 IP 类型与路由等级](/network/ip-types/)。'
        ]
      },
      {
        heading: 'IXP 公共交换与 PNI 私有直连的转发差异',
        paragraphs: [
          '为削减昂贵的 Transit 支出并压低主流平台延迟，成熟机房会积极入驻区域互联枢纽。亚太与欧洲常见核心交换中心包括香港 **HKIX / Equinix HK**、东京 **JPNAP / BBIX**、新加坡 **SGIX**、美西 **Any2Exchange** 与法兰克福 **DE-CIX**。机房拉通一条二层端口接入交换矩阵并对接 **Route Server（路由服务器）** 后，即可一次性与数百个开放对等（Open Peering）的成员网络自动互换路由表。',
          '但公共 IXP 依然存在现实瓶颈。共享交换矩阵承载着海量成员流量，若某中小机房仅租用单条 10Gbps 端口接入 IXP，遇到大型软件更新或流媒体晚高峰并发时，端口极易在微突发（Microburst）下发生缓存溢出，导致吞吐剧烈抖动。此外，头部宽带 ISP 与部分巨头往往执行选择性对等（Selective/Restrictive Peering），门槛不够的小机房无法与其免费直连。',
          '当两家自治系统间的持续吞吐突破数十 Gbps 时，继续走公共交换矩阵便不再划算，双方会在同一座中立数据中心内直接铺设点对点跳线，构成 **PNI（Private Network Interconnect，私有网络互联）**。对于高频互动或 [海外流媒体专项场景](/choose/streaming/)，落地机房是否具备直通核心云网的 PNI 与充足 IXP 冗余，直接决定了首包响应与高码率缓冲的稳定性。'
        ]
      },
      {
        heading: 'BGP 选路决策树与跨洲绕路的工程根因',
        paragraphs: [
          '许多用户困惑于「海底光缆明明就在眼前，为何数据包偏要跨洲绕行」。这是因为核心路由器运行的是策略驱动的 **BGP Best Path Selection（最佳路径选择算法）**，而非实时 ping 延迟排序。路由器在多条候选路径中自上而下逐级淘汰：先比最高优先级的 **Weight** 与 **Local-Preference（本地优先级）**，高者无条件胜出；随后才比较 **AS-PATH 跳数**、Origin、**MED**、eBGP 优于 iBGP 及内部 IGP 度量。',
          '只要机房管理员把低价 Transit 上游的 `Local-Preference` 设高于优质直连链路，路由器就会完全无视长长的 AS 跳数，把出向报文灌入绕远路的管道。更复杂的是互联网普遍遵循的 **热土豆路由（Hot-Potato Routing）** 原则：每个自治系统都试图在距离起点最近的边界出口就把流量交接给下一个网络，以节约己方骨干网长途传输成本。',
          '热土豆原则叠加单边商业策略，直接造成去程与回程路线彻底错位：即便你的落地机房只用 4 跳就把请求送到海外服务器，对方服务器同样可能按自身商业偏好，选一条拥塞绕远的回程链路把响应包送回来。这类拓扑错位下的排错思路，可对照 [不对称路由下的诊断逻辑](/articles/asymmetric-routing-and-diagnostics/) 与 [长连接拥塞控制剖析](/articles/congestion-control-long-downloads/)。'
        ]
      },
      {
        heading: '专线架构的「前半段」与「后半段」边界',
        paragraphs: [
          '在服务评测与架构对比中，对「专线」最常见的误解是认为买了专线就能全程零拥塞。以站内台账记录为例，如标注支持 Trojan 与 Shadowsocks 的 [极连云产品档案](/service/jilianyun/)（采用 IEPL/IPLC 物理内网专线），其物理层保障的是从境内聚合入口机房直达境外落地宿主的跨境稳定段。然而整条访问链路严格分为两段：**前半段**负责跨过公网边界拥塞区，**后半段**则从境外落地节点执行 SNAT 后出发，全权依托该落地 ASN 自身的 IXP Peering 与国际 IP Transit 抵达最终目标网站。',
          '如果一家服务商只在前半段采购了点对点 [IPLC 与 IEPL 专线传输](/network/iplc-iepl/)，却为了压低成本在境外租用了国际互联贫瘠的廉价落地主机，那么用户测速到落地节点时虽然极其平稳，实际打开跨洲海外站点或小众 API 时依然会绕远路或丢包。反之，将前半段 [BGP 多线中转架构](/network/bgp-relay/) 或专线与拥有多线 Tier-1 Transit 及充足当地 IXP 对等的落地机房相结合，才能兼顾跨境入口的稳定与海外最后一公里的畅通。'
        ]
      },
      {
        heading: 'Anycast CDN 边缘命中与地理定位风控效应',
        paragraphs: [
          '落地机房的互联政策不仅关乎延迟，更直接牵动现代风控系统的地理判定。当前 Cloudflare、Google、OpenAI 及各大流媒体普遍采用 **BGP Anycast（任播）** 架构：全球上百个边缘节点共同广播同一个 IP 前缀，请求依照 BGP 路由距离自动落入最近的边缘中心。',
          '当香港落地机房在 HKIX 与目标云厂商保有健康对等互联，且解析端合理协同工作（详见 [代理连接中的 SNI 与域名解析](/articles/proxy-sni-and-dns-resolution/)）时，请求会就近落在香港本地边缘节点。反之，若落地 ASN 缺乏本地对等连接或路由指向邻国上游，发往 Anycast 的请求极易飘移到新加坡、日本甚至北美边缘机房。这不仅平白增加几十至上百毫秒延迟，一旦安全风控引擎发现「出口 IP 注册地」与「实际命中的边缘节点国家及请求行为特征」长期错位，触发人机验证与区域锁定拦截的概率就会显著上升。',
          '因此，在评估高敏感度的 [AI 工具与 API 工作流](/choose/ai/) 时，除考量落地本身的纯净度与 [原生 IP 地理判定边界](/network/native-ip/) 外，机房在当地核心 IXP 的对等完整度同样是衡量边缘命中一致性的硬核指标。'
        ]
      },
      {
        heading: '利用开源数据库核查机房 ASN 互联质量',
        paragraphs: [
          '不轻信缺乏证据的「全网优化」营销词令，最有效的工程习惯是动手核查公开 BGP 治理数据。拿到落地出口 IP 后，先通过 `whois` 查明其所属 **ASN 编号** 与前缀广播情况，确认该地址究竟由机房独立运营还是隶属大型云厂商资源池。',
          '随后打开 **PeeringDB** 检索该 ASN：重点看其 **Peering Policy**（Open 开放型通常接入生态活跃）与 **Public Peering Exchange Points** 列表，核对是否在落地城市接入了主流 IXP（如香港看 HKIX/Equinix、日本看 JPNAP/BBIX）以及端口带宽规格（10G 还是 100G 冗余）；接着在 **BGP.he.net** 查看其 **Upstreams / Peers 拓扑图**，确认是否具备两家以上高质量 Tier-1 上游互为容灾，避免单线上游故障连坐全网。',
          '最后利用机房公开的 **Looking Glass** 页面，从落地视角向高频目标网段发起双向 MTR 追踪，即可看清第 1–3 跳究竟交给了本地 IXP 还是低价绕路运营商，就像我们在 [直连、CN2 GIA 与 BGP 线路辨析](/network/direct-bgp-cn2/) 中强调的那样，用真实跳数剥离宣传泡沫。'
        ]
      },
      {
        heading: '面向真实业务场景的机房互联选型原则',
        paragraphs: [
          '理顺商业互联逻辑后，选型便有了清晰的优先级框架：针对跨区研发协同、高频代码拉取与实时通讯等 [远程办公与开发接入场景](/choose/work/)，应优先选择在目标区域核心 IXP 拥有充足冗余且配备多家 Tier-1 Transit 的落地体系，确保无论访问云厂商还是长尾独立站点都具备可控的低抖动基线；而针对普通异步下载与日常资料查阅，具备基础多边对等能力的均衡型机房在预算上往往更从容。',
          '归根结底，正如 [DAOYIBLOG 评测标准与核查口径](/standards/) 所坚持的原则：公开 ASN 记录展示的是机房层面的互联拓扑能力，实际终端体验仍会受单台宿主机虚拟化超售、同母鸡带宽抢占及前端跨境链路波动影响。将 PeeringDB 初筛与个人本地运营商在晚高峰连续多日的真实抽样检验结合，才是构建高可靠网络访问链路最理性的方式。'
        ]
      }
    ],
    limitations: [
      'PeeringDB 等公开记录仅体现 ASN 机构层面的交换中心接入声明与端口意愿，无法直接反映廉价共享虚拟机是否存在宿主机 CPU 抢占或带宽超售。',
      '部分服务在落地端部署了 DNS 解锁分流或二次内网转发，终端检测到的最终出口 ASN 未必就是直接承接入口加密隧道的物理机房 ASN。',
      'BGP 选路策略会随商业合约续签与海底光缆检修动态变化，单次拓扑查询结论仅代表查询当下的路由状态，不构成长期固定保证。'
    ],
    sources: [
      { label: 'PeeringDB 全球互联网交换中心与 ASN 数据库', ref: 'https://www.peeringdb.com/' },
      { label: 'Hurricane Electric BGP Toolkit (BGP.he.net)', ref: 'https://bgp.he.net/' },
      { label: 'IETF RFC 4271: Border Gateway Protocol 4 (BGP-4)', ref: 'https://www.rfc-editor.org/rfc/rfc4271' },
      { label: 'Gao & Rexford: Stable Internet Routing Without Global Coordination', ref: 'https://ieeexplore.ieee.org/document/954851' }
    ],
    relatedLinks: [
      { label: 'IP Transit 与商业转接边界', href: '/network/transit/' },
      { label: 'IPLC 与 IEPL 专线技术架构', href: '/network/iplc-iepl/' },
      { label: '直连、CN2 GIA 与 BGP 差异', href: '/network/direct-bgp-cn2/' },
      { label: 'BGP 多线中转架构解析', href: '/network/bgp-relay/' },
      { label: '出口 IP 类型与共享风控边界', href: '/network/ip-types/' },
      { label: '原生 IP 判定与地理定位漂移', href: '/network/native-ip/' },
      { label: '为什么路径不对称会影响网络诊断', href: '/articles/asymmetric-routing-and-diagnostics/' },
      { label: '长连接下载中的拥塞控制机制', href: '/articles/congestion-control-long-downloads/' },
      { label: '极连云专线台账与方案记录', href: '/service/jilianyun/' }
    ],
    authorTeam: 'DAOYIBLOG 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-11'
  },

  'how-nat-changes-connection-addresses': {
    slug: 'how-nat-changes-connection-addresses',
    directAnswer:
      '终端经代理访问公网往往叠加家庭网关 NAT、运营商 CGNAT 与境外落地出口 SNAT 三重五元组改写。每层转换都会重写源 IP 与端口，因此远端仅见末跳代理出口 IP；而各层遵循的 RFC 4787 映射及过滤规则，则直接影响 WebRTC 地址泄漏与 UDP 游戏语音穿透。',
    factsTable: [
      {
        dimension: '第一层：家庭/办公网关 NAT',
        fact: '将网卡持有的 RFC 1918 私网地址（如 `192.168.1.x`）改写为路由器 WAN 口地址与临时端口。',
        basis: 'RFC 1918 私有地址仅限局域网内有效，无法直接进入公网 BGP 路由表转发。'
      },
      {
        dimension: '第二层：运营商级 CGNAT',
        fact: '宽带与蜂窝网利用 RFC 6598 保留段 `100.64.0.0/10` 聚合多户家庭共享少数公网 IPv4。',
        basis: '大幅收紧单户可用端口配额（RFC 6888），无公网 IPv4 时阻断常规入站穿透。'
      },
      {
        dimension: '第三层：代理落地出口 SNAT',
        fact: '境外节点解封装隧道后向目标站重起会话或执行 SNAT，替换源地址为节点公网出口 IP。',
        basis: '远端目标服务器在网络层只能感知落地出口地址，隔离前端真实宽带与拓扑信息。'
      },
      {
        dimension: 'RFC 4787 映射行为 (EIM/EDM)',
        fact: 'EIM 对同一内网端口复用固定外网端口；EDM（对称型）对每个新目标分配随机新端口。',
        basis: '若中间网关或落地采用 EDM，依赖 STUN 协调的 P2P 直连打洞将几乎必然失败。'
      },
      {
        dimension: 'RFC 4787 过滤行为 (EIF/APD)',
        fact: 'EIF 允许任意外部主机向已映射端口回包；APD 仅放行曾主动发包的目标主机回包。',
        basis: '映射与过滤组合决定了游戏主机识别到的 NAT Type（Full Cone 至 Strict）。'
      },
      {
        dimension: 'WebRTC 与直连 UDP 泄漏',
        fact: '浏览器 ICE/STUN 引擎会主动探测本地私有接口、mDNS 候选与直连 UDP 映射公网 IP。',
        basis: '仅配置 HTTP 代理而未接管非代理 UDP 时，网页与 WebRTC 检测 IP 会发生分裂。'
      },
      {
        dimension: 'IPv6 双栈旁路风险',
        fact: '宽带获得独立 IPv6 后不再受 IPv4 CGNAT 挤压，但若代理仅接管 IPv4 则形成直连旁路。',
        basis: 'Happy Eyeballs（RFC 8305）机制下双栈应用优先 IPv6 直连，可能暴露真实宽带地址。'
      }
    ],
    sections: [
      {
        heading: '五元组改写全链路：从 RFC 1918 到境外落地出口',
        paragraphs: [
          '当电脑或手机在家庭 Wi-Fi 下发起网络连接时，内核协议栈首先为其绑定一组标识身份的五元组：`[协议, 源 IP, 源端口, 目的 IP, 目的端口]`。依据 **RFC 1918**，终端物理网卡持有的是 `192.168.1.105` 或 `10.0.0.12` 这类私网 IP。数据离开终端进入路由器后即遭遇第一层转换——**NAPT**：路由器将源 IP 改写为自身 WAN 口地址，并分配新的临时源端口写入状态表。',
          '对于绝大多数未申请独立公网 IPv4 的宽带与全部移动网络，路由器 WAN 口拿到的仍是依据 **RFC 6598** 划定的共享网段 `100.64.0.0/10`。数据包抵达运营商汇聚网关（BRAS/CGNAT）时触发第二层改写——**CGNAT**，成百上千户家庭被聚合映射至运营商地址池中的少量公网 IPv4 上。正因如此，家庭路由器里常见的 **UPnP**、**NAT-PMP** 或 **PCP（RFC 6887）** 端口映射在 CGNAT 下往往彻底失灵：家庭路由只能成功映射出 `100.64.x.x` 这段内网中间地址，外网主机依然完全无法从公网反连入户。',
          '开启代理客户端后，业务流量在本地被封入前往代理节点的加密隧道。前两层 NAT 仅能看见「终端与代理入口」之间的密文连接；直到数据包到达境外落地机房完成解封装，由落地服务器内核向目标网站发起独立出站请求并执行 **SNAT**，最终写入远端网站日志里的源地址，才是那台落地节点的公网出口 IP。关于该出口地址的机房归属属性与信誉划分，可参阅 [出口 IP 类型分类解析](/network/ip-types/)。'
        ]
      },
      {
        heading: '运营商 CGNAT 端口配额瓶颈与长连接隐性故障',
        paragraphs: [
          '多层 NAT 的影响绝不只是改变日志里的 IP 字符串，第二层运营商 CGNAT 更带来了隐蔽的资源天花板。单个公网 IPv4 理论仅有 65,535 个可用端口，遵循 **RFC 6888** 的运营商网关在聚合数十上百户时，普遍采用 **端口块分配（Port Block Allocation, PBA）** 机制给每户强制划定连续或离散端口配额，实际同时可用的活跃映射常被压缩至数百至两千个。',
          '日常单标签网页浏览通常不易触顶，但当用户同时开启多线程下载器、运行高频并发测试的代理测速，或者混用大量基于 QUIC 的应用时，每条并发流及处于 `TIME_WAIT` 回收期的半关闭连接都在持续占用外部端口配额。一旦局部并发撞穿上限，CGNAT 网关便开始静默丢弃新建握手报文，表现为浏览器并发加载资源出现偶发 `ERR_CONNECTION_TIMED_OUT`、网页图片半截卡死，静待几十秒端口块回收老化后又突然自行恢复的间歇性故障。'
        ]
      },
      {
        heading: 'RFC 4787 深度拆解：为什么代理出口常退化为 Strict NAT',
        paragraphs: [
          '对于联机游戏（如 Switch、PlayStation、Steam P2P）和实时音视频而言，决定 **STUN（RFC 5389）** 直连打洞成败的并非公网 IP 本身，而是 **RFC 4787** 规范的 **映射行为（Mapping）** 与 **过滤行为（Filtering）**。若 NAT 执行 **EIM（端点无关映射）**，内网同一端口无论向哪个外部目标发包都固定映射为同一个外网端口，第三方协调者只需交换外网地址即可打洞成功；反之若执行 **EDM（对称型映射）**，向不同目标发包会随机切换全新外网端口，STUN 探测出的地址瞬间作废。',
          '过滤行为中，**EIF（端点无关过滤）** 配合 EIM 即构成宽容的 **Full Cone（全锥型 NAT / NAT Type A）**；而 **APD（地址与端口相关过滤）** 配合 EDM 则是严格的 **Symmetric（对称型 NAT / Type D / Strict）**。由于绝大多数商业代理落地节点的 Linux 防火墙常采用带随机端口参数的 `iptables MASQUERADE --random-fully`，或干脆对非对称高端口 UDP 回包实行严格白名单限制，经过三层叠加后的游戏联机检测几乎都会降级为 Strict，迫使流量退回高延迟的 **TURN（RFC 8656）** 官方中继服务器勉强转发或掉线。'
        ]
      },
      {
        heading: 'WebRTC ICE 候选枚举：网页与本地 IP 的地址分裂现象',
        paragraphs: [
          '排障中常见这样一种困惑：访问常规 IP 查询页面明明显示位于香港或日本，打开特定视频会议或隐私检测网站却直接暴露了本地真实宽带公网 IP 甚至内网地址。这种「地址分裂」源于 **WebRTC** 内置的 **ICE（交互式连通性建立）** 探测引擎。',
          '为寻找低延迟直连路径，WebRTC 会绕开常规 HTTP 请求栈直接收集三类候选地址：**Host Candidate**（本地接口地址或浏览器生成的随机 `.local` mDNS 别名）、**Server Reflexive Candidate（srflx）**（通过向公共 STUN 服务器发裸 UDP 探测包获取公网映射 IP）以及 **Relay Candidate**。如果用户仅开启了系统的 HTTP 代理，浏览器在处理网页 TCP 时走代理出口，发起 UDP STUN 探测时却可能直接经由默认物理网卡出站，导致本地宽带公网 IP 暴露无遗。想要诊断并彻底封堵非代理 UDP 旁路，一方面可在 Chromium 内核浏览器调试页 `chrome://webrtc-internals` 中核对实际胜出的 Candidate Pair 究竟是 `srflx` 还是 `relay`，并将隐私策略收紧为 `disable_non_proxied_udp`；另一方面，更治本的方案是在客户端采用接管三层原始数据包的模式，详见 [Clash Verge Rev 客户端配置体系](/software/clash-verge-rev/) 与 [sing-box 路由与协议栈设计](/software/sing-box/)。'
        ]
      },
      {
        heading: 'IPv6 双栈旁路：摆脱 CGNAT 却绕开了代理保护',
        paragraphs: [
          '随着宽带全面下发原生 IPv6 `/64` 公网前缀，终端摆脱了 IPv4 CGNAT 限制，却在代理环境下催生了隐蔽的地址逃逸。现代系统普遍遵循 **Happy Eyeballs（RFC 8305）** 算法，面对同时解析出 `A` 与 `AAAA` 记录的域名时，会优先或并发发起 IPv6 连接竞赛。',
          '一旦客户端仅拦截 IPv4 流量，或所使用的落地节点未配置 IPv6 出口支持致使规则直接放行 `AAAA` 请求，海量应用流量便会绕过代理隧道，直接通过本地运营商分配的公网 IPv6 地址明晃晃出站。这种双栈旁路在 [账号风控与环境隔离场景](/answers/account-and-risk/) 中尤为致命：同一会话在目标站同时呈现出「境外机房 IPv4」与「境内家宽 IPv6」，极易引发风控告警。因此核对 [Mihomo 核心网络栈选项](/software/mihomo/) 中的 `ipv6` 开关与 `AAAA` 过滤策略至关重要。'
        ]
      },
      {
        heading: '多跳 NAT 叠加下的 UDP 会话老化与「静默假死」',
        paragraphs: [
          '多跳 NAT 串联还引出了无状态协议的时间陷阱——**UDP 会话映射表老化（Conntrack Aging）**。TCP 拥有显式的 `SYN/FIN/RST` 控制位，网关愿意为稳态连接保留数分钟至数小时状态表；而 UDP 缺乏结束标识，各级 NAT 为防止端口池耗尽只能采用激进的空闲计时器。不仅运营商移动核心网及部分城域网 CGNAT 的空闲 UDP 回收阈值常仅 **30 至 60 秒**（深入分析参见 [移动网络切换基站时的连接中断机制](/articles/cellular-handover-connection-drops/)），许多硬件孱弱的老旧家用光猫或入门级路由器的 `nf_conntrack_max` 状态表容量也仅有数千条，在并发测速与多终端共享下，第一层家庭网关甚至可能先于运营商 CGNAT 发生连接表溢出。',
          '整条串联链路的存活周期受限于最严苛的那一层网关（木桶短板效应）。只要屏幕关闭或软件静默几十秒且未发送足够紧凑的 Keepalive 心跳，运营商 CGNAT 便会抹除端口映射；因此，将性能老旧的光猫改为纯桥接模式、交由大内存主路由器拨号，是稳固第一层 NAT 状态表的重要工程基础。而在外层，一旦唤醒屏幕再次发包，CGNAT 重新随机分配源端口发向代理入口，导致服务端回包发往作废的老端口而被网关丢弃，体现为连接图标在线却全面断流。关于协议层如何应对路径重映射，可参考 [QUIC 与 TCP 在网络切换时的表现差异](/articles/quic-vs-tcp-network-handover/)。'
        ]
      },
      {
        heading: '代理协议与入站模式对 NAT 映射及 UDP 透传的影响',
        paragraphs: [
          '不仅外部网关决定地址形态，客户端工作模式与具体 [代理传输协议架构](/network/protocols/) 同样在改写规则链的末梢发力。传统 HTTP 代理根本不支持原生 UDP 透传；经典的 `SOCKS5 UDP ASSOCIATE` 要求客户端先建立 TCP 控制通道再协商临时 UDP 中继端口，许多轻量应用并不完整支持该握手；而在 Shadowsocks UDP Relay、WireGuard 与 Hysteria2 等协议中，能否做到 EIM 级别的全锥型友好行为，直接取决于代理内核与落地服务端的实现是否维持稳定的五元组会话绑定（如 Clash/Mihomo 的 `udp: true` 与 NAT-aware 会话复用表）。',
          '同时在接管层面，传统系统代理高度依赖应用读取环境变量，命令行与后台服务常绕过代理直接经物理网卡本地 NAT 出站；相反，启用 **TUN 虚拟网卡模式** 则在三层路由表把非排除流量统一收敛入内核，大幅压低家庭网关与 CGNAT 的映射端口消耗并封堵应用层 UDP 漏泄。但三层接管也要求精确排除 `192.168.0.0/16` 私网段与 `.local` 发现报文，具体定位修复可参考 [分流规则与局域网打印设备冲突剖析](/articles/routing-rules-vs-lan-printer-conflict/) 与 [代理开启后局域网设备不可见排查](/articles/lan-devices-unreachable-under-proxy/)。'
        ]
      },
      {
        heading: '源地址掩盖的边界：为何隐藏了 IP 仍难免疫风控',
        paragraphs: [
          '最后必须澄清一个普遍误区：多层 NAT 隐藏了网络层真实源 IP，绝不等于实现了完整匿名或风控豁免。在现代 Web 生态中，目标站点验证身份的维度涵盖 TLS 握手 JA3/JA4 指纹、HTTP/2 帧特征、浏览器 Canvas/WebGL 渲染指纹、系统时区语言与持久化的 Cookie 令牌，仅替换最外层源 IP 无法割断上述应用层关联。',
          '同时，商业代理出口天然存在多租户共享汇聚特性：同出口 IP 下任何其他用户的自动化抓取、高频验证或异常并发都会拉低该地址在威胁情报库中的信誉评分，进而连累同节点正常用户频繁触发人机校验。在搭建要求长期低风险的 [远程办公与稳定研发接入](/choose/work/) 时，务必要求出口路径纯净度与稳定度相匹配，并客观对照 [原生 IP 判定与风控边界](/network/native-ip/) 评估实际业务风险。'
        ]
      }
    ],
    limitations: [
      '各地级市运营商 CGNAT 设备厂商与端口分配策略均无公开参数文档，实际单户并发端口上限与 UDP 空闲超时秒数需按当地网络实测为准。',
      '部分内置专有网络协议栈的桌面软件（如部分游戏反作弊内核或独立安全客户端）可能主动忽略虚拟网卡路由或自带加密隧道，未必受普通代理规则约束。',
      '单靠网络层 SNAT 改变远端看到的源 IP 无法修正设备时区、语言与浏览器指纹偏差，跨区敏感业务仍需配合完整环境一致性治理。'
    ],
    sources: [
      { label: 'IETF RFC 4787: NAT Behavioral Requirements for Unicast UDP', ref: 'https://www.rfc-editor.org/rfc/rfc4787' },
      { label: 'IETF RFC 6598: Shared Address Space (CGNAT)', ref: 'https://www.rfc-editor.org/rfc/rfc6598' },
      { label: 'IETF RFC 6888: Common Requirements for Carrier-Grade NATs', ref: 'https://www.rfc-editor.org/rfc/rfc6888' },
      { label: 'IETF RFC 8305: Happy Eyeballs Version 2', ref: 'https://www.rfc-editor.org/rfc/rfc8305' }
    ],
    relatedLinks: [
      { label: '出口 IP 类型与共享风控边界', href: '/network/ip-types/' },
      { label: '原生 IP 与地理风控判定机制', href: '/network/native-ip/' },
      { label: '代理传输协议架构对比', href: '/network/protocols/' },
      { label: '移动网络切换基站时连接为何中断', href: '/articles/cellular-handover-connection-drops/' },
      { label: 'QUIC 与 TCP 在网络切换时的差异', href: '/articles/quic-vs-tcp-network-handover/' },
      { label: '分流规则与局域网打印设备冲突', href: '/articles/routing-rules-vs-lan-printer-conflict/' },
      { label: 'Clash Verge Rev 客户端配置指南', href: '/software/clash-verge-rev/' },
      { label: 'sing-box 核心架构与路由说明', href: '/software/sing-box/' },
      { label: '账号风控与环境隔离问答汇总', href: '/answers/account-and-risk/' }
    ],
    authorTeam: 'DAOYIBLOG 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-11'
  },

  'routing-rules-vs-lan-printer-conflict': {
    slug: 'routing-rules-vs-lan-printer-conflict',
    directAnswer:
      '开启代理客户端的 TUN 虚拟网卡或全局模式后局域网打印机脱机，根本原因在于虚拟网卡插管默认路由或接管系统 DNS，使原本应在同子网传输的 RFC 1918 私网数据流，以及基于组播地址 224.0.0.251 的 mDNS（.local）设备发现报文被错误送入海外隧道或 Fake-IP 假地址池。',
    factsTable: [
      {
        dimension: 'RFC 1918 私网直连段',
        fact: '`10.0.0.0/8`、`172.16.0.0/12` 与 `192.168.0.0/16` 必须由本地物理网卡直接交付。',
        basis: '若缺少 `route-exclude-address` 或置顶 `DIRECT` 规则，跨 VLAN 内网打印将被送进隧道丢弃。'
      },
      {
        dimension: 'mDNS / Bonjour (RFC 6762)',
        fact: '依赖 UDP 5353 与组播地址 `224.0.0.251` 在局域网广播解析 `.local` 设备域名。',
        basis: 'Fake-IP 若未在白名单豁免 `*.local`，打印机域名会返回 `198.18.x.x` 假地址引发死锁。'
      },
      {
        dimension: 'SSDP / WSD 局域网发现',
        fact: 'Windows 与一体机常用 `239.255.255.250:1900`（SSDP）与 UDP 3702（WSD）广播发现。',
        basis: '二层组播 TTL=1，一旦被虚拟网卡路由吞并即彻底失去本地自动搜寻响应。'
      },
      {
        dimension: '系统代理 vs TUN 接管差异',
        fact: '普通系统 HTTP 代理通常不干预打印服务；TUN 模式在三层路由表全盘接管系统 Socket。',
        basis: 'IPP（631）、Raw Socket（9100）及 SMB（445）驱动几乎全部直接发起原生传输层连接。'
      },
      {
        dimension: '规则顺序与 Global 模式',
        fact: '规则按自上而下首次命中短路执行；开启 Global 全局模式将直接架空分流列表。',
        basis: '即使配置底端存在 `GEOIP,LAN,DIRECT`，切入 Global 后依然会把内网跨段请求发往节点。'
      },
      {
        dimension: '客户端旁路关键字段',
        fact: '重点核查 `fake-ip-filter`、`route-exclude-address`、`ip_is_private` 与 `skip-proxy`。',
        basis: '分别对应 Clash Verge Rev (Mihomo)、sing-box 与 Surge 体系中标准化的本地直连语法。'
      },
      {
        dimension: '非代理侧系统与二层干扰',
        fact: '路由器启用无线客户端隔离（AP Isolation）或 macOS 15 本地网络隐私授权拒接。',
        basis: '若物理隔离或系统权限未放行，即使关闭全部代理工具同样无法发现同网段打印机。'
      }
    ],
    sections: [
      {
        heading: '打印机通信协议栈：为何它比网页更易受代理影响',
        paragraphs: [
          '日常办公常出现一种反差：开启代理后浏览网页与在线视频极其顺滑，但点击打印却始终报错「打印机脱机」。排查必须先拆解现代打印机的底层协议栈：不同于浏览器重度依赖 HTTP 并自觉遵守系统代理参数，无线打印机与网络扫描仪直接通过底层传输通道运行，主力包括 **IPP（TCP 631）**、**Raw Socket（TCP 9100）**、**LPD（TCP 515）** 以及共享打印依赖的 **SMB（TCP 445）**。',
          '更易受波及的是「自动发现」环节。为了避免打印机因 DHCP 重租改变内网 IP 后断联，现代系统普遍靠 **零配置网络（Zeroconf）** 寻址：AirPrint 与 macOS 使用 **RFC 6762 定义的 mDNS** 配合 DNS-SD 服务发现；Windows 则混合运用 **WSD（UDP 3702）** 与 **SSDP（UDP 1900）** 广播探针。',
          '普通系统 HTTP 代理模式下，后台打印服务并不读取浏览器代理参数，一切安然无恙；但开启 **TUN 虚拟网卡模式** 后，代理内核接管了系统级路由表与 DNS，打印驱动发出的原始 Socket 与 `.local` 查询便全部暴露在分流裁决之下。其余同网段互联异常可结合参阅 [代理开启后局域网设备不可见排查](/articles/lan-devices-unreachable-under-proxy/)。'
        ]
      },
      {
        heading: '路由表覆盖机理：TUN 模式怎样误吞私网数据流',
        paragraphs: [
          'TUN 模式（以 [Clash Verge Rev 客户端](/software/clash-verge-rev/) 和 [sing-box 通用内核](/software/sing-box/) 为代表）之所以能接管全局，通常依靠向操作系统路由表写入两条高优先级拆分路由——`0.0.0.0/1` 与 `128.0.0.0/1`，将下一跳指向虚拟网卡。由于最长前缀匹配原则中 `/1` 优先级压过物理网卡默认的 `0.0.0.0/0`，全局流量随即被吸入虚拟网卡。',
          '正常同子网互访（如本机与打印机同在 `192.168.1.0/24`）原本有物理网卡生成的直连 `/24` 路由托底，不易直接丢失；但现实中存在两大高频缺口：其一是企业跨 VLAN 办公或双路由器级联，本机位于 `192.168.2.x` 而打印机位于 `192.168.1.x` 或 `10.20.x.x`，由于缺乏直连 `/24` 路由，跨网段打印包立刻落入虚拟网卡的 `/1` 覆盖范围；其二是部分精简客户端开启 `auto-route` 时未把全部 **RFC 1918 私网段**、链路本地段（`169.254.0.0/16`）与组播段（`224.0.0.0/4`）排除，导致私网报文被送入核心丢弃或外发。'
        ]
      },
      {
        heading: 'mDNS 与 Fake-IP 劫持：.local 打印队列卡死的罪魁祸首',
        paragraphs: [
          '比 IP 路由失配更高发的「打印机杀手」，是现代代理工具默认开启的 **Fake-IP（虚拟地址池 `198.18.0.0/15`）** DNS 机制。Fake-IP 会向系统发起的任何域名解析立刻回传一个临时假 IP（如 `198.18.0.42`），待流量进入 TUN 网卡后再反查映射表恢复真实域名进行规则路由，这虽加速了网页首包响应，却严重威胁局域网名称解析。',
          '依据 **RFC 6762**，所有以 `.local` 结尾的主机名（如 `HP-LaserJet.local`）严禁发往公网单播 DNS，必须经由组播地址 `224.0.0.251:5353` 在本地广播询问并由打印机亲自应答。若客户端接管了本地 DNS 查询却忘记在 `fake-ip-filter` 中放行 `+.local`、`+.lan` 与 `+.home.arpa`，打印服务查询设备名时就会拿到 `198.18.0.88` 假地址；随后的打印 TCP 连接被送入代理核心，而远端公共 DNS 根本不认识局域网名字，打印任务随即卡死在超时队列中。'
        ]
      },
      {
        heading: '规则短路错位与 Global 模式对 LAN 直连的架空',
        paragraphs: [
          '第三类高频误伤源于分流列表的排序逻辑与人为切模式操作。在 [Mihomo 核心体系](/software/mihomo/) 及主流引擎中，`rules` 严格按自上而下首次命中即短路终止。如果第三方订阅把宽泛的 `DOMAIN-KEYWORD`、`PROCESS-NAME` 置顶，而把 `GEOIP,LAN,DIRECT` 压在末尾，打印进程流量在到达 `LAN` 规则前就可能已被提前截走。',
          '比排序错位更致命的习惯，是遇网页加载缓慢时顺手把模式切到 **Global（全局模式）**。Global 的底层逻辑往往直接架空整张规则表，把经过 TUN 的一切连接无差别塞向海外节点——哪怕配置文件底端写满了 `192.168.0.0/16, DIRECT`，跨子网及经过 Fake-IP 转换的打印数据流依然会被打包送往境外节点。规则加载与覆写顺序的深入解析可参考 [Mihomo Rule Providers 匹配机制](/articles/mihomo-rule-providers-mechanism/)。'
        ]
      },
      {
        heading: 'Windows 防火墙配置与 macOS 本地网络权限叠加排查',
        paragraphs: [
          '并非所有「开代理脱机」都完全出自规则配置错误，操作系统自身的安全隔离常常叠加干扰。在 **Windows 10/11** 上，虚拟网卡的接入有时会触发网络位置感知波动，或用户接入办公 Wi-Fi 时将其设为「**公用网络（Public）**」，系统防火墙随即将入站的 SMB 445 文件共享、WSD 发现回包与 ICMP 探测全数拦截。',
          '在 **macOS Sequoia（macOS 15+）** 中，苹果新增了「**本地网络（Local Network）**」系统隐私授权弹窗。如果用户曾在办公软件、PDF 工具或代理客户端更新代码签名后误点了「不允许」访问本地网络，即便分流规则已彻底直连 `192.168.0.0/16`，内核沙箱依然会直接拒绝应用向组播地址 `224.0.0.251` 或同网段主机发包，排查时必须同步核验系统隐私权限面板。'
        ]
      },
      {
        heading: '三大主流内核的标准绕过语法工程对照',
        paragraphs: [
          '彻底消除规则冲突需同时加固「路由排除、Fake-IP 豁免与置顶直连」三道防线。在 **Clash Verge Rev / Mihomo** 体系下：第一，确认 `tun` 段落开启 `auto-route: true` 并核查 `route-exclude-address` 涵盖 RFC 1918 私网与组播段；第二，在 `dns.fake-ip-filter` 显式写入 `+.local`、`+.lan`、`+.home.arpa` 与内网工作组域名；第三，在 `rules` 顶部利用全局覆写置入 `IP-CIDR,192.168.0.0/16,DIRECT,no-resolve`、`IP-CIDR,10.0.0.0/8,DIRECT,no-resolve` 与 `GEOIP,LAN,DIRECT,no-resolve`，携带 `no-resolve` 标记避免匹配 IP 段时触发多余 DNS 解析。',
          '在 **sing-box** 架构中（详见 [sing-box 路由与域名匹配规则](/articles/sing-box-route-domain-matching/)）：于 `tun` 入站配置 `"route_exclude_address": ["192.168.0.0/16", "10.0.0.0/8", "172.16.0.0/12"]`；若启用 `fakeip`，在 `dns.rules` 顶部将 `domain_suffix: [".local", ".lan"]` 指向真实本地解析器；同时在 `route.rules` 最前端配置 `{"ip_is_private": true, "outbound": "direct"}`。',
          '苹果生态的 **[Surge 客户端](/software/surge/)**（及兼容配置体系的 [Stash 客户端](/software/stash/)）则应检查 `[General]` 下 `skip-proxy` 是否完整保留 `192.168.0.0/16, 10.0.0.0/8, 172.16.0.0/12, 100.64.0.0/10, *.local`，核对 `tun-excluded-routes` 并在 `[Rule]` 顶部维持 `LAN,DIRECT`。Windows 上常用的 [v2rayN 客户端](/software/v2rayn/) 在启用 TUN 时亦需核对底层已勾选「绕过局域网与私有地址」。'
        ]
      },
      {
        heading: '跨网段企业打印与静态 IP 绑定的高可靠方案',
        paragraphs: [
          '在存在多层交换机与多 VLAN 划分的企业内网中，即便代理配置毫厘不差，**mDNS 与 SSDP 组播包在三层路由器边界也默认无法跨网段转发**（TTL=1）。员工电脑处于 `10.10.20.0/24` 而打印机处于 `10.10.50.0/24` 时，自动搜寻功能天生失效；若叠加未排除 `10.0.0.0/8` 的代理虚拟网卡或 [多层 NAT 网关转换](/articles/how-nat-changes-connection-addresses/)，故障率更高。',
          '此类环境下的高可靠工程方案，是**弃用广播自动发现，改用「静态内网 IP + IPP / Raw Socket」手动绑定打印机**。在路由器将打印机 MAC 固定映射为静态内网 IP（如 `10.10.50.88`）后，在系统添加打印机向导中选择按 IP 手动添加，协议选定 `IPP` 或 `HP JetDirect - Socket`。只要客户端在三层排除了内网段并将私有 CIDR 置顶 `DIRECT`，打印流便能经三层单播直接送达打印服务器，彻底免疫 `.local` 劫持。'
        ]
      },
      {
        heading: '五分钟二分法排障标准流程：定位物理与规则边界',
        paragraphs: [
          '遇到打印脱机切忌盲目卸载重装驱动，执行三步二分法即可迅速锁定根因：**第一步，剥离代理变量**。完全关闭客户端的 TUN / 增强模式并退出主程序（确认系统代理已还原），立即发送测试页。若退出后瞬间出纸，100% 证明硬件、路由器及驱动正常，故障仅在代理旁路或 DNS 劫持。',
          '**第二步，排查二层物理与隔离**。若退代理仍失联，在终端通过 `arp -a` 检查邻居表及直接 `ping` 打印机 IP。若不通，重点排查设备是否误连了启用 **AP Isolation（无线客户端隔离）** 的访客 Wi-Fi，或与 [公共 Wi-Fi 登录门户未认证隔离](/articles/captive-portal-vs-proxy-startup/) 混淆。',
          '**第三步，开启连接日志抓现行**。重开代理并打开客户端的「Connections」实时监控界面，触发打印任务并过滤 `192.168`、`10.`、`631`、`9100` 或 `.local`，查看该连接命中的规则与解析后的目的 IP。若命中了海外策略组或显示 `198.18.x.x`，按前述三道防线补齐规则即可彻底根治，更多高频疑难可查阅 [故障排查与排错问答专区](/answers/troubleshooting/)。'
        ]
      }
    ],
    limitations: [
      '若路由器、访客热点或企业交换机开启了 AP Isolation（无线客户端隔离）或 ACL 禁止内网终端互访，调整任何代理客户端旁路规则均无法恢复本地打印通信。',
      '部分老旧 USB 转接打印服务器或仅支持已淘汰 SMB v1 协议的早年设备，在现代系统安全更新后自身即会拒绝握手，需以「彻底退出代理」作为唯一基线对照。',
      '每次切换第三方订阅模板、修改远端规则集或升级客户端大版本后，自动覆写脚本可能覆盖本地添加的 `fake-ip-filter` 与 `route-exclude-address`，建议重大变更后复测。'
    ],
    sources: [
      { label: 'IETF RFC 1918: Address Allocation for Private Internets', ref: 'https://www.rfc-editor.org/rfc/rfc1918' },
      { label: 'IETF RFC 6762: Multicast DNS (mDNS)', ref: 'https://www.rfc-editor.org/rfc/rfc6762' },
      { label: 'IETF RFC 6890: Special-Purpose IP Address Registries (198.18.0.0/15)', ref: 'https://www.rfc-editor.org/rfc/rfc6890' },
      { label: 'Apple Support: macOS 本地网络隐私控制与打印机连接指南', ref: 'https://support.apple.com/' }
    ],
    relatedLinks: [
      { label: '代理开启后局域网设备不可见排查', href: '/articles/lan-devices-unreachable-under-proxy/' },
      { label: 'NAT 如何改变应用看到的连接地址', href: '/articles/how-nat-changes-connection-addresses/' },
      { label: '公共 Wi-Fi 登录门户为何影响代理启动', href: '/articles/captive-portal-vs-proxy-startup/' },
      { label: 'Mihomo Rule Providers 分流匹配机制', href: '/articles/mihomo-rule-providers-mechanism/' },
      { label: 'sing-box 路由与域名匹配原理', href: '/articles/sing-box-route-domain-matching/' },
      { label: 'Clash Verge Rev 客户端档案', href: '/software/clash-verge-rev/' },
      { label: 'Surge 客户端使用指南', href: '/software/surge/' },
      { label: 'sing-box 客户端配置说明', href: '/software/sing-box/' },
      { label: '常见网络与客户端排障问答', href: '/answers/troubleshooting/' }
    ],
    authorTeam: 'DAOYIBLOG 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-11'
  },

  'captive-portal-vs-proxy-startup': {
    slug: 'captive-portal-vs-proxy-startup',
    directAnswer:
      '连接酒店、机场或校园公共 Wi-Fi 时若预先开启了代理客户端（尤其是 TUN 模式）、系统代理或强制加密 DNS，认证门户往往无法弹出且网络陷入假死。因为 Captive Portal 依赖未认证前网关劫持特定的明文 HTTP 探测请求与本地 DHCP 下发 DNS 来实现内网 302 跳转，而代理与 DoH/DoT 会截断或旁路网关重定向链路。',
    factsTable: [
      {
        dimension: '围墙花园（Walled Garden）',
        fact: '终端拿到内网 IP 后，网关在认证放行前基于 MAC 地址封锁绝大多数公网出站流量。',
        basis: '仅允许 DHCP、ARP、本地 DNS 与内网认证页通行，此时外网节点握手必然超时。'
      },
      {
        dimension: '明文 HTTP 连通探测',
        fact: '连网瞬间系统请求轻量明文探测址（如 `captive.apple.com`、`connectivitycheck.gstatic.com/generate_204`）。',
        basis: '正常应回 200/204；若网关劫持并伪造 `302 Found` 跳转，系统即自动拉起登录认证弹窗。'
      },
      {
        dimension: 'RFC 8910 现代化标准',
        fact: '支持通过 DHCP Option 114 或 IPv6 RA 直接向终端通告门户认证 API URI，摆脱明文嗅探。',
        basis: '现实中大量酒店与老旧商业无线控制器尚未部署，仍高度依赖传统 HTTP 劫持机制。'
      },
      {
        dimension: '开机自启与 TUN 双死锁',
        fact: '虚拟网卡抢先拦截探测包并试图转发给境外代理节点，阻断了终端与网关间的跳转交互。',
        basis: '外网被墙导致代理节点无法握手，系统等不到网关 302 信号，只提示无互联网而不弹窗。'
      },
      {
        dimension: 'DoH/DoT 与 Fake-IP 冲突',
        fact: '门户登录页常依赖网关拦截 UDP 53 将特定跳转域名解析为认证网关内网 IP（如 `10.x.x.x`）。',
        basis: '强走公网 DoH 会被围墙花园丢弃，返回 `198.18.x.x` Fake-IP 则彻底无法打开登录页。'
      },
      {
        dimension: 'HTTPS-Only 与 HSTS 阻断',
        fact: '网关无法伪造受信任网站的 TLS 证书，浏览强制 HTTPS 域名无法平滑完成内网跳转。',
        basis: '浏览器启用全站 HTTPS 优先模式时，手动输入明文测试页亦会被升级从而导致证书报错。'
      },
      {
        dimension: '认证放行后的链路安全',
        fact: '门户认证通过仅说明网关放行上网权限，同网段下的公共无线通信依然处于共享不可信态。',
        basis: '建议认证通畅后立即重新开启加密代理隧道，并严禁打开无鉴权的 `Allow LAN` 共享端口。'
      }
    ],
    sections: [
      {
        heading: 'Captive Portal 状态机：从拿到 IP 到围墙花园放行',
        paragraphs: [
          '在机场、高铁站或连锁酒店连上公共 Wi-Fi 后，许多用户看到状态栏显示信号满格且本机拿到了 `10.18.x.x` 内网 IP，便误以为已完成接入。事实上，在商业无线控制器与认证网关内部，你的设备此刻仅仅走完了第一阶段（无线关联与 DHCP 地址租约），在访问控制表里仍处于「未认证隔离态」。',
          '为防止未认证终端蹭网，公共热点网关部署了名为 **围墙花园（Walled Garden）** 的拦截策略：除放行最基础的 ARP、DHCP、本地内网 DNS 查询（UDP 53）以及认证服务器内网地址外，所有发往公网 IP 的 TCP SYN、UDP 数据报与 ICMP 报文都会被网关直接丢弃。只有当用户在登录门户输入房间号、验证码或点击免责声明并通过后台校验后，网关才会将该终端的 MAC 与 IP 写入放行白名单。'
        ]
      },
      {
        heading: '四大操作系统如何触发登录窗：HTTP 探测与 RFC 8910',
        paragraphs: [
          '在未放行公网前，终端系统全靠内置的 **Captive Network Detection（强制门户探测机制）** 自动呼出登录页面。连入新 Wi-Fi 拿到内网 IP 的毫秒级时间内，系统后台会偷偷发出一次轻量**明文 HTTP（非加密 HTTPS）** 请求，检验当前网络是否通向真实互联网。',
          '主流系统的探测信标各有固定地址：苹果 iOS/macOS 请求 `http://captive.apple.com/hotspot-detect.html`，正常通畅时期待返回包含 `Success` 字样的极简标准响应报文；Android 与 Chrome 生态探测 `http://connectivitycheck.gstatic.com/generate_204`，期待收到不带正文的 `204 No Content`；Windows NCSI 服务探测 `http://www.msftconnecttest.com/connecttest.txt`；Firefox 则核对 `http://detectportal.firefox.com/canonical.html`。',
          '当网关在 80 端口截获这条明文探测请求后，立即冒充对端服务器向手机回传一个 `HTTP 302 Found` 重定向响应，将 `Location` 指向内网认证页（如 `http://portal.hotel.local:8080/login?wlanuserip=...`），同时在查询参数里附上终端当前分配的内网 IP 与网关标识以便后台回写授权。系统捕获非预期重定向后即拉起内置微型安全浏览器（CNA）呈现门户。虽然 IETF **RFC 8910** 已支持通过 DHCP Option 114 直接下发门户 JSON API URI，但存量商用硬件仍普遍依赖上述明文劫持路径。'
        ]
      },
      {
        heading: '开机自启与常驻 TUN 模式下的「双死锁」机理',
        paragraphs: [
          '明白触发链条后，「开着代理连公共 Wi-Fi 弹不出登录页」的成因便显而易见。许多用户习惯将电脑上的 [Clash Verge Rev 客户端](/software/clash-verge-rev/) 或 [sing-box 内核](/software/sing-box/) 设为开机自启并常驻 **TUN 虚拟网卡模式**。在酒店打开电脑连上 Wi-Fi 瞬间，系统发出的 `captive.apple.com` 探测报文根本没机会直接走物理 Wi-Fi 网卡去触碰酒店网关，而是抢先被虚拟网卡拦截吞进代理内核。',
          '随之而来的便是「双死锁」：若探测域名或未知请求在分流规则里被送往境外代理节点（特别是部分用户习惯挂着全局模式），代理内核就会拼命向境外服务器发起 TLS 握手；但此时酒店的围墙花园正封死全部公网出口，代理节点握手包被网关全部丢弃。节点因未过认证而超时，探测包因被代理吞掉而收不到网关的 `302` 重定向，终端便彻底卡死在「无互联网」感叹号上，认证窗口永远不会出现。此外，即便事后强行退出代理完成门户认证，部分浏览器的本地磁盘缓存可能仍残留着刚才未能正常落地的临时 `302` 跳转记录或失败 DNS 负缓存，导致刚放行后的头十几秒里刷新原本网页仍显示跳转失败，此时关闭标签重开或刷新网络接口即可快速消解。'
        ]
      },
      {
        heading: '加密 DNS（DoH/DoT）与 Fake-IP 如何撕裂门户解析',
        paragraphs: [
          '即使临时关闭了代理主开关，不少用户依然无法打开公共 Wi-Fi 认证页——元凶通常是浏览器或系统里锁死的 **加密 DNS（DoH/DoT）**，或者退出不彻底残留的静态公网 DNS（如 `8.8.8.8`）。这是因为公共热点的认证页大多挂在特定内部跳转域名（如 `login.wifi.local`）上，需要靠物理网卡从 DHCP 自动获取网关分配的内网 DNS，再由网关拦截 UDP 53 明文解析将其指向内网认证 IP（更多 DNS 交互机制可参阅 [代理连接中的 SNI 与域名解析](/articles/proxy-sni-and-dns-resolution/)）。',
          '若强制开启外部 DoH/DoT，所有 DNS 查询都要封装进 TLS 443/853 通道去请求公网服务器，在未过认证前直接被网关围墙丢弃并报错无网络连接；而在代理内部开启 **Fake-IP** 同样致命——它不向本地网关查询，直接回传 `198.18.x.x` 虚拟 IP 敷衍浏览器，导致跳转后的认证窗口根本无法加载出内网登录表单。'
        ]
      },
      {
        heading: 'HTTPS-Only 模式与 HSTS 预加载的拦截冲突',
        paragraphs: [
          '现代浏览器的强制加密策略也会与老旧门户产生冲突。如今主流浏览器普遍鼓励开启「**仅限 HTTPS 模式（HTTPS-Only）**」，同时大量高频站点已被纳入硬编码 **HSTS 预加载列表**。在尚未完成 Wi-Fi 认证放行前，若用户在地址栏直接打开常规 HTTPS 书签企图触发跳转，公共网关即便拦截到 443 端口握手，也绝对无法伪造出一张受操作系统根证书信任的对应域名证书。',
          '这会导致两种常见结果：要么网关直接静默丢弃 443 报文令页面白屏转圈，要么强行返回自签名内网证书引发浏览器大红屏报错 `ERR_CERT_AUTHORITY_INVALID` 并禁止点击跳过。即便手工输入传统明文测试地址 `http://1.1.1.1`，在全站升级 HTTPS 开启时同样会被浏览器擅自改写为 HTTPS 撞墙。在排查期临时使用无痕模式或命令行发起明文探测，往往更易唤醒网关重定向。'
        ]
      },
      {
        heading: '常驻免手工避坑配置：探测白名单与 SSID 自动化',
        paragraphs: [
          '针对频繁出差往返酒店、机场的人群，可通过合理配置客户端白名单大幅减轻每次手工停用的繁琐。在基于 Mihomo 的规则模板、sing-box 路由体系与 [Shadowrocket 移动客户端](/software/shadowrocket/) 中，推荐将各系统门户探测域名完整置顶 `DIRECT` 并放入 `dns.fake-ip-filter` 清单，包括：`captive.apple.com`、`connectivitycheck.gstatic.com`、`www.msftconnecttest.com`、`msftncsi.com`、`detectportal.firefox.com` 以及常见门户通配后缀（私网直连排除方式可对照 [分流规则与局域网设备冲突排查](/articles/routing-rules-vs-lan-printer-conflict/)）。同时，在 `nameserver-policy` 与 `default-nameserver` 中指定门户及 `.local` 后缀使用 `system`（或 sing-box 的 `local` 类型），确保未过认证前查询请求直接走物理网卡获取酒店路由器下发的本地 DHCP 网关响应，不被强行封装进公网 DoH 隧道。',
          '此外，苹果设备还可利用 **[Surge 客户端](/software/surge/)** 或 **[Quantumult X](/software/quantumult-x/)** 的网络环境感知规则，针对常见公共热点 SSID 配置自动化触发条件：检测到连接陌生开放 Wi-Fi 或特定公共热点名称时自动切入暂停/直连旁路（配合模块脚本监听接口切换），待系统连通性校验完成并拿稳网关放行授权后，再无缝拉起代理隧道接管后续加密通讯。同时应检查手机与电脑系统的描述文件或私有 DNS 设置，确认未锁定强制覆盖全局的第三方 DoH 服务器，否则底层系统自身在代理尚未介入前就会堵死门户页域名解析。'
        ]
      },
      {
        heading: '商业热点深层策略拦截：认证通过后为何节点依然超时',
        paragraphs: [
          '排障过程中还有一种容易产生误判的情况：用户退出代理后顺利弹出酒店门户、填完手机验证码并看到认证成功，刷普通国内网站已经飞快；然而重新开启代理后，所有节点依然显示超时无法连通。',
          '这通常不再是门户阻断，而是遭遇了公共网络严苛的**出站应用层防火墙（Outbound Firewall）**。部分大型跨国企业访客网、机场及海外商业热点在放行日常网页后，依然封锁非标准高端口（仅允许 `TCP 80/443` 出站），或通过无线控制器拦截高频大流量 UDP/QUIC 443 隧道，甚至对长周期加密代理流实施连接复位。遇到此类底层网关策略限制时，应尝试切换监听在标准 `TCP 443` 端口、具备强 TLS 伪装特征的节点，或与手机 [5G 蜂窝网络热点](/articles/cellular-handover-connection-drops/) 交叉测试对比定位，更多客户端兼容策略可查阅 [全平台排障问答汇总](/answers/troubleshooting/)。'
        ]
      },
      {
        heading: '公共热点接入标准 SOP 与认证后的安全加固',
        paragraphs: [
          '为同时满足「快速顺畅通过认证」与「防范公共无线信道监听」双重目标，建议养成标准化四步接入手册：**第一步，接入前暂退避让**，连入未知公共 Wi-Fi 前先暂停代理（尤其停用 TUN），并确认网卡 DNS 为自动获取；**第二步，完成门户放行**，等待系统自动弹窗或用明文测试地址触发 302 完成登录授权；**第三步，基准测通**，确认网页已真正打通外部互联网，再排除本地局域网阻断（参见 [局域网设备访问异常边界](/articles/lan-devices-unreachable-under-proxy/) 及 [多层 NAT 下的出口地址逻辑](/articles/how-nat-changes-connection-addresses/)）；**第四步，立即重开加密隧道**。',
          '第四步的安全价值不容小觑：门户认证放行绝不意味着热点变得安全，开放式无线路由和同一网段下的陌生设备仍可能带来嗅探或中间人风险。认证通过后立即重启加密代理（如跨平台 [Hiddify 客户端](/software/hiddify/) 或桌面主流 TUN 核心），将后续业务数据严密封装在加密隧道内传输；同时务必确认关闭了客户端的 `Allow LAN` 局域网共享代理开关，防止同网段陌生主机扫描盗用本机代理端口，相关公共环境防护要点可延伸参考 [账号与公共网络风控指南](/answers/account-and-risk/)。'
        ]
      }
    ],
    limitations: [
      '极少数老旧车站、工业园或海外经济型热点采用非标私有脚本，完全不拦截苹果/谷歌常规探测地址，仍需人工在浏览器输入网关内网 IP 访问认证页。',
      '若公共 Wi-Fi 网关自身部署了禁止非 80/443 端口、拦截 UDP 或强特征 DPI 阻断策略，即使正确完成 Captive Portal 认证，非 443 端口节点依然可能无法连通。',
      '部分受企业 MDM 安全策略严格管控的工作电脑可能锁定了私有系统 DNS 或强行校验特定证书，普通客户端旁路设置未必能改变其原生网络探测行为。'
    ],
    sources: [
      { label: 'IETF RFC 8910: Captive-Portal Identification in DHCP and Router Advertisements', ref: 'https://www.rfc-editor.org/rfc/rfc8910' },
      { label: 'IETF RFC 8952: Captive Portal Architecture', ref: 'https://www.rfc-editor.org/rfc/rfc8952' },
      { label: 'Chromium Network Stack: Captive Portal Detection 机制说明', ref: 'https://www.chromium.org/developers/design-documents/network-stack/' },
      { label: 'Microsoft Learn: Network Connectivity Status Indicator (NCSI)', ref: 'https://learn.microsoft.com/en-us/windows-server/networking/ncsi/ncsi-overview' }
    ],
    relatedLinks: [
      { label: '代理连接中的 SNI 与域名解析机制', href: '/articles/proxy-sni-and-dns-resolution/' },
      { label: '分流规则与局域网打印设备冲突', href: '/articles/routing-rules-vs-lan-printer-conflict/' },
      { label: '代理开启后局域网设备不可见排查', href: '/articles/lan-devices-unreachable-under-proxy/' },
      { label: 'NAT 如何改变应用看到的连接地址', href: '/articles/how-nat-changes-connection-addresses/' },
      { label: 'Shadowrocket 客户端配置指南', href: '/software/shadowrocket/' },
      { label: 'Surge 客户端使用与自动化指南', href: '/software/surge/' },
      { label: 'Clash Verge Rev 客户端指南', href: '/software/clash-verge-rev/' },
      { label: '故障排查与常见网络问答', href: '/answers/troubleshooting/' },
      { label: '账号安全与公共环境风险边界', href: '/answers/account-and-risk/' }
    ],
    authorTeam: 'DAOYIBLOG 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-11'
  },

  'cellular-handover-connection-drops': {
    slug: 'cellular-handover-connection-drops',
    directAnswer:
      '移动设备在电梯、高铁跨基站移动以及 4G/5G 与 Wi-Fi 切换时代理连接频发假死，核心原因有四：跨核心网或接口切换导致本地源 IP 变更使 TCP 四元组失效、运营商 CGNAT 对静默 UDP 会话仅 30–60 秒的激进老化回收、弱信号 RTO 指数退避滞后，以及 iOS NetworkExtension 内存墙与 Android 省电睡眠机制的进程干扰。',
    factsTable: [
      {
        dimension: '跨核心网与接口热切',
        fact: 'Wi-Fi 与蜂窝互切或跨区域移动引发 PGW/UPF 网关变更，直接更换终端源 IP 与活动网卡。',
        basis: '传统 TCP 代理隧道严格绑定四元组，旧套接字无法在新接口延续，必须重新握手建链。'
      },
      {
        dimension: '运营商 CGNAT UDP 老化',
        fact: '移动核心网为节省公网端口池，对空闲无流量交互的 UDP NAT 映射回收阈值常见仅 30–60 秒。',
        basis: '息屏或切后台时若代理心跳间隔过长，UDP 映射被提前抹除，亮屏后出现单向「假在线」。'
      },
      {
        dimension: '弱信号射频重选瞬断',
        fact: '高铁高移速跨基站或电梯盲区可引发数秒丢包、高误码率及严重乱序抖动。',
        basis: 'TCP RTO 指数退避造成卡顿滞后；而过短的自动测活间隔则会诱发客户端频繁无效切节点。'
      },
      {
        dimension: '代理链中的 QUIC 局限',
        fact: '虽 QUIC 支持 Connection ID 迁移，但多数代理仍经本地回环监听及传统中转端口转发。',
        basis: '在系统网卡重置或中转端未透传无状态迁移特征时，Hysteria2/TUIC 依然会中断重连。'
      },
      {
        dimension: 'iOS NetworkExtension 沙箱',
        fact: '苹果对 `NEPacketTunnelProvider` 独立扩展进程施加严苛内存上限（通常仅 15–50MB）。',
        basis: '加载臃肿纯文本规则集时，切网瞬间并发重建极易撞穿内存墙导致系统强杀扩展并闪退重启。'
      },
      {
        dimension: 'Android VpnService 与 Doze',
        fact: '各厂商定制系统的后台冻结与深度省电机制会挂起非白名单应用的定时器心跳线程。',
        basis: '应用无法及时发出 Keepalive 保活包或响应切网回调，表面挂着连接图标实则早已失联。'
      },
      {
        dimension: '移动优化核心策略',
        fact: '应聚焦「快速平滑恢复」：采用 `.srs`/`.mrs` 精简规则集、放行电池白名单并避免高频误切。',
        basis: '物理无线断流无法靠软件凭空消除，降低重连开销与防止误切换雪崩才是正确的工程方向。'
      }
    ],
    sections: [
      {
        heading: '射频切换的物理分层：同网关漫游与跨网 IP 变更',
        paragraphs: [
          '当手机在街道步行、乘坐地铁或搭乘高速列车时，基带芯片每时每刻都在执行无线信号测量与小区重选（Handover）。这类切换对代理隧道的冲击，关键取决于它发生在**无线接入网层**还是**核心网网关层**。',
          '在同城相邻基站间移动时，终端通常仍挂靠在同一个核心网分组网关（4G PGW 或 5G UPF）下，基站间通过 X2/Xn 接口快速移交上下文，仅带来几十至两百毫秒的短暂重传抖动，手机分配到的内网 IP 与运营商外部映射往往维持不变，隧道通常能靠自身重传自然熬过。然而在混合组网区域（例如 5G NSA 与 5G SA、或 LTE 异频重选之间），EN-DC 双连接辅载波频繁增删或 UPF 锚点迁移同样会导致瞬间数百毫秒至秒级的单向阻塞与延迟突跳。',
          '真正让代理连接彻底崩溃的，是**跨省市核心网网关重选**（如高铁长途跨越地区核心网或 5G 边缘跌回 4G）以及**「Wi-Fi 与蜂窝接口热切换」**（如走出家门进电梯从家庭光猫切换到 5G）。在这两种场景下，操作系统不仅切换了底层物理网卡，整条路径的源 IP 与上层 [多层 NAT 地址映射链](/articles/how-nat-changes-connection-addresses/) 均被彻底刷新。'
        ]
      },
      {
        heading: '四元组绑死效应：为什么旧隧道在切网后无法自愈',
        paragraphs: [
          '一旦本地网卡从 Wi-Fi 的 `192.168.1.50` 跳变为蜂窝网的 `10.128.x.x`（并通过运营商 CGNAT 对外呈现为全新的公网 IP），为什么旧代理隧道不能自动把新地址延续下去？症结在于 **TCP 传输层的刚性四元组绑定**。',
          '所有基于 TCP 的隧道（无论是 Shadowsocks TCP、Trojan 还是 VLESS TLS），都在客户端与入口节点内核中以 `[源 IP, 源端口, 目的 IP, 目的端口]` 作为唯一会话标识。旧接口断线后，绑定在旧地址上的套接字已彻底失效；即便上层强行拿新网卡伪造老报文发包，运营商核心网会拦截源地址错位的报文，对端服务器防火墙也会因收到未知源 IP 的非握手报文而直接丢弃或回 `RST`。',
          '因此，在网卡或源 IP 改变的一瞬间，原有外层隧道与包裹在其中的几十条应用层长连接在逻辑上均已死亡。客户端唯一健康的做法，是迅速捕获操作系统的路径变更事件（Network Path Update），果断销毁残存僵尸套接字，重新执行 DNS 查询、TCP 握手与 TLS 协商以重建全新通道。'
        ]
      },
      {
        heading: '运营商 CGNAT 的 UDP 回收：移动网络「息屏即假死」元凶',
        paragraphs: [
          '比走动切网更令人困惑的场景是：手机呆在原地满格 5G，锁屏揣进口袋一分钟后拿出，网页却死活转圈，非得手动开关一次代理才恢复。这类静默假死在基于 **UDP** 传输的 Hysteria2、TUIC 与 WireGuard 隧道上尤为高发，其根本原因是移动网络对 **CGNAT UDP 映射表的激进老化回收**。',
          '面对单城千万级在线终端，移动核心网 CGNAT 的端口资源极其紧缺。TCP 协议因具有明确的 `FIN` 与 `RST` 拆除信号，网关愿意保留较长的稳态连接表；但无状态的 UDP 报文只能依靠无流量静默计时器强行清理。业界实测表明，大量移动运营商对静默 UDP 会话的老化回收阈值仅 **30 至 60 秒**。',
          '手机息屏进入后台后，客户端若暂停发包或心跳间隔长于老化阈值，第 45 秒时核心网便悄悄删掉了这条 UDP 映射。当你亮屏再次发包，CGNAT 会重新分配一个陌生的新端口发向服务器；但对端服务端若未同步新端口或中间经由无状态中转机转发，所有下行响应仍按作废的老端口回传，结果被运营商网关全数丢弃——呈现为代理图标亮着却完全没网。解决该难题需在保活频率与移动功耗间寻找精确平衡点：持续将 `Keepalive` 设在 20 至 25 秒区间，通常恰好卡在大多数运营商 30–60 秒回收窗口之前完成续命刷新；反之若把心跳强行缩到 3 至 5 秒高频发包，则会阻止手机基带调制解调器进入 **RRC Idle** 或 **CDRX（非连续接收）** 省电休眠状态，导致手机待机异常发热与电量骤降。'
        ]
      },
      {
        heading: 'RTO 指数退避与过度灵敏的测活策略放大卡顿',
        paragraphs: [
          '在电梯井或高铁隧道等弱信号闪断期，即便没有发生 IP 切换，几秒钟的物理射频丢失也常诱发更长久的软件卡顿。在传输层，连续丢包会让操作系统触发 **TCP RTO（重传超时）指数退避机制**：等待超时时间从几百毫秒翻倍拉长至 2 秒、4 秒、8 秒甚至更久。这解释了为何离开电梯信号明明已恢复满格，正在加载的界面仍需干等十几秒才突然恢复（相关机制详见 [长连接拥塞控制剖析](/articles/congestion-control-long-downloads/)）。此外，若客户端开启了基于单条底层 TCP 连接的 **多路复用（Mux/Smux）** 承载数十个上层请求，弱网期外层管道哪怕仅丢失一个数据段引发队头阻塞（Head-of-Line Blocking），所有内嵌的网页、图片与聊天连接就会「一损俱损」全部同步卡死。',
          '比物理退避更致命的是激进的自动测活配置（Auto-Fallback）。部分用户把自动测速周期设得极短（如 10 秒一轮且 1.5 秒即判死），一旦高铁跨基站抖动撞上测活窗口，客户端就会误判主力节点宕机，立即强行掐断本可自然重传恢复的会话，并发起全组节点重连震荡，将轻微物理抖动硬生生放大为业务全盘中断。在移动高抖动环境下，适当放宽健康检查阈值并避免过度集中的单线 TCP 复用，往往能让恢复过程显著更干脆。'
        ]
      },
      {
        heading: '多级代理链中 QUIC Connection ID 迁移的真实边界',
        paragraphs: [
          '谈及切网不断线，许多用户会寄望于原生支持 **Connection ID 连接迁移** 的 **QUIC（RFC 9000）** 及衍生协议。理论上，QUIC 凭借独立于 IP 之外的连接标识符，在源地址跳变后仍能向服务端认证并平滑接续会话；然而在真实复杂的跨境工程环境中，这一理论优势常面临三道现实阻碍，详细对比参见 [QUIC 与 TCP 在网络切换时的差异](/articles/quic-vs-tcp-network-handover/)。',
          '第一，本地应用与代理客户端之间仍经由本地套接字或不可迁移接口通信，外层隧道即使尝试迁移，本地系统在切换网卡时也常触发应用层自身重置；第二，许多节点并非终端直连落地，而是经由境内 [BGP 多线中转架构](/network/bgp-relay/) 的端口转发机中继，传统转发层面对源 IP 跳变未必能正确透传迁移状态；第三，部分地区蜂窝网络对高频大流量 UDP 报文施加的 QoS 限流也会直接抵消理论优势。'
        ]
      },
      {
        heading: 'iOS NetworkExtension 内存红线与按需连接调优',
        paragraphs: [
          '除了外部无线与运营商限制，移动端操作系统的沙箱资源管控同样致命。在苹果 iOS 上，[Shadowrocket 客户端](/software/shadowrocket/)、Surge、Stash 与 Quantumult X 等均须运行在 **`NEPacketTunnelProvider`（NetworkExtension）** 独立扩展沙箱中。',
          '苹果为该扩展进程划定了严苛的内存墙（约 **15MB 至 50MB**），一旦越界即被系统 Jetsam 强杀重启。在底层机制中，扩展进程依靠 KVO 监听系统 `defaultPath` 网络路径状态，并在网络切换时将 `reasserting` 状态设为开启以暂停旧通道并重建隧道。然而当手机从 Wi-Fi 切入 5G 瞬间，扩展进程需要同时完成路由重构、数十个后台 App 并发连接重开与规则引擎遍历；若配置了动辄十数万行的臃肿纯文本规则集，峰值内存占用往往瞬间爆表触发 OOM 崩溃，造成几秒钟的全网假死与连接图标闪退重拉。因此，移动端应坚持使用轻量编译后的二进制规则集（如 `.srs`/`.mrs`），配合合理的 `On Demand` 按需连接策略与接口切换重置开关，选型技巧参见 [客户端分流与移动端选型指引](/choose/client/)。'
        ]
      },
      {
        heading: 'Android VpnService 与厂商 Doze 省电睡眠后台限制',
        paragraphs: [
          '与苹果紧卡内存不同，Android 平台对 `VpnService` 的最大杀伤源自激进的后台电源管理。从原生 **Doze 深度睡眠** 到各类国产定制系统的后台进程冻结策略，手机锁屏几分钟后便会严厉剥夺后台唤醒权（Wakelock）。',
          '对于使用 [v2rayNG 客户端](/software/v2rayng/)、[sing-box 移动端](/software/sing-box/) 或跨平台 [Hiddify 客户端](/software/hiddify/) 的用户，若未将应用彻底加入电池优化白名单，内核的定时心跳线程在锁屏后就会被系统强行冻结（连带失去 `Partial WakeLock` 唤醒权）：既发不出小于 30 秒周期的 Keepalive 包去对抗 CGNAT UDP 老化，也无法在走出电梯恢复信号瞬间第一时间收到 `ConnectivityManager.NetworkCallback` 接口切换回调以触发重连。部分手机自带的「双通道网络加速」还会自行拆分 Wi-Fi 与蜂窝流量与 `VpnService` 争抢路由控制权，排查时应一并关闭并将省电策略设为「无限制」。'
        ]
      },
      {
        heading: '高铁与高移速场景的高韧性配置实践清单',
        paragraphs: [
          '梳理清基站漫游与系统架构约束后，移动端优化应确立务实的目标：**消除假死黑洞与无意义震荡，在射频恢复后 1 秒内自动化平滑重建**。结合日常通勤实测经验，推荐落地五项举措：第一，**合理搭配协议与线路**，在基站频切场景，结合参考 [代理传输协议对比](/network/protocols/)，通过稳健多线中转或如 [光年梯 IPLC 专线档案](/service/guangnianti/) 类经典低抖动方案承载核心通讯，往往比高并发强 UDP 协议更少遭遇运营商端口压制；若用 UDP 协议则须确保心跳小于 25 秒。第二，**压缩移动端规则体积**，淘汰冗余超大文本规则。第三，**放宽测活容忍阈值**，避免瞬时无线丢包诱发自动频繁切节点。第四，**锁定系统后台保活与接口变化重置**。第五，**关注热点共享时的 MTU 边界**，当使用手机个人热点给笔记本电脑办公且叠加多层隧道封装时，真实有效 MTU 常低于标准 1500 字节；若途中遇 ICMP 分片报文被丢弃形成 PMTUD 黑洞（表现为能 ping 通但 HTTPS 大包网页打不开），将客户端虚拟网卡 MTU 下调至 1280–1400 区间，并在关键传输期避开高铁隧道（配合 [不对称路径排查方法](/articles/asymmetric-routing-and-diagnostics/) 辅助验证），可显著降低莫名断流概率。'
        ]
      }
    ],
    limitations: [
      '高铁进入深山长隧道、电梯金属屏蔽井及深层地下车库导致的无线电物理失联属于射频传播极限，任何软件层保活机制都无法在无信号期内保持数据连通。',
      '三大移动通信运营商各省市分公司的核心网设备厂商与 CGNAT UDP 老化阈值并无公开 SLA 规范，实际保活表现需依据本地卡片测试为准。',
      'iOS 系统扩展内存上限与 Android 厂商定制后台杀进程逻辑随系统大版本升级常有变动，系统更新后应重新复核白名单与自启动授权状态。'
    ],
    sources: [
      { label: 'Apple Developer: NEPacketTunnelProvider 与 NetworkExtension 规范', ref: 'https://developer.apple.com/documentation/networkextension/nepackettunnelprovider' },
      { label: 'Android Developers: VpnService 架构与后台电源优化文档', ref: 'https://developer.android.com/reference/android/net/VpnService' },
      { label: 'IETF RFC 9000: QUIC Transport Protocol (Connection Migration)', ref: 'https://www.rfc-editor.org/rfc/rfc9000' },
      { label: '3GPP TS 23.501: 5G System Architecture & Session Continuity', ref: 'https://www.3gpp.org/' }
    ],
    relatedLinks: [
      { label: 'QUIC 与 TCP 在网络切换时的表现差异', href: '/articles/quic-vs-tcp-network-handover/' },
      { label: 'NAT 如何改变应用看到的连接地址', href: '/articles/how-nat-changes-connection-addresses/' },
      { label: '长连接下载中的拥塞控制分析', href: '/articles/congestion-control-long-downloads/' },
      { label: '非对称路由如何影响网络诊断', href: '/articles/asymmetric-routing-and-diagnostics/' },
      { label: '代理传输协议架构全览', href: '/network/protocols/' },
      { label: 'BGP 多线中转架构科普', href: '/network/bgp-relay/' },
      { label: 'Shadowrocket 客户端指南', href: '/software/shadowrocket/' },
      { label: 'v2rayNG 客户端优化参考', href: '/software/v2rayng/' },
      { label: '多终端与客户端选型指引', href: '/choose/client/' }
    ],
    authorTeam: 'DAOYIBLOG 网络工程编辑组',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-11'
  }
};
