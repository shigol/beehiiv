import { DEFAULTS, PRICING, calculate, comparePlans } from './engine.mjs';
import { sources } from './sources.mjs';
const $ = id => document.getElementById(id);
const form = $('inputs');
let period = 'monthly';
let result;
let previousPlan = DEFAULTS.plan;
const esc = text => String(text).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const planMessage = text => String(text).replace(/Pro or Enterprise/g, 'Pro').replace(/Lite, Pro or Enterprise/g, 'Lite or Pro');
const money = n => n === null || n === undefined || !Number.isFinite(n) ? 'Unknown' : new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(Math.abs(n)<0.000001?0:n);
const shown = n => money(n == null ? null : n*(period==='annual'?12:1));
const num = (name,label,help='',options={}) => `<div class="field"><label for="${name}">${label}</label><div class="number-wrap${options.money?' currency':''}">${options.money?'<span aria-hidden="true">$</span>':''}<input id="${name}" name="${name}" type="number" min="0" ${options.max===undefined?'':`max="${options.max}"`} step="${options.money||options.percent?'0.01':'1'}" inputmode="${options.money||options.percent?'decimal':'numeric'}" ${help?`aria-describedby="${name}-help"`:''} ${options.optional?'placeholder="Use calculated cost"':''}></div>${help?`<p id="${name}-help" class="help">${help}</p>`:''}</div>`;
const dollars = (name,label,help='',options={})=>num(name,label,help,{...options,money:true});
const check = (name,label,help='')=>`<label class="check"><input type="checkbox" name="${name}" id="${name}"><span>${label}${help?`<small>${help}</small>`:''}</span></label>`;
const pair=(...fields)=>`<div class="fields">${fields.join('')}</div>`;
const nested=(title,content)=>`<details class="nested"><summary>${title}</summary><div class="nested-body">${content}</div></details>`;
const income=(id,title,description,fields)=>`<details class="income-row" name="income" id="income-${id}"><summary><span>${title}</span><span class="row-total" id="summary-${id}"></span><span class="chevron" aria-hidden="true"></span></summary><div class="detail-body"><p class="explain">${description}</p>${fields}<p class="row-outcome" id="outcome-${id}"></p></div></details>`;
$('income-fields').innerHTML = [
  income('membership','Paid subscriptions','Readers pay to access your content.',pair(num('monthlyPaid','Readers who pay every month'),dollars('monthlyPrice','Price each reader pays per month'))+nested('Readers who pay once a year',pair(num('annualPaid','Readers who pay once a year'),dollars('annualPrice','Price each reader pays per year')))+'<p class="help" id="paid-reader-note"></p>'),
  income('products','Products you sell','For example, a guide, template or course.',pair(num('productSales','Sales per month'),dollars('productPrice','Price per sale'))+nested('Check if your plan supports your products',num('productCount','How many different products do you sell?','One guide sold to 100 people is 1 product and 100 sales.')+check('advancedProducts','I sell coaching or webinars','These need Pro.')+'<p class="help">Free allows 1 product. Lite allows 3. Pro has no product limit.</p>')),
  income('tips','Tips from readers','One-time payments from readers who want to support you.',pair(num('tipCount','Tips per month'),dollars('tipAmount','Amount per tip'))),
  income('storefront','Newsletter sponsors you find','You sell ads through beehiiv’s sponsorship page. This needs Pro.',pair(num('storefrontDeals','Ads sold per month'),dollars('storefrontPrice','Price per ad'))+'<p class="help">Example: 2 ads at $150 = $300. beehiiv charges $10 per ad purchase, plus card fees. This assumes each ad is bought separately.</p>'),
  income('newsletterAds','Newsletter ads beehiiv finds','beehiiv connects you with advertisers and pays you for running their ads.',dollars('newsletterPayout','Amount beehiiv pays you per month','Enter what beehiiv pays you. Its share of the advertiser’s payment is not public. We don’t subtract another fee here.')),
  income('podcastAds','Podcast ads','beehiiv places ads in your public podcast and shares the ad revenue with you.',pair(num('podcastDownloads','Podcast downloads per month','Count downloads across all your shows.'),dollars('podcastGross','Total ad revenue per month','Before the revenue is shared. Example: $50 in ad revenue gives you $27.50 on Pro.'))+check('podcastPublic','Anyone can listen for free','Ads are not available on paid-only or partly paid podcast feeds.')+nested('Sponsors you arrange yourself',dollars('externalPodcastNet','Money you receive from direct sponsors per month','For sponsors managed with beehiiv’s podcast ad tools: you need a paid plan and a free-to-listen podcast. Enter the money you receive after payment fees.'))),
  income('recommendations','Recommending other newsletters','Another newsletter pays when your readers sign up through your recommendation.',pair(num('referrals','New signups approved for payment per month'),dollars('referralCPA','Amount the other newsletter pays per signup','Example: they pay $2.50. beehiiv keeps $0.50 and you get $2.'))),
  income('partnerIncome','Referring customers to beehiiv','If you are in beehiiv’s Partner Program, beehiiv can pay you for referring customers.',dollars('partnerIncome','Approved partner earnings per month','Use earnings confirmed by the program. This is a cost to beehiiv, not a fee it receives.')),
].join('');
$('cost-fields').innerHTML = pair(dollars('growthSpend','Spend on growing your newsletter per month','Money spent on approved signups from other newsletters. Do not enter money you only added to your wallet.'),dollars('otherCosts','Other business costs per month','For example, editing, design or other software.'))+nested('Card payment fees', '<p class="help">The example uses 2.9% + $0.30 per payment. Change this if your payment provider charges a different rate. You cover these fees, including tips.</p>'+pair(num('processorPercent','Percentage per payment (%)','',{percent:true,max:100}),dollars('processorFixed','Fixed fee per payment')))+nested('Actual podcast hosting bill',dollars('podcastOverageOverride','Extra download charge per month','Optional. Enter the charge on your bill instead of the calculated charge. Leave blank to use the published rate.',{optional:true}));
$('source-list').innerHTML = Object.values(sources).map(([name,explanation,url])=>`<div class="source"><a href="${url}" target="_blank" rel="noreferrer">${name} ↗</a><p>${explanation}</p></div>`).join('');

