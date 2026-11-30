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
  assert.match(estimate.warnings.join(' '), /does not publish how it rounds/);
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
  assert.match(net.creatorGrossReason, /income after outside costs/);
  const known = calculate({ ...zeroActivity, monthlyPaid: 1, monthlyPrice: 10, podcastGross: 50 });
  assert.equal(known.creatorGross, 60);
  assert.equal(known.creatorGrossReason, null);
});

test('a half-cent processor fee on a $75 sale rounds up correctly', () => {
  const result = calculate({ ...zeroActivity, productCount: 1, productSales: 1, productPrice: 75 });
  assert.equal(result.processorTotal, 2.48);
  assert.equal(result.creatorProceeds, 72.52);
});

test('large finite inputs reject unsafe products and combined totals', () => {
  const product = calculate({ ...zeroActivity, productCount: 1, productSales: 1e12, productPrice: 1e12 });
  assert.equal(product.valid, false);
  assert.equal(product.creatorProceeds, null);
  assert.match(product.errors.join(' '), /too large for this calculator/);
  const combined = calculate({ ...zeroActivity, newsletterPayout: 9e11, externalPodcastNet: 9e11 });
  assert.equal(combined.valid, false);
  assert.equal(combined.creatorNet, null);
  assert.match(combined.errors.join(' '), /combined amounts/);
  const fees = calculate({ ...zeroActivity, productCount: 1, productSales: 1e12, productPrice: 0.01, processorFixed: 2 });
  assert.equal(fees.valid, false);
  const annual = calculate({ ...zeroActivity, plan: 'Enterprise', enterpriseMonthly: 1e12 });
  assert.equal(annual.valid, false);
});

test('incomplete and malformed fields never become a valid zero or a default silently', () => {
  for (const rawInput of [null, [], 'creator', 3, true]) {
    assert.equal(calculate(rawInput).valid, false);
    assert.ok(comparePlans(rawInput).every(result => result.valid === false));
  }
  for (const value of ['', ' ', null, undefined, '0x10', '0b11', true, [], {}]) {
    const result = calculate({ ...zeroActivity, productPrice: value });
    assert.equal(result.valid, false, String(value));
    assert.equal(result.creatorNet, null);
  }
  assert.equal(calculate({ ...zeroActivity, productPrice: '2.50' }).valid, true);
  assert.equal(calculate({ ...zeroActivity, productPrice: '1e2' }).valid, true);
  assert.equal(calculate({ ...zeroActivity, productPrice: 1e-10 }).valid, false);
});

test('displayed validation errors use readable field names', () => {
  const result = calculate({ ...zeroActivity, productSales: 0.5, productPrice: -1, processorFixed: 0.001, podcastPublic: null });
  const message = result.errors.join(' ');
  assert.match(message, /Product sales/);
  assert.match(message, /Product price/);
  assert.match(message, /Fixed card processing fee/);
  assert.match(message, /Public podcast/);
  for (const field of Object.keys(DEFAULTS)) {
    if (/[A-Z]/.test(field)) assert.ok(!message.includes(field), field);
  }
});

test('every supported input has a readable validation message', () => {
  for (const field of Object.keys(DEFAULTS)) {
    const result = calculate({ ...zeroActivity, [field]: -1 });
    assert.equal(result.valid, false, field);
    const text = result.errors.join(' ');
    assert.ok(!text.includes('undefined'), field);
    if (/[A-Z]/.test(field)) assert.ok(!text.includes(field), field);
  }
});

test('plan comparison does not carry a podcast bill into another plan', () => {
  const results = comparePlans({ ...zeroActivity, plan: 'Pro', podcastDownloads: 70000, podcastOverageOverride: 18 });
  assert.equal(results.find(r => r.planName === 'Pro').plan.overage, 18);
  assert.equal(results.find(r => r.planName === 'Lite').plan.overage, 68.75);
  assert.equal(results.find(r => r.planName === 'Enterprise').valid, false);
});

