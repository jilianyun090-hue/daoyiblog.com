#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const rawProviders = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'sources/providers.json'), 'utf8')
);
const rawProductTxt = fs.readFileSync(
  path.join(ROOT, 'sources/product-source.txt'),
  'utf8'
);
const rawLogos = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'sources/logo-candidates.json'), 'utf8')
);

const dataModule = await import(
  pathToFileURL(path.join(ROOT, 'src/lib/data/providers.ts')).href
);

const {
  PROVIDERS,
  TOP8_ORDER,
  DIRECTORY_SHUFFLE_SEED,
  RISK_BRAND_NAMES,
  deterministicShuffle,
  getTop8Providers,
  getNormalProviders,
  getPendingDetailProviders,
  getRiskArchiveProviders,
  filterProvidersHard,
  getProviderByName,
} = dataModule;

const EXPECTED_TOP8 = [
  '极连云',
  '光年梯',
  '快狸',
  '大佬云',
  '速界',
  '瞬云',
  '环球梯',
  '神行加速',
];

const EXPECTED_PENDING_DETAILS = [
  '跨界云',
  '唯兔云',
  '鲤云',
  'U1S1',
  '浪网',
  '微风网络',
  '熊猫',
  '无忧链接',
  '二猫云',
  'firefly',
];

const EXPECTED_COUPONS = new Map([
  ['极连云', 'JLY888'],
  ['光年梯', 'GNT80'],
  ['快狸', 'kl888'],
  ['速界', 'sujie888'],
  ['云图', 'yt88'],
  ['可信云', 'kxy80'],
  ['云界线', 'yjx888'],
  ['Edge-X', 'xk808'],
  ['99吧', '2026-99'],
]);

const checks = [];
function check(name, fn) {
  try {
    fn();
    checks.push({ name, ok: true });
  } catch (err) {
    checks.push({ name, ok: false, err });
  }
}

// 1. 基础数量与唯一性校验
check('基础数量校验（57家品牌 / 47家有套餐 / 10家草稿 / 2家风险 / 193条套餐）', () => {
  assert.equal(rawProviders.length, 57);
  assert.equal(PROVIDERS.length, 57);
  assert.equal(rawLogos.length, 16);

  const slugs = new Set(PROVIDERS.map((p) => p.slug));
  const ids = new Set(PROVIDERS.map((p) => p.id));
  const names = new Set(PROVIDERS.map((p) => p.name));
  const urls = new Set(PROVIDERS.map((p) => p.registrationUrl));
  assert.equal(slugs.size, 57, 'slug 必须全局唯一');
  assert.equal(ids.size, 57, 'id 必须全局唯一');
  assert.equal(names.size, 57, 'name 必须全局唯一');
  assert.equal(urls.size, 57, 'registrationUrl 必须全局唯一');

  const withPlans = PROVIDERS.filter((p) => p.plans.length > 0);
  const pending = PROVIDERS.filter((p) => p.plans.length === 0);
  const risk = PROVIDERS.filter((p) => p.riskArchive);
  const totalPlans = PROVIDERS.reduce((sum, p) => sum + p.plans.length, 0);

  assert.equal(withPlans.length, 47);
  assert.equal(pending.length, 10);
  assert.equal(risk.length, 2);
  assert.equal(totalPlans, 194);
});

// 2. 固定前八席位顺序校验
check('固定前八席位严格顺序校验', () => {
  assert.deepEqual([...TOP8_ORDER], EXPECTED_TOP8);
  const top8 = getTop8Providers();
  assert.equal(top8.length, 8);
  assert.deepEqual(
    top8.map((p) => p.name),
    EXPECTED_TOP8
  );
  top8.forEach((p, idx) => {
    assert.equal(p.isTop8, true);
    assert.equal(p.top8Rank, idx + 1);
    assert.equal(p.directoryOrder, idx + 1);
    assert.equal(p.riskArchive, false);
  });
});

