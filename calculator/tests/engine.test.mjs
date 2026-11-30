import test from 'node:test';
import assert from 'node:assert/strict';
import { PRICING, DEFAULTS, calculate, comparePlans } from '../dist/engine.mjs';

const zeroActivity = {
  subscribers: 1000, monthlyPaid: 0, annualPaid: 0, productSales: 0,
  productCount: 0, tipCount: 0, storefrontDeals: 0, newsletterPayout: 0,
  podcastDownloads: 0, podcastGross: 0, referrals: 0, growthSpend: 0,
};
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-8, `${actual} != ${expected}`);

test('default creator reconciles without treating ad residual as beehiiv revenue', () => {
  const result = calculate();
  assert.equal(result.valid, true);
  close(result.creatorProceeds, 1724.50);
  close(result.creatorNet, 1485.50);
  close(result.processorTotal, 83);
  close(result.knownBeehiiv, 284);
  close(result.podcastOther, 22.50);
  assert.equal(result.creatorGross, null);
  assert.match(result.creatorGrossReason, /cannot be established/);
  close(1875 - result.processorTotal - 45 - result.podcastOther, result.creatorProceeds);
  assert.equal(result.totalBeehiivRevenue, null);
  assert.equal(result.rows.find(r => r.id === 'newsletterAds').beehiiv, null);
  assert.equal(result.rows.find(r => r.id === 'podcastAds').beehiiv, null);
  assert.equal(result.unknowns.length, 2);
});

test('card fees round each $5 tip to $0.45, not $22.25 after aggregation', () => {
  const result = calculate({ ...zeroActivity, tipCount: 50, tipAmount: 5 });
  assert.equal(result.rows.find(r => r.id === 'tips').processor, 22.50);
  assert.equal(result.rows.find(r => r.id === 'tips').creator, 227.50);
});

test('annual reader billing has one fee a year, then normalizes proceeds', () => {
  const result = calculate({ ...zeroActivity, annualPaid: 12, annualPrice: 100 });
  assert.equal(result.valid, true);
  const annual = result.rows.find(r => r.id === 'annualSubscriptions');
  close(annual.gross, 100);
  close(annual.processor, 3.20);
  close(annual.creator, 96.80);
  assert.equal(result.rows.find(r => r.id === 'subscriptions').gross, 0);
});

test('paid reader audiences are included in total subscribers, not added again', () => {
  const valid = calculate({ ...zeroActivity, subscribers: 1000, monthlyPaid: 800, annualPaid: 200 });
  assert.equal(valid.valid, true);
  assert.equal(valid.plan.tier, 1000);
  const invalid = calculate({ ...zeroActivity, subscribers: 1000, monthlyPaid: 800, annualPaid: 201 });
  assert.equal(invalid.valid, false);
  assert.match(invalid.errors.join(' '), /cannot exceed total active subscribers/);
  assert.equal(invalid.creatorNet, null);
});

test('pricing selects the next subscriber tier at exact boundaries', () => {
  assert.equal(calculate({ ...zeroActivity, subscribers: 10000 }).plan.monthlyEquivalent, 239);
  assert.equal(calculate({ ...zeroActivity, subscribers: 10001 }).plan.monthlyEquivalent, 349);
  assert.equal(calculate({ ...zeroActivity, plan: 'Lite', subscribers: 100000 }).valid, true);
  assert.equal(calculate({ ...zeroActivity, plan: 'Lite', subscribers: 100001 }).valid, false);
  assert.equal(calculate({ ...zeroActivity, subscribers: 250000 }).valid, true);
  assert.equal(calculate({ ...zeroActivity, subscribers: 250001 }).valid, false);
});

test('annual platform quote separates upfront payment and monthly equivalent', () => {
  const result = calculate({ ...zeroActivity, subscribers: 10000, billing: 'annual', podcastDownloads: 70000 });
  assert.equal(result.plan.monthlyEquivalent, 199);
  assert.equal(result.plan.annualCost, 2388);
  assert.equal(result.plan.upfront, 2388);
  assert.equal(result.plan.overage, 25);
  assert.equal(result.planCost, 224);
  const manual = calculate({ ...zeroActivity, billing: 'annual', annualPlanOverride: 1910.40 });
  close(manual.plan.monthlyEquivalent, 159.20);
  close(manual.plan.upfront, 1910.40);
  assert.equal(calculate({ ...zeroActivity, billing: 'monthly', annualPlanOverride: 1910.40 }).valid, false);
});

