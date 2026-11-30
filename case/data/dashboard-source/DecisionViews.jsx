import React, {useEffect, useMemo, useState} from 'react';
import {EvidenceChart, DataComponent, DataTable, MetricCard, Section, Dropdown, Button, Switch, Slider, useDataApp} from '../../data-app-public.jsx';
import {useNumericScenario} from '../shared/NumericScenario.jsx';
import {investigation, scenario, milestoneLabels} from './model.mjs';
import './decision.css';

const number=n=>new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(n);
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(n);
const percent=n=>`${number(n*100)}%`;
const cuts=['creators','products'];
const cutLabels={creators:'Creator experience',products:'First intended product'};
const metrics=Object.keys(milestoneLabels);
const choose=(value,choices,fallback)=>choices.includes(value)?value:fallback;
function Plot({id,queryId,title,rows,sourceRows,x,y,currency,height=320}) {
  return <EvidenceChart id={id} queryId={queryId} title={title} rows={rows} sourceRows={sourceRows} displayRows={rows} height={height} spec={{type:'horizontalBar',x,y,stackable:false,showValues:true,valueDecimals:1,...(currency?{currency}:{})}}/>;
}
function CutControl({value,onChange}) {return <Dropdown label="Group by" showLabel value={value} choices={cuts} choiceLabels={cutLabels} onChange={onChange}/>;}

export function Investigate(){
 const {reviewedRows,viewFocus,setDashboardFocus,exploreDashboard}=useDataApp();
 const cut=choose(viewFocus.cut,cuts,'creators'),metric=choose(viewFocus.metric,metrics,'published');
 const source=reviewedRows(cut),rows=investigation(source,metric),top=rows[0],total=rows.reduce((n,r)=>n+r.missing,0),highest=[...rows].sort((a,b)=>b.missingRate-a.missingRate)[0];
 const change=patch=>setDashboardFocus({cut,metric,...patch});
 const open=row=>exploreDashboard('revenue',{focus:{cut,segment:row.segment,metric:'paid'}});
 return <>
 <Section id="investigation-heading" title="Where is the biggest group to investigate?" spacing="none" filters={<><CutControl value={cut} onChange={cut=>change({cut})}/><Dropdown label="Milestone not reached" showLabel value={metric} choices={metrics} choiceLabels={milestoneLabels} onChange={metric=>change({metric})}/></>}>
 <DataComponent id="investigation-answer" queryId={cut} title="Largest group by people" kind="table" sourceRows={source} displayRows={[top]}>
 <div className="decision-answer" data-reviewed-rows><div><span className="decision-eyebrow">Potential area to investigate</span><h2>{top.segment}</h2><p><strong>{number(top.missing)} people</strong> have not reached “{milestoneLabels[metric]}”. They represent <strong>{percent(top.missingShare)}</strong> of all {number(total)} people missing this milestone.</p><p>{number(top.missing)} of {number(top.signups)} in this group ({percent(top.missingRate)}). This is population size, not a measured recoverable opportunity.</p></div><Button onClick={()=>open(top)}>Model revenue for this group</Button></div>
 </DataComponent></Section>
 <Section id="investigation-ranking" title="Rank by size, then check the rate" columns={2}>
 <Plot id="investigation-counts" queryId={cut} title="People missing the milestone" rows={rows} sourceRows={source} x="segment" y="missing"/>
 <Plot id="investigation-rates" queryId={cut} title="Share of each group missing it" rows={rows} sourceRows={source} x="segment" y="missingRate"/>
 </Section>
 <p className="decision-note" data-reviewed-rows><strong>Largest count:</strong> {top.segment}. <strong>Highest rate:</strong> {highest.segment} ({percent(highest.missingRate)}). Both charts use the same group order. Creator experience and product intent describe the same people; do not add the two cuts.</p>
 <Section id="investigation-queue" title="Explore the groups">
 <DataComponent id="investigation-table" queryId={cut} title="Group comparison" kind="table" sourceRows={source} displayRows={rows}>
 <DataTable rows={rows} rowKey="segment" searchable={false} columns={[{field:'segment',label:'Group'},{field:'signups',label:'Signups',renderCell:number},{field:'missing',label:'Missing milestone',renderCell:number},{field:'missingRate',label:'Group share',renderCell:percent},{field:'missingShare',label:'Share of all missing',renderCell:percent},{field:'arpu',label:'Monthly ARPU',renderCell:money},{field:'action',label:'Explore',renderCell:(_,row)=><Button onClick={()=>open(row)}>Model revenue</Button>}]}/></DataComponent>
 </Section>
 <div className="decision-method"><strong>Questions and hypotheses to explore</strong><p>Questions: Does the gap reflect intent, audience size, time since signup, or friction? Do people who reach the milestone differ before they use the product? Competing hypotheses: some users need help reaching first value; others have no immediate intent to publish. Event sequences and interviews could help distinguish these explanations. The PDF does not establish a cause, achievable lift or priority.</p></div>
 </>;
}