// 3. 确定性固定随机顺序可复现校验
check('其余正常品牌与待补充品牌确定性随机顺序可复现校验', () => {
  const nonTop8Normal = PROVIDERS.filter(
    (p) => !p.isTop8 && !p.riskArchive && p.detailStatus === 'has_plans'
  );
  assert.equal(nonTop8Normal.length, 37);

  const expectedOrder = deterministicShuffle(
    PROVIDERS.filter((p) => !p.isTop8 && !p.riskArchive && p.detailStatus === 'has_plans')
      .sort((a, b) => a.sourceDisplayOrder - b.sourceDisplayOrder)
      .map((p) => p.name),
    DIRECTORY_SHUFFLE_SEED
  );

  const actualSorted = [...nonTop8Normal]
    .sort((a, b) => a.directoryOrder - b.directoryOrder)
    .map((p) => p.name);

  assert.deepEqual(actualSorted, expectedOrder);
  nonTop8Normal.forEach((p) => {
    assert.ok(p.directoryOrder >= 9 && p.directoryOrder <= 45);
  });

  const pendingSorted = getPendingDetailProviders().map((p) => p.name);
  const expectedPending = deterministicShuffle(
    PROVIDERS.filter((p) => p.detailStatus === 'pending_details')
      .sort((a, b) => a.sourceDisplayOrder - b.sourceDisplayOrder)
      .map((p) => p.name),
    `${DIRECTORY_SHUFFLE_SEED}:PENDING_DETAILS`
  );
  assert.deepEqual(pendingSorted, expectedPending);
});

// 4. 风险品牌绝对隔离校验
check('风险品牌（奈云、隐云）不入正常榜与硬筛选校验', () => {
  assert.deepEqual([...RISK_BRAND_NAMES], ['奈云', '隐云']);
  const riskList = getRiskArchiveProviders();
  assert.deepEqual(
    riskList.map((p) => p.name).sort(),
    ['奈云', '隐云'].sort()
  );
  for (const r of riskList) {
    assert.equal(r.status, 'risk_hold');
    assert.equal(r.detailStatus, 'risk_archived');
    assert.equal(r.riskArchive, true);
    assert.equal(r.isTop8, false);
    assert.equal(r.directoryOrder, null);
    assert.equal(r.isPurchaseEnabled, false);
  }

  const normalNames = new Set(getNormalProviders({ includePendingDetails: true }).map((p) => p.name));
  assert.equal(normalNames.has('奈云'), false);
  assert.equal(normalNames.has('隐云'), false);

  const filteredNames = new Set(
    filterProvidersHard({ includePendingDetails: true }).map((p) => p.name)
  );
  assert.equal(filteredNames.has('奈云'), false);
  assert.equal(filteredNames.has('隐云'), false);
});

// 5. 仅链接草稿品牌状态与筛选行为校验
check('10家仅链接品牌（draft / pending_details）状态与默认排除校验', () => {
  const pending = getPendingDetailProviders();
  assert.equal(pending.length, 10);
  assert.deepEqual(
    pending.map((p) => p.name).sort(),
    [...EXPECTED_PENDING_DETAILS].sort()
  );
  for (const p of pending) {
    assert.equal(p.status, 'draft');
    assert.equal(p.detailStatus, 'pending_details');
    assert.equal(p.plans.length, 0);
    assert.equal(p.publishLink, true);
    assert.equal(p.isPurchaseEnabled, true);
  }

  // 默认不包含在 getNormalProviders() 与有门槛的 filterProvidersHard()
  const defaultNormal = getNormalProviders();
  assert.equal(defaultNormal.length, 45);
  assert.equal(defaultNormal.some((p) => p.detailStatus === 'pending_details'), false);

  const withBudgetFilter = filterProvidersHard({
    maxMonthlyCNY: 100,
    includePendingDetails: true,
  });
  assert.equal(
    withBudgetFilter.some((p) => p.detailStatus === 'pending_details'),
    false,
    '有硬性预算门槛时不得包含未知套餐的 pending_details 候选'
  );
});

// 6. 原始推广 URL 与套餐原文一字不改校验
check('全部57条 registrationUrl 与套餐原文一字不改校验（含神行加速基础包补全）', () => {
  const rawByOrder = new Map(rawProviders.map((r) => [r.displayOrder, r]));
  let totalPlans = 0;
  for (const p of PROVIDERS) {
    const raw = rawByOrder.get(p.sourceDisplayOrder);
    assert.ok(raw, `找不到 displayOrder=${p.sourceDisplayOrder}`);
    assert.equal(p.name, raw.name);
    assert.equal(p.registrationUrl, raw.registrationUrl, `${p.name} registrationUrl 被篡改`);
    totalPlans += p.plans.length;
    if (p.slug === 'shenxingjiasu') {
      assert.equal(p.plans.length, 3);
      assert.equal(p.plans[2].name, '基础包');
      assert.equal(p.plans[2].priceRaw, '¥24.88/月（年付¥238.88折合¥19.90/月）');
    } else {
      assert.equal(p.plans.length, raw.plans.length);
    }
    const compareLen = p.slug === 'shenxingjiasu' ? raw.plans.length : p.plans.length;
    for (let idx = 0; idx < compareLen; idx++) {
      const pl = p.plans[idx];
      const rpl = raw.plans[idx];
      assert.equal(pl.name, rpl.name);
      assert.equal(pl.priceRaw, rpl.priceRaw, `${p.name}/${pl.name} priceRaw 被篡改`);
      assert.equal(pl.trafficRaw, rpl.trafficRaw, `${p.name}/${pl.name} trafficRaw 被篡改`);
      assert.equal(
        pl.featuresSource,
        rpl.featuresSource,
        `${p.name}/${pl.name} featuresSource 被篡改`
      );
    }
  }
  assert.equal(totalPlans, 194, '全库总套餐数应为 194 条（含神行加速基础包）');
});

