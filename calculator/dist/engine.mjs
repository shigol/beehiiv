/**
 * Illustrative monthly-equivalent creator economics, USD.
 * Sources and limitations: knowledge/revenue/OFFICIAL-FEE-MAP.md and
 * PLAN-VALUE-MAP.md, checked 2026-11-30. Never a quote or company P&L.
 */
export const PRICING = Object.freeze({
  tiers: Object.freeze([1000, 2500, 5000, 10000, 25000, 50000, 75000, 100000, 150000, 200000, 250000]),
  Free: Object.freeze({ limit: 2500, products: 1, downloads: 5000, podcastShare: 0 }),
  Lite: Object.freeze({
    limit: 100000, products: 3, downloads: 15000, podcastShare: 0.5,
    monthly: Object.freeze([59, 79, 109, 139, 199, 299, 389, 469, null, null, null]),
    annual: Object.freeze([49, 69, 95, 119, 169, 249, 329, 399, null, null, null]),
  }),
  Pro: Object.freeze({
    limit: 250000, products: Infinity, downloads: 50000, podcastShare: 0.55,
    monthly: Object.freeze([109, 149, 199, 239, 349, 469, 589, 699, 799, 899, 999]),
    annual: Object.freeze([95, 129, 169, 199, 299, 399, 499, 599, 689, 779, 869]),
  }),
  Enterprise: Object.freeze({ limit: Infinity, products: Infinity, downloads: null, podcastShare: 0.6 }),
});

export const DEFAULTS = Object.freeze({
  plan: 'Pro', billing: 'monthly', subscribers: 10000,
  monthlyPaid: 100, monthlyPrice: 10, annualPaid: 0, annualPrice: 100,
  productSales: 10, productPrice: 20, productCount: 1, advancedProducts: false,
  tipCount: 10, tipAmount: 10, storefrontDeals: 2, storefrontPrice: 150,
  newsletterPayout: 100, podcastDownloads: 5000, podcastGross: 50, podcastPublic: true,
  referrals: 50, referralCPA: 2.5, growthSpend: 0, otherCosts: 0,
  processorPercent: 2.9, processorFixed: 0.3,
  annualPlanOverride: null, enterpriseMonthly: null, enterprisePodcastOverage: null,
  podcastOverageOverride: null,
  externalPodcastNet: 0, partnerIncome: 0, enterpriseAddon: 0,
});

const countFields = new Set(['subscribers', 'monthlyPaid', 'annualPaid', 'productSales', 'productCount', 'tipCount', 'storefrontDeals', 'podcastDownloads', 'referrals']);
const nullableFields = new Set(['annualPlanOverride', 'enterpriseMonthly', 'enterprisePodcastOverage', 'podcastOverageOverride']);
const boolFields = new Set(['advancedProducts', 'podcastPublic']);
const names = Object.keys(PRICING).filter(name => name !== 'tiers');
// A calculator precision limit, not a beehiiv pricing or usage restriction.
const MAX_VALUE = 1e12;
const MAX_CENTS = BigInt(MAX_VALUE) * 100n;
const labels = {
  subscribers: 'Total newsletter subscribers', monthlyPaid: 'Readers paying monthly', monthlyPrice: 'Monthly reader price',
  annualPaid: 'Readers paying yearly', annualPrice: 'Yearly reader price', productSales: 'Product sales',
  productPrice: 'Product price', productCount: 'Number of products', advancedProducts: 'Coaching or webinar products',
  tipCount: 'Number of tips', tipAmount: 'Amount per tip', storefrontDeals: 'Newsletter sponsorship sales',
  storefrontPrice: 'Price per newsletter sponsorship', newsletterPayout: 'Newsletter ad payout',
  podcastDownloads: 'Podcast downloads', podcastGross: 'Podcast ad sales before the revenue split', podcastPublic: 'Public podcast',
  referrals: 'Paid newsletter referrals', referralCPA: 'Buyer payment per referral', growthSpend: 'Audience growth spending',
  otherCosts: 'Other business costs', processorPercent: 'Card processing percentage', processorFixed: 'Fixed card processing fee',
  annualPlanOverride: 'Custom yearly plan price', enterpriseMonthly: 'Enterprise monthly plan price',
  enterprisePodcastOverage: 'Enterprise podcast usage charge', podcastOverageOverride: 'Actual podcast usage charge',
  externalPodcastNet: 'Direct podcast sponsorship income', partnerIncome: 'Partner Program income', enterpriseAddon: 'Enterprise add-on charge',
};

