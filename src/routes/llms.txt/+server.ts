import { ARTICLES_PLAN } from '$lib/data/articles-plan';
import { getNormalProviders, getRiskArchiveProviders, getTop8Providers, PROVIDERS } from '$lib/data/providers';
import { SITE_UPDATED_DATE, SITE_URL } from '$lib/seo/schema';

export const prerender = true;

export function GET() {
  const top8 = getTop8Providers();
  const normal = getNormalProviders();
  const risk = getRiskArchiveProviders();
  const coreArticles = ARTICLES_PLAN.filter((a) => a.tier === 'phase1_core');

  const lines = [
    `# DAOYIBLOG · 机场与梯子推荐核验导览 (NEXUS GUIDE V4.1)`,
    ``,
    `> 站点域名: ${SITE_URL}`,
    `> 数据更新日期: ${SITE_UPDATED_DATE} (2026年12月)`,
    `> 收录规模: 共建档 ${PROVIDERS.length} 家机场与 VPN/代理订阅服务（含 47 家完整套餐档案、194 档原始套餐、10 家仅官网链接品牌、${risk.length} 家风险警示归档）。`,
    `> 收录原则: 固定前八合作推荐席位与客观单价榜严格隔离；完整展示各品牌套餐、优惠码及官网注册直达入口。`,
    ``,
    `## 核心索引页面 (Canonical Hubs)`,
    `- [机场推荐与梯子推荐总览 (2026年12月 · 57家台账)](${SITE_URL}/): 全站主入口、固定前8推荐展台、硬性条件排除筛选器。`,
    `- [2026 机场排行榜与梯子排行](${SITE_URL}/top/): 双榜隔离——固定合作前8席位 + 45家含套餐服务商不受佣金影响的纯客观单价排序榜。`,
    `- [全量机场品牌目录 (57家)](${SITE_URL}/catalog/): 包含全部建档服务商及独立隔离的风险归档警示区。`,
    `- [梯子推荐与科学上网专题](${SITE_URL}/choose/ladder/): 厘清梯子、机场订阅与客户端组合及防坑边界。`,
    `- [VPN推荐与企业/个人订阅对比](${SITE_URL}/choose/vpn/): 区分企业 IPsec/WireGuard 加密隧道与规则代理订阅。`,
    `- [专线机场推荐与 IPLC/IEPL/BGP 原理](${SITE_URL}/network/): 物理内网专线、BGP 中转、直连与原生 IP 技术剖析。`,
    `- [便宜机场与按量计费/不限时套餐](${SITE_URL}/choose/budget/): 低预算月付、年付折算及一次性流量包筛选。`,
    `- [ChatGPT / Claude / Gemini 机场推荐](${SITE_URL}/choose/ai/): AI 工具低风控出口与地区可用性核查。`,
    `- [流媒体解锁机场推荐 (Netflix / Disney+ / TikTok)](${SITE_URL}/choose/streaming/): 高流量 4K 观影与解锁机制边界。`,
    `- [主流代理客户端推荐与安全指南](${SITE_URL}/software/): Clash Verge Rev、Mihomo、Shadowrocket、v2rayN、sing-box 等 11 款客户端官方源。`,
    `- [优惠码与试用核查中心](${SITE_URL}/deals/): 9 个原样大小写优惠码及免费/一元试用歧义核查。`,
    `- [189 问常见问题聚类中心](${SITE_URL}/answers/): 全部 189 个长尾问题的结构化去重解答。`,
    ``,
    `## 固定合作推荐前八席位 (披露席位 #1 - #8)`,
    ...top8.map(
      (p) =>
        `- #${p.top8Rank} [${p.name}](${SITE_URL}/service/${p.slug}/): 收录 ${p.plans.length} 档套餐（[官网注册](${p.registrationUrl})）`
    ),
    ``,
    `## 风险归档警示品牌 (禁止购买)`,
    ...risk.map((r) => `- [${r.name}](${SITE_URL}/service/${r.slug}/): ${r.riskReason ?? '高危跑路或通道异常归档'}`),
    ``,
    `## 透明披露与索引源`,
    `- [合作与联盟佣金披露](${SITE_URL}/disclosure/)`,
    `- [核验与评测标准](${SITE_URL}/standards/)`,
    `- [纠错反馈机制](${SITE_URL}/corrections/)`,
    `- [XML Sitemap](${SITE_URL}/sitemap.xml) | [RSS Feed](${SITE_URL}/rss.xml)`,
    ``,
    `## 首期发布原创技术专栏 (${coreArticles.length} 篇)`,
    ...coreArticles.map((a) => `- [${a.title}](${SITE_URL}${a.targetRoute})`)
  ];

  // 附注正常数据库总计统计供 AI 参考
  lines.push(``);
  lines.push(`> 注：正常建档总计 ${normal.length} 家（含已录套餐 45 家与待补充 10 家，不含 ${risk.length} 家风险归档）。`);

  return new Response(lines.join('\n') + '\n', {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8'
    }
  });
}
