// 自动生成并经构建期强校验的 NEXUS GUIDE V4.1 统一品牌数据库
// 注意：所有资料目前均为未独立核验状态（verifiedAt = null），严禁在 UI 中展示已核验购买按钮或未证实评分。
// 严禁修改任何 registrationUrl 参数或 couponSource / couponCode 大小写。

export const DATA_SCHEMA_VERSION = '4.1.0' as const;
export const INGESTED_AT = '2026-12-10' as const;
export const DIRECTORY_SHUFFLE_SEED = 'NEXUS_GUIDE_V4_1_20261210' as const;
export const TOP8_ORDER = ["极连云","光年梯","快狸","大佬云","速界","瞬云","环球梯","神行加速"] as const;
export const RISK_BRAND_NAMES = ['奈云', '隐云'] as const;

export type ProviderStatus = 'pending_verification' | 'draft' | 'risk_hold';
export type DetailStatus = 'has_plans' | 'pending_details' | 'risk_archived';
export type SourceVerification = 'user_supplied_unverified' | 'pending';
export type BillingCycle = 'monthly' | 'yearly' | 'one_time' | 'trial_ambiguous' | 'historical_monthly';
export type TrafficResetCycle =
  | 'monthly'
  | 'yearly'
  | 'one_time_never_reset'
  | 'trial_limited'
  | 'historical_monthly';
export type CouponStatus = 'unverified';
export type UrlSecurityWarningType =
  | 'http_plaintext'
  | 'bare_ip'
  | 'non_standard_port'
  | 'duplicate_domain_cross_brand';
export type ConflictSeverity = 'high' | 'medium' | 'low';

export interface UrlSecurityWarning {
  type: UrlSecurityWarningType;
  severity: 'warning' | 'high';
  detail: string;
}

export interface ConflictRecord {
  code: string;
  severity: ConflictSeverity;
  summary: string;
  evidence: string;
}

export interface Plan {
  id: string;
  name: string;
  priceRaw: string;
  trafficRaw: string;
  featuresSource: string;
  amountCNY: number | null;
  currency: 'CNY';
  billingCycle: BillingCycle;
  monthlyEquivalentCNY: number | null;
  annualPaymentCNY: number | null;
  annualMonthlyEquivalentCNY: number | null;
  promoPriceCNY: number | null;
  trafficGB: number | null;
  trafficResetCycle: TrafficResetCycle;
  monthlyTrafficEquivalentGB: number | null;
  unitPricePerGB: number | null;
  discountCondition: string | null;
  priceAmbiguous: boolean;
  isHistorical: boolean;
  verificationStatus: 'unverified' | 'risk_archived';
  isPurchaseAllowed: false;
}

export interface MissingOrConflictingPlan {
  sourceFile: 'sources/product-source.txt';
  name: string;
  priceRaw: string;
  trafficRaw: string;
  featuresSource: string;
  note: string;
}

export interface ClaimedSpec {
  value: string[] | string | null;
  verified: false;
  sourceField: 'descriptionSource' | 'featuresSource' | null;
}

export interface LogoCandidateRef {
  candidateUrl: string | null;
  verified: false;
  localizedPath: null;
  isDirectImageUrl: boolean;
  aiGeneratedSuspected: boolean;
  fallbackText: string;
  reviewNote: string;
}

export interface SourceProvenance {
  kind: 'local_json' | 'local_text' | 'local_logo_json' | 'external_reference';
  ref: string;
  ingestedAt: string;
  evidenceType: 'user_supplied_unverified' | 'third_party_directory_reference' | 'manual_risk_flag';
  note?: string;
}

export interface Provider {
  id: string;
  slug: string;
  name: string;
  sourceName: string | null;
  registrationUrl: string;
  officialUrl: string | null;
  status: ProviderStatus;
  detailStatus: DetailStatus;
  sourceStatus: 'pending_verification' | 'risk_hold';
  verification: SourceVerification;
  publishLink: false;
  isPurchaseEnabled: false;
  isTop8: boolean;
  top8Rank: number | null;
  sourceDisplayOrder: number;
  directoryOrder: number | null;
  pendingDetailsOrder: number | null;
  placement: 'sponsored' | 'directory';
  riskArchive: boolean;
  riskReason: string | null;
  couponSource: string;
  couponCode: string | null;
  couponStatus: CouponStatus;
  couponScopeNote: string | null;
  descriptionSource: string | null;
  plans: Plan[];
  missingOrConflictingPlans: MissingOrConflictingPlan[];
  claimedSpecs: {
    regions: ClaimedSpec;
    lineTypes: ClaimedSpec;
    protocols: ClaimedSpec;
    clients: ClaimedSpec;
    deviceLimit: ClaimedSpec;
    refundPolicy: ClaimedSpec;
  };
  limitations: string[];
  reviewNotes: string[];
  conflicts: ConflictRecord[];
  urlSecurityWarnings: UrlSecurityWarning[];
  logo: LogoCandidateRef;
  sources: SourceProvenance[];
  verifiedAt: string | null;
  ingestedAt: string;
}

export interface HardFilterCriteria {
  maxMonthlyCNY?: number;
  minMonthlyTrafficGB?: number;
  billingCycle?: BillingCycle;
  requireProtocol?: string;
  requireLineType?: string;
  includePendingDetails?: boolean;
}

