import { DEFAULTS, calculate, comparePlans } from './engine.mjs';

const $ = id => document.getElementById(id);
const form = $('inputs');
let period = 'monthly';
let result;
const money = amount => amount === null || amount === undefined || !Number.isFinite(amount) ? '—' : new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 }).format(amount);
const display = amount => money(amount === null || amount === undefined ? null : amount * (period === 'annual' ? 12 : 1));
const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));

const sources = {
  pricing: ['Plans & subscriber pricing', 'Tier price × billing cadence. Paid readers are already in the subscriber count.', 'https://www.beehiiv.com/pricing'],
  subscriptions: ['Paid memberships', '0% beehiiv commission. A membership can include newsletter, podcast and community access.', 'https://www.beehiiv.com/support/article/23080261008279-how-to-set-up-and-use-paid-subscription-tiers'],
  digitalProducts: ['Digital products', '0% commission. Free: 1 basic product; Lite: 3; Pro: unlimited. Coaching and webinars require Pro.', 'https://www.beehiiv.com/support/article/36315392222615-creating-digital-products-for-your-website'],
  tipJar: ['Tip Jar', 'Paid plans; 0% beehiiv cut. Reader-paid processing coverage is optional.', 'https://www.beehiiv.com/support/article/45125402323735-setting-up-and-sharing-your-tip-jar'],
  directSponsorships: ['Newsletter sponsorship storefront', 'Pro or Enterprise. Published payout formula deducts $10 plus processing for a simple purchase.', 'https://www.beehiiv.com/support/article/30651400536727-how-to-create-a-direct-sponsorship-storefront'],
  newsletterAds: ['Newsletter Ad Network', 'Creator CPC or CPM offer determines payout. No universal platform margin is disclosed.', 'https://www.beehiiv.com/support/article/17507491038231-ad-network-faq'],
  podcastPayouts: ['Programmatic podcast payouts', 'Creator shares: Lite 50%, Pro 55%, Enterprise 60%. The remainder is not proven beehiiv net revenue.', 'https://www.beehiiv.com/support/article/44481899429783-getting-paid-for-programmatic-podcast-ads'],
  podcastUsage: ['Podcast usage billing', 'Free 5,000; Lite 15,000; Pro 50,000 downloads per monthly cycle. Paid overages $1.25 per 1,000.', 'https://www.beehiiv.com/support/article/44993555085719-understanding-usage-based-billing-for-podcast-downloads'],
  recommendations: ['Paid recommendations', '20% embedded in the buyer price. It covers operations and processing; don’t deduct it twice.', 'https://www.beehiiv.com/support/article/14194737991319-faqs-about-the-recommendations-network'],
  externalPodcast: ['Direct podcast campaigns', 'Sponsor payments are arranged externally. Enter actual net proceeds; no newsletter-storefront fee applies.', 'https://www.beehiiv.com/support/article/44480287118103-podcast-monetization-on-beehiiv-overview'],
  partnerProgram: ['Partner Program payouts', 'Enter approved earnings. This is income paid by beehiiv, not a fee retained by beehiiv.', 'https://www.beehiiv.com/support/article/44563882345239-how-partner-program-payouts-work'],
  enterprise: ['Enterprise S3 add-on', 'Paid add-on; price requires a contract. No public fee is invented.', 'https://www.beehiiv.com/support/article/39319369945367-setting-up-s3-compatible-storage-integrations'],
};
$('source-list').innerHTML = Object.values(sources).map(([title, note, url]) => `<div class="source-item"><a href="${url}" target="_blank" rel="noreferrer">${title} ↗</a><p>${note}</p></div>`).join('');

