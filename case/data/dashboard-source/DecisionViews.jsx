import React, {useEffect, useMemo, useState} from 'react';
import {DataComponent, DataTable, Section, Dropdown, Button, Dialog, SegmentedControl, useDataApp} from '../../data-app-public.jsx';
import {useNumericScenario} from '../shared/NumericScenario.jsx';
import {investigation, scenario, milestoneLabels} from './model.mjs';
import './decision.css';
const number=n=>new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(n);
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(n);
const percent=n=>`${number(n*100)}%`;
const metrics=Object.keys(milestoneLabels);
const labels={onboarded:'Complete onboarding',created:'Create a post',tested:'Send a test',published:'Publish',paid:'Become a paying customer'};
const choose=(value,choices,fallback)=>choices.includes(value)?value:fallback;
const finite=(value,fallback)=>value!==''&&value!==undefined&&Number.isFinite(Number(value))&&Number(value)>=0&&Number(value)<=100?Number(value):fallback;

export function Investigate(){
 const {reviewedRows,viewFocus,setDashboardFocus,exploreDashboard}=useDataApp();
 const cut=choose(viewFocus.cut,['creators','products'],'creators'),metric=choose(viewFocus.metric,metrics,'published');
 const source=reviewedRows(cut),rows=investigation(source,metric);
 return <Section id="investigation-heading" title="Where are the largest groups?" spacing="none" filters={<><Dropdown label="Group by" showLabel value={cut} choices={['creators','products']} choiceLabels={{creators:'Creator experience',products:'Product'}} onChange={cut=>setDashboardFocus({cut,metric})}/><Dropdown label="Have not" showLabel value={metric} choices={metrics} choiceLabels={milestoneLabels} onChange={metric=>setDashboardFocus({cut,metric})}/></>}>
 <DataComponent id="investigation-table" queryId={cut} title="Groups by number of people" kind="table" sourceRows={source} displayRows={rows}>
 <DataTable rows={rows} rowKey="segment" searchable={false} columns={[{field:'segment',label:'Group'},{field:'missing',label:'People',renderCell:number},{field:'missingRate',label:'% of this group',renderCell:percent},{field:'action',label:'Explore',renderCell:(_,row)=><Button onClick={()=>exploreDashboard('revenue',{focus:{cut,segment:row.segment}})}>Try a change</Button>}]}/>
 <p className="simple-note">Counts show group size, not recoverable users or an experiment priority. The two breakdowns describe the same cohort.</p>
 </DataComponent>
 <details className="simple-details"><summary>Questions to explore</summary><p>Does the gap reflect intent, audience size, time since signup, or product friction? One hypothesis is that users need help reaching first value. A competing hypothesis is that they have no immediate publishing intent. The case does not establish which explanation fits.</p></details>
 </Section>;
}

