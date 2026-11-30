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
const cents = value => Math.round((value + Number.EPSILON) * 100);
const dollars = value => cents(value) / 100;
const sum = values => values.reduce((total, value) => total + value, 0);

function normalize(input) {
  const result = { ...DEFAULTS, ...input };
  const errors = [];
  for (const key of Object.keys(DEFAULTS)) {
    if (key === 'plan' || key === 'billing') continue;
    if (boolFields.has(key)) {
      if (typeof result[key] !== 'boolean') errors.push(`${key} must be true or false.`);
      continue;
    }
    if (nullableFields.has(key) && result[key] === null) continue;
    const raw = result[key];
    const value = typeof raw === 'number' ? raw : typeof raw === 'string' && raw.trim() !== '' ? Number(raw) : NaN;
    if (!Number.isFinite(value) || value < 0 || value > Number.MAX_SAFE_INTEGER / 100) {
      errors.push(`${key} must be a finite, non-negative number within the supported range.`);
    } else if (countFields.has(key) && !Number.isSafeInteger(value)) {
      errors.push(`${key} must be a whole number.`);
    } else if (!countFields.has(key) && key !== 'processorPercent' && Math.abs(value * 100 - Math.round(value * 100)) > 1e-7) {
      errors.push(`${key} must be a US dollar amount with no more than two decimal places.`);
    }
    result[key] = value;
  }
  if (!names.includes(result.plan)) errors.push('Choose Free, Lite, Pro, or Enterprise.');
  if (!['monthly', 'annual'].includes(result.billing)) errors.push('Choose monthly or annual billing.');
  if (result.processorPercent > 100) errors.push('Processor percentage cannot exceed 100%.');
  return { input: result, errors };
}