test('free basic product sales are allowed, free tips and memberships are not', () => {
  const result = calculate({ ...zeroActivity, plan: 'Free', productCount: 1, productSales: 10, productPrice: 20 });
  assert.equal(result.valid, true);
  close(result.creatorNet, 191.20);
  assert.equal(result.knownBeehiiv, 0);
  assert.equal(calculate({ ...zeroActivity, plan: 'Free', tipCount: 1 }).valid, false);
  assert.equal(calculate({ ...zeroActivity, plan: 'Free', monthlyPaid: 1 }).valid, false);
  assert.equal(calculate({ ...zeroActivity, plan: 'Free', productCount: 2 }).valid, false);
  assert.equal(calculate({ ...zeroActivity, plan: 'Free', subscribers: 2501 }).valid, false);
});

test('Free podcast allowance triggers a publishing warning without invalidating existing proceeds', () => {
  const result = calculate({ ...zeroActivity, plan: 'Free', podcastDownloads: 6000, productCount: 1, productSales: 1 });
  assert.equal(result.valid, true);
  assert.equal(result.plan.overage, 0);
  assert.match(result.warnings.join(' '), /new episode publishing pauses/);
});

test('Lite limit is three basic products and excludes coaching and storefront', () => {
  assert.equal(calculate({ ...zeroActivity, plan: 'Lite', productCount: 3 }).valid, true);
  assert.equal(calculate({ ...zeroActivity, plan: 'Lite', productCount: 4 }).valid, false);
  assert.equal(calculate({ ...zeroActivity, plan: 'Lite', advancedProducts: true }).valid, false);
  const storefront = calculate({ ...zeroActivity, plan: 'Lite', storefrontDeals: 1 });
  assert.equal(storefront.valid, false);
  assert.equal(storefront.creatorProceeds, null);
  assert.match(storefront.errors.join(' '), /storefront requires Pro/);
});

test('podcast monetization distinguishes public eligibility, gross split and downloads', () => {
  const result = calculate({ ...zeroActivity, plan: 'Lite', podcastGross: 1000, podcastDownloads: 20000 });
  assert.equal(result.rows.find(r => r.id === 'podcastAds').creator, 500);
  assert.equal(result.podcastOther, 500);
  assert.equal(result.plan.overage, 6.25);
  assert.equal(result.knownBeehiiv, 65.25);
  const premium = calculate({ ...zeroActivity, podcastGross: 1000, podcastPublic: false });
  assert.equal(premium.valid, false);
  assert.equal(premium.knownBeehiiv, null);
});

test('fractional-thousand download usage is explicitly estimated and can be overridden', () => {
  const estimate = calculate({ ...zeroActivity, podcastDownloads: 50500 });
  assert.equal(estimate.plan.overage, 0.63);
  assert.equal(estimate.plan.overageEstimated, true);
  assert.match(estimate.warnings.join(' '), /rounding is not disclosed/);
  const actual = calculate({ ...zeroActivity, podcastDownloads: 50500, podcastOverageOverride: 0.62 });
  assert.equal(actual.plan.overage, 0.62);
  assert.equal(actual.plan.overageEstimated, false);
});

test('paid recommendations do not deduct processor twice and growth cost is not all beehiiv revenue', () => {
  const result = calculate({ ...zeroActivity, referrals: 200, referralCPA: 2.5, growthSpend: 500 });
  const row = result.rows.find(r => r.id === 'recommendations');
  assert.equal(row.gross, 500);
  assert.equal(row.beehiiv, 100);
  assert.equal(row.processor, 0);
  assert.equal(row.creator, 400);
  assert.equal(result.feeBreakdown.incomingRecommendations, 100);
  assert.equal(result.creatorNet, 400 - 109 - 500);
  assert.equal(result.knownBeehiiv, 109 + 100 + 100);
});

test('Enterprise requires entered pricing and actual usage charge, including confirmed zero', () => {
  const unquoted = calculate({ ...zeroActivity, plan: 'Enterprise', podcastDownloads: 100 });
  assert.equal(unquoted.valid, false);
  assert.equal(unquoted.creatorNet, null);
  const quoted = calculate({ ...zeroActivity, plan: 'Enterprise', enterpriseMonthly: 800, podcastDownloads: 100, enterprisePodcastOverage: 0, podcastGross: 1000 });
  assert.equal(quoted.valid, true);
  assert.equal(quoted.plan.overage, 0);
  assert.equal(quoted.rows.find(r => r.id === 'podcastAds').creator, 600);
  assert.equal(quoted.knownBeehiiv, 800);
});