const columnLabels={onboarded:'Completed onboarding',created:'Created a post',tested:'Sent a test',published:'Published',paid:'Paid within 90 days'};
const sourcePercent=(row,metric)=>`${(100*row[metric]/row.signups).toFixed(metric==='paid'?1:0)}%`;
export function Revenue(){
 const {reviewedRows,viewFocus,setDashboardFocus}=useDataApp();
 const gaps=viewFocus.mode==='gaps',selectedRows=reviewedRows(viewFocus.cut==='products'?'products':'creators');
 const selected=selectedRows.find(row=>row.segment===viewFocus.segment),active=viewFocus.active==='yes'&&selected&&metrics.includes(viewFocus.metric);
 const open=(cut,row,metric)=>setDashboardFocus({mode:gaps?'gaps':'case',active:'yes',cut,segment:row.segment,metric,direction:gaps?'gap':'reach',target:'',share:''});
 return <>
 <Section id="case-tables-heading" title="Click a percentage to see the revenue change" spacing="none" filters={<SegmentedControl options={[{value:'case',label:'Case figures'},{value:'gaps',label:'Show gaps'}]} value={gaps?'gaps':'case'} onChange={mode=>setDashboardFocus({mode})}/>}>
 <p className="case-table-note">{gaps?'Darker red = a larger share of signups has not reached that milestone. “Largest” marks the highest percentage in each column.':'Original case-study tables. Click any milestone percentage to try a change.'}</p>
 {['creators','products'].map(cut=>{
  const rows=reviewedRows(cut),total={segment:'Total',signups:10000,arpu:95,...Object.fromEntries(metrics.map(metric=>[metric,rows.reduce((n,row)=>n+row[metric],0)]))};
  return <DataComponent key={cut} id={`interactive-case-${cut}`} queryId={cut} title={cut==='creators'?'1. Weekly signups by creator intent':'2. Weekly signups by product'} kind="table" sourceRows={rows} displayRows={rows.map(row=>({...row,...Object.fromEntries(metrics.map(metric=>[metric+'MissingRate',1-row[metric]/row.signups]))}))}>
  <div className="original-table-scroll" data-reviewed-rows><table className="original-case-table"><thead><tr><th>{cut==='creators'?'Creator intent':'Product'}</th><th>Share of signups</th><th>Weekly signups</th>{metrics.map(metric=><th key={metric}>{columnLabels[metric]}{gaps&&<small>Not reached</small>}</th>)}<th>Paid ARPU<br/>$/month</th></tr></thead><tbody>
  {rows.map(row=><tr key={row.segment}><th scope="row">{row.segment}</th><td>{percent(row.signups/10000)}</td><td>{number(row.signups)}</td>{metrics.map(metric=>{
   const missingRate=1-row[metric]/row.signups,largest=missingRate===Math.max(...rows.map(r=>1-r[metric]/r.signups));
   return <td key={metric} style={gaps?{background:`rgba(210,54,73,${.025+.16*Math.pow(missingRate,2)})`}:undefined}><span className="case-count">{number(gaps?row.signups-row[metric]:row[metric])}</span><button type="button" className={`case-percentage ${gaps?'gap-percentage':''}`} aria-label={`${row.segment}: ${columnLabels[metric]} ${gaps?'not reached ':''}${gaps?percent(missingRate):sourcePercent(row,metric)}`} onClick={()=>open(cut,row,metric)}>{gaps?percent(missingRate):sourcePercent(row,metric)}</button>{gaps&&largest&&<small className="largest-gap">Largest</small>}</td>;
  })}<td>${row.arpu}</td></tr>)}
  <tr className="case-total"><th scope="row">Total</th><td>100%</td><td>10,000</td>{metrics.map(metric=><td key={metric}>{number(gaps?total.signups-total[metric]:total[metric])}<small>{gaps?percent(1-total[metric]/total.signups):sourcePercent(total,metric)}</small></td>)}<td>$95</td></tr>
  </tbody></table></div>
  </DataComponent>;
 })}
 <p className="case-table-note">The two tables describe the same 10,000 signups. Gaps are measured from signups, not from the previous column. Milestones can overlap.</p>
 </Section>
 <Dialog open={Boolean(active)} title={active?`${selected.segment} · ${columnLabels[viewFocus.metric]}`:'Try a change'} onClose={()=>setDashboardFocus({...viewFocus,active:'no'})} initialFocusSelector="input">
 {active&&<CellScenario key={`${viewFocus.cut}:${viewFocus.segment}:${viewFocus.metric}:${viewFocus.direction}`} row={selected} rows={selectedRows} cut={viewFocus.cut} metric={viewFocus.metric} gaps={viewFocus.direction==='gap'}/>}
 </Dialog>
 </>;
}
function scenarioFields(current,focus){return {target:{label:'New percentage',initial:finite(focus.target,current),min:0,max:100,step:.1},share:{label:'Extra people who become paying customers (%)',initial:finite(focus.share,0),min:0,max:100,step:1}};}
function CellScenario({row,rows,cut,metric,gaps}){
 const {viewFocus,setDashboardFocus}=useDataApp(),current=(gaps?1-row[metric]/row.signups:row[metric]/row.signups)*100;
 const fields=useMemo(()=>scenarioFields(current,viewFocus),[]),numeric=useNumericScenario(fields);
 const [blank,setBlank]=useState({target:viewFocus.target==='',share:viewFocus.share===''});
 const props=key=>{const original=numeric.inputProps(key);return {...original,value:blank[key]?'':original.value,placeholder:key==='target'?'New %':'Your %',onChange:event=>{setBlank(prev=>({...prev,[key]:event.currentTarget.value.trim()===''}));original.onChange(event);},onBlur:event=>{if(!blank[key])original.onBlur(event);},onKeyDown:event=>{if(!blank[key])original.onKeyDown(event);}};};
 const targetInput=props('target'),shareInput=props('share');
 const raw=targetInput.value===''?null:Number(targetInput.value)/100;
 const result=scenario(rows,row.segment,metric,raw===null?null:gaps?1-raw:raw,shareInput.value===''?null:Number(shareInput.value)/100);
 const {baselineRevenue,scenarioRevenue,...scoped}=result;
 useEffect(()=>{setDashboardFocus({...viewFocus,target:blank.target?'':String(numeric.values.target),share:blank.share?'':String(numeric.values.share)});},[numeric.values,blank]);
 return <div className="beehiiv-dashboard cell-scenario">
 <DataComponent id="cell-revenue-result" queryId={cut} title="Try a change" kind="table" sourceRows={[row]} displayRows={[{...scoped,classification:'Hypothetical scenario'}]}>
 <div className="cell-edit"><div><small>{gaps?'Currently not reached':'Current rate'}</small><strong>{number(current)}%</strong></div><span aria-hidden="true">→</span><label>Change to<input {...targetInput}/></label></div>
 {metric!=='paid'&&raw!==null&&result.status!=='invalid'&&<div className="cell-assumption"><label>What % of these extra people would become additional paying customers?<input {...shareInput}/></label><small>Your assumption; the case does not provide it.</small></div>}
 <div className="cell-result" role="status" aria-live="polite">
 {result.status==='valid'?<><small>Added monthly revenue</small><strong>+{money(result.extraRevenue)}</strong><p>{number(result.extraPaid)} additional paying customers × ${row.arpu}/month</p></>:<><strong className="unknown-result">{raw===null?'Enter a new percentage':result.status==='invalid'?'Check the percentage':'Revenue unknown'}</strong><p>{raw===null?'The revenue difference will appear here.':result.status==='invalid'?(gaps?'Reduce the not-reached percentage, within 0%–100%, and keep any paid assumption within 0%–100%.':result.message):'Enter the paid-conversion assumption above to calculate revenue.'}</p></>}
 {result.extraMilestone!==undefined&&metric!=='paid'&&<p>{number(result.extraMilestone)} additional people reach this milestone.</p>}
 </div>
 </DataComponent>
 <p className="cell-footnote">One hypothetical change. Case counts and ARPU stay unchanged. Calculations use exact counts, not the rounded percentages in the PDF. Monthly cohort revenue, not a forecast.</p>
 </div>;
}