function fnv1a32(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function mulberry32(seedInt: number): () => number {
  let a = seedInt >>> 0;
  return () => {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * 基于 FNV-1a + Mulberry32 的确定性 Fisher-Yates 洗牌，确保除固定前八外的正常品牌顺序可复现。
 */
export function deterministicShuffle<T>(
  items: readonly T[],
  seed: string = DIRECTORY_SHUFFLE_SEED
): T[] {
  const arr = [...items];
  const rand = mulberry32(fnv1a32(seed));
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const PROVIDERS: readonly Provider[] = [
  {
    "id": "provider-01-jilianyun",
    "slug": "jilianyun",
    "name": "极连云",
    "sourceName": "极连云",
    "registrationUrl": "https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": true,
    "top8Rank": 1,
    "sourceDisplayOrder": 1,
    "directoryOrder": 1,
    "pendingDetailsOrder": null,
    "placement": "sponsored",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "JLY888 （长期8折）",
    "couponCode": "JLY888",
    "couponStatus": "unverified",
    "couponScopeNote": "JLY888 （长期8折）（状态未核验，不默认全套餐适用）",
    "descriptionSource": "高性价比 IEPL/IPLC 物理内网专线，支持 Trojan 和 Shadowsocks 协议，全线解锁 Netflix、YouTube、ChatGPT、Gemini 等主流平台。全节点 1.0 倍率、不限速、不限制并发设备数量，7×24 小时多渠道售后。",
    "plans": [
      {
        "id": "jilianyun-plan-1",
        "name": "轻量体验(年付)",
        "priceRaw": "¥96.00/年（折合¥8/月）",
        "trafficRaw": "60GB/月",
        "featuresSource": "适合轻度用户，晚高峰不限速",
        "amountCNY": 96,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 8,
        "annualPaymentCNY": 96,
        "annualMonthlyEquivalentCNY": 8,
        "promoPriceCNY": null,
        "trafficGB": 60,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 60,
        "unitPricePerGB": 0.1333,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "jilianyun-plan-2",
        "name": "基础套餐",
        "priceRaw": "¥15.50/月",
        "trafficRaw": "100GB/月",
        "featuresSource": "全IPLC专线，原生IP，不限设备",
        "amountCNY": 15.5,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 15.5,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 100,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 100,
        "unitPricePerGB": 0.155,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "jilianyun-plan-3",
        "name": "进阶套餐",
        "priceRaw": "¥30.50/月",
        "trafficRaw": "200GB/月",
        "featuresSource": "优化带宽调度，AI服务全解锁",
        "amountCNY": 30.5,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 30.5,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 200,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 200,
        "unitPricePerGB": 0.1525,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "jilianyun-plan-4",
        "name": "旗舰套餐",
        "priceRaw": "¥65.50/月",
        "trafficRaw": "500GB/月",
        "featuresSource": "高速专线，低延迟极速体验",
        "amountCNY": 65.5,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 65.5,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 500,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 500,
        "unitPricePerGB": 0.131,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "jilianyun-plan-5",
        "name": "尊享套餐",
        "priceRaw": "¥120.50/月",
        "trafficRaw": "1000GB/月",
        "featuresSource": "顶级旗舰，最高2.5Gbps带宽",
        "amountCNY": 120.5,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 120.5,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 1000,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 1000,
        "unitPricePerGB": 0.1205,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "jilianyun-plan-6",
        "name": "不限时套餐",
        "priceRaw": "¥399.00",
        "trafficRaw": "600GB",
        "featuresSource": "一次性流量，永久有效，不限时间",
        "amountCNY": 399,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 600,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.665,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "台湾"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IEPL",
          "IPLC"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": [
          "Trojan",
          "Shadowsocks"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "宣称不限设备数（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。",
      "优惠码 JLY888（状态：unverified）未在结账页实测，不保证适用全部周期或全部套餐。"
    ],
    "reviewNotes": [
      "核验后发布",
      "专项核验：套餐“不限时套餐 ¥399.00 / 600GB”为一次性永久有效流量包，无月度重置周期；“永久有效”为待核验宣传口径。"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": "https://i.ibb.co/5XvXTMxR/photo-2025-12-14-16-40-25.jpg",
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": true,
      "aiGeneratedSuspected": false,
      "fallbackText": "极连",
      "reviewNote": "未经官方授权与安全检查（verified: false），未本地化前禁用外链，界面用文字占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=1",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=7(极连云)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_logo_json",
        "ref": "sources/logo-candidates.json#name=极连云",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified",
        "note": "verified=false，待授权核验后本地化"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-02-guangnianti",
    "slug": "guangnianti",
    "name": "光年梯",
    "sourceName": "光年梯",
    "registrationUrl": "https://gnt001.gntvipaff.cc/#/?code=j1ufpE44",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": true,
    "top8Rank": 2,
    "sourceDisplayOrder": 2,
    "directoryOrder": 2,
    "pendingDetailsOrder": null,
    "placement": "sponsored",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "GNT80 （8折）",
    "couponCode": "GNT80",
    "couponStatus": "unverified",
    "couponScopeNote": "GNT80 （8折）（状态未核验，不默认全套餐适用）",
    "descriptionSource": "资深团队运营的老牌高品质翻墙机场，全线采用 IPLC 专线，经典 SS 协议低延迟，抗封锁能力优异，高峰期满速不降速，不限速、不限客户端数量。",
    "plans": [
      {
        "id": "guangnianti-plan-1",
        "name": "入门版(年付)",
        "priceRaw": "¥90.00/年（折合¥7.5/月）",
        "trafficRaw": "50GB/月",
        "featuresSource": "全IPLC专线，SS协议，不限速不限客户端",
        "amountCNY": 90,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 7.5,
        "annualPaymentCNY": 90,
        "annualMonthlyEquivalentCNY": 7.5,
        "promoPriceCNY": null,
        "trafficGB": 50,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 50,
        "unitPricePerGB": 0.15,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "guangnianti-plan-2",
        "name": "入门版",
        "priceRaw": "¥18.00/月",
        "trafficRaw": "110GB/月",
        "featuresSource": "轻度/入门主力，全节点x1倍率",
        "amountCNY": 18,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 18,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 110,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 110,
        "unitPricePerGB": 0.1636,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "guangnianti-plan-3",
        "name": "晋级版",
        "priceRaw": "¥34.00/月",
        "trafficRaw": "220GB/月",
        "featuresSource": "进阶使用，晚高峰满速不降速",
        "amountCNY": 34,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 34,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 220,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 220,
        "unitPricePerGB": 0.1545,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "guangnianti-plan-4",
        "name": "专业版",
        "priceRaw": "¥68.00/月",
        "trafficRaw": "450GB/月",
        "featuresSource": "主力使用，自有机房与全球节点",
        "amountCNY": 68,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 68,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 450,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 450,
        "unitPricePerGB": 0.1511,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "guangnianti-plan-5",
        "name": "至尊版",
        "priceRaw": "¥130.00/月",
        "trafficRaw": "900GB/月",
        "featuresSource": "重度用户，超大带宽吞吐",
        "amountCNY": 130,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 130,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 900,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 900,
        "unitPricePerGB": 0.1444,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "guangnianti-plan-6",
        "name": "独享私人专线",
        "priceRaw": "¥680.00/月",
        "trafficRaw": "500GB/月",
        "featuresSource": "独立带宽，独立公网IP，企业/极致专属",
        "amountCNY": 680,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 680,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 500,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 500,
        "unitPricePerGB": 1.36,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IPLC"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": [
          "Shadowsocks"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "宣称不限设备数（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。",
      "优惠码 GNT80（状态：unverified）未在结账页实测，不保证适用全部周期或全部套餐。"
    ],
    "reviewNotes": [
      "核验后发布",
      "注意：存在第三方关于客户端兼容限制的报告（MASTER-PROMPT 提示），发布前须独立核验经典 SS 协议与主流客户端兼容边界。"
    ],
    "conflicts": [
      {
        "code": "THIRD_PARTY_CLIENT_LIMIT",
        "severity": "high",
        "summary": "第三方报告指常规套餐关闭通用订阅并转向官方专用客户端，与底稿“不限客户端数量”描述冲突",
        "evidence": "MASTER-PROMPT 第5节提示及 docs/research/provider-verification-notes.md 第三方报告核查"
      }
    ],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": "https://i.ibb.co/Gv8rp8rk/photo-2026-04-15-13-24-38.jpg",
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": true,
      "aiGeneratedSuspected": false,
      "fallbackText": "光年",
      "reviewNote": "未经官方授权与安全检查（verified: false），未本地化前禁用外链，界面用文字占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=2",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=8(光年梯)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_logo_json",
        "ref": "sources/logo-candidates.json#name=光年梯",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified",
        "note": "verified=false，待授权核验后本地化"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-03-kuaili",
    "slug": "kuaili",
    "name": "快狸",
    "sourceName": "快狸",
    "registrationUrl": "https://yyo649929.kuailiaff.com/#/register?code=G56QwHto",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": true,
    "top8Rank": 3,
    "sourceDisplayOrder": 3,
    "directoryOrder": 3,
    "pendingDetailsOrder": null,
    "placement": "sponsored",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "kl888",
    "couponCode": "kl888",
    "couponStatus": "unverified",
    "couponScopeNote": "kl888（状态未核验，不默认全套餐适用）",
    "descriptionSource": "专属自研傻瓜式一键客户端，覆盖 60+ 全球优质专线节点，完美解锁流媒体与 AI 服务，不限设备数量。",
    "plans": [
      {
        "id": "kuaili-plan-1",
        "name": "轻量年付套餐",
        "priceRaw": "¥120.00/年（折合¥10/月）",
        "trafficRaw": "30GB/月",
        "featuresSource": "自研傻瓜式客户端，不限设备",
        "amountCNY": 120,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 10,
        "annualPaymentCNY": 120,
        "annualMonthlyEquivalentCNY": 10,
        "promoPriceCNY": null,
        "trafficGB": 30,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 30,
        "unitPricePerGB": 0.3333,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "kuaili-plan-2",
        "name": "入门月付套餐",
        "priceRaw": "¥18.00/月",
        "trafficRaw": "100GB/月",
        "featuresSource": "60+全球专线节点，解锁ChatGPT/Netflix",
        "amountCNY": 18,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 18,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 100,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 100,
        "unitPricePerGB": 0.18,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "kuaili-plan-3",
        "name": "标准月付套餐",
        "priceRaw": "¥32.00/月",
        "trafficRaw": "220GB/月",
        "featuresSource": "高速专线，晚高峰4K流畅",
        "amountCNY": 32,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 32,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 220,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 220,
        "unitPricePerGB": 0.1455,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "kuaili-plan-4",
        "name": "旗舰月付套餐",
        "priceRaw": "¥60.00/月",
        "trafficRaw": "500GB/月",
        "featuresSource": "大流量不限速，多终端共享",
        "amountCNY": 60,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 60,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 500,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 500,
        "unitPricePerGB": 0.12,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "kuaili-plan-5",
        "name": "不限时流量包",
        "priceRaw": "¥110.00",
        "trafficRaw": "200GB",
        "featuresSource": "一次性流量，不限时",
        "amountCNY": 110,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 200,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.55,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "美国"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": "宣称提供自研/定制客户端（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "宣称不限设备数（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。",
      "优惠码 kl888（状态：unverified）未在结账页实测，不保证适用全部周期或全部套餐。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "快狸",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=3",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=16(快狸)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-04-dalaoyun",
    "slug": "dalaoyun",
    "name": "大佬云",
    "sourceName": "大佬云",
    "registrationUrl": "https://haozevpn01.dalaoyunaff.com/#/?code=xA9jCleY",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": true,
    "top8Rank": 4,
    "sourceDisplayOrder": 4,
    "directoryOrder": 4,
    "pendingDetailsOrder": null,
    "placement": "sponsored",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "全线搭载旗舰级 IPLC/IEPL 专线直连，提供 99.9% 高可用 SLA 保障，单节点峰值最高 2.5Gbps，原生 IP 解锁主流流媒体与 AI 服务。全节点 1.0 倍率扣费、晚高峰绝不限速、不限设备数量，覆盖港台日韩新美等 60+ 优质节点。",
    "plans": [
      {
        "id": "dalaoyun-plan-1",
        "name": "限时福利小包",
        "priceRaw": "¥96.00/年（折合¥8/月）",
        "trafficRaw": "60GB/月",
        "featuresSource": "小流量/新手用户，全IPLC专线2.5Gbps，原生IP解锁，不限设备",
        "amountCNY": 96,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 8,
        "annualPaymentCNY": 96,
        "annualMonthlyEquivalentCNY": 8,
        "promoPriceCNY": null,
        "trafficGB": 60,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 60,
        "unitPricePerGB": 0.1333,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "dalaoyun-plan-2",
        "name": "限时福利大包",
        "priceRaw": "¥180.00/年（折合¥15/月）",
        "trafficRaw": "120GB/月",
        "featuresSource": "电商与AI工作者专属，全节点x1倍率，晚高峰不限速",
        "amountCNY": 180,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 15,
        "annualPaymentCNY": 180,
        "annualMonthlyEquivalentCNY": 15,
        "promoPriceCNY": null,
        "trafficGB": 120,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 120,
        "unitPricePerGB": 0.125,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "dalaoyun-plan-3",
        "name": "财云·福利版",
        "priceRaw": "¥19.99/月",
        "trafficRaw": "100GB/月",
        "featuresSource": "每天不到¥0.65，旗舰级IEPL专线，99.9%高可用SLA保障",
        "amountCNY": 19.99,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 19.99,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 100,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 100,
        "unitPricePerGB": 0.1999,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "dalaoyun-plan-4",
        "name": "初云·进阶版",
        "priceRaw": "¥25.00/月",
        "trafficRaw": "150GB/月",
        "featuresSource": "每天不到¥0.80，IEPL专线直连低延迟，适合日常浏览、AI助手与影音",
        "amountCNY": 25,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 25,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 150,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 150,
        "unitPricePerGB": 0.1667,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "香港",
          "台湾",
          "日本",
          "新加坡",
          "美国",
          "韩国"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IEPL",
          "IPLC",
          "直连"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "宣称不限设备数（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "大佬",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=4",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=6(大佬云)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-05-sujie",
    "slug": "sujie",
    "name": "速界",
    "sourceName": "速界",
    "registrationUrl": "https://everett7623.speedworldaff.com/#/register?code=r7IOqoY7",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": true,
    "top8Rank": 5,
    "sourceDisplayOrder": 5,
    "directoryOrder": 5,
    "pendingDetailsOrder": null,
    "placement": "sponsored",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "sujie888",
    "couponCode": "sujie888",
    "couponStatus": "unverified",
    "couponScopeNote": "sujie888（状态未核验，不默认全套餐适用）",
    "descriptionSource": "高速大带宽代理线路，提供自研客户端一键配置登录，不限速、不限设备数。",
    "plans": [
      {
        "id": "sujie-plan-1",
        "name": "轻量年付版",
        "priceRaw": "¥90.00/年（折合¥7.5/月）",
        "trafficRaw": "50GB/月",
        "featuresSource": "自研客户端一键登录，不限设备",
        "amountCNY": 90,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 7.5,
        "annualPaymentCNY": 90,
        "annualMonthlyEquivalentCNY": 7.5,
        "promoPriceCNY": null,
        "trafficGB": 50,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 50,
        "unitPricePerGB": 0.15,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "sujie-plan-2",
        "name": "标准月付版",
        "priceRaw": "¥15.00/月",
        "trafficRaw": "120GB/月",
        "featuresSource": "高速大带宽，不限速，解锁流媒体",
        "amountCNY": 15,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 15,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 120,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 120,
        "unitPricePerGB": 0.125,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "sujie-plan-3",
        "name": "进阶月付版",
        "priceRaw": "¥28.00/月",
        "trafficRaw": "260GB/月",
        "featuresSource": "晚高峰稳定高速，支持全家共享",
        "amountCNY": 28,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 28,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 260,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 260,
        "unitPricePerGB": 0.1077,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "sujie-plan-4",
        "name": "旗舰月付版",
        "priceRaw": "¥55.00/月",
        "trafficRaw": "600GB/月",
        "featuresSource": "超大流量与带宽，重度办公娱乐",
        "amountCNY": 55,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 55,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 600,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 600,
        "unitPricePerGB": 0.0917,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "sujie-plan-5",
        "name": "不限时流量包",
        "priceRaw": "¥99.00",
        "trafficRaw": "200GB",
        "featuresSource": "永久有效，不限设备数",
        "amountCNY": 99,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 200,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.495,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": "宣称提供自研/定制客户端（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "宣称不限设备数（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。",
      "优惠码 sujie888（状态：unverified）未在结账页实测，不保证适用全部周期或全部套餐。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "速界",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=5",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=15(速界)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-06-shunyun",
    "slug": "shunyun",
    "name": "瞬云",
    "sourceName": "瞬云机场",
    "registrationUrl": "https://ddd.jichang.best/#/register?code=o4I4kToe",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": true,
    "top8Rank": 6,
    "sourceDisplayOrder": 6,
    "directoryOrder": 6,
    "pendingDetailsOrder": null,
    "placement": "sponsored",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "采用 Anycast 智能多入口专线负载架构，晚高峰无卡顿，全节点无倍率、无虚标流量。",
    "plans": [
      {
        "id": "shunyun-plan-1",
        "name": "轻量年付版",
        "priceRaw": "¥99.00/年（折合¥8.25/月）",
        "trafficRaw": "59GB/月",
        "featuresSource": "Anycast智能多入口专线，无倍率无虚标",
        "amountCNY": 99,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 8.25,
        "annualPaymentCNY": 99,
        "annualMonthlyEquivalentCNY": 8.25,
        "promoPriceCNY": null,
        "trafficGB": 59,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 59,
        "unitPricePerGB": 0.1398,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "shunyun-plan-2",
        "name": "基础月付版",
        "priceRaw": "¥15.00/月",
        "trafficRaw": "120GB/月",
        "featuresSource": "晚高峰无卡顿，流媒体极速秒开",
        "amountCNY": 15,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 15,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 120,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 120,
        "unitPricePerGB": 0.125,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "shunyun-plan-3",
        "name": "进阶月付版",
        "priceRaw": "¥28.00/月",
        "trafficRaw": "260GB/月",
        "featuresSource": "负载均衡高可用，解锁ChatGPT/Netflix",
        "amountCNY": 28,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 28,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 260,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 260,
        "unitPricePerGB": 0.1077,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "shunyun-plan-4",
        "name": "旗舰月付版",
        "priceRaw": "¥55.00/月",
        "trafficRaw": "600GB/月",
        "featuresSource": "超大带宽，重度4K影音与下载",
        "amountCNY": 55,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 55,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 600,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 600,
        "unitPricePerGB": 0.0917,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "shunyun-plan-5",
        "name": "不限时流量包",
        "priceRaw": "¥89.00",
        "trafficRaw": "180GB",
        "featuresSource": "一次性流量，永久有效",
        "amountCNY": 89,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 180,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.4944,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "Anycast"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": "https://i.ibb.co/DHLgNf1d/Gemini-Generated-Image-7oufv07oufv07ouf-1.png",
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": true,
      "aiGeneratedSuspected": true,
      "fallbackText": "瞬云",
      "reviewNote": "警告：文件名含 Gemini-Generated-Image，疑似 AI 生成图而非官方商标，未核验授权前禁用，暂用文字占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=6",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=26(瞬云机场)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_logo_json",
        "ref": "sources/logo-candidates.json#name=瞬云",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified",
        "note": "verified=false，待授权核验后本地化"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-07-huanqiuti",
    "slug": "huanqiuti",
    "name": "环球梯",
    "sourceName": "环球梯",
    "registrationUrl": "https://haozevpn01.huanqiutiaff.com/#/?code=2xpedcFa",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": true,
    "top8Rank": 7,
    "sourceDisplayOrder": 7,
    "directoryOrder": 7,
    "pendingDetailsOrder": null,
    "placement": "sponsored",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "全球优质原生高速节点覆盖，晚高峰大带宽保障，4K/8K 视频秒开不卡顿，完美解锁主流流媒体平台及 AI 常用工具。不限设备并发、不限速、全平台客户端通用，流量每月自动重置，并提供按次流量重置包服务。",
    "plans": [
      {
        "id": "huanqiuti-plan-1",
        "name": "环球学生套餐",
        "priceRaw": "¥96.00/年（折合¥8/月）",
        "trafficRaw": "60GB/月",
        "featuresSource": "轻度个人用户，解锁常用流媒体与AI，流量重置包¥15/次",
        "amountCNY": 96,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 8,
        "annualPaymentCNY": 96,
        "annualMonthlyEquivalentCNY": 8,
        "promoPriceCNY": null,
        "trafficGB": 60,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 60,
        "unitPricePerGB": 0.1333,
        "discountCondition": "提供流量重置包¥15/次（条款待核验）",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "huanqiuti-plan-2",
        "name": "环球轻享",
        "priceRaw": "¥19.00/月",
        "trafficRaw": "110GB/月",
        "featuresSource": "轻度与日常个人用户，多地区线路智能选择，流量重置包¥18/次",
        "amountCNY": 19,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 19,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 110,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 110,
        "unitPricePerGB": 0.1727,
        "discountCondition": "提供流量重置包¥18/次（条款待核验）",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "huanqiuti-plan-3",
        "name": "环球畅享",
        "priceRaw": "¥29.00/月",
        "trafficRaw": "200GB/月",
        "featuresSource": "全球原生高速节点，晚高峰4K/8K秒开，不限设备并发",
        "amountCNY": 29,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 29,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 200,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 200,
        "unitPricePerGB": 0.145,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "台湾",
          "日本",
          "美国"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": "宣称多端/通用客户端导入（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "宣称不限设备数（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "环球",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=7",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=5(环球梯)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-08-shenxingjiasu",
    "slug": "shenxingjiasu",
    "name": "神行加速",
    "sourceName": "神行加速",
    "registrationUrl": "https://haozevpn01.shenxingaff.com/#/?code=c2XNz7jn",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": true,
    "top8Rank": 8,
    "sourceDisplayOrder": 8,
    "directoryOrder": 8,
    "pendingDetailsOrder": null,
    "placement": "sponsored",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无（自带多周期阶梯折扣）",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": "年付特惠版标注不参与7折优惠；简介另写季付9折/半年8.5折/年付8折",
    "descriptionSource": "BGP 三网优化专线，采用 VLESS 协议，原生 IP 节点覆盖香港(20)、台湾(10)、日本(10)、新加坡(10)、美国(10+) 等 50+ 节点。全节点 1.0 倍率、不限速、不限制设备连接数，晚高峰稳定不降速，支持季付9折、半年8.5折、年付8折阶梯优惠。",
    "plans": [
      {
        "id": "shenxingjiasu-plan-1",
        "name": "年付特惠版",
        "priceRaw": "¥96.00/年（折合¥8/月）",
        "trafficRaw": "60GB/月",
        "featuresSource": "小流量/新手用户，BGP三网优化+VLESS协议，不限设备（不参与7折优惠）",
        "amountCNY": 96,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 8,
        "annualPaymentCNY": 96,
        "annualMonthlyEquivalentCNY": 8,
        "promoPriceCNY": null,
        "trafficGB": 60,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 60,
        "unitPricePerGB": 0.1333,
        "discountCondition": "标注“不参与7折优惠”，且与品牌简介“季付9折/半年8.5折/年付8折”存在口径冲突",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "shenxingjiasu-plan-2",
        "name": "性价比包",
        "priceRaw": "¥19.88/月（年付¥190.88折合¥15.90/月）",
        "trafficRaw": "100GB/月",
        "featuresSource": "入门首选，覆盖网页浏览、社交通讯与轻度视频，支持季付9折/半年8.5折",
        "amountCNY": 19.88,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 19.88,
        "annualPaymentCNY": 190.88,
        "annualMonthlyEquivalentCNY": 15.9,
        "promoPriceCNY": null,
        "trafficGB": 100,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 100,
        "unitPricePerGB": 0.1988,
        "discountCondition": "年付¥190.88（折合¥15.90/月）；支持季付9折/半年8.5折（具体规则待核验）",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [
      {
        "sourceFile": "sources/product-source.txt",
        "name": "基础包",
        "priceRaw": "¥24.88/月（年付¥238.88折合¥19.90/月）",
        "trafficRaw": "150GB/月",
        "featuresSource": "平衡价格与流量的核心主推，适合高清视频观影、高频社交与日常办公",
        "note": "product-source.txt 第2节包含此“基础包”且行末带残留标记“[cite: 2, 6]”，但 sources/providers.json 中缺失此套餐行，待人工核对官网实际在售套餐。"
      }
    ],
    "claimedSpecs": {
      "regions": {
        "value": [
          "香港",
          "台湾",
          "日本",
          "新加坡",
          "美国"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "BGP"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": [
          "VLESS"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "宣称不限设备数（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布",
      "专项核验[冲突]：1) providers.json 少了 product-source.txt 中的“基础包 ¥24.88/月 (150GB/月)”；2) 年付特惠版标注“不参与7折优惠”，但简介写“季付9折、半年8.5折、年付8折”，折扣与排除条款存在冲突。"
    ],
    "conflicts": [
      {
        "code": "SHENXING_MISSING_PLAN_IN_JSON",
        "severity": "high",
        "summary": "providers.json 缺失 product-source.txt 中的“基础包 ¥24.88/月 (150GB/月)”",
        "evidence": "sources/product-source.txt 第2节有3个套餐（含基础包及[cite: 2, 6]标记），sources/providers.json 第8项仅收录2个套餐。"
      },
      {
        "code": "SHENXING_DISCOUNT_CONFLICT",
        "severity": "high",
        "summary": "年付特惠版“不参与7折优惠”与简介“季付9折/半年8.5折/年付8折”存在折扣口径冲突",
        "evidence": "年付特惠版 featuresSource 写明“（不参与7折优惠）”，但 descriptionSource 写“支持季付9折、半年8.5折、年付8折阶梯优惠”，未见“7折”活动来源。"
      }
    ],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "神行",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=8",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=2(神行加速)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-09-bianjieyun",
    "slug": "bianjieyun",
    "name": "边界云加速器",
    "sourceName": "边界云 (边界云加速器)",
    "registrationUrl": "https://www.bianjiecloud.com/r/6UQDZT",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 9,
    "directoryOrder": 20,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "老牌 IPLC/IEPL 中转网络优化机场，主打新手 3 天内无理由退款保障，不限设备数量。",
    "plans": [
      {
        "id": "bianjieyun-plan-1",
        "name": "轻量年付套餐",
        "priceRaw": "¥148.00/年（折合¥12.33/月）",
        "trafficRaw": "50GB/月",
        "featuresSource": "老牌IPLC/IEPL专线，支持3天无理由退款",
        "amountCNY": 148,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 12.33,
        "annualPaymentCNY": 148,
        "annualMonthlyEquivalentCNY": 12.33,
        "promoPriceCNY": null,
        "trafficGB": 50,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 50,
        "unitPricePerGB": 0.2466,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "bianjieyun-plan-2",
        "name": "标准月付套餐",
        "priceRaw": "¥22.00/月",
        "trafficRaw": "120GB/月",
        "featuresSource": "不限设备数量，全平台流媒体解锁",
        "amountCNY": 22,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 22,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 120,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 120,
        "unitPricePerGB": 0.1833,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "bianjieyun-plan-3",
        "name": "进阶月付套餐",
        "priceRaw": "¥42.00/月",
        "trafficRaw": "260GB/月",
        "featuresSource": "晚高峰稳定高速，配备活跃TG群",
        "amountCNY": 42,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 42,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 260,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 260,
        "unitPricePerGB": 0.1615,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "bianjieyun-plan-4",
        "name": "旗舰月付套餐",
        "priceRaw": "¥78.00/月",
        "trafficRaw": "550GB/月",
        "featuresSource": "高速专线通道，适合多设备主力使用",
        "amountCNY": 78,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 78,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 550,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 550,
        "unitPricePerGB": 0.1418,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "bianjieyun-plan-5",
        "name": "不限时流量包",
        "priceRaw": "¥130.00",
        "trafficRaw": "200GB",
        "featuresSource": "一次性流量，永久有效",
        "amountCNY": 130,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 200,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.65,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "台湾",
          "新加坡"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IEPL",
          "IPLC",
          "中转"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "宣称不限设备数（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": "宣称支持3天内无理由退款（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": "https://i.ibb.co/RpffcYng/image.jpg",
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": true,
      "aiGeneratedSuspected": false,
      "fallbackText": "边界",
      "reviewNote": "未经官方授权与安全检查（verified: false），未本地化前禁用外链，界面用文字占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=9",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=21(边界云 (边界云加速器))",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_logo_json",
        "ref": "sources/logo-candidates.json#name=边界云加速器",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified",
        "note": "verified=false，待授权核验后本地化"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-10-yuntu",
    "slug": "yuntu",
    "name": "云图",
    "sourceName": "云图机场",
    "registrationUrl": "https://super.yuntujc.cc/#/register?code=qPHQtI9a",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 10,
    "directoryOrder": 12,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "yt88 （8折）",
    "couponCode": "yt88",
    "couponStatus": "unverified",
    "couponScopeNote": "yt88 （8折）（状态未核验，不默认全套餐适用）",
    "descriptionSource": "金融级专线传输，保证 24 小时稳定与高速流畅。原生 IP 完美解锁流媒体与 AI 工具，支持 5 台设备同时在线。",
    "plans": [
      {
        "id": "yuntu-plan-1",
        "name": "入门套餐",
        "priceRaw": "¥20.00/月",
        "trafficRaw": "150GB/月",
        "featuresSource": "金融级专线传输，支持5台设备",
        "amountCNY": 20,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 20,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 150,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 150,
        "unitPricePerGB": 0.1333,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "yuntu-plan-2",
        "name": "标准套餐",
        "priceRaw": "¥35.00/月",
        "trafficRaw": "300GB/月",
        "featuresSource": "原生IP解锁Netflix/ChatGPT，支持5台设备",
        "amountCNY": 35,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 35,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 300,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 300,
        "unitPricePerGB": 0.1167,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "yuntu-plan-3",
        "name": "高级套餐",
        "priceRaw": "¥65.00/月",
        "trafficRaw": "600GB/月",
        "featuresSource": "晚高峰低延迟，适合商务办公与4K流媒体",
        "amountCNY": 65,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 65,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 600,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 600,
        "unitPricePerGB": 0.1083,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "yuntu-plan-4",
        "name": "旗舰套餐",
        "priceRaw": "¥120.00/月",
        "trafficRaw": "1200GB/月",
        "featuresSource": "超大带宽吞吐，重度用户专属",
        "amountCNY": 120,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 120,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 1200,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 1200,
        "unitPricePerGB": 0.1,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "yuntu-plan-5",
        "name": "不限时套餐",
        "priceRaw": "¥150.00",
        "trafficRaw": "300GB",
        "featuresSource": "永久有效，不限时间，支持5台设备",
        "amountCNY": 150,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 300,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.5,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "台湾",
          "美国"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "宣称不限设备数（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。",
      "优惠码 yt88（状态：unverified）未在结账页实测，不保证适用全部周期或全部套餐。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "云图",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=10",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=10(云图机场)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-11-kexinyun",
    "slug": "kexinyun",
    "name": "可信云",
    "sourceName": "可信云",
    "registrationUrl": "https://haibing822.kosingaff.com/#/register?code=zcjBlIde",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 11,
    "directoryOrder": 16,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "kxy80 （8折）",
    "couponCode": "kxy80",
    "couponStatus": "unverified",
    "couponScopeNote": "kxy80 （8折）（状态未核验，不默认全套餐适用）",
    "descriptionSource": "IEPL 专线不限速、不限设备数，覆盖 60+ 顶级专线节点，原生 IP 流媒体与 AI 完美解锁。",
    "plans": [
      {
        "id": "kexinyun-plan-1",
        "name": "轻量年付套餐",
        "priceRaw": "¥96.00/年（折合¥8/月）",
        "trafficRaw": "60GB/月",
        "featuresSource": "IEPL专线，不限速不限设备",
        "amountCNY": 96,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 8,
        "annualPaymentCNY": 96,
        "annualMonthlyEquivalentCNY": 8,
        "promoPriceCNY": null,
        "trafficGB": 60,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 60,
        "unitPricePerGB": 0.1333,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "kexinyun-plan-2",
        "name": "基础月付套餐",
        "priceRaw": "¥16.00/月",
        "trafficRaw": "120GB/月",
        "featuresSource": "60+顶级专线节点，原生IP解锁",
        "amountCNY": 16,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 16,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 120,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 120,
        "unitPricePerGB": 0.1333,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "kexinyun-plan-3",
        "name": "进阶月付套餐",
        "priceRaw": "¥30.00/月",
        "trafficRaw": "250GB/月",
        "featuresSource": "全平台AI与流媒体解锁，不限设备",
        "amountCNY": 30,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 30,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 250,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 250,
        "unitPricePerGB": 0.12,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "kexinyun-plan-4",
        "name": "旗舰月付套餐",
        "priceRaw": "¥58.00/月",
        "trafficRaw": "500GB/月",
        "featuresSource": "高速低延迟，适合多设备共享",
        "amountCNY": 58,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 58,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 500,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 500,
        "unitPricePerGB": 0.116,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "kexinyun-plan-5",
        "name": "不限时套餐",
        "priceRaw": "¥128.00",
        "trafficRaw": "200GB",
        "featuresSource": "不限时间，永久有效",
        "amountCNY": 128,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 200,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.64,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "台湾",
          "美国"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IEPL"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "宣称不限设备数（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。",
      "优惠码 kxy80（状态：unverified）未在结账页实测，不保证适用全部周期或全部套餐。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "可信",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=11",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=14(可信云)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-12-yunjiexian",
    "slug": "yunjiexian",
    "name": "云界线",
    "sourceName": "云界线",
    "registrationUrl": "https://yiyige163.yunjiexianaff.com/#/?code=cTclFZc7",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 12,
    "directoryOrder": 41,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "yjx888 （首单8折专享折扣）",
    "couponCode": "yjx888",
    "couponStatus": "unverified",
    "couponScopeNote": "标注“首单8折专享折扣”（用码首单价待核验）",
    "descriptionSource": "高性价比全专线机场，全节点 1.0 倍率、晚高峰不限速、不限制同时在线设备数量。全线支持 Netflix、Disney+、YouTube 4K/HDR 等主流流媒体与 AI 服务解锁，支持月付/季付/半年/年付多周期订阅，流量按月自动重置。",
    "plans": [
      {
        "id": "yunjiexian-plan-1",
        "name": "年付特惠包",
        "priceRaw": "¥96.00/年（折合¥8/月）",
        "trafficRaw": "60GB/月",
        "featuresSource": "轻度网络用户，日常网页浏览、社交通讯与轻量办公，晚高峰不降速",
        "amountCNY": 96,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 8,
        "annualPaymentCNY": 96,
        "annualMonthlyEquivalentCNY": 8,
        "promoPriceCNY": null,
        "trafficGB": 60,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 60,
        "unitPricePerGB": 0.1333,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "yunjiexian-plan-2",
        "name": "性价包",
        "priceRaw": "¥19.88/月（用码首单¥15.91）",
        "trafficRaw": "100GB/月",
        "featuresSource": "查阅文献、社交通讯、主力翻墙及4K/HDR看剧，全节点x1倍率",
        "amountCNY": 19.88,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 19.88,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": 15.91,
        "trafficGB": 100,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 100,
        "unitPricePerGB": 0.1988,
        "discountCondition": "使用优惠码 yjx888 首单折合 ¥15.91（优惠码及适用条件未核验）",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "yunjiexian-plan-3",
        "name": "基础包",
        "priceRaw": "¥24.88/月（用码首单¥19.90）",
        "trafficRaw": "150GB/月",
        "featuresSource": "日常重度浏览、外贸办公、多设备主力使用，纯专线流量",
        "amountCNY": 24.88,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 24.88,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": 19.9,
        "trafficGB": 150,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 150,
        "unitPricePerGB": 0.1659,
        "discountCondition": "使用优惠码 yjx888 首单折合 ¥19.90（优惠码及适用条件未核验）",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "yunjiexian-plan-4",
        "name": "进阶包",
        "priceRaw": "¥38.88/月（用码首单¥31.10）",
        "trafficRaw": "300GB/月",
        "featuresSource": "大流量用户、跨国远程办公、极速下载与高码率串流，全天候带宽冗余",
        "amountCNY": 38.88,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 38.88,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": 31.1,
        "trafficGB": 300,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 300,
        "unitPricePerGB": 0.1296,
        "discountCondition": "使用优惠码 yjx888 首单折合 ¥31.10（优惠码及适用条件未核验）",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "日本"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "宣称不限设备数（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。",
      "优惠码 yjx888（状态：unverified）未在结账页实测，不保证适用全部周期或全部套餐。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "云界",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=12",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=1(云界线)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-13-kuajieyun",
    "slug": "kuajieyun",
    "name": "跨界云",
    "sourceName": null,
    "registrationUrl": "https://haozevpn.kuajieaff.com/#/?code=dp4EdOAa",
    "officialUrl": null,
    "status": "draft",
    "detailStatus": "pending_details",
    "sourceStatus": "pending_verification",
    "verification": "pending",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 13,
    "directoryOrder": null,
    "pendingDetailsOrder": 8,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": null,
    "plans": [],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": null
      }
    },
    "limitations": [
      "暂无套餐价格、流量、线路架构及退款政策资料，仅留存待核验注册链接。"
    ],
    "reviewNotes": [
      "核验后发布",
      "仅链接待补充资料记录（plans 为空）：标记为 draft / pending_details，不伪造套餐，默认不纳入硬筛选，且不开放购买按钮。"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "跨界",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=13",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-14-dageyun",
    "slug": "dageyun",
    "name": "大哥云",
    "sourceName": "大哥云",
    "registrationUrl": "https://aff02.dgy02.com/#/register?code=T0q7hXMH",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 14,
    "directoryOrder": 22,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "老牌 IEPL/IPLC 专线机场，提供免费/低价试用体验及傻瓜化自研定制客户端，免去任何 Clash 复杂配置。",
    "plans": [
      {
        "id": "dageyun-plan-1",
        "name": "试用体验包",
        "priceRaw": "免费/低价试用",
        "trafficRaw": "限量体验",
        "featuresSource": "新用户购前体验定制客户端与线路",
        "amountCNY": null,
        "currency": "CNY",
        "billingCycle": "trial_ambiguous",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": null,
        "trafficResetCycle": "trial_limited",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": null,
        "discountCondition": "价格与流量不明确：原文标注“免费/低价试用”，需核验试用门槛与费用",
        "priceAmbiguous": true,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "dageyun-plan-2",
        "name": "基础月付版",
        "priceRaw": "¥19.90/月",
        "trafficRaw": "100GB/月",
        "featuresSource": "老牌IEPL/IPLC专线，自研傻瓜客户端",
        "amountCNY": 19.9,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 19.9,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 100,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 100,
        "unitPricePerGB": 0.199,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "dageyun-plan-3",
        "name": "进阶月付版",
        "priceRaw": "¥35.00/月",
        "trafficRaw": "220GB/月",
        "featuresSource": "免去复杂配置一键连接，晚高峰满速",
        "amountCNY": 35,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 35,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 220,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 220,
        "unitPricePerGB": 0.1591,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "dageyun-plan-4",
        "name": "旗舰月付版",
        "priceRaw": "¥68.00/月",
        "trafficRaw": "500GB/月",
        "featuresSource": "高速稳定专线，配备专属TG社群售后",
        "amountCNY": 68,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 68,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 500,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 500,
        "unitPricePerGB": 0.136,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "新加坡"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IEPL",
          "IPLC"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": "宣称提供自研/定制客户端（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布",
      "专项核验[歧义]：“试用体验包”标注“免费/低价试用 / 限量体验”，缺少确切金额与流量数值，amountCNY 与 trafficGB 均置为 null。"
    ],
    "conflicts": [
      {
        "code": "DAGEYUN_TRIAL_PRICE_AMBIGUOUS",
        "severity": "medium",
        "summary": "试用体验包“免费/低价试用”与“限量体验”无确定金额与流量数值",
        "evidence": "plans[0].priceRaw=\"免费/低价试用\", trafficRaw=\"限量体验\"。"
      }
    ],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "大哥",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=14",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=43(大哥云)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-15-naiyun",
    "slug": "naiyun",
    "name": "奈云",
    "sourceName": "奈云 (⚠️ 已跑路)",
    "registrationUrl": "https://www.anyaff.cc?path=register&code=A612DB2z",
    "officialUrl": null,
    "status": "risk_hold",
    "detailStatus": "risk_archived",
    "sourceStatus": "risk_hold",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 15,
    "directoryOrder": null,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": true,
    "riskReason": "资料报告已于 2026 年 6 月跑路失联（待独立复核）",
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "【跑路公告】已于 2026 年 6 月确诊彻底跑路失联，节点全灭，请绝对不要充值购买！",
    "plans": [
      {
        "id": "naiyun-plan-1",
        "name": "历史入门套餐",
        "priceRaw": "¥10.60/月",
        "trafficRaw": "168GB/月",
        "featuresSource": "⚠️ 已确认跑路失联，切勿购买",
        "amountCNY": 10.6,
        "currency": "CNY",
        "billingCycle": "historical_monthly",
        "monthlyEquivalentCNY": 10.6,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 168,
        "trafficResetCycle": "historical_monthly",
        "monthlyTrafficEquivalentGB": 168,
        "unitPricePerGB": 0.0631,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": true,
        "verificationStatus": "risk_archived",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "已列入风险归档（risk_hold），仅保留历史参考行，严禁充值或开放外链购买。"
    ],
    "reviewNotes": [
      "核验后发布",
      "风险归档（risk_hold）：资料标注已于 2026 年 6 月跑路失联，绝不进入正常排行榜或购买推荐，仅作风险警示存档（待独立复核）。"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": "https://i.ibb.co/RTB2cqwW/image.png",
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": true,
      "aiGeneratedSuspected": false,
      "fallbackText": "奈云",
      "reviewNote": "归属风险归档品牌，未经核验且不对外展示推荐图标。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=15",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=38(奈云 (⚠️ 已跑路))",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_logo_json",
        "ref": "sources/logo-candidates.json#name=奈云",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified",
        "note": "verified=false，待授权核验后本地化"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-16-weituyun",
    "slug": "weituyun",
    "name": "唯兔云",
    "sourceName": null,
    "registrationUrl": "https://haoze.v2yunvipaff.com/#/?code=trJG2874",
    "officialUrl": null,
    "status": "draft",
    "detailStatus": "pending_details",
    "sourceStatus": "pending_verification",
    "verification": "pending",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 16,
    "directoryOrder": null,
    "pendingDetailsOrder": 4,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": null,
    "plans": [],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": null
      }
    },
    "limitations": [
      "暂无套餐价格、流量、线路架构及退款政策资料，仅留存待核验注册链接。"
    ],
    "reviewNotes": [
      "核验后发布",
      "仅链接待补充资料记录（plans 为空）：标记为 draft / pending_details，不伪造套餐，默认不纳入硬筛选，且不开放购买按钮。"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "唯兔",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=16",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-17-lingmao",
    "slug": "lingmao",
    "name": "灵猫",
    "sourceName": "灵猫网络",
    "registrationUrl": "https://haozevpn.civetaff.com/#/?code=1pboeliL",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 17,
    "directoryOrder": 36,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "全企业级 IPLC 专线，配备独享原生住宅 IP 级出口，完美解锁 Netflix 和 ChatGPT。",
    "plans": [
      {
        "id": "lingmao-plan-1",
        "name": "特惠年付版",
        "priceRaw": "¥85.00/年（折合¥7.08/月）",
        "trafficRaw": "45GB/月",
        "featuresSource": "企业级IPLC专线，原生住宅IP出口",
        "amountCNY": 85,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 7.08,
        "annualPaymentCNY": 85,
        "annualMonthlyEquivalentCNY": 7.08,
        "promoPriceCNY": null,
        "trafficGB": 45,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 45,
        "unitPricePerGB": 0.1573,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "lingmao-plan-2",
        "name": "基础月付版",
        "priceRaw": "¥15.00/月",
        "trafficRaw": "100GB/月",
        "featuresSource": "完美解锁Netflix与ChatGPT，晚高峰稳定",
        "amountCNY": 15,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 15,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 100,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 100,
        "unitPricePerGB": 0.15,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "lingmao-plan-3",
        "name": "进阶月付版",
        "priceRaw": "¥28.00/月",
        "trafficRaw": "220GB/月",
        "featuresSource": "住宅级IP防风控，AI重度用户推荐",
        "amountCNY": 28,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 28,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 220,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 220,
        "unitPricePerGB": 0.1273,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "lingmao-plan-4",
        "name": "旗舰月付版",
        "priceRaw": "¥55.00/月",
        "trafficRaw": "500GB/月",
        "featuresSource": "企业级大带宽，高速低延迟",
        "amountCNY": 55,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 55,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 500,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 500,
        "unitPricePerGB": 0.11,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "lingmao-plan-5",
        "name": "不限时流量包",
        "priceRaw": "¥99.00",
        "trafficRaw": "180GB",
        "featuresSource": "一次性流量，永久有效",
        "amountCNY": 99,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 180,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.55,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "美国"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IPLC"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "灵猫",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=17",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=23(灵猫网络)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-18-qingyunti",
    "slug": "qingyunti",
    "name": "青云梯",
    "sourceName": "青云梯",
    "registrationUrl": "https://a09.qytaff02.cc/register?aff=FSYW2vrc",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 18,
    "directoryOrder": 11,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "轻度低价 IPLC 专线与直连优化，傻瓜式快速配置一键导入，最划算包月仅 ¥8，学生科研必备。",
    "plans": [
      {
        "id": "qingyunti-plan-1",
        "name": "轻量入门版",
        "priceRaw": "¥8.00/月",
        "trafficRaw": "60GB/月",
        "featuresSource": "IPLC专线/直连优化，学生科研必备",
        "amountCNY": 8,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 8,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 60,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 60,
        "unitPricePerGB": 0.1333,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "qingyunti-plan-2",
        "name": "标准月付版",
        "priceRaw": "¥15.00/月",
        "trafficRaw": "150GB/月",
        "featuresSource": "傻瓜式快速配置一键导入，稳定流畅",
        "amountCNY": 15,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 15,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 150,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 150,
        "unitPricePerGB": 0.1,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "qingyunti-plan-3",
        "name": "进阶月付版",
        "priceRaw": "¥28.00/月",
        "trafficRaw": "320GB/月",
        "featuresSource": "解锁ChatGPT/Netflix，晚高峰低延迟",
        "amountCNY": 28,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 28,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 320,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 320,
        "unitPricePerGB": 0.0875,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "qingyunti-plan-4",
        "name": "不限时流量包",
        "priceRaw": "¥68.00",
        "trafficRaw": "150GB",
        "featuresSource": "永久有效，备用首选",
        "amountCNY": 68,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 150,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.4533,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IPLC",
          "直连"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "青云",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=18",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=46(青云梯)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-19-lizione",
    "slug": "lizione",
    "name": "lizione",
    "sourceName": "LiZione",
    "registrationUrl": "https://lizione.vip/#/register?code=Wmf3jYMy",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 19,
    "directoryOrder": 35,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "纯正 BGP 专线直达，针对流媒体解锁线路进行专门配置，多端配置傻瓜式一键导入。",
    "plans": [
      {
        "id": "lizione-plan-1",
        "name": "入门月付版",
        "priceRaw": "¥10.00/月",
        "trafficRaw": "100GB/月",
        "featuresSource": "纯正BGP专线直达，多端傻瓜式导入",
        "amountCNY": 10,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 10,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 100,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 100,
        "unitPricePerGB": 0.1,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "lizione-plan-2",
        "name": "标准月付版",
        "priceRaw": "¥19.00/月",
        "trafficRaw": "220GB/月",
        "featuresSource": "流媒体针对性解锁配置，晚高峰稳定",
        "amountCNY": 19,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 19,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 220,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 220,
        "unitPricePerGB": 0.0864,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "lizione-plan-3",
        "name": "旗舰月付版",
        "priceRaw": "¥36.00/月",
        "trafficRaw": "480GB/月",
        "featuresSource": "高速大带宽，适合4K流媒体与AI使用",
        "amountCNY": 36,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 36,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 480,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 480,
        "unitPricePerGB": 0.075,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "BGP"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": "宣称多端/通用客户端导入（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": "https://i.ibb.co/PGkmP1rg/lizione.jpg",
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": true,
      "aiGeneratedSuspected": false,
      "fallbackText": "li",
      "reviewNote": "未经官方授权与安全检查（verified: false），未本地化前禁用外链，界面用文字占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=19",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=41(LiZione)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_logo_json",
        "ref": "sources/logo-candidates.json#name=lizione",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified",
        "note": "verified=false，待授权核验后本地化"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-20-nice-jiasu",
    "slug": "nice-jiasu",
    "name": "NICE加速",
    "sourceName": "Nice加速",
    "registrationUrl": "https://yao.nicecc.cc/#/register?code=7nNS5xdG",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 20,
    "directoryOrder": 13,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "站长长期自用推荐，采用 IEPL 南北双通道专线出口，专享纯净住宅家宽 IP 与 AI 专属节点，极速稳定极少掉线。",
    "plans": [
      {
        "id": "nice-jiasu-plan-1",
        "name": "轻量年付版",
        "priceRaw": "¥120.00/年（折合¥10/月）",
        "trafficRaw": "40GB/月",
        "featuresSource": "IEPL南北双通道专线，纯净家宽IP",
        "amountCNY": 120,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 10,
        "annualPaymentCNY": 120,
        "annualMonthlyEquivalentCNY": 10,
        "promoPriceCNY": null,
        "trafficGB": 40,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 40,
        "unitPricePerGB": 0.25,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "nice-jiasu-plan-2",
        "name": "标准月付版",
        "priceRaw": "¥20.00/月",
        "trafficRaw": "100GB/月",
        "featuresSource": "专享AI专属节点，防风控极少掉线",
        "amountCNY": 20,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 20,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 100,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 100,
        "unitPricePerGB": 0.2,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "nice-jiasu-plan-3",
        "name": "进阶月付版",
        "priceRaw": "¥38.00/月",
        "trafficRaw": "220GB/月",
        "featuresSource": "纯净住宅IP出口，完美解锁TikTok/Claude",
        "amountCNY": 38,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 38,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 220,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 220,
        "unitPricePerGB": 0.1727,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "nice-jiasu-plan-4",
        "name": "旗舰月付版",
        "priceRaw": "¥72.00/月",
        "trafficRaw": "500GB/月",
        "featuresSource": "站长自用同款高速专线，商务办公首选",
        "amountCNY": 72,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 72,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 500,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 500,
        "unitPricePerGB": 0.144,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "nice-jiasu-plan-5",
        "name": "不限时套餐",
        "priceRaw": "¥128.00",
        "trafficRaw": "180GB",
        "featuresSource": "永久有效，不过期",
        "amountCNY": 128,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 180,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.7111,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "美国"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IEPL"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "NI",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=20",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=22(Nice加速)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-21-keda",
    "slug": "keda",
    "name": "可达加速器",
    "sourceName": "可达加速器",
    "registrationUrl": "https://1.mkd997.com/#/register?code=JgTY5JiT",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 21,
    "directoryOrder": 37,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "极简轻量级直连与中转优化，适合查资料、学术检索与网页浏览的轻度科学上网用户。",
    "plans": [
      {
        "id": "keda-plan-1",
        "name": "轻量入门版",
        "priceRaw": "¥10.00/月",
        "trafficRaw": "100GB/月",
        "featuresSource": "极简轻量中转/专线，适合查资料与网页检索",
        "amountCNY": 10,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 10,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 100,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 100,
        "unitPricePerGB": 0.1,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "keda-plan-2",
        "name": "标准月付版",
        "priceRaw": "¥18.00/月",
        "trafficRaw": "220GB/月",
        "featuresSource": "稳定低延迟，支持常见AI与流媒体",
        "amountCNY": 18,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 18,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 220,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 220,
        "unitPricePerGB": 0.0818,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "keda-plan-3",
        "name": "进阶月付版",
        "priceRaw": "¥32.00/月",
        "trafficRaw": "450GB/月",
        "featuresSource": "大流量日常主力，连接稳定",
        "amountCNY": 32,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 32,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 450,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 450,
        "unitPricePerGB": 0.0711,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "日本"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "中转",
          "直连"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": "https://i.ibb.co/DBnJmbc/image.jpg",
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": true,
      "aiGeneratedSuspected": false,
      "fallbackText": "可达",
      "reviewNote": "未经官方授权与安全检查（verified: false），未本地化前禁用外链，界面用文字占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=21",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=37(可达加速器)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_logo_json",
        "ref": "sources/logo-candidates.json#name=可达加速器",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified",
        "note": "verified=false，待授权核验后本地化"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-22-guangsuyun",
    "slug": "guangsuyun",
    "name": "光速云",
    "sourceName": "光速云",
    "registrationUrl": "https://kjlq01.gsyvipaff.cc/#/?code=b1OTkTeL",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 22,
    "directoryOrder": 38,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "智能动态选路设计（BGP/专线），重点针对香港、日本、新加坡节点优化，大流量配置。",
    "plans": [
      {
        "id": "guangsuyun-plan-1",
        "name": "轻量年付版",
        "priceRaw": "¥99.00/年（折合¥8.25/月）",
        "trafficRaw": "59GB/月",
        "featuresSource": "智能动态选路，港日新节点优化",
        "amountCNY": 99,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 8.25,
        "annualPaymentCNY": 99,
        "annualMonthlyEquivalentCNY": 8.25,
        "promoPriceCNY": null,
        "trafficGB": 59,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 59,
        "unitPricePerGB": 0.1398,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "guangsuyun-plan-2",
        "name": "基础月付版",
        "priceRaw": "¥15.00/月",
        "trafficRaw": "120GB/月",
        "featuresSource": "BGP+专线混合，大流量高性价比",
        "amountCNY": 15,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 15,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 120,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 120,
        "unitPricePerGB": 0.125,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "guangsuyun-plan-3",
        "name": "进阶月付版",
        "priceRaw": "¥28.00/月",
        "trafficRaw": "260GB/月",
        "featuresSource": "晚高峰低延迟，解锁主流AI与流媒体",
        "amountCNY": 28,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 28,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 260,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 260,
        "unitPricePerGB": 0.1077,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "guangsuyun-plan-4",
        "name": "旗舰月付版",
        "priceRaw": "¥52.00/月",
        "trafficRaw": "600GB/月",
        "featuresSource": "高速大带宽，有专属TG群售后",
        "amountCNY": 52,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 52,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 600,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 600,
        "unitPricePerGB": 0.0867,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "guangsuyun-plan-5",
        "name": "不限时套餐",
        "priceRaw": "¥88.00",
        "trafficRaw": "180GB",
        "featuresSource": "永久有效，备用首选",
        "amountCNY": 88,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 180,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.4889,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "香港",
          "日本",
          "新加坡"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "BGP"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": "https://i.ibb.co/FkYmVdyN/logo.jpg",
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": true,
      "aiGeneratedSuspected": false,
      "fallbackText": "光速",
      "reviewNote": "未经官方授权与安全检查（verified: false），未本地化前禁用外链，界面用文字占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=22",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=19(光速云)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_logo_json",
        "ref": "sources/logo-candidates.json#name=光速云",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified",
        "note": "verified=false，待授权核验后本地化"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-23-feiniao",
    "slug": "feiniao",
    "name": "飞鸟",
    "sourceName": "飞鸟机场",
    "registrationUrl": "https://fbinv02.fbaff.cc/auth/register?code=tKfsJoVl",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 23,
    "directoryOrder": 19,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "IEPL 物理全专线过境，具备大带宽突发吞吐能力，晚高峰 4K 播放无缝平滑。",
    "plans": [
      {
        "id": "feiniao-plan-1",
        "name": "基础月付版",
        "priceRaw": "¥15.00/月",
        "trafficRaw": "100GB/月",
        "featuresSource": "IEPL物理全专线过境，大带宽突发吞吐",
        "amountCNY": 15,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 15,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 100,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 100,
        "unitPricePerGB": 0.15,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "feiniao-plan-2",
        "name": "进阶月付版",
        "priceRaw": "¥28.00/月",
        "trafficRaw": "220GB/月",
        "featuresSource": "晚高峰4K播放无缝平滑，解锁主流AI",
        "amountCNY": 28,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 28,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 220,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 220,
        "unitPricePerGB": 0.1273,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "feiniao-plan-3",
        "name": "旗舰月付版",
        "priceRaw": "¥55.00/月",
        "trafficRaw": "500GB/月",
        "featuresSource": "顶级专线稳定性，配备专属TG群",
        "amountCNY": 55,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 55,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 500,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 500,
        "unitPricePerGB": 0.11,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "feiniao-plan-4",
        "name": "不限时流量包",
        "priceRaw": "¥99.00",
        "trafficRaw": "180GB",
        "featuresSource": "永久有效，不过期",
        "amountCNY": 99,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 180,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.55,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IEPL"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "飞鸟",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=23",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=45(飞鸟机场)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-24-edge-x",
    "slug": "edge-x",
    "name": "Edge-X",
    "sourceName": "Edge-X机场",
    "registrationUrl": "https://edge-invite.net/#/register?code=73ienU2h",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 24,
    "directoryOrder": 9,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "xk808 （8折）",
    "couponCode": "xk808",
    "couponStatus": "unverified",
    "couponScopeNote": "xk808 （8折）（状态未核验，不默认全套餐适用）",
    "descriptionSource": "企业级 IPLC/IEPL 高端专线，全流媒体及 ChatGPT 等 AI 工具解锁支持，无套路全速运行。",
    "plans": [
      {
        "id": "edge-x-plan-1",
        "name": "基础专线版",
        "priceRaw": "¥16.80/月",
        "trafficRaw": "100GB/月",
        "featuresSource": "企业级IEPL/IPLC专线，无套路超速运行",
        "amountCNY": 16.8,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 16.8,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 100,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 100,
        "unitPricePerGB": 0.168,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "edge-x-plan-2",
        "name": "进阶专线版",
        "priceRaw": "¥32.00/月",
        "trafficRaw": "220GB/月",
        "featuresSource": "全流媒体及ChatGPT解锁，晚高峰稳定",
        "amountCNY": 32,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 32,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 220,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 220,
        "unitPricePerGB": 0.1455,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "edge-x-plan-3",
        "name": "旗舰专线版",
        "priceRaw": "¥62.00/月",
        "trafficRaw": "500GB/月",
        "featuresSource": "高速低延迟，商务与AI高频用户首选",
        "amountCNY": 62,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 62,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 500,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 500,
        "unitPricePerGB": 0.124,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "edge-x-plan-4",
        "name": "不限时流量包",
        "priceRaw": "¥118.00",
        "trafficRaw": "200GB",
        "featuresSource": "一次性流量，永久有效",
        "amountCNY": 118,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 200,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.59,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IEPL",
          "IPLC"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。",
      "优惠码 xk808（状态：unverified）未在结账页实测，不保证适用全部周期或全部套餐。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": "https://i.ibb.co/F4VvFN55/edge.jpg",
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": true,
      "aiGeneratedSuspected": false,
      "fallbackText": "Ed",
      "reviewNote": "未经官方授权与安全检查（verified: false），未本地化前禁用外链，界面用文字占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=24",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=36(Edge-X机场)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_logo_json",
        "ref": "sources/logo-candidates.json#name=Edge-X",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified",
        "note": "verified=false，待授权核验后本地化"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-25-liyun",
    "slug": "liyun",
    "name": "鲤云",
    "sourceName": null,
    "registrationUrl": "https://ly888.liydl.com:8888/#/register?code=NQtRyXxd",
    "officialUrl": null,
    "status": "draft",
    "detailStatus": "pending_details",
    "sourceStatus": "pending_verification",
    "verification": "pending",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 25,
    "directoryOrder": null,
    "pendingDetailsOrder": 3,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": null,
    "plans": [],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": null
      }
    },
    "limitations": [
      "暂无套餐价格、流量、线路架构及退款政策资料，仅留存待核验注册链接。"
    ],
    "reviewNotes": [
      "核验后发布",
      "仅链接待补充资料记录（plans 为空）：标记为 draft / pending_details，不伪造套餐，默认不纳入硬筛选，且不开放购买按钮。",
      "链接安全复核警告[non_standard_port]：推广链接使用非标准端口（:8888），可能受企业网络/防火墙拦截或属于临时面板端口，须人工复核。"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [
      {
        "type": "non_standard_port",
        "severity": "warning",
        "detail": "推广链接使用非标准端口（:8888），可能受企业网络/防火墙拦截或属于临时面板端口，须人工复核。"
      }
    ],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "鲤云",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=25",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-26-longmaoyun",
    "slug": "longmaoyun",
    "name": "龙猫云",
    "sourceName": "龙猫云",
    "registrationUrl": "https://inv05.lmaff01.cc/register?aff=fQgKL9YC",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 26,
    "directoryOrder": 34,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "高速 IEPL 物理专线，提供大额一次性流量包和超值年付，支持多终端同步完美运行。",
    "plans": [
      {
        "id": "longmaoyun-plan-1",
        "name": "基础月付版",
        "priceRaw": "¥15.00/月",
        "trafficRaw": "150GB/月",
        "featuresSource": "高速IEPL物理专线，多终端同步运行",
        "amountCNY": 15,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 15,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 150,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 150,
        "unitPricePerGB": 0.1,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "longmaoyun-plan-2",
        "name": "进阶月付版",
        "priceRaw": "¥30.00/月",
        "trafficRaw": "320GB/月",
        "featuresSource": "全平台流媒体与AI解锁，晚高峰流畅",
        "amountCNY": 30,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 30,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 320,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 320,
        "unitPricePerGB": 0.0938,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "longmaoyun-plan-3",
        "name": "旗舰月付版",
        "priceRaw": "¥58.00/月",
        "trafficRaw": "700GB/月",
        "featuresSource": "大流量高速通道，主力办公与4K影音",
        "amountCNY": 58,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 58,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 700,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 700,
        "unitPricePerGB": 0.0829,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "longmaoyun-plan-4",
        "name": "大额不限时包",
        "priceRaw": "¥128.00",
        "trafficRaw": "300GB",
        "featuresSource": "一次性大额流量，永久有效",
        "amountCNY": 128,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 300,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.4267,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "台湾",
          "美国"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IEPL"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "龙猫",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=26",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=44(龙猫云)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-27-dengta",
    "slug": "dengta",
    "name": "灯塔机场",
    "sourceName": "灯塔机场",
    "registrationUrl": "https://www.dengta12.com/reg?ref=Fz0wIDwv&utm_source=invite&utm_medium=referral&utm_campaign=web",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 27,
    "directoryOrder": 29,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "全平台节点高速覆盖，最高支持 300Mbps 带宽与 6 台设备同时在线，提供 24 小时退款保障。",
    "plans": [
      {
        "id": "dengta-plan-1",
        "name": "入门年付套餐",
        "priceRaw": "¥199.00/年（折合¥16.6/月）",
        "trafficRaw": "120GB/月",
        "featuresSource": "最高300Mbps带宽，支持6台设备",
        "amountCNY": 199,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 16.58,
        "annualPaymentCNY": 199,
        "annualMonthlyEquivalentCNY": 16.58,
        "promoPriceCNY": null,
        "trafficGB": 120,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 120,
        "unitPricePerGB": 0.1382,
        "discountCondition": "原文标注折合¥16.6/月，按199/12精确折合¥16.58/月",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "dengta-plan-2",
        "name": "标准月付套餐",
        "priceRaw": "¥22.00/月",
        "trafficRaw": "150GB/月",
        "featuresSource": "全平台节点覆盖，24h退款保障",
        "amountCNY": 22,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 22,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 150,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 150,
        "unitPricePerGB": 0.1467,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "dengta-plan-3",
        "name": "高级月付套餐",
        "priceRaw": "¥39.00/月",
        "trafficRaw": "300GB/月",
        "featuresSource": "高速流媒体解锁，支持6台设备在线",
        "amountCNY": 39,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 39,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 300,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 300,
        "unitPricePerGB": 0.13,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "dengta-plan-4",
        "name": "1TB独享年付包",
        "priceRaw": "¥399.00/年",
        "trafficRaw": "1000GB/年",
        "featuresSource": "超大流量年付，重度用户专属",
        "amountCNY": 399,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 33.25,
        "annualPaymentCNY": 399,
        "annualMonthlyEquivalentCNY": 33.25,
        "promoPriceCNY": null,
        "trafficGB": 1000,
        "trafficResetCycle": "yearly",
        "monthlyTrafficEquivalentGB": 83.33,
        "unitPricePerGB": 0.399,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "dengta-plan-5",
        "name": "不限时流量包",
        "priceRaw": "¥138.00",
        "trafficRaw": "250GB",
        "featuresSource": "永久有效，支持6台设备",
        "amountCNY": 138,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 250,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.552,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "台湾"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "支持6台设备（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": "宣称提供24小时退款保障（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布",
      "专项核验：套餐“1TB独享年付包 ¥399.00/年 / 1000GB/年”为年度总流量（折合约 83.33GB/月），严禁误标为 1000GB/月；同品牌的“入门年付套餐”为月重置 120GB/月。"
    ],
    "conflicts": [
      {
        "code": "ANNUAL_MONTHLY_ROUNDING_DIFF",
        "severity": "low",
        "summary": "入门年付套餐 原文折合月价与精确 ÷12 计算存在四舍五入差异",
        "evidence": "¥199.00/年（折合¥16.6/月） -> 原文标注折合¥16.6/月，按199/12精确折合¥16.58/月"
      }
    ],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "灯塔",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=27",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=18(灯塔机场)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-28-jisu-cloud",
    "slug": "jisu-cloud",
    "name": "极速cloud",
    "sourceName": "极速cloud",
    "registrationUrl": "https://august.jsjc456789.com",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 28,
    "directoryOrder": 39,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "三网优化精品线路，24 小时稳定高速，完美解锁 Netflix、Disney+、ChatGPT 等平台，新人体验门槛极低。",
    "plans": [
      {
        "id": "jisu-cloud-plan-1",
        "name": "新人体验套餐",
        "priceRaw": "¥8.90/月",
        "trafficRaw": "100GB/月",
        "featuresSource": "三网优化线路，性价比入门",
        "amountCNY": 8.9,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 8.9,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 100,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 100,
        "unitPricePerGB": 0.089,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "jisu-cloud-plan-2",
        "name": "标准月付套餐",
        "priceRaw": "¥16.90/月",
        "trafficRaw": "200GB/月",
        "featuresSource": "全流媒体及AI解锁，晚高峰稳定",
        "amountCNY": 16.9,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 16.9,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 200,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 200,
        "unitPricePerGB": 0.0845,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "jisu-cloud-plan-3",
        "name": "旗舰月付套餐",
        "priceRaw": "¥32.90/月",
        "trafficRaw": "500GB/月",
        "featuresSource": "高速精品节点，4K视频无压力",
        "amountCNY": 32.9,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 32.9,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 500,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 500,
        "unitPricePerGB": 0.0658,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "jisu-cloud-plan-4",
        "name": "不限时流量包",
        "priceRaw": "¥69.00",
        "trafficRaw": "150GB",
        "featuresSource": "永久有效，不过期",
        "amountCNY": 69,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 150,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.46,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "台湾",
          "新加坡",
          "美国"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "极速",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=28",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=12(极速cloud)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-29-u1s1",
    "slug": "u1s1",
    "name": "U1S1",
    "sourceName": null,
    "registrationUrl": "https://haoze.vipaff.cc/#/?code=TV9ROgLG",
    "officialUrl": null,
    "status": "draft",
    "detailStatus": "pending_details",
    "sourceStatus": "pending_verification",
    "verification": "pending",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 29,
    "directoryOrder": null,
    "pendingDetailsOrder": 10,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": null,
    "plans": [],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": null
      }
    },
    "limitations": [
      "暂无套餐价格、流量、线路架构及退款政策资料，仅留存待核验注册链接。"
    ],
    "reviewNotes": [
      "核验后发布",
      "仅链接待补充资料记录（plans 为空）：标记为 draft / pending_details，不伪造套餐，默认不纳入硬筛选，且不开放购买按钮。"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "U1",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=29",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-30-yinyun",
    "slug": "yinyun",
    "name": "隐云",
    "sourceName": "隐云 (⚠️ 高危预警)",
    "registrationUrl": "https://wkacc.xyz/?code=711d7afb",
    "officialUrl": null,
    "status": "risk_hold",
    "detailStatus": "risk_archived",
    "sourceStatus": "risk_hold",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 30,
    "directoryOrder": null,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": true,
    "riskReason": "资料报告疑似与已跑路品牌同运营主体且官网/支付异常（待独立复核）",
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "【高危预警】与已跑路的奈云为同一运营主体，官网及支付通道严重异常，请注意避雷！",
    "plans": [
      {
        "id": "yinyun-plan-1",
        "name": "历史基础套餐",
        "priceRaw": "¥25.00/月",
        "trafficRaw": "150GB/月",
        "featuresSource": "⚠️ 与奈云同主体，高危预警，请避雷",
        "amountCNY": 25,
        "currency": "CNY",
        "billingCycle": "historical_monthly",
        "monthlyEquivalentCNY": 25,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 150,
        "trafficResetCycle": "historical_monthly",
        "monthlyTrafficEquivalentGB": 150,
        "unitPricePerGB": 0.1667,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": true,
        "verificationStatus": "risk_archived",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "已列入风险归档（risk_hold），仅保留历史参考行，严禁充值或开放外链购买。"
    ],
    "reviewNotes": [
      "核验后发布",
      "风险归档（risk_hold）：资料标注“与已跑路的奈云为同一运营主体，官网及支付通道严重异常”，绝不进入正常排行榜或购买推荐；同主体指控须独立复核后方可定性陈述。"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": "https://i.ibb.co/FCC7ptp/logo.webp",
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": true,
      "aiGeneratedSuspected": false,
      "fallbackText": "隐云",
      "reviewNote": "归属风险归档品牌，未经核验且不对外展示推荐图标。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=30",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=39(隐云 (⚠️ 高危预警))",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_logo_json",
        "ref": "sources/logo-candidates.json#name=隐云",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified",
        "note": "verified=false，待授权核验后本地化"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-31-langwang",
    "slug": "langwang",
    "name": "浪网",
    "sourceName": null,
    "registrationUrl": "http://haozevpn.wavenetaff.com/#/?code=DsIhwoFs",
    "officialUrl": null,
    "status": "draft",
    "detailStatus": "pending_details",
    "sourceStatus": "pending_verification",
    "verification": "pending",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 31,
    "directoryOrder": null,
    "pendingDetailsOrder": 1,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": null,
    "plans": [],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": null
      }
    },
    "limitations": [
      "暂无套餐价格、流量、线路架构及退款政策资料，仅留存待核验注册链接。"
    ],
    "reviewNotes": [
      "核验后发布",
      "仅链接待补充资料记录（plans 为空）：标记为 draft / pending_details，不伪造套餐，默认不纳入硬筛选，且不开放购买按钮。",
      "链接安全复核警告[http_plaintext]：使用明文 HTTP 协议（http://haozevpn.wavenetaff.com/#/?code=DsIhwoFs），存在中间人劫持风险，禁止自动改写为 HTTPS，须人工复核TLS支持情况。"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [
      {
        "type": "http_plaintext",
        "severity": "high",
        "detail": "使用明文 HTTP 协议（http://haozevpn.wavenetaff.com/#/?code=DsIhwoFs），存在中间人劫持风险，禁止自动改写为 HTTPS，须人工复核TLS支持情况。"
      }
    ],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "浪网",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=31",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-32-99ba",
    "slug": "99ba",
    "name": "99吧",
    "sourceName": "99吧",
    "registrationUrl": "https://99ba.net/register?code=Uni7IOJh",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 32,
    "directoryOrder": 43,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "2026-99",
    "couponCode": "2026-99",
    "couponStatus": "unverified",
    "couponScopeNote": "2026-99（状态未核验，不默认全套餐适用）",
    "descriptionSource": "经典 SS 协议加密通道，支持多达 99 台设备同时在线，支持 ChatGPT 等 AI 及各种流媒体解锁。",
    "plans": [
      {
        "id": "99ba-plan-1",
        "name": "轻量年付版",
        "priceRaw": "¥90.00/年（折合¥7.5/月）",
        "trafficRaw": "66GB/月",
        "featuresSource": "SS加密通道，支持99台设备同时在线",
        "amountCNY": 90,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 7.5,
        "annualPaymentCNY": 90,
        "annualMonthlyEquivalentCNY": 7.5,
        "promoPriceCNY": null,
        "trafficGB": 66,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 66,
        "unitPricePerGB": 0.1136,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "99ba-plan-2",
        "name": "基础月付版",
        "priceRaw": "¥14.90/月",
        "trafficRaw": "150GB/月",
        "featuresSource": "解锁ChatGPT及主流流媒体，多端共享",
        "amountCNY": 14.9,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 14.9,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 150,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 150,
        "unitPricePerGB": 0.0993,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "99ba-plan-3",
        "name": "进阶月付版",
        "priceRaw": "¥26.90/月",
        "trafficRaw": "320GB/月",
        "featuresSource": "高速稳定通道，适合合租与团队使用",
        "amountCNY": 26.9,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 26.9,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 320,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 320,
        "unitPricePerGB": 0.0841,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "99ba-plan-4",
        "name": "不限时流量包",
        "priceRaw": "¥88.00",
        "trafficRaw": "200GB",
        "featuresSource": "永久有效，支持99台设备",
        "amountCNY": 88,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 200,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.44,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "台湾"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": [
          "Shadowsocks"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "支持99台设备（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。",
      "优惠码 2026-99（状态：unverified）未在结账页实测，不保证适用全部周期或全部套餐。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "99",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=32",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=30(99吧)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-33-shanshuiyun",
    "slug": "shanshuiyun",
    "name": "山水云",
    "sourceName": "山水云",
    "registrationUrl": "https://47.86.34.254:5210/#/register?code=jkziWeb8",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 33,
    "directoryOrder": 44,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "IEPL 专线架构，专门对电信、联通、移动三网路由进行精细化优化，晚高峰低丢包率表现优秀。",
    "plans": [
      {
        "id": "shanshuiyun-plan-1",
        "name": "基础月付版",
        "priceRaw": "¥14.99/月",
        "trafficRaw": "100GB/月",
        "featuresSource": "IEPL专线，三网路由精细化优化",
        "amountCNY": 14.99,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 14.99,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 100,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 100,
        "unitPricePerGB": 0.1499,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "shanshuiyun-plan-2",
        "name": "进阶月付版",
        "priceRaw": "¥28.99/月",
        "trafficRaw": "220GB/月",
        "featuresSource": "晚高峰极低丢包，流媒体与AI全解锁",
        "amountCNY": 28.99,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 28.99,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 220,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 220,
        "unitPricePerGB": 0.1318,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "shanshuiyun-plan-3",
        "name": "旗舰月付版",
        "priceRaw": "¥55.99/月",
        "trafficRaw": "500GB/月",
        "featuresSource": "高速低延迟，配备活跃TG群售后",
        "amountCNY": 55.99,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 55.99,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 500,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 500,
        "unitPricePerGB": 0.112,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "shanshuiyun-plan-4",
        "name": "不限时流量包",
        "priceRaw": "¥99.00",
        "trafficRaw": "180GB",
        "featuresSource": "永久有效，不过期",
        "amountCNY": 99,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 180,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.55,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IEPL"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布",
      "链接安全复核警告[bare_ip]：推广链接使用裸 IP 地址（47.86.34.254），无域名前置或正规 TLS 域名证书背书，须人工复核站点稳定性与证书。",
      "链接安全复核警告[non_standard_port]：推广链接使用非标准端口（:5210），可能受企业网络/防火墙拦截或属于临时面板端口，须人工复核。"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [
      {
        "type": "bare_ip",
        "severity": "warning",
        "detail": "推广链接使用裸 IP 地址（47.86.34.254），无域名前置或正规 TLS 域名证书背书，须人工复核站点稳定性与证书。"
      },
      {
        "type": "non_standard_port",
        "severity": "warning",
        "detail": "推广链接使用非标准端口（:5210），可能受企业网络/防火墙拦截或属于临时面板端口，须人工复核。"
      }
    ],
    "logo": {
      "candidateUrl": "https://i.ibb.co/LD8J8vN2/image.jpg",
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": true,
      "aiGeneratedSuspected": false,
      "fallbackText": "山水",
      "reviewNote": "未经官方授权与安全检查（verified: false），未本地化前禁用外链，界面用文字占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=33",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=33(山水云)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_logo_json",
        "ref": "sources/logo-candidates.json#name=山水云",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified",
        "note": "verified=false，待授权核验后本地化"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-34-feimaoyun",
    "slug": "feimaoyun",
    "name": "飞猫云",
    "sourceName": "飞猫云",
    "registrationUrl": "https://flycat.flycatvipaff.cc/#/?code=1arEKHqh",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 34,
    "directoryOrder": 30,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "全物理专线 IPLC 架构，最高提供 2.5Gbps 稳定速率，原生 IP 线路轻松解锁 Netflix、Disney+、ChatGPT、TikTok 等服务，不限制设备连接数量。",
    "plans": [
      {
        "id": "feimaoyun-plan-1",
        "name": "学生版(年付)",
        "priceRaw": "¥84.00/年（折合¥7/月）",
        "trafficRaw": "50GB/月",
        "featuresSource": "轻度学习与日常网页浏览，IPLC专线",
        "amountCNY": 84,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 7,
        "annualPaymentCNY": 84,
        "annualMonthlyEquivalentCNY": 7,
        "promoPriceCNY": null,
        "trafficGB": 50,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 50,
        "unitPricePerGB": 0.14,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "feimaoyun-plan-2",
        "name": "基础版",
        "priceRaw": "¥25.00/月",
        "trafficRaw": "150GB/月",
        "featuresSource": "全IPLC专线，原生IP解锁，不限设备数",
        "amountCNY": 25,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 25,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 150,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 150,
        "unitPricePerGB": 0.1667,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "feimaoyun-plan-3",
        "name": "进阶版",
        "priceRaw": "¥45.00/月",
        "trafficRaw": "300GB/月",
        "featuresSource": "最高2.5Gbps速率，晚高峰4K秒开",
        "amountCNY": 45,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 45,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 300,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 300,
        "unitPricePerGB": 0.15,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "feimaoyun-plan-4",
        "name": "旗舰版",
        "priceRaw": "¥85.00/月",
        "trafficRaw": "600GB/月",
        "featuresSource": "大流量主力套餐，全平台流媒体/AI解锁",
        "amountCNY": 85,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 85,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 600,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 600,
        "unitPricePerGB": 0.1417,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "feimaoyun-plan-5",
        "name": "尊享版",
        "priceRaw": "¥150.00/月",
        "trafficRaw": "1200GB/月",
        "featuresSource": "重度下载与团队多端共享首选",
        "amountCNY": 150,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 150,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 1200,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 1200,
        "unitPricePerGB": 0.125,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "feimaoyun-plan-6",
        "name": "不限时流量包",
        "priceRaw": "¥120.00",
        "trafficRaw": "200GB",
        "featuresSource": "一次性流量，不限时，用完为止",
        "amountCNY": 120,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 200,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.6,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "台湾",
          "日本"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IPLC"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "宣称不限设备数（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "飞猫",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=34",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=9(飞猫云)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-35-pinhaolian",
    "slug": "pinhaolian",
    "name": "拼好连 (Runway Cloud)",
    "sourceName": "拼好连 (Runway Cloud)",
    "registrationUrl": "https://sxzofrnamc.runwayhz.com/#/landing?code=A63zaSvx",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 35,
    "directoryOrder": 21,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "拼团共享高性价比代表，IEPL/BGP 混合专线，不限客户端连接数，提供 200M/400M 甚至不限速带宽。",
    "plans": [
      {
        "id": "pinhaolian-plan-1",
        "name": "拼团入门版",
        "priceRaw": "¥9.90/月",
        "trafficRaw": "100GB/月",
        "featuresSource": "IEPL/BGP专线，200M带宽，不限设备数",
        "amountCNY": 9.9,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 9.9,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 100,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 100,
        "unitPricePerGB": 0.099,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "pinhaolian-plan-2",
        "name": "拼团标准版",
        "priceRaw": "¥18.90/月",
        "trafficRaw": "250GB/月",
        "featuresSource": "400M高速带宽，晚高峰4K秒开",
        "amountCNY": 18.9,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 18.9,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 250,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 250,
        "unitPricePerGB": 0.0756,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "pinhaolian-plan-3",
        "name": "拼团旗舰版",
        "priceRaw": "¥35.90/月",
        "trafficRaw": "500GB/月",
        "featuresSource": "不限速全速通道，支持流媒体与AI解锁",
        "amountCNY": 35.9,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 35.9,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 500,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 500,
        "unitPricePerGB": 0.0718,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "pinhaolian-plan-4",
        "name": "不限时流量包",
        "priceRaw": "¥79.00",
        "trafficRaw": "150GB",
        "featuresSource": "永久有效，不限客户端连接",
        "amountCNY": 79,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 150,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.5267,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IEPL",
          "BGP"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "宣称不限设备数（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "字段缺失注记：providers.json 原条目缺少 source 与 reviewNote 字段，已依据 product-source.txt 第29节补全溯源说明。"
    ],
    "conflicts": [
      {
        "code": "PINHAOLIAN_MISSING_SOURCE_FIELDS",
        "severity": "low",
        "summary": "providers.json 中该条记录缺失 source 与 reviewNote 字段",
        "evidence": "providers.json displayOrder=35 缺少 source 和 reviewNote 键；product-source.txt 第29节有完整品牌资料。"
      }
    ],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "拼好",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=35",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=29(拼好连 (Runway Cloud))",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-36-weifeng",
    "slug": "weifeng",
    "name": "微风网络",
    "sourceName": null,
    "registrationUrl": "https://vip01.breezenetaff.com/#/?code=JxFsshSn",
    "officialUrl": null,
    "status": "draft",
    "detailStatus": "pending_details",
    "sourceStatus": "pending_verification",
    "verification": "pending",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 36,
    "directoryOrder": null,
    "pendingDetailsOrder": 9,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": null,
    "plans": [],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": null
      }
    },
    "limitations": [
      "暂无套餐价格、流量、线路架构及退款政策资料，仅留存待核验注册链接。"
    ],
    "reviewNotes": [
      "核验后发布",
      "仅链接待补充资料记录（plans 为空）：标记为 draft / pending_details，不伪造套餐，默认不纳入硬筛选，且不开放购买按钮。"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "微风",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=36",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-37-xiongmao",
    "slug": "xiongmao",
    "name": "熊猫",
    "sourceName": null,
    "registrationUrl": "https://cl888.cailudl.com:9999/#/register?code=kBhb2LlC",
    "officialUrl": null,
    "status": "draft",
    "detailStatus": "pending_details",
    "sourceStatus": "pending_verification",
    "verification": "pending",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 37,
    "directoryOrder": null,
    "pendingDetailsOrder": 7,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": null,
    "plans": [],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": null
      }
    },
    "limitations": [
      "暂无套餐价格、流量、线路架构及退款政策资料，仅留存待核验注册链接。"
    ],
    "reviewNotes": [
      "核验后发布",
      "仅链接待补充资料记录（plans 为空）：标记为 draft / pending_details，不伪造套餐，默认不纳入硬筛选，且不开放购买按钮。",
      "链接安全复核警告[non_standard_port]：推广链接使用非标准端口（:9999），可能受企业网络/防火墙拦截或属于临时面板端口，须人工复核。"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [
      {
        "type": "non_standard_port",
        "severity": "warning",
        "detail": "推广链接使用非标准端口（:9999），可能受企业网络/防火墙拦截或属于临时面板端口，须人工复核。"
      }
    ],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "熊猫",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=37",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-38-miaomiaoyun",
    "slug": "miaomiaoyun",
    "name": "秒秒云",
    "sourceName": "秒秒云",
    "registrationUrl": "https://141.11.77.26/#/register?code=g3bq7bpK",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 38,
    "directoryOrder": 40,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "BGP 多线智能中转，完全不限制同时在线设备数，非常适合家庭或宿舍多人分享使用。",
    "plans": [
      {
        "id": "miaomiaoyun-plan-1",
        "name": "入门月付版",
        "priceRaw": "¥14.00/月",
        "trafficRaw": "128GB/月",
        "featuresSource": "BGP多线智能中转，完全不限设备数",
        "amountCNY": 14,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 14,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 128,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 128,
        "unitPricePerGB": 0.1094,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "miaomiaoyun-plan-2",
        "name": "进阶月付版",
        "priceRaw": "¥26.00/月",
        "trafficRaw": "280GB/月",
        "featuresSource": "家庭合租首选，流媒体与AI全解锁",
        "amountCNY": 26,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 26,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 280,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 280,
        "unitPricePerGB": 0.0929,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "miaomiaoyun-plan-3",
        "name": "旗舰月付版",
        "priceRaw": "¥49.00/月",
        "trafficRaw": "600GB/月",
        "featuresSource": "大带宽不限速，多端同时在线流畅",
        "amountCNY": 49,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 49,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 600,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 600,
        "unitPricePerGB": 0.0817,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "miaomiaoyun-plan-4",
        "name": "不限时流量包",
        "priceRaw": "¥95.00",
        "trafficRaw": "200GB",
        "featuresSource": "永久有效，不限设备数",
        "amountCNY": 95,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 200,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.475,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "BGP",
          "中转"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "宣称不限设备数（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布",
      "链接安全复核警告[bare_ip]：推广链接使用裸 IP 地址（141.11.77.26），无域名前置或正规 TLS 域名证书背书，须人工复核站点稳定性与证书。"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [
      {
        "type": "bare_ip",
        "severity": "warning",
        "detail": "推广链接使用裸 IP 地址（141.11.77.26），无域名前置或正规 TLS 域名证书背书，须人工复核站点稳定性与证书。"
      }
    ],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "秒秒",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=38",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=34(秒秒云)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-39-jinyun",
    "slug": "jinyun",
    "name": "锦云",
    "sourceName": "锦云",
    "registrationUrl": "https://216.236.63.115/#/register?code=BIGc8qrQ",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 39,
    "directoryOrder": 25,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "全节点支持高性价比中转/专线，月付低至 ¥6 提供 50GB 流量，支持多端配置一键导入。",
    "plans": [
      {
        "id": "jinyun-plan-1",
        "name": "体验入门版",
        "priceRaw": "¥6.00/月",
        "trafficRaw": "50GB/月",
        "featuresSource": "极致低价入门，中转/专线节点全覆盖",
        "amountCNY": 6,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 6,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 50,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 50,
        "unitPricePerGB": 0.12,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "jinyun-plan-2",
        "name": "标准月付版",
        "priceRaw": "¥12.00/月",
        "trafficRaw": "150GB/月",
        "featuresSource": "多端一键导入，解锁主流流媒体",
        "amountCNY": 12,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 12,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 150,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 150,
        "unitPricePerGB": 0.08,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "jinyun-plan-3",
        "name": "高级月付版",
        "priceRaw": "¥22.00/月",
        "trafficRaw": "350GB/月",
        "featuresSource": "大流量高性价比，专属TG群技术支持",
        "amountCNY": 22,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 22,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 350,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 350,
        "unitPricePerGB": 0.0629,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "中转"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": "宣称多端/通用客户端导入（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布",
      "链接安全复核警告[bare_ip]：推广链接使用裸 IP 地址（216.236.63.115），无域名前置或正规 TLS 域名证书背书，须人工复核站点稳定性与证书。"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [
      {
        "type": "bare_ip",
        "severity": "warning",
        "detail": "推广链接使用裸 IP 地址（216.236.63.115），无域名前置或正规 TLS 域名证书背书，须人工复核站点稳定性与证书。"
      }
    ],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "锦云",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=39",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=31(锦云)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-40-huayun",
    "slug": "huayun",
    "name": "花云",
    "sourceName": "花云 (FlowerCloud)",
    "registrationUrl": "https://api-flowercloud.com/aff.php?aff=16018",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 40,
    "directoryOrder": 14,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "行业旗舰金牌 IEPL 专线，顶级线路质量与售后口碑，专为高标准商业办公、外贸企业设计。",
    "plans": [
      {
        "id": "huayun-plan-1",
        "name": "轻量年付版",
        "priceRaw": "¥128.00/年（折合¥10.6/月）",
        "trafficRaw": "20GB/月",
        "featuresSource": "行业旗舰金牌IEPL专线，轻度备用与办公",
        "amountCNY": 128,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 10.67,
        "annualPaymentCNY": 128,
        "annualMonthlyEquivalentCNY": 10.67,
        "promoPriceCNY": null,
        "trafficGB": 20,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 20,
        "unitPricePerGB": 0.5335,
        "discountCondition": "原文标注折合¥10.6/月，按128/12精确折合¥10.67/月",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "huayun-plan-2",
        "name": "基础月付版",
        "priceRaw": "¥39.00/月",
        "trafficRaw": "150GB/月",
        "featuresSource": "顶级线路质量，高标准商业办公首选",
        "amountCNY": 39,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 39,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 150,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 150,
        "unitPricePerGB": 0.26,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "huayun-plan-3",
        "name": "进阶月付版",
        "priceRaw": "¥69.00/月",
        "trafficRaw": "300GB/月",
        "featuresSource": "晚高峰零丢包，全平台原生IP解锁",
        "amountCNY": 69,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 69,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 300,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 300,
        "unitPricePerGB": 0.23,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "huayun-plan-4",
        "name": "旗舰月付版",
        "priceRaw": "¥129.00/月",
        "trafficRaw": "600GB/月",
        "featuresSource": "旗舰级带宽保障，外贸团队与重度用户",
        "amountCNY": 129,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 129,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 600,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 600,
        "unitPricePerGB": 0.215,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "台湾"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IEPL"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [
      {
        "code": "ANNUAL_MONTHLY_ROUNDING_DIFF",
        "severity": "low",
        "summary": "轻量年付版 原文折合月价与精确 ÷12 计算存在四舍五入差异",
        "evidence": "¥128.00/年（折合¥10.6/月） -> 原文标注折合¥10.6/月，按128/12精确折合¥10.67/月"
      }
    ],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "花云",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=40",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=47(花云 (FlowerCloud))",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-41-huanyuyun",
    "slug": "huanyuyun",
    "name": "寰宇云",
    "sourceName": "寰宇云",
    "registrationUrl": "https://hyy.52kok.cn/#/register?code=K6h5VWw2",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 41,
    "directoryOrder": 24,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "IEPL 国际全专线，精选原生住宅 IP 级出口，对 ChatGPT、Claude 解锁极佳，有效降低封号与滑块验证几率。",
    "plans": [
      {
        "id": "huanyuyun-plan-1",
        "name": "特惠年付版",
        "priceRaw": "¥89.00/年（折合¥7.4/月）",
        "trafficRaw": "60GB/月",
        "featuresSource": "IEPL国际全专线，原生住宅IP出口",
        "amountCNY": 89,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 7.42,
        "annualPaymentCNY": 89,
        "annualMonthlyEquivalentCNY": 7.42,
        "promoPriceCNY": null,
        "trafficGB": 60,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 60,
        "unitPricePerGB": 0.1237,
        "discountCondition": "原文标注折合¥7.4/月，按89/12精确折合¥7.42/月",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "huanyuyun-plan-2",
        "name": "基础月付版",
        "priceRaw": "¥15.00/月",
        "trafficRaw": "120GB/月",
        "featuresSource": "Claude/ChatGPT深度优化，降低滑块率",
        "amountCNY": 15,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 15,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 120,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 120,
        "unitPricePerGB": 0.125,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "huanyuyun-plan-3",
        "name": "进阶月付版",
        "priceRaw": "¥28.00/月",
        "trafficRaw": "250GB/月",
        "featuresSource": "晚高峰稳定高速，全平台流媒体解锁",
        "amountCNY": 28,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 28,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 250,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 250,
        "unitPricePerGB": 0.112,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "huanyuyun-plan-4",
        "name": "旗舰月付版",
        "priceRaw": "¥55.00/月",
        "trafficRaw": "550GB/月",
        "featuresSource": "顶级专线带宽，AI开发与办公主力",
        "amountCNY": 55,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 55,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 550,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 550,
        "unitPricePerGB": 0.1,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "huanyuyun-plan-5",
        "name": "不限时套餐",
        "priceRaw": "¥99.00",
        "trafficRaw": "200GB",
        "featuresSource": "永久有效，不过期",
        "amountCNY": 99,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 200,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.495,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "台湾"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IEPL"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [
      {
        "code": "ANNUAL_MONTHLY_ROUNDING_DIFF",
        "severity": "low",
        "summary": "特惠年付版 原文折合月价与精确 ÷12 计算存在四舍五入差异",
        "evidence": "¥89.00/年（折合¥7.4/月） -> 原文标注折合¥7.4/月，按89/12精确折合¥7.42/月"
      }
    ],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": "https://i.ibb.co/wrhvStSP/Gemini-Generated-Image-8su9c18su9c18su9-1.png",
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": true,
      "aiGeneratedSuspected": true,
      "fallbackText": "寰宇",
      "reviewNote": "警告：文件名含 Gemini-Generated-Image，疑似 AI 生成图而非官方商标，未核验授权前禁用，暂用文字占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=41",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=27(寰宇云)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_logo_json",
        "ref": "sources/logo-candidates.json#name=寰宇云",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified",
        "note": "verified=false，待授权核验后本地化"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-42-jisuyun",
    "slug": "jisuyun",
    "name": "极速云",
    "sourceName": "极速云机场",
    "registrationUrl": "https://tg.sintotgch.com/#/register?code=RENHYxqv",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 42,
    "directoryOrder": 42,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "大流量用户的福音，IEPL/BGP 多线融合，入门年付套餐即享每月 800GB 超大带宽流量。",
    "plans": [
      {
        "id": "jisuyun-plan-1",
        "name": "超值年付版",
        "priceRaw": "¥99.00/年（折合¥8.25/月）",
        "trafficRaw": "800GB/月",
        "featuresSource": "IEPL/BGP融合，大流量性价比之王",
        "amountCNY": 99,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 8.25,
        "annualPaymentCNY": 99,
        "annualMonthlyEquivalentCNY": 8.25,
        "promoPriceCNY": null,
        "trafficGB": 800,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 800,
        "unitPricePerGB": 0.0103,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "jisuyun-plan-2",
        "name": "标准月付版",
        "priceRaw": "¥15.00/月",
        "trafficRaw": "500GB/月",
        "featuresSource": "晚高峰高速稳定，适合4K视频与下载",
        "amountCNY": 15,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 15,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 500,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 500,
        "unitPricePerGB": 0.03,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "jisuyun-plan-3",
        "name": "旗舰月付版",
        "priceRaw": "¥28.00/月",
        "trafficRaw": "1000GB/月",
        "featuresSource": "1TB超大月流量，重度用户专属",
        "amountCNY": 28,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 28,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 1000,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 1000,
        "unitPricePerGB": 0.028,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "jisuyun-plan-4",
        "name": "不限时流量包",
        "priceRaw": "¥99.00",
        "trafficRaw": "500GB",
        "featuresSource": "一次性大流量包，永久有效",
        "amountCNY": 99,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 500,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.198,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IEPL",
          "BGP"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": "https://i.ibb.co/qF3fTyK4/jisu-LOGO.png",
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": true,
      "aiGeneratedSuspected": false,
      "fallbackText": "极速",
      "reviewNote": "未经官方授权与安全检查（verified: false），未本地化前禁用外链，界面用文字占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=42",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=32(极速云机场)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_logo_json",
        "ref": "sources/logo-candidates.json#name=极速云",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified",
        "note": "verified=false，待授权核验后本地化"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-43-wuyoulianjie",
    "slug": "wuyoulianjie",
    "name": "无忧链接",
    "sourceName": null,
    "registrationUrl": "https://haozevpn.fireflyaff.com/#/?code=XQ4fNPfi",
    "officialUrl": null,
    "status": "draft",
    "detailStatus": "pending_details",
    "sourceStatus": "pending_verification",
    "verification": "pending",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 43,
    "directoryOrder": null,
    "pendingDetailsOrder": 6,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": null,
    "plans": [],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": null
      }
    },
    "limitations": [
      "暂无套餐价格、流量、线路架构及退款政策资料，仅留存待核验注册链接。"
    ],
    "reviewNotes": [
      "核对品牌身份、HTTPS及跳转；无忧链接与firefly疑似同品牌，暂不合并",
      "专项核验[同域名疑似同源]：与另一条记录共用 haozevpn.fireflyaff.com（一为 https 一为 http），暂不合并，须人工核实是否为同一运营主体及独立推广参数。",
      "仅链接待补充资料记录（plans 为空）：标记为 draft / pending_details，不伪造套餐，默认不纳入硬筛选，且不开放购买按钮。",
      "链接安全复核警告[duplicate_domain_cross_brand]：与 firefly 共用主域名 haozevpn.fireflyaff.com，疑似同源或分销镜像，暂不合并，须人工确认品牌归属。"
    ],
    "conflicts": [
      {
        "code": "DUPLICATE_DOMAIN_HAOZEVPN_FIREFLY",
        "severity": "high",
        "summary": "无忧链接与 firefly 共用域名 haozevpn.fireflyaff.com（https vs http），疑似同源但暂不合并",
        "evidence": "无忧链接: https://haozevpn.fireflyaff.com/#/?code=XQ4fNPfi；firefly: http://haozevpn.fireflyaff.com/#/?code=t1Xo1DdU。"
      }
    ],
    "urlSecurityWarnings": [
      {
        "type": "duplicate_domain_cross_brand",
        "severity": "high",
        "detail": "与 firefly 共用主域名 haozevpn.fireflyaff.com，疑似同源或分销镜像，暂不合并，须人工确认品牌归属。"
      }
    ],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "无忧",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=43",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-44-shanhai",
    "slug": "shanhai",
    "name": "山海机场",
    "sourceName": "山海机场",
    "registrationUrl": "https://shanhai.sbs/#/register?code=qVTbPfWP",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 44,
    "directoryOrder": 33,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "极低预算翻墙首选，全专线架构，月付低至 ¥6 提供 45GB 流量，并配备按量付费（不限时间）套餐。",
    "plans": [
      {
        "id": "shanhai-plan-1",
        "name": "迷你入门版",
        "priceRaw": "¥6.00/月",
        "trafficRaw": "45GB/月",
        "featuresSource": "专线线路，极致低预算入门与备用",
        "amountCNY": 6,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 6,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 45,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 45,
        "unitPricePerGB": 0.1333,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "shanhai-plan-2",
        "name": "标准月付版",
        "priceRaw": "¥12.00/月",
        "trafficRaw": "120GB/月",
        "featuresSource": "晚高峰流畅，解锁主流AI与视频平台",
        "amountCNY": 12,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 12,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 120,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 120,
        "unitPricePerGB": 0.1,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "shanhai-plan-3",
        "name": "旗舰月付版",
        "priceRaw": "¥24.00/月",
        "trafficRaw": "300GB/月",
        "featuresSource": "大流量高性价比，专属TG群支持",
        "amountCNY": 24,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 24,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 300,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 300,
        "unitPricePerGB": 0.08,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "shanhai-plan-4",
        "name": "不限时流量包",
        "priceRaw": "¥45.00",
        "trafficRaw": "100GB",
        "featuresSource": "按量付费永久有效，备用防失联良药",
        "amountCNY": 45,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 100,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.45,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "台湾"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": "https://ibb.co/dsVwTgx2",
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "山海",
      "reviewNote": "警告：候选 URL 为图床网页链接而非图片直链，且未经授权核验，暂用文字占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=44",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=40(山海机场)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_logo_json",
        "ref": "sources/logo-candidates.json#name=山海机场",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified",
        "note": "verified=false，待授权核验后本地化"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-45-jiuyun",
    "slug": "jiuyun",
    "name": "9云",
    "sourceName": "九云机场",
    "registrationUrl": "https://daoyi.jiuyyq.com",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 45,
    "directoryOrder": 32,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "海外中转线路搭配 VLESS 协议，完美解锁 Netflix、YouTube、ChatGPT、Gemini，晚高峰 4K 流畅，低至 ¥6/月起。",
    "plans": [
      {
        "id": "jiuyun-plan-1",
        "name": "迷你版",
        "priceRaw": "¥6.00/月",
        "trafficRaw": "150GB/月",
        "featuresSource": "海外中转VLESS协议，极致性价比入门",
        "amountCNY": 6,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 6,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 150,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 150,
        "unitPricePerGB": 0.04,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "jiuyun-plan-2",
        "name": "青春版",
        "priceRaw": "¥12.00/月",
        "trafficRaw": "300GB/月",
        "featuresSource": "解锁ChatGPT/Netflix，晚高峰4K流畅",
        "amountCNY": 12,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 12,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 300,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 300,
        "unitPricePerGB": 0.04,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "jiuyun-plan-3",
        "name": "旗舰版",
        "priceRaw": "¥24.00/月",
        "trafficRaw": "600GB/月",
        "featuresSource": "大流量高速通道，主力使用",
        "amountCNY": 24,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 24,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 600,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 600,
        "unitPricePerGB": 0.04,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "jiuyun-plan-4",
        "name": "不限时流量包",
        "priceRaw": "¥50.00",
        "trafficRaw": "200GB",
        "featuresSource": "一次性流量，永久有效",
        "amountCNY": 50,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 200,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.25,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "美国"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "中转"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": [
          "VLESS"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "9云",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=45",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=13(九云机场)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-46-yingzi-vpn",
    "slug": "yingzi-vpn",
    "name": "影子vpn",
    "sourceName": "影子 (影子VPN)",
    "registrationUrl": "https://www.yingzi03.com/register?code=X7XPN1cS",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 46,
    "directoryOrder": 45,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "高端高速 IEPL 跨境专线，原生解锁 Netflix、Disney+ 及主流 AI 平台，晚高峰稳定性极高。",
    "plans": [
      {
        "id": "yingzi-vpn-plan-1",
        "name": "基础专线版",
        "priceRaw": "¥18.80/月",
        "trafficRaw": "150GB/月",
        "featuresSource": "高端IEPL跨境专线，原生IP解锁",
        "amountCNY": 18.8,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 18.8,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 150,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 150,
        "unitPricePerGB": 0.1253,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "yingzi-vpn-plan-2",
        "name": "进阶专线版",
        "priceRaw": "¥35.00/月",
        "trafficRaw": "300GB/月",
        "featuresSource": "Netflix/Disney+/AI全解锁，极高稳定性",
        "amountCNY": 35,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 35,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 300,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 300,
        "unitPricePerGB": 0.1167,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "yingzi-vpn-plan-3",
        "name": "旗舰专线版",
        "priceRaw": "¥68.00/月",
        "trafficRaw": "600GB/月",
        "featuresSource": "晚高峰满速不降速，主力商务首选",
        "amountCNY": 68,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 68,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 600,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 600,
        "unitPricePerGB": 0.1133,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "yingzi-vpn-plan-4",
        "name": "尊享专线版",
        "priceRaw": "¥128.00/月",
        "trafficRaw": "1200GB/月",
        "featuresSource": "顶级带宽保障，重度4K与团队使用",
        "amountCNY": 128,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 128,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 1200,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 1200,
        "unitPricePerGB": 0.1067,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "台湾"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IEPL"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "影子",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=46",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=20(影子 (影子VPN))",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-47-duolaameng",
    "slug": "duolaameng",
    "name": "哆啦A梦",
    "sourceName": "哆啦A梦",
    "registrationUrl": "https://store.yyds2-doraemon.site/login/register?invite_code=5VxQMw0k",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 47,
    "directoryOrder": 31,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "IEPL 内网专线设计，特别针对海外游戏联机代理进行低延迟优化，同时兼顾流媒体与 AI 解锁。",
    "plans": [
      {
        "id": "duolaameng-plan-1",
        "name": "轻量入门版",
        "priceRaw": "¥10.00/月",
        "trafficRaw": "100GB/月",
        "featuresSource": "IEPL内网专线，游戏低延迟优化",
        "amountCNY": 10,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 10,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 100,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 100,
        "unitPricePerGB": 0.1,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "duolaameng-plan-2",
        "name": "标准月付版",
        "priceRaw": "¥19.00/月",
        "trafficRaw": "220GB/月",
        "featuresSource": "联机加速+流媒体全解锁，晚高峰稳健",
        "amountCNY": 19,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 19,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 220,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 220,
        "unitPricePerGB": 0.0864,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "duolaameng-plan-3",
        "name": "旗舰月付版",
        "priceRaw": "¥36.00/月",
        "trafficRaw": "500GB/月",
        "featuresSource": "高速专线通道，游戏玩家与主力首选",
        "amountCNY": 36,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 36,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 500,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 500,
        "unitPricePerGB": 0.072,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "duolaameng-plan-4",
        "name": "不限时流量包",
        "priceRaw": "¥88.00",
        "trafficRaw": "200GB",
        "featuresSource": "一次性流量，永久有效",
        "amountCNY": 88,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 200,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.44,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IEPL"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "哆啦",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=47",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=42(哆啦A梦)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-48-ermaoyun",
    "slug": "ermaoyun",
    "name": "二猫云",
    "sourceName": null,
    "registrationUrl": "https://august.ermaoaff.com/#/register?code=EDo6hBTI",
    "officialUrl": null,
    "status": "draft",
    "detailStatus": "pending_details",
    "sourceStatus": "pending_verification",
    "verification": "pending",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 48,
    "directoryOrder": null,
    "pendingDetailsOrder": 2,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": null,
    "plans": [],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": null
      }
    },
    "limitations": [
      "暂无套餐价格、流量、线路架构及退款政策资料，仅留存待核验注册链接。"
    ],
    "reviewNotes": [
      "核验后发布",
      "仅链接待补充资料记录（plans 为空）：标记为 draft / pending_details，不伪造套餐，默认不纳入硬筛选，且不开放购买按钮。"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "二猫",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=48",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-49-firefly",
    "slug": "firefly",
    "name": "firefly",
    "sourceName": null,
    "registrationUrl": "http://haozevpn.fireflyaff.com/#/?code=t1Xo1DdU",
    "officialUrl": null,
    "status": "draft",
    "detailStatus": "pending_details",
    "sourceStatus": "pending_verification",
    "verification": "pending",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 49,
    "directoryOrder": null,
    "pendingDetailsOrder": 5,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": null,
    "plans": [],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": null
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": null
      }
    },
    "limitations": [
      "暂无套餐价格、流量、线路架构及退款政策资料，仅留存待核验注册链接。"
    ],
    "reviewNotes": [
      "核对品牌身份、HTTPS及跳转；无忧链接与firefly疑似同品牌，暂不合并",
      "专项核验[同域名疑似同源]：与另一条记录共用 haozevpn.fireflyaff.com（一为 https 一为 http），暂不合并，须人工核实是否为同一运营主体及独立推广参数。",
      "仅链接待补充资料记录（plans 为空）：标记为 draft / pending_details，不伪造套餐，默认不纳入硬筛选，且不开放购买按钮。",
      "链接安全复核警告[http_plaintext]：使用明文 HTTP 协议（http://haozevpn.fireflyaff.com/#/?code=t1Xo1DdU），存在中间人劫持风险，禁止自动改写为 HTTPS，须人工复核TLS支持情况。",
      "链接安全复核警告[duplicate_domain_cross_brand]：与 无忧链接 共用主域名 haozevpn.fireflyaff.com，疑似同源或分销镜像，暂不合并，须人工确认品牌归属。"
    ],
    "conflicts": [
      {
        "code": "DUPLICATE_DOMAIN_HAOZEVPN_FIREFLY",
        "severity": "high",
        "summary": "无忧链接与 firefly 共用域名 haozevpn.fireflyaff.com（https vs http），疑似同源但暂不合并",
        "evidence": "无忧链接: https://haozevpn.fireflyaff.com/#/?code=XQ4fNPfi；firefly: http://haozevpn.fireflyaff.com/#/?code=t1Xo1DdU。"
      }
    ],
    "urlSecurityWarnings": [
      {
        "type": "http_plaintext",
        "severity": "high",
        "detail": "使用明文 HTTP 协议（http://haozevpn.fireflyaff.com/#/?code=t1Xo1DdU），存在中间人劫持风险，禁止自动改写为 HTTPS，须人工复核TLS支持情况。"
      },
      {
        "type": "duplicate_domain_cross_brand",
        "severity": "high",
        "detail": "与 无忧链接 共用主域名 haozevpn.fireflyaff.com，疑似同源或分销镜像，暂不合并，须人工确认品牌归属。"
      }
    ],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "fi",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=49",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-50-xunda-vpn",
    "slug": "xunda-vpn",
    "name": "迅达VPN",
    "sourceName": "迅达VPN",
    "registrationUrl": "https://rcyt.ascsgg.com/register?code=lfITU4zy",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 50,
    "directoryOrder": 18,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "主打海外音视频流媒体解锁，BGP 中转与专线结合，原生 IP 节点极多，晚高峰 YouTube 自动秒开 4K。",
    "plans": [
      {
        "id": "xunda-vpn-plan-1",
        "name": "基础月付版",
        "priceRaw": "¥15.00/月",
        "trafficRaw": "150GB/月",
        "featuresSource": "BGP中转/专线，原生IP节点极多",
        "amountCNY": 15,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 15,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 150,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 150,
        "unitPricePerGB": 0.1,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "xunda-vpn-plan-2",
        "name": "进阶月付版",
        "priceRaw": "¥28.00/月",
        "trafficRaw": "320GB/月",
        "featuresSource": "晚高峰YouTube秒开4K，流媒体深度解锁",
        "amountCNY": 28,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 28,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 320,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 320,
        "unitPricePerGB": 0.0875,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "xunda-vpn-plan-3",
        "name": "旗舰月付版",
        "priceRaw": "¥52.00/月",
        "trafficRaw": "680GB/月",
        "featuresSource": "超大流量池，重度影音追剧必备",
        "amountCNY": 52,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 52,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 680,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 680,
        "unitPricePerGB": 0.0765,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "BGP",
          "中转"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": "https://i.ibb.co/Sw0nyMS8/image.jpg",
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": true,
      "aiGeneratedSuspected": false,
      "fallbackText": "迅达",
      "reviewNote": "未经官方授权与安全检查（verified: false），未本地化前禁用外链，界面用文字占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=50",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=35(迅达VPN)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_logo_json",
        "ref": "sources/logo-candidates.json#name=迅达VPN",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified",
        "note": "verified=false，待授权核验后本地化"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-51-quanqiuyun",
    "slug": "quanqiuyun",
    "name": "全球云",
    "sourceName": "全球云",
    "registrationUrl": "https://haozevpn.gcvipaff.cc/#/?code=WRQJc2v4",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 51,
    "directoryOrder": 23,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "IEPL 国际专线外贸办公专用，采用大内网隔离防泄密架构，支持多台设备同时在线。",
    "plans": [
      {
        "id": "quanqiuyun-plan-1",
        "name": "外贸基础版",
        "priceRaw": "¥20.00/月",
        "trafficRaw": "120GB/月",
        "featuresSource": "IEPL国际专线，大内网隔离防泄密",
        "amountCNY": 20,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 20,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 120,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 120,
        "unitPricePerGB": 0.1667,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "quanqiuyun-plan-2",
        "name": "商务进阶版",
        "priceRaw": "¥38.00/月",
        "trafficRaw": "260GB/月",
        "featuresSource": "外贸办公专用，支持多设备同时在线",
        "amountCNY": 38,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 38,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 260,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 260,
        "unitPricePerGB": 0.1462,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "quanqiuyun-plan-3",
        "name": "企业旗舰版",
        "priceRaw": "¥75.00/月",
        "trafficRaw": "600GB/月",
        "featuresSource": "高并发稳定传输，跨境电商与团队首选",
        "amountCNY": 75,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 75,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 600,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 600,
        "unitPricePerGB": 0.125,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "quanqiuyun-plan-4",
        "name": "不限时流量包",
        "priceRaw": "¥140.00",
        "trafficRaw": "250GB",
        "featuresSource": "永久有效，备用防失联",
        "amountCNY": 140,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 250,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.56,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "台湾"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IEPL"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": "https://i.ibb.co/4Zzh2Qk6/image.png",
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": true,
      "aiGeneratedSuspected": false,
      "fallbackText": "全球",
      "reviewNote": "未经官方授权与安全检查（verified: false），未本地化前禁用外链，界面用文字占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=51",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=25(全球云)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_logo_json",
        "ref": "sources/logo-candidates.json#name=全球云",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified",
        "note": "verified=false，待授权核验后本地化"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-52-lumina",
    "slug": "lumina",
    "name": "Lumina",
    "sourceName": "Lumina",
    "registrationUrl": "https://lumina.yakit.de5.net/#/register?code=dCgHyjFi",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 52,
    "directoryOrder": 26,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "Hysteria2 直连与 AnyTLS 中转混合架构，不限设备并发数量，提供 1000Mbps 大带宽，抗干扰能力强。",
    "plans": [
      {
        "id": "lumina-plan-1",
        "name": "入门版",
        "priceRaw": "¥10.00/月",
        "trafficRaw": "200GB/月",
        "featuresSource": "Hysteria2+AnyTLS混合架构，不限设备数",
        "amountCNY": 10,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 10,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 200,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 200,
        "unitPricePerGB": 0.05,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "lumina-plan-2",
        "name": "标准版",
        "priceRaw": "¥18.00/月",
        "trafficRaw": "400GB/月",
        "featuresSource": "1000Mbps大带宽，晚高峰高速吞吐",
        "amountCNY": 18,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 18,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 400,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 400,
        "unitPricePerGB": 0.045,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "lumina-plan-3",
        "name": "旗舰版",
        "priceRaw": "¥35.00/月",
        "trafficRaw": "800GB/月",
        "featuresSource": "超大流量池，适合多设备及大文件下载",
        "amountCNY": 35,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 35,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 800,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 800,
        "unitPricePerGB": 0.0438,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "中转",
          "直连"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": [
          "Hysteria2",
          "AnyTLS"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "宣称不限设备数（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "Lu",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=52",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=28(Lumina)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-53-bianyuanjiedian",
    "slug": "bianyuanjiedian",
    "name": "边缘节点",
    "sourceName": "边缘节点",
    "registrationUrl": "https://zoio.edgenovaaff.cc/#/register?code=Oy1wZvzJ",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 53,
    "directoryOrder": 10,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "稳定低延迟 BGP 中转加速，提供官方专属自研客户端一键登录，不限设备数量，退款机制健全。",
    "plans": [
      {
        "id": "bianyuanjiedian-plan-1",
        "name": "轻量年付版",
        "priceRaw": "¥108.00/年（折合¥9/月）",
        "trafficRaw": "45GB/月",
        "featuresSource": "BGP中转加速，自研客户端一键登录",
        "amountCNY": 108,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 9,
        "annualPaymentCNY": 108,
        "annualMonthlyEquivalentCNY": 9,
        "promoPriceCNY": null,
        "trafficGB": 45,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 45,
        "unitPricePerGB": 0.2,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "bianyuanjiedian-plan-2",
        "name": "基础月付版",
        "priceRaw": "¥16.00/月",
        "trafficRaw": "100GB/月",
        "featuresSource": "不限设备数，低延迟稳定连接",
        "amountCNY": 16,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 16,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 100,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 100,
        "unitPricePerGB": 0.16,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "bianyuanjiedian-plan-3",
        "name": "进阶月付版",
        "priceRaw": "¥29.00/月",
        "trafficRaw": "220GB/月",
        "featuresSource": "流媒体与AI解锁，健全退款保障",
        "amountCNY": 29,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 29,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 220,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 220,
        "unitPricePerGB": 0.1318,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "bianyuanjiedian-plan-4",
        "name": "旗舰月付版",
        "priceRaw": "¥56.00/月",
        "trafficRaw": "500GB/月",
        "featuresSource": "高速中转通道，主力办公娱乐",
        "amountCNY": 56,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 56,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 500,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 500,
        "unitPricePerGB": 0.112,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "bianyuanjiedian-plan-5",
        "name": "不限时流量包",
        "priceRaw": "¥98.00",
        "trafficRaw": "180GB",
        "featuresSource": "永久有效，不过期",
        "amountCNY": 98,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 180,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.5444,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "BGP",
          "中转"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": "宣称提供自研/定制客户端（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "宣称不限设备数（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": "宣称退款机制健全（具体条款缺失）",
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "边缘",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=53",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=17(边缘节点)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-54-shandianshu",
    "slug": "shandianshu",
    "name": "闪电鼠",
    "sourceName": "闪电鼠",
    "registrationUrl": "https://haozevpn.shandianshuaff.com/#/?code=htqQLwdu",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 54,
    "directoryOrder": 17,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "全 IPLC/IEPL 专线直连，单节点峰值带宽最高 2.5Gbps，原生 IP 线路完美解锁 Netflix、Disney+、ChatGPT、Claude、TikTok 等全平台服务。全节点 1.0 倍率、不限速、不限同时在线设备数量，覆盖港台日韩新美欧等 60+ 节点，7×24 小时真人客服支持。",
    "plans": [
      {
        "id": "shandianshu-plan-1",
        "name": "限时钜惠小包",
        "priceRaw": "¥96.00/年（折合¥8/月）",
        "trafficRaw": "60GB/月",
        "featuresSource": "小流量/新手用户，全IPLC专线峰值2.5Gbps，原生IP解锁，不限设备",
        "amountCNY": 96,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 8,
        "annualPaymentCNY": 96,
        "annualMonthlyEquivalentCNY": 8,
        "promoPriceCNY": null,
        "trafficGB": 60,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 60,
        "unitPricePerGB": 0.1333,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "shandianshu-plan-2",
        "name": "限时钜惠大包",
        "priceRaw": "¥180.00/年（折合¥15/月）",
        "trafficRaw": "120GB/月",
        "featuresSource": "AI工作者与海量追剧选手，全节点x1倍率，晚高峰不限速",
        "amountCNY": 180,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 15,
        "annualPaymentCNY": 180,
        "annualMonthlyEquivalentCNY": 15,
        "promoPriceCNY": null,
        "trafficGB": 120,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 120,
        "unitPricePerGB": 0.125,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "shandianshu-plan-3",
        "name": "性价版",
        "priceRaw": "¥19.88/月",
        "trafficRaw": "100GB/月",
        "featuresSource": "日均低至¥0.66，智能自动调度低延迟节点，全节点解锁ChatGPT/Claude",
        "amountCNY": 19.88,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 19.88,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 100,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 100,
        "unitPricePerGB": 0.1988,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "shandianshu-plan-4",
        "name": "进阶版",
        "priceRaw": "¥24.88/月",
        "trafficRaw": "150GB/月",
        "featuresSource": "每天不到¥0.84，IEPL专线直连，适合日常浏览、AI助手与影音娱乐",
        "amountCNY": 24.88,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 24.88,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 150,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 150,
        "unitPricePerGB": 0.1659,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "香港",
          "台湾",
          "日本",
          "新加坡",
          "美国",
          "韩国",
          "欧洲"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IEPL",
          "IPLC",
          "直连"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "宣称不限设备数（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "闪电",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=54",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=3(闪电鼠)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-55-xingdaomeng",
    "slug": "xingdaomeng",
    "name": "星岛梦",
    "sourceName": "星岛梦",
    "registrationUrl": "https://wuyou202001.xdmvipaff.cc/#/?code=olWCiAhj",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 55,
    "directoryOrder": 28,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "多线 BGP 中转大带宽设计，解锁 Netflix、ChatGPT、Disney+ 原生区域视频。",
    "plans": [
      {
        "id": "xingdaomeng-plan-1",
        "name": "基础月付版",
        "priceRaw": "¥16.00/月",
        "trafficRaw": "100GB/月",
        "featuresSource": "多线BGP中转大带宽，解锁原生流媒体",
        "amountCNY": 16,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 16,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 100,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 100,
        "unitPricePerGB": 0.16,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "xingdaomeng-plan-2",
        "name": "进阶月付版",
        "priceRaw": "¥30.00/月",
        "trafficRaw": "220GB/月",
        "featuresSource": "Netflix/Disney+/ChatGPT全解锁",
        "amountCNY": 30,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 30,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 220,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 220,
        "unitPricePerGB": 0.1364,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "xingdaomeng-plan-3",
        "name": "旗舰月付版",
        "priceRaw": "¥58.00/月",
        "trafficRaw": "500GB/月",
        "featuresSource": "晚高峰高速流畅，配备专属TG群",
        "amountCNY": 58,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 58,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 500,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 500,
        "unitPricePerGB": 0.116,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "xingdaomeng-plan-4",
        "name": "不限时流量包",
        "priceRaw": "¥110.00",
        "trafficRaw": "200GB",
        "featuresSource": "永久有效，不限时间",
        "amountCNY": 110,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 200,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.55,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "BGP",
          "中转"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "星岛",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=55",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=24(星岛梦)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-56-kunpengjiasu",
    "slug": "kunpengjiasu",
    "name": "鲲鹏加速",
    "sourceName": "鲲鹏加速",
    "registrationUrl": "https://kunpengjiasu.com/#/register?code=QAo8sMhc",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 56,
    "directoryOrder": 15,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": null,
    "descriptionSource": "主打高性价比专线传输，提供免费/低价试用体验，支持主流流媒体与 AI 平台解锁，配备不限时流量包。",
    "plans": [
      {
        "id": "kunpengjiasu-plan-1",
        "name": "试用体验",
        "priceRaw": "¥1.00 / 免费试用",
        "trafficRaw": "1GB 尝鲜",
        "featuresSource": "购前测试本地网络连通性",
        "amountCNY": null,
        "currency": "CNY",
        "billingCycle": "trial_ambiguous",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 1,
        "trafficResetCycle": "trial_limited",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": null,
        "discountCondition": "价格存在歧义：原文标注“¥1.00 / 免费试用”，简介标注“免费/低价试用”，需核验具体触发条件",
        "priceAmbiguous": true,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "kunpengjiasu-plan-2",
        "name": "基础版",
        "priceRaw": "¥12.00/月",
        "trafficRaw": "99GB/月",
        "featuresSource": "专线节点，满足日常网页与社交需求",
        "amountCNY": 12,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 12,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 99,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 99,
        "unitPricePerGB": 0.1212,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "kunpengjiasu-plan-3",
        "name": "进阶版",
        "priceRaw": "¥22.00/月",
        "trafficRaw": "200GB/月",
        "featuresSource": "流媒体与AI解锁，晚高峰流畅",
        "amountCNY": 22,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 22,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 200,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 200,
        "unitPricePerGB": 0.11,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "kunpengjiasu-plan-4",
        "name": "专业版",
        "priceRaw": "¥40.00/月",
        "trafficRaw": "400GB/月",
        "featuresSource": "高速大带宽，主力日常使用",
        "amountCNY": 40,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 40,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 400,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 400,
        "unitPricePerGB": 0.1,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "kunpengjiasu-plan-5",
        "name": "不限时包",
        "priceRaw": "¥99.00",
        "trafficRaw": "200GB",
        "featuresSource": "一次性流量，不限时长，备用首选",
        "amountCNY": 99,
        "currency": "CNY",
        "billingCycle": "one_time",
        "monthlyEquivalentCNY": null,
        "annualPaymentCNY": null,
        "annualMonthlyEquivalentCNY": null,
        "promoPriceCNY": null,
        "trafficGB": 200,
        "trafficResetCycle": "one_time_never_reset",
        "monthlyTrafficEquivalentGB": null,
        "unitPricePerGB": 0.495,
        "discountCondition": "一次性流量包，无月度订阅折算价；“永久有效”属于待核验宣传口径",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "台湾",
          "日本"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布",
      "专项核验[歧义]：“试用体验”标注“¥1.00 / 免费试用 (1GB 尝鲜)”，无法确认是免费还是 ¥1.00 付费试用及触发条件，amountCNY 置为 null 并排除最低价硬筛选。"
    ],
    "conflicts": [
      {
        "code": "KUNPENG_TRIAL_PRICE_AMBIGUOUS",
        "severity": "medium",
        "summary": "试用体验套餐“¥1.00 / 免费试用”与简介“免费/低价试用”存在价格及条件歧义",
        "evidence": "plans[0].priceRaw=\"¥1.00 / 免费试用\", trafficRaw=\"1GB 尝鲜\"; descriptionSource=\"提供免费/低价试用体验\"。"
      }
    ],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "鲲鹏",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=56",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=11(鲲鹏加速)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  },
  {
    "id": "provider-57-liulianyun",
    "slug": "liulianyun",
    "name": "榴莲云",
    "sourceName": "榴莲云",
    "registrationUrl": "https://haibing01.liulianyunaff.com/#/?code=0lnqSPF9",
    "officialUrl": null,
    "status": "pending_verification",
    "detailStatus": "has_plans",
    "sourceStatus": "pending_verification",
    "verification": "user_supplied_unverified",
    "publishLink": false,
    "isPurchaseEnabled": false,
    "isTop8": false,
    "top8Rank": null,
    "sourceDisplayOrder": 57,
    "directoryOrder": 27,
    "pendingDetailsOrder": null,
    "placement": "directory",
    "riskArchive": false,
    "riskReason": null,
    "couponSource": "无（自带多周期阶梯折扣）",
    "couponCode": null,
    "couponStatus": "unverified",
    "couponScopeNote": "无独立优惠码，自带季付9折/半年8.5折/年付8折阶梯折扣（待核验）",
    "descriptionSource": "全 IPLC 物理专线架构，单节点峰值最高 2.5Gbps，原生 IP 完美解锁 Netflix、Disney+、ChatGPT 等流媒体与 AI 服务。全节点 1.0 倍率、晚高峰不限速、不限制设备并发数，支持季付9折、半年8.5折、年付8折阶梯优惠。",
    "plans": [
      {
        "id": "liulianyun-plan-1",
        "name": "金枕小包·年付特惠",
        "priceRaw": "¥96.00/年（折合¥8/月）",
        "trafficRaw": "60GB/月",
        "featuresSource": "活动特惠套餐，适合小流量/新手用户，全IPLC专线，不限速不限设备",
        "amountCNY": 96,
        "currency": "CNY",
        "billingCycle": "yearly",
        "monthlyEquivalentCNY": 8,
        "annualPaymentCNY": 96,
        "annualMonthlyEquivalentCNY": 8,
        "promoPriceCNY": null,
        "trafficGB": 60,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 60,
        "unitPricePerGB": 0.1333,
        "discountCondition": null,
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "liulianyun-plan-2",
        "name": "小榴莲",
        "priceRaw": "¥24.00/月（年付¥230.40折合¥19.20/月）",
        "trafficRaw": "140GB/月",
        "featuresSource": "日常之选，兼顾日常网页浏览、社交通讯与偶尔观看视频",
        "amountCNY": 24,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 24,
        "annualPaymentCNY": 230.4,
        "annualMonthlyEquivalentCNY": 19.2,
        "promoPriceCNY": null,
        "trafficGB": 140,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 140,
        "unitPricePerGB": 0.1714,
        "discountCondition": "年付¥230.40（折合¥19.20/月）",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "liulianyun-plan-3",
        "name": "好榴莲",
        "priceRaw": "¥40.00/月（年付¥384.00折合¥32.00/月）",
        "trafficRaw": "260GB/月",
        "featuresSource": "进阶之选，适合经常观看视频、学习网课与下载文件",
        "amountCNY": 40,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 40,
        "annualPaymentCNY": 384,
        "annualMonthlyEquivalentCNY": 32,
        "promoPriceCNY": null,
        "trafficGB": 260,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 260,
        "unitPricePerGB": 0.1538,
        "discountCondition": "年付¥384.00（折合¥32.00/月）",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      },
      {
        "id": "liulianyun-plan-4",
        "name": "猫山王",
        "priceRaw": "¥60.00/月（年付¥576.00折合¥48.00/月）",
        "trafficRaw": "420GB/月",
        "featuresSource": "重度之选，高频使用工作娱乐均有余量，大流量主力",
        "amountCNY": 60,
        "currency": "CNY",
        "billingCycle": "monthly",
        "monthlyEquivalentCNY": 60,
        "annualPaymentCNY": 576,
        "annualMonthlyEquivalentCNY": 48,
        "promoPriceCNY": null,
        "trafficGB": 420,
        "trafficResetCycle": "monthly",
        "monthlyTrafficEquivalentGB": 420,
        "unitPricePerGB": 0.1429,
        "discountCondition": "年付¥576.00（折合¥48.00/月）",
        "priceAmbiguous": false,
        "isHistorical": false,
        "verificationStatus": "unverified",
        "isPurchaseAllowed": false
      }
    ],
    "missingOrConflictingPlans": [],
    "claimedSpecs": {
      "regions": {
        "value": [
          "日本",
          "新加坡",
          "美国"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "lineTypes": {
        "value": [
          "IPLC"
        ],
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "protocols": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "clients": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "deviceLimit": {
        "value": "宣称不限设备数（待核验）",
        "verified": false,
        "sourceField": "descriptionSource"
      },
      "refundPolicy": {
        "value": null,
        "verified": false,
        "sourceField": "descriptionSource"
      }
    },
    "limitations": [
      "所有价格、套餐配额、节点数量、峰值速率（如 2.5Gbps/300Mbps/1000Mbps）、SLA、流媒体/AI 解锁及“不限速/不限设备/永久有效/退款”表述均来自用户提供及第三方引用资料，尚未完成独立购买与实测核验。"
    ],
    "reviewNotes": [
      "核验后发布"
    ],
    "conflicts": [],
    "urlSecurityWarnings": [],
    "logo": {
      "candidateUrl": null,
      "verified": false,
      "localizedPath": null,
      "isDirectImageUrl": false,
      "aiGeneratedSuspected": false,
      "fallbackText": "榴莲",
      "reviewNote": "暂无 Logo 候选，界面使用品牌文字铭牌/首字徽章占位。"
    },
    "sources": [
      {
        "kind": "local_json",
        "ref": "sources/providers.json#displayOrder=57",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "local_text",
        "ref": "sources/product-source.txt#section=4(榴莲云)",
        "ingestedAt": "2026-12-10",
        "evidenceType": "user_supplied_unverified"
      },
      {
        "kind": "external_reference",
        "ref": "https://clash-jichang.com/airport/",
        "ingestedAt": "2026-12-10",
        "evidenceType": "third_party_directory_reference"
      }
    ],
    "verifiedAt": null,
    "ingestedAt": "2026-12-10"
  }
];

/** 获取固定前八推荐席位（严禁包含风险品牌） */
export function getTop8Providers(): Provider[] {
  return PROVIDERS.filter((p) => p.isTop8 && !p.riskArchive && p.status !== 'risk_hold').sort(
    (a, b) => (a.top8Rank ?? 999) - (b.top8Rank ?? 999)
  );
}

/**
 * 获取正常展示目录（前八固定在 1..8，其余有资料正常品牌保持固定随机顺序 9..45）。
 * 风险品牌（奈云、隐云）永远被排除；仅链接待补充品牌默认排除，除非显式传入 includePendingDetails=true。
 */
export function getNormalProviders(options: { includePendingDetails?: boolean } = {}): Provider[] {
  const withPlans = PROVIDERS.filter(
    (p) => !p.riskArchive && p.status !== 'risk_hold' && p.detailStatus === 'has_plans'
  ).sort((a, b) => (a.directoryOrder ?? 999) - (b.directoryOrder ?? 999));

  if (!options.includePendingDetails) {
    return withPlans;
  }

  const pending = getPendingDetailProviders();
  return [...withPlans, ...pending];
}

/** 获取 10 家仅链接待补充资料候选（draft / pending_details） */
export function getPendingDetailProviders(): Provider[] {
  return PROVIDERS.filter(
    (p) => !p.riskArchive && p.status === 'draft' && p.detailStatus === 'pending_details'
  ).sort((a, b) => (a.pendingDetailsOrder ?? 999) - (b.pendingDetailsOrder ?? 999));
}

/** 获取风险警示归档品牌（仅奈云、隐云） */
export function getRiskArchiveProviders(): Provider[] {
  return PROVIDERS.filter((p) => p.riskArchive || p.status === 'risk_hold');
}

export function getProviderBySlug(slug: string): Provider | undefined {
  return PROVIDERS.find((p) => p.slug === slug);
}

export function getProviderByName(name: string): Provider | undefined {
  return PROVIDERS.find((p) => p.name === name);
}

/** 计算品牌非歧义常规订阅的最低月折算价（不含一次性包与价格歧义试用包） */
export function getMinMonthlyEquivalentCNY(provider: Provider): number | null {
  const values = provider.plans
    .filter((pl) => !pl.priceAmbiguous && !pl.isHistorical && pl.monthlyEquivalentCNY !== null)
    .map((pl) => pl.monthlyEquivalentCNY as number);
  return values.length > 0 ? Math.min(...values) : null;
}

/** 计算品牌非歧义套餐的最低单位流量成本（CNY/GB） */
export function getMinUnitPricePerGB(provider: Provider): number | null {
  const values = provider.plans
    .filter((pl) => !pl.priceAmbiguous && !pl.isHistorical && pl.unitPricePerGB !== null)
    .map((pl) => pl.unitPricePerGB as number);
  return values.length > 0 ? Math.min(...values) : null;
}

/**
 * 硬性条件排除式选购器：
 * 1) 风险归档品牌（risk_hold）永久排除；
 * 2) 仅链接草稿品牌（pending_details）默认排除，只有当未设置硬性套餐门槛且 includePendingDetails=true 时可附带查看；
 * 3) 未知值不参与硬性条件通过（若存在预算/流量/周期/协议/线路条件，则仅保留明确有至少一条非歧义匹配套餐的品牌）。
 */
export function filterProvidersHard(criteria: HardFilterCriteria = {}): Provider[] {
  const hasHardPlanCriteria =
    criteria.maxMonthlyCNY !== undefined ||
    criteria.minMonthlyTrafficGB !== undefined ||
    criteria.billingCycle !== undefined ||
    criteria.requireProtocol !== undefined ||
    criteria.requireLineType !== undefined;

  const base = PROVIDERS.filter((p) => !p.riskArchive && p.status !== 'risk_hold');

  const filteredWithPlans = base
    .filter((p) => p.detailStatus === 'has_plans')
    .filter((p) => {
      if (criteria.requireProtocol) {
        const protos = p.claimedSpecs.protocols.value;
        if (!Array.isArray(protos) || !protos.includes(criteria.requireProtocol)) return false;
      }
      if (criteria.requireLineType) {
        const lines = p.claimedSpecs.lineTypes.value;
        if (!Array.isArray(lines) || !lines.includes(criteria.requireLineType)) return false;
      }
      if (
        criteria.maxMonthlyCNY !== undefined ||
        criteria.minMonthlyTrafficGB !== undefined ||
        criteria.billingCycle !== undefined
      ) {
        const matchingPlan = p.plans.some((pl) => {
          if (pl.priceAmbiguous || pl.isHistorical) return false;
          if (criteria.billingCycle !== undefined && pl.billingCycle !== criteria.billingCycle) {
            return false;
          }
          if (criteria.maxMonthlyCNY !== undefined) {
            if (pl.monthlyEquivalentCNY === null || pl.monthlyEquivalentCNY > criteria.maxMonthlyCNY) {
              return false;
            }
          }
          if (criteria.minMonthlyTrafficGB !== undefined) {
            if (
              pl.monthlyTrafficEquivalentGB === null ||
              pl.monthlyTrafficEquivalentGB < criteria.minMonthlyTrafficGB
            ) {
              return false;
            }
          }
          return true;
        });
        if (!matchingPlan) return false;
      }
      return true;
    })
    .sort((a, b) => (a.directoryOrder ?? 999) - (b.directoryOrder ?? 999));

  if (criteria.includePendingDetails && !hasHardPlanCriteria) {
    return [...filteredWithPlans, ...getPendingDetailProviders()];
  }
  return filteredWithPlans;
}