function numericFields(target,share){return {target:{label:'Target rate (%)',initial:target,min:0,max:100,step:.1},share:{label:'Incremental paid share (%)',initial:share,min:0,max:100,step:1}};}
function safeNumber(value,fallback){const n=Number(value);return value!==undefined && value!=='' && Number.isFinite(n)&&n>=0&&n<=100?n:fallback;}

export function Revenue(){
 const {reviewedRows,viewFocus,setDashboardFocus}=useDataApp();
 const cut=choose(viewFocus.cut,cuts,'creators'),rows=reviewedRows(cut),segment=choose(viewFocus.segment,rows.map(r=>r.segment),rows[0].segment),metric=choose(viewFocus.metric,metrics,'paid');
 const change=patch=>setDashboardFocus({cut,segment,metric,...patch,target:undefined,share:undefined,assume:undefined});
 return <Section id="revenue-heading" title="What happens to revenue if a rate improves?" spacing="none" filters={<><CutControl value={cut} onChange={cut=>change({cut,segment:undefined})}/><Dropdown label="Segment" showLabel value={segment} choices={rows.map(r=>r.segment)} onChange={segment=>change({segment})}/><Dropdown label="Improve" showLabel value={metric} choices={metrics} choiceLabels={milestoneLabels} onChange={metric=>change({metric})}/></>}>
 <RevenueCalculation key={`${cut}:${segment}:${metric}`} cut={cut} rows={rows} segment={segment} metric={metric}/>
 </Section>;
}