function read(){
  const input={...DEFAULTS,annualPlanOverride:null};
  for(const field of form.elements){
    if(!field.name || (field.type==='radio'&&!field.checked))continue;
    input[field.name]=field.type==='checkbox'?field.checked:field.type==='number'?field.value===''?(DEFAULTS[field.name]===null?null:NaN):Number(field.value):field.value;
  }
  if(input.plan!=='Enterprise') { input.enterpriseMonthly=null; input.enterprisePodcastOverage=null; input.enterpriseAddon=0; input.annualPlanOverride=null; } else if(input.billing==='monthly') { input.annualPlanOverride=null; } else { input.enterpriseMonthly=null; }
  return input;
}
function load(values){
  for(const field of form.elements){
    if(!field.name)continue;
    if(field.type==='checkbox')field.checked=Boolean(values[field.name]);
    else if(field.type==='radio')field.checked=field.value===values[field.name];
    else field.value=values[field.name]??'';
    field.removeAttribute('aria-invalid');
  }
  previousPlan=values.plan;period='monthly';
  document.querySelectorAll('details').forEach(d=>{d.open=false});
  $('export-status').textContent='';
  render();
}
const costLine=(label,value,extra='')=>`<div class="money-line"><span>${label}${extra?`<small>${extra}</small>`:''}</span><b>${shown(value)}</b></div>`;
const labels={subscriptions:'Monthly subscriptions',annualSubscriptions:'Yearly subscriptions',products:'Products',tips:'Tips',storefront:'Sponsors you find',newsletterAds:'Ads beehiiv finds',podcastAds:'Podcast ads',recommendations:'Newsletter referrals',externalPodcast:'Your podcast sponsors',partnerIncome:'Customer referral reward'};
function render(){
  const input=read();result=calculate(input);
  const valid=result.valid;
  $('billing-free-note').hidden=input.plan!=='Free';
  document.querySelectorAll('[name="billing"]').forEach(f=>{f.disabled=input.plan==='Free'});
  $('errors').hidden=valid;
  $('errors').innerHTML=valid?'':`<b>Check these details</b><ul>${result.errors.map(e=>`<li>${esc(planMessage(e))}</li>`).join('')}</ul>`;
  $('creator-net').textContent=valid?shown(result.creatorNet):'—';
  $('mobile-net').textContent=$('creator-net').textContent;
  $('mobile-period').textContent=period==='annual'?'per year':'per month';
  $('net-label').textContent=period==='annual'?'You keep each year':'You keep each month';
  $('creator-proceeds').textContent=valid?shown(result.creatorProceeds):'—';
  const costs=valid?result.planCost+input.growthSpend+input.otherCosts+input.enterpriseAddon:null;
  $('expenses-total').textContent=valid?`−${shown(costs)}`:'—';
  $('beehiiv-known').textContent=valid?shown(result.knownBeehiiv):'—';
  $('mobile-beehiiv').textContent=$('beehiiv-known').textContent;
  $('beehiiv-period').textContent=period==='annual'?'In known fees per year.':'In known fees per month.';
  $('monthly-view').setAttribute('aria-pressed',String(period==='monthly'));
  $('annual-view').setAttribute('aria-pressed',String(period==='annual'));
  $('annual-note').hidden=period!=='annual'&&input.billing!=='annual'&&input.annualPaid===0;
  $('annual-note').textContent=period==='annual'?'This assumes the same activity for 12 months. It does not predict when money reaches your bank.':'Yearly payments are divided by 12 for this monthly view. That is an average, not the amount charged or received each month.';
  const p=result.plan;
  const hasPlan=p.monthlyEquivalent!=null&&input.subscribers<=(PRICING[input.plan]?.limit??0);
  $('invoice-note').textContent=!hasPlan?'Choose a plan that fits your subscriber count. This calculator supports up to 250,000 subscribers.':input.plan==='Free'?'Your beehiiv plan is free.':input.billing==='annual'?`${input.plan}: pay ${money(p.annualCost)} once a year. That works out to ${money(p.monthlyEquivalent)} a month.`:`${input.plan}: ${money(p.monthlyEquivalent)} a month.`;
  $('price-note').textContent=input.plan==='Enterprise'?'Your entered quote. Before tax.':'Regular prices. Special offers not included. Before tax.';
  const paid=input.monthlyPaid+input.annualPaid;
  $('paid-reader-note').textContent=Number.isFinite(paid)&&Number.isFinite(input.subscribers)&&paid<=input.subscribers?`${paid.toLocaleString('en-US')} of your ${input.subscribers.toLocaleString('en-US')} subscribers pay you.`:'Paying subscribers must fit within your total email subscriber count.';
  const ids={membership:['subscriptions','annualSubscriptions'],products:['products'],tips:['tips'],storefront:['storefront'],newsletterAds:['newsletterAds'],podcastAds:['podcastAds','externalPodcast'],recommendations:['recommendations'],partnerIncome:['partnerIncome']};
  for(const [key,rowIds] of Object.entries(ids)){
    const rows=result.rows.filter(r=>rowIds.includes(r.id));
    const amount=rows.reduce((sum,r)=>sum+r.creator,0);
    $('summary-'+key).textContent=valid?amount===0?(key==='podcastAds'&&input.podcastDownloads>0?`${input.podcastDownloads.toLocaleString('en-US')} downloads`:'Add income'):`${money(amount)} / month`:'Check inputs';
    const total = field => rows.reduce((sum,r)=>sum+(r[field]??0),0);
    let explanation='';
    if(valid){
      if(['membership','products','tips','storefront'].includes(key)){
        const paymentName={membership:'reader payments',products:'product sales',tips:'tips',storefront:'sponsor payments'}[key];
        const feeName=key==='storefront'?'beehiiv service fees':'beehiiv commission';
        explanation=`${money(total('gross'))} ${paymentName} − ${money(total('processor'))} payment processing − ${money(total('beehiiv'))} ${feeName} = ${money(amount)} received per month. Your beehiiv plan is charged separately.`;
        if(key==='membership'&&input.annualPaid>0)explanation=`Monthly average: ${explanation} Yearly reader payments and their processing fees are divided by 12 here.`;
      }else if(key==='newsletterAds'){
        explanation=`You entered a ${money(amount)} monthly payout. That is already what you receive, so no extra fee is subtracted. beehiiv’s share of advertiser spending is unknown.`;
      }else if(key==='podcastAds'){
        const matched=rows.find(r=>r.id==='podcastAds');
        explanation=`${money(matched.gross)} in monthly ad revenue × ${Math.round(matched.creatorShare*100)}% creator share = ${money(matched.creator)} for you. The remaining ${money(matched.nonCreator)} may also pay ad partners; beehiiv’s exact share is unknown.`;
        if(input.externalPodcastNet>0)explanation+=` Plus ${money(input.externalPodcastNet)} from sponsors you found, already after outside costs. Total received: ${money(amount)} per month.`;
      }else if(key==='recommendations'){
        explanation=`${money(total('gross'))} paid by other newsletters − ${money(total('beehiiv'))} beehiiv fee (20%) = ${money(amount)} received per month. No second processing fee is subtracted.`;
      }else if(key==='partnerIncome'){
        explanation=`beehiiv pays you ${money(amount)} per month in approved customer-referral rewards. This is income for you and a cost to beehiiv.`;
      }
    }
    $('outcome-'+key).textContent=explanation;
  }
  const activeRows=result.rows.filter(r=>r.gross||r.creator||r.processor||r.beehiiv);
  $('known-fee-lines').innerHTML=valid?`<div class="mapping-heading"><span>Income or cost</span><span>Creator</span><span>beehiiv</span></div>`+activeRows.map(r=>`<div class="mapping-row"><span>${labels[r.id]||esc(r.label)}</span><span>${shown(r.creator)}</span><span>${r.id==='partnerIncome'?'—':r.beehiiv===null?'Unknown':shown(r.beehiiv)}</span></div>`).join('')+`<div class="mapping-row cost"><span>beehiiv plan</span><span>−${shown(p.monthlyEquivalent)}</span><span>${shown(p.monthlyEquivalent)}</span></div>`+(p.overage?`<div class="mapping-row"><span>Extra downloads${p.overageEstimated?' (estimate)':''}</span><span>−${shown(p.overage)}</span><span>${shown(p.overage)}</span></div>`:'')+(input.growthSpend?`<div class="mapping-row"><span>Paid audience growth</span><span>−${shown(input.growthSpend)}</span><span>${shown(result.feeBreakdown.incomingRecommendations)}</span></div>`:'')+(input.enterpriseAddon?`<div class="mapping-row"><span>Contract extras</span><span>−${shown(input.enterpriseAddon)}</span><span>${shown(input.enterpriseAddon)}</span></div>`:'')+(input.otherCosts?`<div class="mapping-row"><span>Other business costs</span><span>−${shown(input.otherCosts)}</span><span>${shown(0)}</span></div>`:'')+`<div class="mapping-row mapping-total"><span>Total shown</span><span><b>${shown(result.creatorNet)}</b><small>You keep</small></span><span><b>${shown(result.knownBeehiiv)}</b><small>Known fees</small></span></div>`:'<p class="help">The breakdown appears when the details above are complete.</p>';
  $('payment-fee-summary').textContent=valid?`${shown(result.processorTotal)} also goes to the payment provider. This is already taken out of the creator amounts above.`:'';
  $('ad-fee-note').textContent=!valid?'':input.podcastGross>0?`${shown(result.podcastOther)} of podcast ad revenue is left after paying you. Some may go to ad partners, so we can’t say how much beehiiv keeps.${input.newsletterPayout>0?' Its newsletter ad share is also unknown.':''}`:input.newsletterPayout>0?'beehiiv does not publish its share of newsletter ad revenue. The fee total excludes that unknown amount.':'These are platform fees, not beehiiv’s profit.';
  $('partner-summary').hidden=!(valid&&input.partnerIncome>0);
  $('partner-summary').textContent=`Separate payment: beehiiv pays you ${shown(input.partnerIncome)} for referring customers. This income is included in what you keep. It is a cost to beehiiv, not part of its fee total.`;
  $('extra-cost-summary').textContent=valid&&input.growthSpend+input.otherCosts>0?`${money(input.growthSpend+input.otherCosts)} / month`:'';
  $('flows').innerHTML=activeRows.map(r=>`<div class="flow"><div class="money-line"><b>${labels[r.id]||esc(r.label)}</b><b>${shown(r.creator)}</b></div><p class="help">${r.id==='newsletterAds'?'This is the payment you entered. beehiiv’s share of advertiser spending is unknown; we don’t subtract another fee.':r.id==='podcastAds'?`${shown(r.gross)} in ad revenue × ${Math.round(r.creatorShare*100)}% for you.`:r.id==='externalPodcast'?'You entered the money received after external payment fees.':r.id==='partnerIncome'?'beehiiv pays you this amount. It is not a fee beehiiv receives.':`${shown(r.gross)} in payments − ${shown(r.beehiiv)} beehiiv fees − ${shown(r.processor)} payment fees.`}</p></div>`).join('')||'<p class="help">Add an income source to see the calculation.</p>';
  $('cost-rows').innerHTML=valid?costLine('beehiiv plan',p.monthlyEquivalent)+costLine('Extra podcast downloads',p.overage,p.overageEstimated?'Estimated charge':'')+costLine('Paid audience growth',input.growthSpend)+costLine('Other business costs',input.otherCosts)+(input.enterpriseAddon?costLine('Enterprise contract extras',input.enterpriseAddon):''):'';
  $('processor-note').textContent=valid?`Payment fees: ${shown(result.processorTotal)}. These have already been deducted from the money you receive. They go to the payment provider, not beehiiv.`:'';
  $('podcast-note').textContent=valid&&input.podcastGross>0?`${shown(result.podcastOther)} of podcast ad revenue is left after paying you. It may be shared with ad partners. We do not know how much beehiiv keeps.`:'';
  $('partner-note').hidden=!(valid&&input.partnerIncome>0);
  $('partner-note').textContent=`The fee total does not subtract the ${shown(input.partnerIncome)} beehiiv pays you for customer referrals. That is shown as a separate cost to beehiiv.`;
  $('warnings').innerHTML=result.warnings.map(w=>`<p class="help">${esc(w)}</p>`).join('')+'<p class="help">Calculated from published rates. Actual bills may differ because of rounding, country or payment method.</p>';
  const important=[];
  if(valid&&p.overageEstimated)important.push('The extra podcast download charge is an estimate. Enter the charge from your bill under “Other costs & payment fees” if you have it.');
  if(valid&&input.plan==='Free'&&input.podcastDownloads>5000)important.push('Above 5,000 downloads, Free stops you publishing new episodes. Existing episodes stay available.');
  $('important-notes').innerHTML=important.map(s=>`<p class="notice">${s}</p>`).join('');
  $('plan-comparison').innerHTML=comparePlans(input).filter(option=>option.planName!=='Enterprise').map(option=>`<div class="plan-row"><div><b>${option.planName}</b><span>${option.plan.monthlyEquivalent==null?'Needs a quote':`${money(option.plan.monthlyEquivalent)} / month${input.billing==='annual'&&option.planName!=='Free'?', paid yearly':''}`}</span></div>${option.valid?`<p>Fits the income sources you entered.</p><button type="button" data-plan="${option.planName}" ${option.planName===input.plan?'disabled':''}>${option.planName===input.plan?'Selected':`Choose ${option.planName}`}</button>`:`<p>${esc(planMessage(option.errors[0]||'Check your details.'))}</p>`}</div>`).join('');
  $('export').disabled=!valid;
}
form.addEventListener('input',event=>{
  const field=event.target;
  if(field.name==='plan'&&field.value!==previousPlan){
    form.elements.podcastOverageOverride.value='';previousPlan=field.value;
    if(field.value==='Free')form.querySelector('[name="billing"][value="monthly"]').checked=true;
  }
  field.setAttribute('aria-invalid',String(field.type==='number'&&!field.validity.valid));
  $('scenario-note').textContent='Your numbers. All amounts are in US dollars.';
  render();
});
form.addEventListener('submit',e=>e.preventDefault());
$('monthly-view').addEventListener('click',()=>{period='monthly';render()});
$('annual-view').addEventListener('click',()=>{period='annual';render()});
$('example').addEventListener('click',()=>{load(DEFAULTS);$('scenario-note').textContent='Example numbers, not a forecast. All amounts are in US dollars.'});
$('clear').addEventListener('click',()=>{load({...DEFAULTS,plan:'Free',subscribers:0,monthlyPaid:0,annualPaid:0,productSales:0,productCount:1,tipCount:0,storefrontDeals:0,newsletterPayout:0,podcastDownloads:0,podcastGross:0,referrals:0,growthSpend:0,otherCosts:0,externalPodcastNet:0,partnerIncome:0,enterpriseAddon:0});$('scenario-note').textContent='Start with your subscribers, then open an income source to add it.';form.elements.subscribers.focus()});
$('plan-comparison').addEventListener('click',event=>{const button=event.target.closest('[data-plan]');if(!button)return;const radio=form.querySelector(`[name="plan"][value="${button.dataset.plan}"]`);radio.checked=true;radio.dispatchEvent(new Event('input',{bubbles:true}));radio.focus()});
$('export').addEventListener('click',()=>{
  if(!result.valid)return;
  const data={evidenceDate:'2026-11-30',description:'An editable example using regular prices, not a forecast. Results are per-month averages unless labelled otherwise.',inputs:read(),results:result,sources};
  const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='beehiiv-creator-scenario.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);$('export-status').textContent='Download started.';
});
load(DEFAULTS);