// 7. 优惠码大小写精确一致与未核验状态校验
check('9个优惠码大小写完全一致及 couponStatus=unverified 校验', () => {
  const rawByName = new Map(rawProviders.map((r) => [r.name, r]));
  const brandsWithCode = PROVIDERS.filter((p) => p.couponCode !== null);
  assert.equal(brandsWithCode.length, 9);

  for (const p of PROVIDERS) {
    assert.equal(p.couponStatus, 'unverified');
    const raw = rawByName.get(p.name);
    assert.equal(p.couponSource, raw.couponSource ?? '');
    if (EXPECTED_COUPONS.has(p.name)) {
      assert.equal(
        p.couponCode,
        EXPECTED_COUPONS.get(p.name),
        `${p.name} 优惠码大小写或内容不一致`
      );
    } else {
      assert.equal(p.couponCode, null);
    }
  }
});

// 8. 专项核验项（年度总流量、不限时包、试用歧义、神行冲突、同域名、URL安全）
check('专项核验：灯塔年度总流量 vs 极连云及全部不限时包', () => {
  const dengta = getProviderByName('灯塔机场');
  assert.ok(dengta);
  const tbPlan = dengta.plans.find((pl) => pl.name === '1TB独享年付包');
  assert.ok(tbPlan);
  assert.equal(tbPlan.billingCycle, 'yearly');
  assert.equal(tbPlan.trafficResetCycle, 'yearly');
  assert.equal(tbPlan.trafficGB, 1000);
  assert.equal(tbPlan.monthlyTrafficEquivalentGB, 83.33);
  assert.equal(tbPlan.amountCNY, 399);
  assert.equal(tbPlan.monthlyEquivalentCNY, 33.25);
  assert.equal(tbPlan.unitPricePerGB, 0.399);

  const entryYearPlan = dengta.plans.find((pl) => pl.name === '入门年付套餐');
  assert.equal(entryYearPlan.billingCycle, 'yearly');
  assert.equal(entryYearPlan.trafficResetCycle, 'monthly');
  assert.equal(entryYearPlan.trafficGB, 120);

  const jly = getProviderByName('极连云');
  const unlimitedJly = jly.plans.find((pl) => pl.name === '不限时套餐');
  assert.ok(unlimitedJly);
  assert.equal(unlimitedJly.billingCycle, 'one_time');
  assert.equal(unlimitedJly.trafficResetCycle, 'one_time_never_reset');
  assert.equal(unlimitedJly.amountCNY, 399);
  assert.equal(unlimitedJly.trafficGB, 600);
  assert.equal(unlimitedJly.monthlyEquivalentCNY, null);
  assert.equal(unlimitedJly.monthlyTrafficEquivalentGB, null);
  assert.equal(unlimitedJly.unitPricePerGB, 0.665);

  const allOneTime = PROVIDERS.flatMap((p) => p.plans).filter(
    (pl) => pl.billingCycle === 'one_time'
  );
  assert.equal(allOneTime.length, 30);
  for (const pl of allOneTime) {
    assert.equal(pl.trafficResetCycle, 'one_time_never_reset');
    assert.equal(pl.monthlyEquivalentCNY, null);
    assert.equal(pl.monthlyTrafficEquivalentGB, null);
  }
});