/** Exact decimal ratio, including scientific notation from Number#toString. */
function decimalRatio(value) {
  const [mantissa, exponentText = '0'] = String(value).toLowerCase().split('e');
  const [whole, fraction = ''] = mantissa.split('.');
  const power = Number(exponentText) - fraction.length;
  const numerator = BigInt(whole + fraction);
  return power >= 0 ? [numerator * 10n ** BigInt(power), 1n] : [numerator, 10n ** BigInt(-power)];
}
const roundedRatio = (numerator, denominator) => (numerator * 2n + denominator) / (denominator * 2n);
const cents = value => {
  const [numerator, denominator] = decimalRatio(value);
  return Number(roundedRatio(numerator * 100n, denominator));
};
const dollars = value => cents(value) / 100;
const sum = values => values.reduce((total, value) => total + value, 0);

function unitProcessingCents(price, input) {
  if (price === 0) return 0n;
  const [percent, denominator] = decimalRatio(input.processorPercent);
  return roundedRatio(BigInt(cents(price)) * percent + BigInt(cents(input.processorFixed)) * 100n * denominator, 100n * denominator);
}

function amountErrors(input) {
  // Check multiplication before converting large integer-cent totals to Number.
  const transactions = [
    ['monthlyPaid', 'monthlyPrice'], ['annualPaid', 'annualPrice'],
    ['productSales', 'productPrice'], ['tipCount', 'tipAmount'],
    ['storefrontDeals', 'storefrontPrice'], ['referrals', 'referralCPA'],
  ];
  for (const [count, price] of transactions) {
    const totalCents = BigInt(input[count]) * BigInt(cents(input[price]));
    const feeCents = count === 'referrals' ? 0n : BigInt(input[count]) * unitProcessingCents(input[price], input);
    if (totalCents > MAX_CENTS || feeCents > MAX_CENTS) return [`${labels[count]} and ${labels[price].toLowerCase()} produce an amount too large for this calculator. Lower one of these values.`];
  }
  if (input.storefrontDeals * 10 > MAX_VALUE) return ['The total newsletter sponsorship fees are too large for this calculator. Lower the number of sales.'];
  if (input.enterpriseMonthly !== null && input.enterpriseMonthly * 12 > MAX_VALUE) return ['The yearly Enterprise plan cost is too large for this calculator. Lower the monthly price.'];
  return [];
}

function normalize(input) {
  if (input === null || typeof input !== 'object' || Array.isArray(input)) return { input: { ...DEFAULTS }, errors: ['Enter the creator details as a set of named fields.'] };
  const result = { ...DEFAULTS, ...input };
  const errors = [];
  for (const key of Object.keys(DEFAULTS)) {
    if (key === 'plan' || key === 'billing') continue;
    if (boolFields.has(key)) {
      if (typeof result[key] !== 'boolean') errors.push(`${labels[key]}: choose yes or no.`);
      continue;
    }
    if (nullableFields.has(key) && result[key] === null) continue;
    const raw = result[key];
    const value = typeof raw === 'number' ? raw : typeof raw === 'string' && /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(raw.trim()) ? Number(raw) : NaN;
    if (!Number.isFinite(value) || value < 0) {
      errors.push(`${labels[key]}: enter zero or a positive number.`);
    } else if (value > MAX_VALUE) {
      errors.push(`${labels[key]} is too large for this calculator. Enter a value of 1 trillion or less.`);
    } else if (countFields.has(key) && !Number.isSafeInteger(value)) {
      errors.push(`${labels[key]}: enter a whole number.`);
    } else if (!countFields.has(key) && key !== 'processorPercent') {
      const [numerator, denominator] = decimalRatio(value);
      if (numerator * 100n % denominator !== 0n) errors.push(`${labels[key]}: use no more than two decimal places for a dollar amount.`);
    }
    result[key] = value;
  }
  if (!names.includes(result.plan)) errors.push('Choose Free, Lite, Pro, or Enterprise.');
  if (!['monthly', 'annual'].includes(result.billing)) errors.push('Choose monthly or yearly billing.');
  if (result.processorPercent > 100) errors.push('The card processing percentage cannot exceed 100%.');
  if (!errors.length) errors.push(...amountErrors(result));
  return { input: result, errors };
}