function RevenueCalculation({cut,rows,segment,metric}){
 const {viewFocus,setDashboardFocus}=useDataApp(),row=rows.find(r=>r.segment===segment),base=row[metric]/row.signups;
 const fields=useMemo(()=>numericFields(safeNumber(viewFocus.target,Math.min(100,base*100+1)),safeNumber(viewFocus.share,10)),[]);
 const numeric=useNumericScenario(fields),targetInput=numeric.inputProps('target'),baseShareInput=numeric.inputProps('share');
 const [shareBlank,setShareBlank]=useState(viewFocus.share==='');
 const shareInput={...baseShareInput,value:shareBlank?'':baseShareInput.value,onChange:event=>{setShareBlank(event.currentTarget.value.trim()==='');baseShareInput.onChange(event);},onBlur:event=>{if(!shareBlank)baseShareInput.onBlur(event);},onKeyDown:event=>{if(!shareBlank)baseShareInput.onKeyDown(event);}};
 const enabled=viewFocus.assume==='yes';
 useEffect(()=>{setDashboardFocus({cut,segment,metric,target:String(numeric.values.target),share:shareBlank?'':String(numeric.values.share),assume:enabled?'yes':'no'});},[numeric.values.target,numeric.values.share,enabled,shareBlank]);
 const targetDraft=String(targetInput.value),shareDraft=String(shareInput.value);
 const pending=(targetDraft!=='' && Number(targetDraft)!==numeric.values.target)||(enabled&&shareDraft!==''&&Number(shareDraft)!==numeric.values.share);
 const target=targetDraft.trim()===''?null:Number(targetDraft)/100;
 const share=enabled && shareDraft.trim()!==''?Number(shareDraft)/100:null;
 const result=scenario(rows,segment,metric,target,share),valid=result.status==='valid'&&!pending;
 const {baselineRevenue:wholeBaseline,scenarioRevenue:wholeScenario,...segmentResult}=result;
 const output=[{...segmentResult,sourceClassification:'Hypothetical scenario; not a forecast',assumptionEnabled:enabled}];
 const setEnabled=value=>setDashboardFocus({...viewFocus,cut,segment,metric,assume:value?'yes':'no'});
 const sensitivity=[.1,1,2,5,10].filter(pp=>base+pp/100<=1).map(pp=>{const {baselineRevenue,scenarioRevenue,...result}=scenario(rows,segment,metric,base+pp/100,share);return {...result,pp};});
 const baseline=rows.reduce((n,r)=>n+r.paid*r.arpu,0);
 const chartRows=[{case:'Baseline',revenue:row.paid*row.arpu},...(valid?[{case:'Scenario',revenue:result.scenarioSegmentRevenue}]:[])];
 return <>
 <DataComponent id="scenario-builder" queryId={cut} title="Define one change" kind="table" sourceRows={[row]} displayRows={output}>
 <div className="scenario-inputs" data-reviewed-rows>
 <div className="scenario-current"><span className="decision-eyebrow">Current rate · source counts</span><strong>{percent(base)}</strong><span>{number(row[metric])} of {number(row.signups)} signups</span></div>
 <label className="scenario-field">Target rate (%)<input {...targetInput}/><span>Improve “{milestoneLabels[metric]}” in {segment}.</span></label>
 <div className="scenario-current"><span className="decision-eyebrow">Monthly ARPU · held fixed</span><strong>{money(row.arpu)}</strong><span>Per paying account in this segment</span></div>
 </div>
 {metric!=='paid' && <div className="scenario-assumption"><Switch label="Set an incremental paid-conversion assumption" checked={enabled} onChange={setEnabled}/><p>What share of the additional milestone achievers would become genuinely additional paying accounts because of this change? The PDF does not answer this.</p>{enabled && <label className="scenario-field">Incremental paid share (%)<input {...shareInput}/><span>10% is an editable example, not an estimate from the PDF. Enter 0 for no revenue effect.</span></label>}</div>}
 <div className="scenario-slider"><Slider label="Explore target rate" min={0} max={100} step={.1} value={numeric.values.target} onChange={target=>numeric.setFields({target})} showBounds formatValue={value=>`${number(value)}%`}/></div>
 <div className="scenario-presets"><Button onClick={()=>numeric.setFields({target:Math.min(100,numeric.values.target+.1)})}>+0.1 percentage point</Button><Button onClick={()=>numeric.setFields({target:Math.max(base*100,numeric.values.target-.1)})}>−0.1 percentage point</Button><Button onClick={()=>numeric.setFields({target:Math.min(100,base*100+1)})}>Current +1 percentage point</Button><Button onClick={()=>numeric.setFields({target:base*100})}>No change</Button></div>
 </DataComponent>
 <DataComponent id="scenario-answer" queryId={cut} title="Your scenario, in one sentence" kind="table" sourceRows={[row]} displayRows={output}>
 <div className="scenario-result" role="status" aria-live="polite" data-reviewed-rows>
 {valid?<><span className="decision-eyebrow">Modeled change · monthly revenue from this signup cohort</span><strong className="scenario-money">+{money(result.extraRevenue)}</strong><p>If <strong>{segment}</strong> improves <strong>{milestoneLabels[metric].toLowerCase()}</strong> from <strong>{percent(base)}</strong> to <strong>{percent(target)}</strong>{metric!=='paid'?<>, and <strong>{percent(share)}</strong> of the additional milestone achievers become incremental paid accounts</>:null}, modeled monthly revenue increases by <strong>{money(result.extraRevenue)}</strong>.</p><p>+{number(result.percentagePoints)} percentage points · {percent(result.relativeLift)} relative improvement. Fractional people are expected values.</p></>:<><strong>{pending&&result.status!=='invalid'?'Updating scenario…':result.status==='invalid'?'Check the scenario':'Revenue impact unknown'}</strong><p>{pending&&result.status!=='invalid'?'Waiting for the entered values to settle.':result.message}</p></>}
 </div></DataComponent>
 {valid && <>
 <Section id="scenario-bridge" title="How the change becomes revenue" columns={3}>
 <MetricCard id="scenario-extra-milestone" queryId={cut} title="Additional milestone achievers" value={number(result.extraMilestone)} sourceRows={[row]} displayRows={output}/>
 <MetricCard id="scenario-extra-paid" queryId={cut} title="Additional paying accounts" value={number(result.extraPaid)} sourceRows={[row]} displayRows={output}/>
 <MetricCard id="scenario-arpu" queryId={cut} title="Monthly revenue per payer" value={money(row.arpu)} sourceRows={[row]} displayRows={output}/>
 </Section>
 <Section id="scenario-comparison" title="Before and after, with the rest of the cohort unchanged" columns={2}>
 <Plot id="scenario-segment-revenue" queryId={cut} title="Selected segment · modeled monthly revenue" rows={chartRows} sourceRows={[row]} x="case" y="revenue" currency="USD" height={230}/>
 <DataComponent id="scenario-cohort-totals" queryId={cut} title="Whole cohort · modeled monthly revenue" kind="table" sourceRows={rows} displayRows={[{baseline,scenario:result.scenarioRevenue,change:result.extraRevenue}]}><div className="cohort-totals" data-reviewed-rows><span>Baseline <strong>{money(baseline)}</strong></span><span>Scenario <strong>{money(result.scenarioRevenue)}</strong></span><p>Only {segment} changes. This is the same illustrative cohort of 10,000 weekly signups.</p></div></DataComponent>
 </Section></>}
 <Section id="scenario-sensitivity" title="Compare percentage changes">
 <DataComponent id="scenario-sensitivity-table" queryId={cut} title="Independent scenarios for the selected group" kind="table" sourceRows={[row]} displayRows={sensitivity}>
 <DataTable rows={sensitivity} rowKey="pp" searchable={false} columns={[{field:'pp',label:'Increase (percentage points)',renderCell:number},{field:'targetRate',label:'Target rate',renderCell:percent},{field:'extraMilestone',label:'Additional achievers',renderCell:number},{field:'extraPaid',label:'Additional payers',renderCell:(value,row)=>row.status==='valid'?number(value):'Unknown'},{field:'extraRevenue',label:'Monthly revenue added',renderCell:(value,row)=>row.status==='valid'?money(value):row.status==='invalid'?'Outside bounds':'Unknown'},{field:'action',label:'Explore',renderCell:(_,row)=><Button onClick={()=>numeric.setFields({target:row.targetRate*100})}>Use this rate</Button>}]}/>
 </DataComponent></Section>
 <div className="decision-method"><strong>Calculation and accuracy rules</strong><p>Additional milestone achievers = signups × target rate − existing milestone count. For paid conversion, each additional achiever is a payer. For earlier milestones, multiply by your incremental paid share. Additional monthly revenue = additional payers × segment ARPU.</p><p>All calculations use exact counts; displayed rates are rounded. Paid conversion is measured within 90 days. Revenue is a monthly amount implied by the scenario, not cumulative 90-day revenue or company MRR. ARPU and retention are held fixed; no costs, churn, timing or causal lift are estimated.</p><p>The creator cut implies {money(42358)} baseline monthly revenue and the product cut {money(42513)} because their supplied ARPUs are independently rounded. Use one cut at a time. Do not add overlapping groups or separate milestone scenarios. The observed 8.44× publishing association is never used as a revenue multiplier.</p></div>
 </>;
}