check('专项核验：鲲鹏加速 & 大哥云试用歧义与神行加速冲突', () => {
  const kp = getProviderByName('鲲鹏加速');
  const kpTrial = kp.plans[0];
  assert.equal(kpTrial.priceAmbiguous, true);
  assert.equal(kpTrial.amountCNY, null);
  assert.equal(kpTrial.monthlyEquivalentCNY, null);
  assert.equal(kpTrial.billingCycle, 'trial_ambiguous');
  assert.ok(kp.conflicts.some((c) => c.code === 'KUNPENG_TRIAL_PRICE_AMBIGUOUS'));

  const dgy = getProviderByName('大哥云');
  const dgyTrial = dgy.plans[0];
  assert.equal(dgyTrial.priceAmbiguous, true);
  assert.equal(dgyTrial.amountCNY, null);
  assert.equal(dgyTrial.trafficGB, null);
  assert.ok(dgy.conflicts.some((c) => c.code === 'DAGEYUN_TRIAL_PRICE_AMBIGUOUS'));

  const sx = getProviderByName('神行加速');
  assert.equal(sx.plans.length, 3);
  assert.equal(sx.plans[2].name, '基础包');
  assert.equal(sx.missingOrConflictingPlans.length, 0);
  assert.ok(rawProductTxt.includes('¥24.88/月（年付¥238.88折合¥19.90/月）'));
  assert.ok(sx.conflicts.some((c) => c.code === 'SHENXING_DISCOUNT_CONFLICT'));
});

check('专项核验：无忧链接/firefly同域名与HTTP/裸IP/非标准端口警告', () => {
  const wuyou = getProviderByName('无忧链接');
  const firefly = getProviderByName('firefly');
  assert.ok(wuyou && firefly);
  assert.notEqual(wuyou.id, firefly.id);
  assert.ok(
    wuyou.urlSecurityWarnings.some((w) => w.type === 'duplicate_domain_cross_brand')
  );
  assert.ok(
    firefly.urlSecurityWarnings.some((w) => w.type === 'duplicate_domain_cross_brand')
  );
  assert.ok(firefly.urlSecurityWarnings.some((w) => w.type === 'http_plaintext'));

  const langwang = getProviderByName('浪网');
  assert.ok(langwang.urlSecurityWarnings.some((w) => w.type === 'http_plaintext'));

  for (const ipBrand of ['锦云', '山水云', '秒秒云']) {
    const p = getProviderByName(ipBrand);
    assert.ok(
      p.urlSecurityWarnings.some((w) => w.type === 'bare_ip'),
      `${ipBrand} 缺少 bare_ip 警告`
    );
  }
  for (const portBrand of ['山水云', '鲤云', '熊猫']) {
    const p = getProviderByName(portBrand);
    assert.ok(
      p.urlSecurityWarnings.some((w) => w.type === 'non_standard_port'),
      `${portBrand} 缺少 non_standard_port 警告`
    );
  }
});

// 9. 非风险品牌官网外链开启 + 风险品牌严格禁购 + static/public 防泄漏校验
check('全库官网外链开关（正常品牌开启、风险品牌禁用）与 static/public 防泄漏校验', () => {
  for (const p of PROVIDERS) {
    const isRisk = p.riskArchive === true || p.status === 'risk_hold';
    assert.equal(p.publishLink, !isRisk, `${p.name} publishLink 与风险状态不匹配`);
    assert.equal(p.isPurchaseEnabled, !isRisk, `${p.name} isPurchaseEnabled 与风险状态不匹配`);
    assert.equal(p.logo.verified, false);
    assert.equal(p.logo.localizedPath, null);
    for (const pl of p.plans) {
      assert.equal(pl.isPurchaseAllowed, !isRisk);
    }
  }

  const forbiddenSourceFiles = new Set(fs.readdirSync(path.join(ROOT, 'sources')));
  for (const pubDir of ['static', 'public']) {
    const fullDir = path.join(ROOT, pubDir);
    if (!fs.existsSync(fullDir)) continue;
    const walk = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const entryPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          walk(entryPath);
        } else if (forbiddenSourceFiles.has(entry.name)) {
          throw new Error(`发现私有 sources 文件被复制到公开目录: ${entryPath}`);
        }
      }
    };
    walk(fullDir);
  }
});

// 输出报告
let failed = 0;
console.log('=== NEXUS GUIDE V4.1 数据强校验报告 ===');
for (const c of checks) {
  if (c.ok) {
    console.log(`PASS: ${c.name}`);
  } else {
    failed += 1;
    console.error(`FAIL: ${c.name}\n  -> ${c.err?.message || c.err}`);
  }
}

if (failed > 0) {
  console.error(`\n校验失败：${failed}/${checks.length} 项未通过。`);
  process.exit(1);
}

console.log(`\n全部 ${checks.length} 项强校验通过（57 家品牌 / 194 条套餐 / 16 条 Logo 候选）。`);