function read() {
  const input = { ...DEFAULTS };
  for (const element of form.elements) {
    if (!element.name) continue;
    if (element.type === 'checkbox') input[element.name] = element.checked;
    else if (element.type === 'number') input[element.name] = element.value === '' ? (DEFAULTS[element.name] === null ? null : NaN) : Number(element.value);
    else input[element.name] = element.value;
  }
  return input;
}
function load(input) {
  for (const element of form.elements) {
    if (!element.name) continue;
    const value = input[element.name];
    if (element.type === 'checkbox') element.checked = Boolean(value);
    else element.value = value ?? '';
  }
  render();
}
function render() {
  const input = read();
  result = calculate(input);

  const paid = input.monthlyPaid + input.annualPaid;
  $('audience-note').textContent = Number.isFinite(paid) && Number.isFinite(input.subscribers) && paid <= input.subscribers ? `${(input.subscribers - paid).toLocaleString('en-US')} free + ${paid.toLocaleString('en-US')} paid` : 'Check the subscriber counts';
  $('errors').innerHTML = result.errors.map(error => `<p>${escape(error)}</p>`).join('');
  $('creator-net').textContent = display(result.creatorNet);
  $('creator-proceeds').textContent = display(result.creatorProceeds);
  $('beehiiv-known').textContent = display(result.knownBeehiiv);
  $('processor-total').textContent = display(result.processorTotal);
  $('podcast-other').textContent = display(result.podcastOther);
  $('ad-unknown').textContent = input.newsletterPayout > 0 ? 'not disclosed' : 'not applicable to this scenario';
  $('period-note').textContent = period === 'annual' ? '12-month scenario at constant activity · not a forecast · before tax' : 'Monthly equivalents · steady activity · before tax';
  $('table-period').textContent = period === 'annual' ? 'per year' : 'per month';
  $('net-description').textContent = result.valid ? 'After modeled fees, plan and entered expenses. Before tax.' : 'Resolve the plan or input issues above to calculate a supported scenario.';
  $('monthly-view').setAttribute('aria-pressed', String(period === 'monthly'));
  $('annual-view').setAttribute('aria-pressed', String(period === 'annual'));
  const p = result.plan;
  $('invoice-note').textContent = p.monthlyEquivalent === null ? 'A supported plan or confirmed contract is needed for the invoice.' : input.billing === 'annual' ? `${money(p.annualCost)} annual plan invoice upfront = ${money(p.monthlyEquivalent)} per month equivalent. Podcast usage is billed separately each month.${p.overridden ? ' Uses your confirmed invoice; renewal is not assumed.' : input.plan === 'Enterprise' ? ' Entered contract price, before tax.' : ' Published list price, before promotions and tax.'}` : `${money(p.monthlyEquivalent)} monthly plan invoice${p.overage ? ` + ${money(p.overage)} monthly podcast usage${p.overageEstimated ? ' estimate' : ''}` : ''}. ${input.plan === 'Enterprise' ? 'Entered contract price, before tax.' : 'Published list price, before promotions and tax.'}`;
  const labels = { subscriptions:'Monthly memberships',annualSubscriptions:'Annual memberships',products:'Digital products',tips:'Tips',storefront:'Newsletter storefront',newsletterAds:'Newsletter ad payout¹',podcastAds:'Podcast ads',recommendations:'Paid referrals',externalPodcast:'Direct podcast proceeds¹',partnerIncome:'Partner income' };
  $('flows').innerHTML = result.rows.filter(row => row.gross || row.creator || row.beehiiv || row.processor).map(row => {
    const source = sources[row.sourceKey];
    const label = escape(labels[row.id] || row.label);
    return `<tr><td>${source ? `<a href="${source[2]}" target="_blank" rel="noreferrer">${label}</a>` : label}</td><td>${display(row.gross)}</td><td>${row.id === 'partnerIncome' ? 'Pays creator' : row.beehiiv === null ? '<span title="Not a disclosed beehiiv fee">Not disclosed</span>' : display(row.beehiiv)}</td><td>${display(row.processor)}</td><td>${display(row.creator)}</td></tr>`;
  }).join('') || '<tr><td colspan="5">No eligible income to show. Enter activity or load the example.</td></tr>';
  $('cost-rows').innerHTML = result.valid ? [
    ['Plan subscription',p.monthlyEquivalent],['Podcast download usage' + (p.overageEstimated ? ' (estimate)' : ''),p.overage],['Audience acquisition spend',input.growthSpend],['Enterprise add-on',input.enterpriseAddon || 0],['Other business expenses',input.otherCosts],
  ].map(([label,value])=>`<div><span>${label}</span><strong>−${display(value)}</strong></div>`).join('') : '';
  if (result.valid && input.growthSpend > 0) $('cost-rows').innerHTML += `<div><span>Embedded beehiiv fee within acquisition spend</span><strong>${display(input.growthSpend*.2)}</strong></div>`;
  if (result.valid && input.partnerIncome > 0) $('cost-rows').innerHTML += `<div><span>beehiiv pays the creator as a partner (already in proceeds)</span><strong>${display(input.partnerIncome)}</strong></div>`;
  $('warnings').innerHTML = result.warnings.map(warning=>`<p>${escape(warning)}</p>`).join('');
  $('plan-comparison').innerHTML = comparePlans(input).map(option => {
    const cost = option.plan.monthlyEquivalent;
    let status = option.valid ? `Fits these modeled inputs · creator keeps ${display(option.creatorNet)}` : option.errors.join(' ');
    return `<div class="plan-row"><b>${option.planName}${option.planName === input.plan ? ' ●' : ''}</b><b>${cost === null ? 'Custom / unavailable' : display(cost)}<small>${period === 'annual' ? 'plan / year' : 'plan / month'}</small></b><span class="${option.valid ? 'eligible' : ''}">${escape(status)}</span></div>`;
  }).join('');
}
form.addEventListener('input',render);
form.addEventListener('change',render);
form.addEventListener('submit',event=>event.preventDefault());
$('monthly-view').addEventListener('click',()=>{period='monthly';render()});
$('annual-view').addEventListener('click',()=>{period='annual';render()});
$('example').addEventListener('click',()=>load(DEFAULTS));
$('clear').addEventListener('click',()=>load({...DEFAULTS,plan:'Free',subscribers:0,monthlyPaid:0,annualPaid:0,productSales:0,productCount:0,tipCount:0,storefrontDeals:0,newsletterPayout:0,podcastDownloads:0,podcastGross:0,referrals:0,growthSpend:0,otherCosts:0,externalPodcastNet:0,partnerIncome:0,enterpriseAddon:0}));
$('export').addEventListener('click',()=>{
  const data={evidenceDate:'2026-11-30',description:'Independent scenario, not a quote or forecast. Values in results are monthly equivalents unless labelled annual.',inputs:read(),results:result,sources};
  const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='beehiiv-creator-scenario.json';a.click();URL.revokeObjectURL(url);
});
load(DEFAULTS);