// Independent oracle: generated once with Python Decimal at precision 40.
// fee = (Decimal(priceCents)/100 * Decimal(rate)/100 + Decimal(fixedCents)/100)
//       .quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)
// Frozen expected unit-fee cents; the test never calls the engine's rounding helper.
const decimalOracleFeeCents = [
  218, 481, 26, 35, 39278, 824, 1928, 466, 2090, 2405, 4, 30, 102554, 1968, 4185, 884, 3922, 4182, 43, 101,
  165881, 3072, 6294, 1362, 5830, 6010, 41, 25, 229268, 4251, 8455, 1801, 7591, 7898, 115, 0, 292615, 5284, 10676, 2315,
  9404, 9746, 42, 35, 356038, 6367, 12856, 2683, 11276, 11670, 20, 30, 419314, 7511, 15113, 3101, 13108, 13447, 58, 101,
  482641, 8615, 17223, 3580, 15016, 15275, 57, 25, 546028, 9794, 19383, 4018, 16777, 17163, 131, 0, 609375, 10827, 21604, 4533,
  18590, 19011, 58, 35, 672798, 11911, 23784, 4900, 20462, 20936, 36, 30, 736074, 13054, 26041, 5319, 22294, 22713, 74, 101,
  799401, 14158, 28151, 5797, 24202, 24541, 72, 25, 862788, 15338, 30311, 6236, 25963, 26429, 147, 0, 926135, 16370, 32532, 6750,
  27776, 28277, 74, 35, 989558, 17454, 34713, 7117, 29648, 30201, 52, 30, 1052834, 18598, 36969, 7536, 31480, 31978, 90, 101,
  1116161, 19701, 39079, 8014, 33388, 33806, 88, 25, 1179548, 20881, 41240, 8453, 35149, 35694, 162, 0, 1242895, 21914, 43460, 8967,
  36962, 37542, 90, 35, 1306318, 22997, 45641, 9335, 38834, 39466, 68, 30, 1369594, 24141, 47898, 9753, 40666, 41243, 106, 101,
  1432921, 25245, 50007, 10232, 42574, 43071, 104, 25, 1496308, 26424, 52168, 10670, 44336, 44959, 178, 0, 1559655, 27457, 54388, 11185,
  46148, 46807, 105, 35, 1623078, 28541, 56569, 11552, 48020, 48731, 84, 30, 1686354, 29684, 58826, 11971, 49852, 50508, 122, 101,
  1749681, 30788, 60935, 12449, 51760, 52336, 120, 25, 1813068, 31968, 63096, 12888, 53522, 54224, 194, 0, 1876415, 33000, 65317, 13402,
  55334, 56072, 121, 35, 1939838, 34084, 67497, 13769, 57206, 57996, 99, 30, 2003114, 35228, 69754, 14188, 59038, 59774, 138, 101,
  2066441, 36331, 71864, 14666, 60946, 61602, 136, 25, 2129828, 37511, 74024, 15105, 62708, 63490, 210, 0, 2193175, 38544, 76245, 15619,
  64520, 65338, 137, 35, 2256598, 39627, 78426, 15987, 66392, 67262, 115, 30, 2319874, 40771, 80682, 16405, 68224, 69039, 153, 101,
  2383201, 41875, 82792, 16884, 70132, 70867, 152, 25, 2446588, 43054, 84952, 17322, 71894, 72755, 226, 0, 2509935, 44087, 87173, 17837,
  73706, 74603, 153, 35, 2573358, 45171, 89354, 18204, 75578, 76527, 131, 30, 2636634, 46314, 91610, 18623, 77410, 78304, 169, 101,
  2699961, 47418, 93720, 19101, 79318, 80132, 167, 25, 2763348, 48598, 95881, 19539, 81080, 82020, 242, 0, 2826695, 49630, 98101, 20054,
  82892, 83868, 169, 35, 2890118, 50714, 100282, 20421, 84764, 85792, 147, 30, 2953394, 51858, 102539, 20840, 86596, 87569, 185, 101,
  3016721, 52961, 104648, 21318, 88505, 89397, 183, 25, 3080108, 54141, 106809, 21757, 90266, 91285, 257, 0, 3143455, 55174, 109030, 22271,
  92078, 93133, 185, 35, 3206878, 56257, 111210, 22639, 93950, 95057, 163, 30, 3270154, 57401, 113467, 23057, 95782, 96834, 201, 101,
  3333481, 58505, 115577, 23536, 97691, 98662, 199, 25, 3396868, 59684, 117737, 23974, 99452, 100551, 273, 0, 3460215, 60717, 119958, 24489,
  101264, 102399, 200, 35, 3523638, 61800, 122138, 24856, 103136, 104323, 179, 30, 3586914, 62944, 124395, 25275, 104968, 106100, 217, 101,
  3650241, 64048, 126505, 25753, 106877, 107928, 215, 25, 3713628, 65227, 128665, 26191, 108638, 109816, 289, 0, 3776975, 66260, 130886, 26706,
  110450, 111664, 216, 35, 3840398, 67344, 133067, 27073, 112322, 113588, 194, 30, 3903674, 68487, 135323, 27492, 114154, 115365, 233, 101,
  3967001, 69591, 137433, 27970, 116063, 117193, 231, 25, 4030388, 70771, 139594, 28409, 117824, 119081, 305, 0, 4093735, 71803, 141814, 28923,
  119636, 120929, 232, 35, 4157158, 72887, 143995, 29291, 121508, 122853, 210, 30, 4220434, 74031, 146252, 29709, 123340, 124630, 248, 101,
  4283761, 75134, 148361, 30188, 125249, 126458, 247, 25, 4347148, 76314, 150522, 30626, 127010, 128346, 321, 0, 4410495, 77347, 152742, 31141,
  128822, 130194, 248, 35, 4473918, 78430, 154923, 31508, 130694, 132118, 226, 30, 4537194, 79574, 157180, 31926, 132527, 133895, 264, 101,
  4600521, 80678, 159289, 32405, 134435, 135723, 262, 25, 4663908, 81857, 161450, 32843, 136196, 137611, 337, 0, 4727255, 82890, 163671, 33358,
  138008, 139459, 264, 35, 4790678, 83974, 165851, 33725, 139880, 141384, 242, 30, 4853954, 85117, 168108, 34144, 141713, 143161, 280, 101,
  4917281, 86221, 170218, 34622, 143621, 144989, 278, 25, 4980668, 87401, 172378, 35061, 145382, 146877, 352, 0, 5044015, 88433, 174599, 35575,
  147194, 148725, 280, 35, 5107438, 89517, 176780, 35943, 149066, 150649, 258, 30, 5170714, 90661, 179036, 36361, 150899, 152426, 296, 101,
  5234041, 91764, 181146, 36840, 152807, 154254, 294, 25, 5297428, 92944, 183306, 37278, 154568, 156142, 368, 0, 5360775, 93977, 185527, 37793,
  156380, 157990, 295, 35, 5424198, 95060, 187708, 38160, 158252, 159914, 274, 30, 5487474, 96204, 189964, 38578, 160085, 161691, 312, 101,
  5550801, 97308, 192074, 39057, 161993, 163519, 310, 25, 5614188, 98487, 194235, 39495, 163754, 165407, 384, 0, 5677535, 99520, 196455, 40010,
  165566, 167255, 311, 35, 5740958, 100604, 198636, 40377, 167438, 169179, 289, 30, 5804234, 101747, 200893, 40796, 169271, 170956, 328, 101,
  5867561, 102851, 203002, 41274, 171179, 172784, 326, 25, 5930948, 104031, 205163, 41713, 172940, 174672, 400, 0, 5994295, 105063, 207384, 42227,
  174752, 176520, 327, 35, 6057718, 106147, 209564, 42595, 176624, 178444, 305, 30, 6120994, 107291, 211821, 43013, 178457, 180221, 343, 101,
  6184321, 108394, 213930, 43492, 180365, 182050, 342, 25, 6247708, 109574, 216091, 43930, 182126, 183938, 416, 0, 6311055, 110607, 218312, 44444,
  183938, 185786, 343, 35, 6374478, 111690, 220492, 44812, 185811, 187710, 321, 30, 6437754, 112834, 222749, 45230, 187643, 189487, 359, 101,
  6501081, 113938, 224859, 45709, 189551, 191315, 357, 25, 6564468, 115117, 227019, 46147, 191312, 193203, 432, 0, 6627815, 116150, 229240, 46662,
  193124, 195051, 359, 35, 6691238, 117233, 231421, 47029, 194997, 196975, 337, 30, 6754514, 118377, 233677, 47448, 196829, 198752, 375, 101,
  6817841, 119481, 235787, 47926, 198737, 200580, 373, 25, 6881228, 120660, 237948, 48365, 200498, 202468, 447, 0, 6944575, 121693, 240168, 48879,
  202310, 204316, 375, 35, 7007998, 122777, 242349, 49247, 204183, 206240, 353, 30, 7071274, 123920, 244606, 49665, 206015, 208017, 391, 101,
  7134601, 125024, 246715, 50144, 207923, 209845, 389, 25, 7197988, 126204, 248876, 50582, 209684, 211733, 463, 0, 7261335, 127236, 251096, 51096,
  211496, 213581, 390, 35, 7324758, 128320, 253277, 51464, 213369, 215505, 369, 30, 7388034, 129464, 255534, 51882, 215201, 217282, 407, 101,
  7451361, 130567, 257643, 52361, 217109, 219110, 405, 25, 7514748, 131747, 259804, 52799, 218870, 220999, 479, 0, 7578095, 132780, 262025, 53314,
  220682, 222847, 406, 35, 7641518, 133863, 264205, 53681, 222555, 224771, 384, 30, 7704794, 135007, 266462, 54100, 224387, 226548, 423, 101,
  7768121, 136111, 268572, 54578, 226295, 228376, 421, 25, 7831508, 137290, 270732, 55017, 228056, 230264, 495, 0, 7894855, 138323, 272953, 55531,
];

test('1,000 card-fee cases match an independent Python Decimal oracle', () => {
  const rates = [2.9, 2.925, 0.005, 0, 100, 1.75, 3.45, 0.7];
  const fixedCents = [0, 30, 25, 35, 101];
  decimalOracleFeeCents.forEach((expectedCents, index) => {
    const count = index % 11 + 1;
    const priceCents = (index * 7919 + 7500) % 10000000 + 1;
    const result = calculate({ ...zeroActivity, productCount: 1, productSales: count,
      productPrice: priceCents / 100, processorPercent: rates[index % rates.length],
      processorFixed: fixedCents[index % fixedCents.length] / 100 });
    assert.equal(result.valid, true, `Oracle case ${index}: ${result.errors.join(' ')}`);
    assert.equal(result.rows.find(row => row.id === 'products').processor,
      expectedCents * count / 100, `Oracle case ${index}`);
  });
});
