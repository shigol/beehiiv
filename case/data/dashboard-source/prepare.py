"""Transcribe the source PDF's pages 2–3 and derive transparent chart measures."""
import json
from pathlib import Path

OUT = Path(__file__).parent
fields = ['segment','signups','onboarded','created','tested','published','paid','arpu']
creators = [
 ['No experience',5300,3380,2302,1452,740,106,49],
 ['Experienced',1400,980,758,548,350,77,82],
 ['Migrating',1500,1200,1050,900,690,250,118],
 ['Business / brand',500,300,200,140,70,8,135],
 ['Exploring / skipped',1300,520,260,110,50,6,45],
]
products = [
 ['Newsletter',7800,5150,3900,2750,1700,380,91],
 ['Podcast',900,470,290,170,95,34,112],
 ['Digital products',1300,760,380,230,105,33,125],
]
queries = {}
def add(key, rows, page, definition, caveats):
 queries[key] = {'rows': rows, 'source': {
  'label': 'Growth PM case study · '+page,
  'files': ['case/Growth_PM_Case_study.pdf'],
  'description': definition,
  'caveats': caveats,
  'evidenceFlow': [ {'title':'Source','detail':'User-supplied four-page case PDF. Text extracted and relevant table pages visually inspected on 30 November 2026.'}, {'title':'Population','detail':definition} ],
  'metricDefinitions':[{'label':'Case evidence','definition':definition}],
  'notes':'Directionally representative example data, not exact production telemetry. Source dates and cohort calendar boundaries are not supplied.'
 }}
for key, raw in [('creators',creators),('products',products)]:
 rows = [dict(zip(fields,r)) for r in raw]
 for r in rows:
  for m in ['onboarded','created','tested','published','paid']:
   r[m+'Rate']=r[m]/r['signups']
  r['signupShare']=r['signups']/10000
  r['paidShare']=r['paid']/447
  r['notPublished']=r['signups']-r['published']
  r['notPublishedRate']=r['notPublished']/r['signups']
 for f,total in zip(fields[1:7],[10000,6380,4570,3150,1900,447]):
  assert sum(r[f] for r in rows)==total,(key,f)
 add(key,rows,'page 2','The same 10,000 signups, grouped by '+('creator intent' if key=='creators' else 'first intended product')+'. All milestone rates divide by that group’s signups. Paid conversion is within 90 days.', ['Milestones overlap and are not strictly sequential.','Creator and product groups are separate cuts of the same cohort; no cross-tabulation is supplied.','ARPU is monthly dollars per paying account; supplied segment ARPUs are rounded.'])
status=[{'status':s,'users':u,'paid':p,'paidRate':p/u} for s,u,p in [('Published',1900,297),('Test only',1500,45),('Never sent',6600,105)]]
assert sum(r['users'] for r in status)==10000
assert sum(r['paid'] for r in status)==447
add('status',status,'page 3','Three mutually exclusive first-post status groups; paid conversion within 90 days.', ['Association does not establish that publishing causes payment. Event order and within-segment intersections are unknown.'])
add('comparison',[{'status':'Published','users':1900,'paid':297,'paidRate':297/1900},{'status':'Did not publish','users':8100,'paid':150,'paidRate':150/8100}], 'page 3','Non-publishers combine test-only and never-sent users. Paid rate is paid accounts divided by users in each group.', ['The non-publisher subtotal is not an additional fourth population.','The 8.44 ratio is an association, not causal lift.'])
add('survey',[{'reason':r,'share':v/100} for r,v in [('Don’t know what to write',31),('Too few subscribers',24),('Just exploring',19),('Editor or design complexity',14),('Website or branding setup',12)]], 'page 3','Exit survey of 1,200 non-publishers; supplied percentages by reported reason.', ['Response rate, sampling period, questionnaire and segment breakdown are unavailable.','Results do not measure prevalence among all signups.'])
add('timing',[{'segment':s,'days':d,'audience':a} for s,d,a in [('Migrating',3,4800),('Experienced',6,250),('Business / brand',7,60),('Starting from scratch',9,12)]], 'page 3','Supplied medians for time to first post and audience at first send; these describe eventual publishers/senders.', ['Starting from scratch is the source label; do not infer a combined population definition.','Medians cannot be added or averaged to recover a total journey.','Audience sizes do not describe users who never sent.'])
add('feature',[{'feature':s,'ratio':r} for s,r in [('Template start',1.6),('AI in first draft',1.3),('AI-assisted onboarding (MCP)',3)]], 'page 3','Reported relative likelihood of publishing for feature users.', ['Comparison groups, sample sizes, exposure denominators and controls are not supplied.','These ratios are associations; they are not experimental treatment effects.'])
add('signals',[{'signal':'First posts within 14 days','value':.85,'unit':'share of first posts'},{'signal':'Mobile signups','value':.57,'unit':'share of signups'},{'signal':'Desktop first posts','value':.84,'unit':'share of first posts'},{'signal':'First post to paid','value':19,'unit':'median days'},{'signal':'Publishing chance after day 14','value':5,'unit':'users not yet published after day 14'}], 'page 3','Separate timing and device signals from the case.', ['Device figures have different denominators and do not measure switching.','Post-to-paid median cannot be added to the median time to first post.'])
for key in ['creators','products']:
 queries[key]['source']['metricDefinitions'] += [
  {'label':'Investigation population','definition':'Missing a milestone = segment signups minus the milestone count. Rate divides by segment signups. Share of all missing divides by all people missing the same milestone within this one cohort cut. This is not an estimate of recoverable users.'},
  {'label':'Revenue scenario','definition':'Additional milestone achievers = signups times target rate minus existing milestone count. Direct paid conversion uses these as additional payers. Earlier milestones multiply them by an explicit user assumption for genuinely incremental paid conversion. Additional monthly revenue = additional payers times supplied segment ARPU. Expected fractional accounts are preserved.'},
  {'label':'Scenario baseline','definition':'Modeled monthly revenue from the illustrative signup cohort = sum of paid counts times segment ARPU. Creator cut: $42,358. Product cut: $42,513. Rounded source ARPUs cause the $155 difference. This is not observed company MRR, cumulative 90-day revenue or a forecast.'}
 ]
 queries[key]['source']['caveats'] += ['Scenario assumptions are not source facts or estimated causal effects. Retention and ARPU are held fixed; costs, timing and churn are not modeled.','Missing upstream paid-conversion assumptions produce unknown revenue, while explicit zero produces zero. Independent scenarios and overlapping cohort cuts must not be added.']
snapshot={'surface':'dashboard','title':'beehiiv · First-post activation','status':'supplied-example','buildStatus':'complete','id':'dashboard:d7586e50-03c5-42b5-b310-3ae791a71fc4','filters':[],'queries':queries}
(OUT/'reviewed.json').write_text(json.dumps(snapshot,indent=2,ensure_ascii=False)+'\n')
print('Validated both cohort breakdowns, publishing status totals and paid totals.')