/** Round the modeled processor charge per transaction, then sum transactions. */
function processing(count, price, input) {
  if (!count || price === 0) return 0; // Free transactions do not charge a card.
  return Number(unitProcessingCents(price, input) * BigInt(count)) / 100;
}

function planQuote(input, errors, warnings) {
  const spec = PRICING[input.plan];
  const tierIndex = PRICING.tiers.findIndex(tier => input.subscribers <= tier);
  const tier = input.plan === 'Free' ? 2500 : input.plan === 'Enterprise' ? 'Custom' : (PRICING.tiers[tierIndex] ?? null);
  let monthlyEquivalent = null;
  let overage = 0;
  let overageEstimated = false;
  if (input.plan === 'Free') monthlyEquivalent = 0;
  else if (input.plan === 'Enterprise') {
    if (input.enterpriseMonthly !== null) monthlyEquivalent = input.enterpriseMonthly;
    else if (!(input.billing === 'annual' && input.annualPlanOverride !== null)) errors.push('Enter your quoted Enterprise monthly price, or your yearly invoice amount if you pay yearly.');
  } else if (tierIndex >= 0) monthlyEquivalent = spec[input.billing]?.[tierIndex] ?? null;

  if (input.annualPlanOverride !== null) {
    if (input.billing !== 'annual' || input.plan === 'Free') errors.push('A custom yearly price only works with a paid plan billed yearly.');
    else monthlyEquivalent = input.annualPlanOverride / 12;
  }

  const excess = spec.downloads === null ? null : Math.max(0, input.podcastDownloads - spec.downloads);
  if (input.plan === 'Free') {
    if (excess > 0) warnings.push('The Free plan download limit is exceeded, so new episode publishing pauses. Existing episodes stay available. No extra download charge is included.');
    if (input.podcastOverageOverride !== null) errors.push('Free has no published charge for extra downloads. Clear the actual podcast usage charge or choose a paid plan.');
  } else if (input.podcastOverageOverride !== null) {
    overage = dollars(input.podcastOverageOverride);
  } else if (input.plan === 'Enterprise') {
    if (input.enterprisePodcastOverage !== null) overage = dollars(input.enterprisePodcastOverage);
    else if (input.podcastDownloads > 0) {
      overage = null;
      errors.push('Enter the monthly podcast usage charge from your Enterprise contract or invoice. Enter zero if your contract confirms no charge.');
    }
  } else {
    overage = Number(roundedRatio(BigInt(excess) * 125n, 1000n)) / 100;
    if (excess % 1000 !== 0) {
      overageEstimated = true;
      warnings.push('The extra podcast download charge is estimated at $1.25 per 1,000 downloads. Your extra downloads are not a multiple of 1,000, and beehiiv does not publish how it rounds this bill. Enter your actual usage charge if you have it.');
    }
  }
  const annualCost = monthlyEquivalent === null ? null : dollars(monthlyEquivalent * 12);
  return {
    name: input.plan, billing: input.billing, tier, monthlyEquivalent, annualCost,
    upfront: monthlyEquivalent === null ? null : input.billing === 'annual' ? annualCost : dollars(monthlyEquivalent),
    overage, overageEstimated, allowance: spec.downloads, excessDownloads: excess,
    overridden: input.annualPlanOverride !== null,
    invoiceMonthlyEquivalent: monthlyEquivalent === null || overage === null ? null : monthlyEquivalent + overage,
  };
}