/** Round the modeled processor charge per transaction, then sum transactions. */
function processing(count, price, input) {
  if (!count || price === 0) return 0; // Free transactions do not charge a card.
  const unitFeeCents = cents(price * input.processorPercent / 100 + input.processorFixed);
  return unitFeeCents * count / 100;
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
    else if (!(input.billing === 'annual' && input.annualPlanOverride !== null)) errors.push('Enter an Enterprise contract monthly price, or a confirmed annual invoice for annual billing.');
  } else if (tierIndex >= 0) monthlyEquivalent = spec[input.billing]?.[tierIndex] ?? null;

  if (input.annualPlanOverride !== null) {
    if (input.billing !== 'annual' || input.plan === 'Free') errors.push('Use a confirmed annual invoice override only with a paid annual plan.');
    else monthlyEquivalent = input.annualPlanOverride / 12;
  }

  const excess = spec.downloads === null ? null : Math.max(0, input.podcastDownloads - spec.downloads);
  if (input.plan === 'Free') {
    if (excess > 0) warnings.push('Free download allowance exceeded: new episode publishing pauses; existing episodes stay available. No paid Free overage is modeled.');
    if (input.podcastOverageOverride !== null) errors.push('Free has no documented paid download overage. Remove the override or choose a paid plan.');
  } else if (input.podcastOverageOverride !== null) {
    overage = dollars(input.podcastOverageOverride);
  } else if (input.plan === 'Enterprise') {
    if (input.enterprisePodcastOverage !== null) overage = dollars(input.enterprisePodcastOverage);
    else if (input.podcastDownloads > 0) {
      overage = null;
      errors.push('Enter the Enterprise monthly podcast usage charge from your contract or invoice, including zero if confirmed.');
    }
  } else {
    overage = dollars(excess / 1000 * 1.25);
    if (excess % 1000 !== 0) {
      overageEstimated = true;
      warnings.push('Podcast overage is an estimate using proportional $1.25 per 1,000 downloads, rounded to cents. Fractional-thousand invoice rounding is not disclosed; enter an actual usage-charge override for an exact amount.');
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
  if (input.subscribers > spec.limit) errors.push(`${input.plan} supports up to ${spec.limit.toLocaleString('en-US')} active subscribers. Choose a larger plan or correct your subscriber count.`);
  if (input.monthlyPaid + input.annualPaid > input.subscribers) errors.push('Monthly and annual paid readers together cannot exceed total active subscribers. Paid readers are already included in that total.');
  if (input.productCount > spec.products) errors.push(`${input.plan} supports ${spec.products} basic digital product${spec.products === 1 ? '' : 's'}. Reduce the product count or choose a larger plan.`);
  if (input.productSales > 0 && input.productCount < 1) errors.push('Enter at least one digital product when modeling product sales.');
  if (input.advancedProducts && !['Pro', 'Enterprise'].includes(input.plan)) errors.push('Coaching and webinar products require Pro or Enterprise.');
  if (input.storefrontDeals > 0 && !['Pro', 'Enterprise'].includes(input.plan)) errors.push('The newsletter sponsorship storefront requires Pro or Enterprise.');
  if ((input.podcastGross > 0 || input.externalPodcastNet > 0) && !input.podcastPublic) errors.push('Podcast ad campaigns require an eligible public feed. Remove ad earnings or model a separate public podcast.');
  if (input.enterpriseAddon > 0 && input.plan !== 'Enterprise') errors.push('The custom Enterprise add-on requires an Enterprise plan.');
  if (input.plan === 'Free') {
    if (input.monthlyPaid + input.annualPaid > 0) errors.push('Paid reader subscriptions require a paid beehiiv plan.');
    if (input.tipCount > 0) errors.push('Tip Jar requires a paid beehiiv plan.');
    if (input.newsletterPayout > 0) errors.push('Newsletter Ad Network earnings require a paid beehiiv plan.');
    if (input.podcastGross > 0) errors.push('Programmatic podcast advertising requires a paid beehiiv plan.');
    if (input.externalPodcastNet > 0) errors.push('Direct podcast campaign tooling requires a paid beehiiv plan.');
    if (input.referrals > 0 || input.growthSpend > 0) errors.push('Paid recommendations require a paid beehiiv plan.');
  }
  const plan = planQuote(input, errors, warnings);
  if (errors.length) return invalid(plan);

  const rows = [];
  const row = (id, label, gross, beehiiv, processor, creator, sourceKey, unknown = false, extra = {}) => rows.push({ id, label, gross, beehiiv, processor, creator, unknown, sourceKey, ...extra });
  const direct = (id, label, count, price, sourceKey, divisor = 1, fee = 0) => {
    const gross = dollars(count * price) / divisor;
    const processor = processing(count, price, input) / divisor;
    const beehiiv = fee * count / divisor;
    row(id, label, gross, beehiiv, processor, gross - beehiiv - processor, sourceKey, false, { count, unitPrice: price, annualizedPayments: divisor === 12 });
  };
  direct('subscriptions', 'Monthly paid reader subscriptions', input.monthlyPaid, input.monthlyPrice, 'subscriptions');
  direct('annualSubscriptions', 'Annual paid reader subscriptions · monthly equivalent', input.annualPaid, input.annualPrice, 'subscriptions', 12);
  direct('products', 'Digital products', input.productSales, input.productPrice, 'digitalProducts');
  direct('tips', 'Tip Jar', input.tipCount, input.tipAmount, 'tipJar');
  direct('storefront', 'Newsletter sponsorship storefront', input.storefrontDeals, input.storefrontPrice, 'directSponsorships', 1, 10);
  row('newsletterAds', 'Newsletter Ad Network payout', input.newsletterPayout, input.newsletterPayout > 0 ? null : 0, 0, input.newsletterPayout, 'newsletterAds', input.newsletterPayout > 0, { grossMeaning: 'Publisher payout; advertiser spend unknown' });
  if (input.newsletterPayout > 0) unknowns.push('Newsletter advertiser spend and beehiiv margin are not disclosed. Entered earnings are already the publisher payout; no extra commission is deducted.');
  const podcastCreator = dollars(input.podcastGross * spec.podcastShare);
  const podcastOther = dollars(input.podcastGross - podcastCreator);
  row('podcastAds', 'Programmatic podcast ads', input.podcastGross, input.podcastGross > 0 ? null : 0, 0, podcastCreator, 'podcastPayouts', input.podcastGross > 0, { nonCreator: podcastOther, creatorShare: spec.podcastShare });
  if (input.podcastGross > 0) unknowns.push('Podcast non-creator allocation may cover partners and operating costs. It is not established beehiiv profit or recognized net revenue. Earnings are not same-month cash receipts.');
  const referralGross = dollars(input.referrals * input.referralCPA);
  const referralFee = dollars(referralGross * 0.2);
  row('recommendations', 'Paid outgoing recommendations', referralGross, referralFee, 0, dollars(referralGross - referralFee), 'recommendations');
  row('externalPodcast', 'Direct podcast sponsorship · actual net proceeds', null, 0, 0, input.externalPodcastNet, 'externalPodcast', input.externalPodcastNet > 0, { grossMeaning: 'External sponsor payment less actual external costs; entered net proceeds only' });
  row('partnerIncome', 'Partner Program · approved income', input.partnerIncome, null, 0, input.partnerIncome, 'partnerProgram', false, { direction: 'Payment from beehiiv to creator, not a fee' });
  const growthFee = dollars(input.growthSpend * 0.2);
  const processorTotal = sum(rows.map(r => r.processor));
  const creatorProceeds = sum(rows.map(r => r.creator));
  const knownTransactionFees = sum(rows.map(r => r.beehiiv ?? 0));
  const knownBeehiiv = plan.monthlyEquivalent + plan.overage + knownTransactionFees + growthFee + input.enterpriseAddon;
  const creatorNet = creatorProceeds - plan.monthlyEquivalent - plan.overage - input.growthSpend - input.otherCosts - input.enterpriseAddon;
  if (input.annualPaid > 0 || input.billing === 'annual') warnings.push('Annual charges are normalized across 12 months. These monthly equivalents are not monthly cash payments or receipts.');
  if (input.storefrontDeals > 0) warnings.push('Storefront model assumes one placement per card transaction. Complex proposals, payment methods, cancellations and taxes may differ.');
  if (input.tipCount > 0) warnings.push('Creator absorbs modeled tip processing. Optional reader-paid fee coverage is not assumed.');
  return {
    valid: true, errors, warnings, unknowns, input, rows, plan,
    creatorProceeds, creatorNet, processorTotal, knownBeehiiv, podcastOther,
    creatorGross: input.newsletterPayout > 0 || input.externalPodcastNet > 0 ? null : sum(rows.map(r => r.gross)),
    creatorGrossReason: input.newsletterPayout > 0 || input.externalPodcastNet > 0 ? 'Total gross receipts cannot be established from a newsletter publisher payout or externally settled podcast net proceeds.' : null,
    planCost: plan.monthlyEquivalent + plan.overage,
    growthCost: input.growthSpend, otherCosts: input.otherCosts,
    partnerPayments: input.partnerIncome,
    feeBreakdown: { subscription: plan.monthlyEquivalent, podcastOverage: plan.overage, storefront: input.storefrontDeals * 10, outgoingRecommendations: referralFee, incomingRecommendations: growthFee, enterpriseAddon: input.enterpriseAddon },
    isMonthlyEquivalent: true,
    totalBeehiivRevenue: null,
    totalBeehiivRevenueReason: 'Known fee subtotal excludes unknown newsletter margin and unverified podcast revenue accounting.',
  };
}

/** Compare the same activity without silently removing ineligible revenue. */
export function comparePlans(rawInput = {}) {
  const selectedPlan = rawInput.plan ?? DEFAULTS.plan;
  return names.map(planName => ({
    planName,
    ...calculate({ ...rawInput, plan: planName, annualPlanOverride: planName === selectedPlan ? (rawInput.annualPlanOverride ?? null) : null, podcastOverageOverride: planName === selectedPlan ? (rawInput.podcastOverageOverride ?? null) : null }),
  }));
}