test('plan comparison preserves incompatible activity and applies a confirmed price only to its plan', () => {
  const comparisons = comparePlans({ billing: 'annual', annualPlanOverride: 1910.40 });
  assert.equal(comparisons.length, 4);
  assert.equal(comparisons.find(r => r.planName === 'Lite').valid, false);
  assert.equal(comparisons.find(r => r.planName === 'Lite').plan.monthlyEquivalent, 119);
  close(comparisons.find(r => r.planName === 'Pro').plan.monthlyEquivalent, 159.20);
  assert.equal(comparisons.find(r => r.planName === 'Enterprise').creatorNet, null);
});

test('malformed, negative, nonfinite, fractional counts and unsupported plan inputs reject totals', () => {
  for (const input of [{ subscribers: -1 }, { subscribers: 0.5 }, { monthlyPrice: Infinity }, { monthlyPrice: '' }, { processorPercent: 101 }, { plan: 'Scale' }, { billing: 'weekly' }, { podcastPublic: 'false' }]) {
    const result = calculate({ ...zeroActivity, ...input });
    assert.equal(result.valid, false, JSON.stringify(input));
    assert.equal(result.creatorNet, null);
    assert.ok(result.errors.length);
  }
});

test('free products have no processing fee and defaults are not mutated', () => {
  const result = calculate({ ...zeroActivity, productCount: 1, productSales: 20, productPrice: 0 });
  assert.equal(result.processorTotal, 0);
  assert.equal(DEFAULTS.plan, 'Pro');
  assert.equal(PRICING.Pro.monthly[3], 239);
});

test('actual external sponsor and partner proceeds do not get charged or deducted twice', () => {
  const result = calculate({ ...zeroActivity, externalPodcastNet: 500, partnerIncome: 40 });
  assert.equal(result.creatorProceeds, 540);
  assert.equal(result.creatorNet, 431);
  assert.equal(result.processorTotal, 0);
  assert.equal(result.knownBeehiiv, 109);
  assert.equal(result.partnerPayments, 40);
  assert.equal(result.rows.find(r => r.id === 'externalPodcast').gross, null);
  assert.equal(calculate({ ...zeroActivity, externalPodcastNet: 500, podcastPublic: false }).valid, false);
  assert.equal(calculate({ ...zeroActivity, plan: 'Free', externalPodcastNet: 500 }).valid, false);
  assert.equal(calculate({ ...zeroActivity, plan: 'Free', partnerIncome: 40 }).creatorNet, 40);
});

test('quoted Enterprise add-on is a creator expense and a separate known fee', () => {
  const result = calculate({ ...zeroActivity, plan: 'Enterprise', enterpriseMonthly: 800, enterpriseAddon: 50 });
  assert.equal(result.valid, true);
  assert.equal(result.creatorNet, -850);
  assert.equal(result.knownBeehiiv, 850);
  assert.equal(result.feeBreakdown.enterpriseAddon, 50);
  assert.equal(calculate({ ...zeroActivity, enterpriseAddon: 50 }).valid, false);
});

test('USD inputs reject fractional cents while percentage rates retain precision', () => {
  for (const field of ['monthlyPrice', 'annualPrice', 'productPrice', 'tipAmount', 'storefrontPrice', 'newsletterPayout', 'podcastGross', 'referralCPA', 'growthSpend', 'otherCosts', 'processorFixed', 'annualPlanOverride', 'enterpriseMonthly', 'enterprisePodcastOverage', 'podcastOverageOverride', 'externalPodcastNet', 'partnerIncome', 'enterpriseAddon']) {
    const result = calculate({ ...zeroActivity, [field]: 0.001 });
    assert.equal(result.valid, false, field);
    assert.equal(result.creatorNet, null);
    assert.match(result.errors.join(' '), /two decimal places/, field);
  }
  assert.equal(calculate({ ...zeroActivity, processorPercent: 2.925 }).valid, true);
  assert.equal(calculate({ ...zeroActivity, monthlyPrice: 19.99 }).valid, true);
});

test('gross receipts remain unknown when an input supplies net external proceeds', () => {
  const net = calculate({ ...zeroActivity, externalPodcastNet: 100 });
  assert.equal(net.creatorGross, null);
  assert.match(net.creatorGrossReason, /net proceeds/);
  const known = calculate({ ...zeroActivity, monthlyPaid: 1, monthlyPrice: 10, podcastGross: 50 });
  assert.equal(known.creatorGross, 60);
  assert.equal(known.creatorGrossReason, null);
});