export function calculate(rawInput = {}) {
  const normalized = normalize(rawInput);
  const input = normalized.input;
  const errors = normalized.errors;
  const warnings = [];
  const unknowns = [];
  const invalid = plan => ({
    valid: false, errors, warnings, unknowns, input, rows: [], plan,
    creatorNet: null, creatorProceeds: null, processorTotal: null, knownBeehiiv: null,
    podcastOther: null, creatorGross: null, planCost: null, growthCost: null,
    otherCosts: null, feeBreakdown: null, partnerPayments: null,
  });
  if (errors.length) return invalid({ name: input.plan, monthlyEquivalent: null, annualCost: null, upfront: null, tier: null, overage: null });

  const spec = PRICING[input.plan];
  if (input.subscribers > spec.limit) errors.push(`${input.plan} supports up to ${spec.limit.toLocaleString('en-US')} active subscribers. Choose a larger plan or change your subscriber count.`);
  if (input.monthlyPaid + input.annualPaid > input.subscribers) errors.push('Readers paying monthly and yearly cannot exceed total active subscribers. Paid readers are already included in that total.');
  if (input.productCount > spec.products) errors.push(`${input.plan} supports ${spec.products} basic digital product${spec.products === 1 ? '' : 's'}. Reduce the product count or choose a larger plan.`);
  if (input.productSales > 0 && input.productCount < 1) errors.push('Enter at least one product before adding product sales.');
  if (input.advancedProducts && !['Pro', 'Enterprise'].includes(input.plan)) errors.push('Coaching and webinar products require Pro or Enterprise.');
  if (input.storefrontDeals > 0 && !['Pro', 'Enterprise'].includes(input.plan)) errors.push('The newsletter sponsorship storefront requires Pro or Enterprise.');
  if ((input.podcastGross > 0 || input.externalPodcastNet > 0) && !input.podcastPublic) errors.push('These podcast ads require a public podcast. Remove the ad income or use a separate public podcast.');
  if (input.enterpriseAddon > 0 && input.plan !== 'Enterprise') errors.push('The custom Enterprise add-on requires an Enterprise plan.');
  if (input.plan === 'Free') {
    if (input.monthlyPaid + input.annualPaid > 0) errors.push('Paid reader subscriptions require a paid beehiiv plan.');
    if (input.tipCount > 0) errors.push('Tip Jar requires a paid beehiiv plan.');
    if (input.newsletterPayout > 0) errors.push('Newsletter Ad Network earnings require a paid beehiiv plan.');
    if (input.podcastGross > 0) errors.push('Programmatic podcast advertising requires a paid beehiiv plan.');
    if (input.externalPodcastNet > 0) errors.push('Managing your own podcast sponsors in beehiiv requires a paid plan.');
    if (input.referrals > 0 || input.growthSpend > 0) errors.push('Paid recommendations require a paid beehiiv plan.');
  }
  const plan = planQuote(input, errors, warnings);
  if (errors.length) return invalid(plan);

  const rows = [];
  const row = (id, label, gross, beehiiv, processor, creator, sourceKey, unknown = false, extra = {}) => rows.push({ id, label, gross, beehiiv, processor, creator, unknown, sourceKey, ...extra });
  const direct = (id, label, count, price, sourceKey, divisor = 1, fee = 0) => {
    const gross = Number(BigInt(count) * BigInt(cents(price))) / 100 / divisor;
    const processor = processing(count, price, input) / divisor;
    const beehiiv = fee * count / divisor;
    row(id, label, gross, beehiiv, processor, gross - beehiiv - processor, sourceKey, false, { count, unitPrice: price, annualizedPayments: divisor === 12 });
  };
  direct('subscriptions', 'Readers paying monthly', input.monthlyPaid, input.monthlyPrice, 'subscriptions');
  direct('annualSubscriptions', 'Readers paying yearly (monthly average)', input.annualPaid, input.annualPrice, 'subscriptions', 12);
  direct('products', 'Digital products', input.productSales, input.productPrice, 'digitalProducts');
  direct('tips', 'Reader tips', input.tipCount, input.tipAmount, 'tipJar');
  direct('storefront', 'Newsletter sponsors you sell to', input.storefrontDeals, input.storefrontPrice, 'directSponsorships', 1, 10);
  row('newsletterAds', 'Newsletter Ad Network payout', input.newsletterPayout, input.newsletterPayout > 0 ? null : 0, 0, input.newsletterPayout, 'newsletterAds', input.newsletterPayout > 0, { grossMeaning: 'Publisher payout; advertiser spend unknown' });
  if (input.newsletterPayout > 0) unknowns.push('Your newsletter ad payout is already what you earn. The advertiser’s total payment and beehiiv’s share are unknown, so no extra fee is deducted.');
  const [podcastShare, podcastShareDenominator] = decimalRatio(spec.podcastShare);
  const podcastCreator = Number(roundedRatio(BigInt(cents(input.podcastGross)) * podcastShare, podcastShareDenominator)) / 100;
  const podcastOther = dollars(input.podcastGross - podcastCreator);
  row('podcastAds', 'Ads matched to your podcast', input.podcastGross, input.podcastGross > 0 ? null : 0, 0, podcastCreator, 'podcastPayouts', input.podcastGross > 0, { nonCreator: podcastOther, creatorShare: spec.podcastShare });
  if (input.podcastGross > 0) unknowns.push('The part of podcast ad sales you do not receive may pay partners and operating costs. It is not all beehiiv profit. Podcast payouts arrive later, not in the month earned.');
  const referralGross = Number(BigInt(input.referrals) * BigInt(cents(input.referralCPA))) / 100;
  const referralFee = Number(roundedRatio(BigInt(cents(referralGross)), 5n)) / 100;
  row('recommendations', 'Recommending other newsletters', referralGross, referralFee, 0, dollars(referralGross - referralFee), 'recommendations');
  row('externalPodcast', 'Podcast sponsors you sell to (after costs)', null, 0, 0, input.externalPodcastNet, 'externalPodcast', input.externalPodcastNet > 0, { grossMeaning: 'Income after outside payment costs; the full sponsor payment is unknown' });
  row('partnerIncome', 'Partner Program income', input.partnerIncome, null, 0, input.partnerIncome, 'partnerProgram', false, { direction: 'Payment from beehiiv to creator, not a fee' });
  const growthFee = Number(roundedRatio(BigInt(cents(input.growthSpend)), 5n)) / 100;
  const processorTotal = sum(rows.map(r => r.processor));
  const creatorProceeds = sum(rows.map(r => r.creator));
  const knownTransactionFees = sum(rows.map(r => r.beehiiv ?? 0));
  const knownBeehiiv = plan.monthlyEquivalent + plan.overage + knownTransactionFees + growthFee + input.enterpriseAddon;
  const creatorNet = creatorProceeds - plan.monthlyEquivalent - plan.overage - input.growthSpend - input.otherCosts - input.enterpriseAddon;
  const amounts = [creatorProceeds, processorTotal, knownBeehiiv, creatorNet, plan.annualCost, ...rows.flatMap(r => [r.gross, r.processor, r.beehiiv, r.creator])].filter(value => value !== null);
  if (amounts.some(value => !Number.isFinite(value) || Math.abs(value) > MAX_VALUE)) {
    errors.push('The combined amounts are too large for this calculator. Lower the prices, sales counts, or costs.');
    return invalid(plan);
  }
  if (input.annualPaid > 0 || input.billing === 'annual') warnings.push('Yearly payments are spread over 12 months here so you can compare them. The money is paid yearly, not each month.');
  if (input.storefrontDeals > 0) warnings.push('Each newsletter sponsorship sale means one ad paid by card. Packages, other payment methods, cancellations, and taxes may change the fees.');
  if (input.tipCount > 0) warnings.push('You pay the card fee on tips in this example. Some readers may choose to cover it instead.');
  return {
    valid: true, errors, warnings, unknowns, input, rows, plan,
    creatorProceeds, creatorNet, processorTotal, knownBeehiiv, podcastOther,
    creatorGross: input.newsletterPayout > 0 || input.externalPodcastNet > 0 ? null : sum(rows.map(r => r.gross)),
    creatorGrossReason: input.newsletterPayout > 0 || input.externalPodcastNet > 0 ? 'The full amount paid by customers cannot be established from a newsletter payout or podcast income after outside costs.' : null,
    planCost: plan.monthlyEquivalent + plan.overage,
    growthCost: input.growthSpend, otherCosts: input.otherCosts,
    partnerPayments: input.partnerIncome,
    feeBreakdown: { subscription: plan.monthlyEquivalent, podcastOverage: plan.overage, storefront: input.storefrontDeals * 10, outgoingRecommendations: referralFee, incomingRecommendations: growthFee, enterpriseAddon: input.enterpriseAddon },
    isMonthlyEquivalent: true,
    totalBeehiivRevenue: null,
    totalBeehiivRevenueReason: 'Known fees leave out beehiiv’s unknown share of newsletter ads. The podcast split is shown separately because some of it may pay partners and costs.',
  };
}

/** Compare the same activity without silently removing ineligible revenue. */
export function comparePlans(rawInput = {}) {
  if (rawInput === null || typeof rawInput !== 'object' || Array.isArray(rawInput)) return names.map(planName => ({ planName, ...calculate(rawInput) }));
  const selectedPlan = rawInput.plan ?? DEFAULTS.plan;
  return names.map(planName => ({
    planName,
    ...calculate({ ...rawInput, plan: planName, annualPlanOverride: planName === selectedPlan ? (rawInput.annualPlanOverride ?? null) : null, podcastOverageOverride: planName === selectedPlan ? (rawInput.podcastOverageOverride ?? null) : null }),
  }));
}
