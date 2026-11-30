import React from "react";
import {Investigate, Revenue} from "./DecisionViews.jsx";
import { EvidenceChart, DataComponent, DataTable, Filters, MetricCard, Section,
 Dropdown, SortableItem, SortableRegion, useDataApp, useDashboardTabs, useSectionFilters } from "../../data-app-public.jsx";
const scenarioFocus=['cut','segment','metric','target','share','mode','active','direction'];
const tabs=[{id:'revenue',label:'Case tables',previousLabels:['Revenue scenarios','Revenue calculator'],filterIds:[],focusFields:scenarioFocus},{id:'investigate',label:'Explore groups',filterIds:[],focusFields:['cut','metric']},{id:'evidence',label:'Supporting data',previousLabels:['Case data'],aliases:['creators','products','publishing','signals'],filterIds:[],focusFields:['evidence']}];
const num=n=>new Intl.NumberFormat('en-US').format(n);
const pct=n=>`${(n*100).toFixed(1)}%`;
const milestones=[['onboarded','Completed onboarding'],['created','Created a post'],['tested','Sent a test'],['published','Published'],['paid','Paid within 90 days']];
function Plot({id,queryId,title,description,rows,sourceRows=rows,x,y,fields,height=300,domain,currency,labels,...rest}){
 const chart={id,title,rows,spec:{type:'horizontalBar',x,y,...(fields?{fields}:{}),stackable:false,showValues:true,valueDecimals:1,...(currency?{currency}:{}),...(labels?{legend:{labels}}:{})}};
 return <EvidenceChart {...chart} {...rest} queryId={queryId} description={description} rows={rows} sourceRows={sourceRows} height={height}/>;
}
function Summary({queryId}){
 const {reviewedRows}=useDataApp(),rows=reviewedRows(queryId),sum=k=>rows.reduce((a,r)=>a+r[k],0);
 const vals=[['signups','Weekly signups',num(sum('signups')),'Illustrative cohort; calendar dates not supplied.'],['published','Published a genuine first post',pct(sum('published')/sum('signups')),`${num(sum('published'))} of ${num(sum('signups'))} signups.`],['paid','Converted to a paid plan',pct(sum('paid')/sum('signups')),`${num(sum('paid'))} accounts within 90 days.`]];
 return <SortableRegion id={`${queryId}:summary`} variant="canvas" spacing="standard" rows={[{id:`${queryId}:metrics`,kind:'metrics',items:vals.map(v=>`${queryId}-${v[0]}`)}]}>
 {vals.map(([key,title,value,description])=><SortableItem key={key} id={`${queryId}-${key}`} kind="metric" span={4}><MetricCard id={`${queryId}-${key}`} queryId={queryId} title={title} value={value} description={description} sourceRows={rows} displayRows={[{metric:title,value:sum(key)}]}/></SortableItem>)}</SortableRegion>;
}
function MilestoneDetail({queryId}){
 const scope=useSectionFilters([{id:'segment',label:'Group',field:'segment',defaultValue:'all',queryIds:[queryId]}],{}, {id:`${queryId}-milestones`});
 const scoped=scope.componentProps(queryId,['segment']),sourceRows=scoped.displayRows,sum=k=>sourceRows.reduce((a,r)=>a+r[k],0),total=sum('signups');
 const rows=milestones.map(([key,milestone])=>({milestone,users:sum(key),milestoneRate:total?sum(key)/total:null}));
 return <Section id={`${queryId}-detail-heading`} title="Milestones within a group" filters={<Filters {...scope.filterProps}/>} columns={2}>
 <Plot {...scoped} id={`${queryId}-milestone-count`} queryId={queryId} title="People reaching each milestone" description={`${num(total)} signups in the selected group. People may appear in multiple bars.`} rows={rows} displayRows={rows} sourceRows={sourceRows} x="milestone" y="users"/>
 <Plot {...scoped} id={`${queryId}-milestone-rate`} queryId={queryId} title="Share of group signups" description="Every bar divides by signups. These are not step-to-step conversion rates." rows={rows} displayRows={rows} sourceRows={sourceRows} x="milestone" y="milestoneRate" domain={[0,1]}/></Section>;
}
function Segments({queryId}){
 const {reviewedRows}=useDataApp(),rows=reviewedRows(queryId);
 const defs=[['reach','Publishing and paid conversion','Rates among each group’s signups; paid conversion within 90 days.','publishedRate',['publishedRate','paidRate'],{publishedRate:'Published',paidRate:'Paid'},[0,.5]],['mix','Signup share and paid-account share','Each series totals 100%. This shows concentration, not causal impact.','signupShare',['signupShare','paidShare'],{signupShare:'Signups',paidShare:'Paid accounts'},[0,1]],['nonpublishers','People who did not publish','Signups minus publishers. An investigation population, not a proven recoverable opportunity.','notPublished',null,null,null],['arpu','Monthly revenue per paid account','Supplied segment ARPU in US dollars; rounded case values.','arpu',null,null,null]];
 return <><Summary queryId={queryId}/><Section id={`${queryId}-heading`} title={queryId==='creators'?'Compare creator segments':'Compare first intended products'} spacing="after-metrics">
 <SortableRegion id={`${queryId}:charts`} variant="canvas" spacing="standard" rows={[{id:`${queryId}:conversion`,items:defs.slice(0,2).map(d=>`${queryId}-${d[0]}`)},{id:`${queryId}:context`,items:defs.slice(2).map(d=>`${queryId}-${d[0]}`),spacing:'content'}]}>
 {defs.map(([key,title,description,y,fields,labels,domain])=><SortableItem key={key} id={`${queryId}-${key}`} kind="chart" span={6}><Plot id={`${queryId}-${key}`} queryId={queryId} title={title} description={description} rows={rows} x="segment" y={y} fields={fields} labels={labels} domain={domain} currency={key==='arpu'?'USD':undefined} height={queryId==='creators'?330:270}/></SortableItem>)}</SortableRegion></Section><MilestoneDetail queryId={queryId}/></>;
}
function Publishing(){
 const {reviewedRows}=useDataApp(),status=reviewedRows('status'),comparison=reviewedRows('comparison'),ratio=comparison[0].paidRate/comparison[1].paidRate;
 return <><Section id="publishing-summary" columns={3} spacing="none">
 <MetricCard id="publisher-rate" queryId="comparison" title="Paid among publishers" value={`${(comparison[0].paidRate*100).toFixed(2)}%`} description="297 paid accounts out of 1,900 publishers." sourceRows={comparison.slice(0,1)} displayRows={comparison.slice(0,1)}/>
 <MetricCard id="nonpublisher-rate" queryId="comparison" title="Paid among non-publishers" value={`${(comparison[1].paidRate*100).toFixed(2)}%`} description="150 paid accounts out of 8,100 non-publishers." sourceRows={comparison.slice(1)} displayRows={comparison.slice(1)}/>
 <MetricCard id="paid-association" queryId="comparison" title="Paid-rate association" value={`${ratio.toFixed(2)}×`} description="Observed association in the case; not a causal effect." sourceRows={comparison} displayRows={[{ratio}]}/></Section>
 <p data-editable-id="association-caveat" data-editable-narrative="true" style={{margin:"20px 0 0"}}>Publishing and payment are associated. These data do not establish that publishing causes payment.</p>
 <Section id="publishing-comparison" title="Publishing and payment" columns={2} spacing="after-metrics">
 <Plot id="paid-status-rates" queryId="status" title="Paid conversion by first-post status" description="Three separate groups. Paid means upgrading to a beehiiv plan." rows={status} x="status" y="paidRate" domain={[0,.2]}/>
 <Plot id="status-populations" queryId="status" title="People in each first-post group" description="These groups sum to 10,000. Non-publishers combine the last two groups." rows={status} x="status" y="users"/></Section>
 <Section id="payment-detail" title="Where the 447 paid accounts came from" columns={2}>
 <Plot id="paid-status-counts" queryId="status" title="Paid accounts by first-post status" description="150 of 447 paid accounts never published: 33.6%." rows={status} x="status" y="paid"/>
 <DataComponent id="status-table" queryId="status" title="Exact counts and rates" kind="table" sourceRows={status} displayRows={status}><DataTable rows={status} rowKey="status" searchable={false} columns={[{field:'status',label:'Status'},{field:'users',label:'Users'},{field:'paid',label:'Paid'},{field:'paidRate',label:'Paid rate',renderCell:pct}]}/></DataComponent></Section></>;
}
function Signals(){
 const {reviewedRows}=useDataApp(),survey=reviewedRows('survey'),timing=reviewedRows('timing'),feature=reviewedRows('feature'),signals=reviewedRows('signals');
 return <><Section id="survey-heading" title="Why surveyed users did not publish" spacing="none"><Plot id="exit-survey" queryId="survey" title="Reported reasons among 1,200 respondents" description="Non-publisher survey. Sampling window, response rate and segment breakdown are not supplied." rows={survey} x="reason" y="share" height={330} domain={[0,.4]}/></Section>
 <Section id="timing-heading" title="The first publishing moment" columns={2}><Plot id="first-post-time" queryId="timing" title="Median days to first post" description="Among eventual publishers. “Starting from scratch” is the PDF’s label." rows={timing} x="segment" y="days" height={280}/><Plot id="first-send-audience" queryId="timing" title="Median subscribers at first send" description="Among first senders, not users who never sent. Exact values are available on hover and in Sources." rows={timing} x="segment" y="audience" height={280}/></Section>
 <Section id="signals-heading" title="Additional signals" columns={2}><Plot id="feature-associations" queryId="feature" title="Feature associations with publishing (×)" description="Associations, not experiment lifts. Comparator groups and sample sizes are unspecified." rows={feature} x="feature" y="ratio" height={280}/>
 <DataComponent id="timing-device-signals" queryId="signals" title="Timing and device context" kind="table" sourceRows={signals} displayRows={signals} description="Mobile signups and desktop first posts have different denominators; they do not establish device switching."><DataTable rows={signals} rowKey="signal" searchable={false} columns={[{field:'signal',label:'Signal'},{field:'value',label:'Value',renderCell:(v,r)=>r.unit.startsWith('share')?pct(v):r.signal==='Publishing chance after day 14'?'<5%':`${v} days`},{field:'unit',label:'Population / unit'}]}/></DataComponent></Section></>;
}
function Evidence(){
 const {viewFocus,setDashboardFocus}=useDataApp();
 const selected=['creators','products','publishing','signals'].includes(viewFocus.evidence)?viewFocus.evidence:'creators';
 return <><Section id="evidence-choice" title="Case data" spacing="none" filters={<Dropdown label="Show" showLabel value={selected} choices={['creators','products','publishing','signals']} choiceLabels={{creators:'Creator segments',products:'Product intent',publishing:'Publishing and payment',signals:'Survey and signals'}} onChange={evidence=>setDashboardFocus({evidence})}/>}/>{selected==='creators'||selected==='products'?<Segments key={selected} queryId={selected}/>:selected==='publishing'?<Publishing/>:<Signals/>}</>;
}
export function DashboardContent(){
 const {activeTabId}=useDashboardTabs(tabs),tab=tabs.some(t=>t.id===activeTabId)?activeTabId:'revenue';
 return <div className="beehiiv-dashboard"><p className="case-caption">Case-study numbers only · illustrative weekly signup cohort</p>{tab==='investigate'?<Investigate/>:tab==='evidence'?<Evidence/>:<Revenue/>}</div>;
}
