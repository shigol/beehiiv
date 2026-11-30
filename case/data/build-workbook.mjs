import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {Workbook, SpreadsheetFile} from '@oai/artifact-tool';
const ROOT=process.env.BEEHIIV_REPO || process.cwd();
const OUT=ROOT+'/outputs/01a22b4f-77c6-76f1-a7de-2976a3ae5e50';
await fs.mkdir(OUT,{recursive:true});
const wb=Workbook.create();
const scenario=wb.worksheets.add('What if'), creators=wb.worksheets.add('By creator'), products=wb.worksheets.add('By product'), paid=wb.worksheets.add('Publishing and paid'), signals=wb.worksheets.add('Other signals');
const C={navy:'#0D0B28',purple:'#3936B8',pink:'#F45CC3',soft:'#F1EFFA',input:'#FFF5D6',red:'#F6B9B3',green:'#C8E9D8',line:'#DEDCE8',gray:'#625D74'};
const SOURCE='Source: Growth PM case study, pages 1-3. Illustrative weekly signup cohort; conversion within 90 days.';
const segmentData=[['No experience',5300,3380,2302,1452,740,106,49],['Experienced',1400,980,758,548,350,77,82],['Migrating',1500,1200,1050,900,690,250,118],['Business / brand',500,300,200,140,70,8,135],['Exploring / skipped',1300,520,260,110,50,6,45]];
const productData=[['Newsletter',7800,5150,3900,2750,1700,380,91],['Podcast',900,470,290,170,95,34,112],['Digital products',1300,760,380,230,105,33,125]];
function val(s,a,v){s.getRange(a).values=[[v]];}
function formula(s,a,f){s.getRange(a).formulas=[[f]];}
function text(s,a,v){val(s,a,v);s.getRange(a).format.font.color=C.gray;}
function base(s,title,rows=80){s.showGridLines=false;s.tabColor=C.purple;s.getRange(`A1:K${rows}`).format.font={name:'Arial',size:11,color:C.navy};s.getRange(`A1:K${rows}`).format.rowHeight=24;s.getRange(`A1:K${rows}`).format.verticalAlignment='center';s.getRange(`A1:A${rows}`).format.columnWidth=25;s.getRange(`B1:K${rows}`).format.columnWidth=14;s.getRange('A1:K1').format.rowHeight=10;val(s,'A2',title);s.getRange('A2').format.font={bold:true,size:17,color:C.navy};s.getRange('A3:K3').format.borders={bottom:{style:'thin',color:C.line}};}
function heading(s,row,labels){const range=s.getRangeByIndexes(row-1,0,1,labels.length);range.values=[labels];range.format={fill:C.navy,font:{name:'Arial',size:11,bold:true,color:'#FFFFFF'},wrapText:true,horizontalAlignment:'center',verticalAlignment:'center',rowHeight:43};}
function total(s,row,lastCol){s.getRange(`A${row}:${lastCol}${row}`).format.fill=C.soft;s.getRange(`A${row}:${lastCol}${row}`).format.font.bold=true;s.getRange(`A${row}:${lastCol}${row}`).format.borders={top:{style:'thin',color:C.purple}};}
function input(s,range){s.getRange(range).format.fill=C.input;s.getRange(range).format.font.color='#25418A';}
function scale(s,range,colors,thresholds=['min','max']){s.getRange(range).conditionalFormats.add('colorScale',{colors,thresholds});}
function percent(s,range){s.getRange(range).setNumberFormat('0.0%');s.getRange(range).format.horizontalAlignment='right';}
function money(s,range){s.getRange(range).setNumberFormat('$#,##0');}
function chart(s,cats,values,start,end,title,color,fmt='#,##0'){
 const rc=start.match(/([A-Z]+)(\d+)/);let col=0;for(const c of rc[1])col=col*26+c.charCodeAt(0)-64;
 const catRange=cats.replace(/(\d+)/,(x)=>Number(x)+1), valRange=values.replace(/(\d+)/,(x)=>Number(x)+1);
 const ch=s.charts.add('bar',{title,hasLegend:false,barOptions:{direction:'bar'},from:{row:Number(rc[2])-1,col:col-1},extent:{widthPx:560,heightPx:280},series:[{name:title,values:s.getRange(valRange).values.map(r=>r[0])}],categories:s.getRange(catRange).values.map(r=>r[0])});
 ch.series.items[0].formula=`'${s.name}'!${valRange}`;ch.series.items[0].categoryFormula=`'${s.name}'!${catRange}`;ch.series.items[0].fill=color;
 ch.titleTextStyle.typeface='Arial';ch.titleTextStyle.fontSize=14;ch.xAxis={axisType:'textAxis',textStyle:{typeface:'Arial',fontSize:11}};ch.yAxis={numberFormatCode:fmt,numberFormatSourceLinked:false,textStyle:{typeface:'Arial',fontSize:11}};return ch;
}
function buildMain(s,title,data){
 base(s,title,76);const n=data.length,end=9+n,t=end+1;
 text(s,'A4','Change yellow cells. White cells contain formulas. Red shading means a larger gap; green means a higher completion rate.');
 val(s,'A6','Estimated monthly revenue');formula(s,'C6',`=J${t}`);money(s,'C6');s.getRange('C6').format.font={bold:true,size:17,color:C.purple};
 val(s,'E6','Paid accounts');formula(s,'F6',`=H${t}`);val(s,'H6','Publish rate');formula(s,'J6',`=IF(C${t}=0,"n.a.",G${t}/C${t})`);percent(s,'J6');
 text(s,'A7','Revenue = paid accounts × monthly revenue per paid account. This is cohort revenue, not total company revenue or 90-day cash.');
 text(s,'A8',SOURCE);
 heading(s,9,['Segment','Signup share','Signups','Onboarded','Created a post','Sent a test','Published','Paid accounts','Revenue per paid account / month','Monthly revenue estimate','Revenue share']);
 data.forEach((d,i)=>{const r=10+i;val(s,`A${r}`,d[0]);s.getRange(`C${r}:I${r}`).values=[d.slice(1)];formula(s,`B${r}`,`=IF(C$${t}=0,"n.a.",C${r}/C$${t})`);formula(s,`J${r}`,`=IF(COUNT(H${r}:I${r})<2,"Missing input",H${r}*I${r})`);formula(s,`K${r}`,`=IF(ISNUMBER(J$${t}),IF(J$${t}=0,"n.a.",J${r}/J$${t}),"Missing input")`);});
 input(s,`C10:I${end}`);s.getRange(`C10:H${t}`).setNumberFormat('#,##0');money(s,`I10:J${t}`);percent(s,`B10:B${t}`);percent(s,`K10:K${t}`);
 val(s,`A${t}`,'Total');for(const c of ['C','D','E','F','G','H'])formula(s,`${c}${t}`,`=IF(COUNT(${c}10:${c}${end})<${n},"Missing input",SUM(${c}10:${c}${end}))`);
 formula(s,`B${t}`,`=IF(C${t}=0,"n.a.",SUM(B10:B${end}))`);formula(s,`J${t}`,`=IF(COUNT(J10:J${end})<${n},"Missing input",SUM(J10:J${end}))`);formula(s,`I${t}`,`=IF(ISNUMBER(J${t}),IF(H${t}=0,"n.a.",J${t}/H${t}),"Missing input")`);s.getRange(`I${t}`).setNumberFormat('$0.00');formula(s,`K${t}`,`=IF(ISNUMBER(J${t}),IF(J${t}=0,"n.a.",SUM(K10:K${end})),"Missing input")`);total(s,t,'K');
 s.getRange(`J10:J${end}`).conditionalFormats.add('dataBar',{color:'#D1C8F0',gradient:false});
 s.getRange(`C10:H${end}`).dataValidation={rule:{type:'whole',operator:'greaterThanOrEqual',formula1:0}};s.getRange(`I10:I${end}`).dataValidation={rule:{type:'decimal',operator:'greaterThanOrEqual',formula1:0}};
 s.getRange(`C10:I${end}`).conditionalFormats.addCustom('OR(NOT(ISNUMBER(C10)),C10<0)',{fill:'#FAD5D5',font:{color:'#9C182F'}});
 s.getRange(`D10:H${end}`).conditionalFormats.addCustom('D10>$C10',{fill:'#FAD5D5',font:{color:'#9C182F'}});
 text(s,'A18','Share of each segment reaching a milestone. Every percentage below uses that row’s signups as its denominator.');
 heading(s,19,['Segment','Onboarded','Created a post','Sent a test','Published','Paid']);
 for(let i=0;i<=n;i++){const r=20+i,src=10+i;formula(s,`A${r}`,`=A${src}`);for(let j=0;j<5;j++){const col=String.fromCharCode(66+j),source=String.fromCharCode(68+j);formula(s,`${col}${r}`,`=IF(ISNUMBER(${source}${src}),IF(C${src}=0,"n.a.",${source}${src}/C${src}),"Missing input")`);}}
 percent(s,`B20:F${20+n}`);scale(s,`B20:F${19+n}`,['#FFF0ED','#BDE3CD'],[0,1]);total(s,20+n,'F');
 text(s,'A28','Column gaps: count differences between adjacent milestones. They are not confirmed step-by-step drop-offs.');
 heading(s,29,['Segment','Signup to onboarding','Onboarding to created','Created to tested','Tested to published','Published to paid']);
 for(let i=0;i<=n;i++){const r=30+i,src=10+i;formula(s,`A${r}`,`=A${src}`);for(let j=0;j<5;j++){const col=String.fromCharCode(66+j),prev=String.fromCharCode(67+j),next=String.fromCharCode(68+j);formula(s,`${col}${r}`,`=IF(COUNT(${prev}${src}:${next}${src})<2,"Missing input",${prev}${src}-${next}${src})`);}}
 s.getRange(`B30:F${30+n}`).setNumberFormat('#,##0');scale(s,`B30:F${29+n}`,['#FFF8F7',C.red]);total(s,30+n,'F');
 text(s,'A38','Percentage gap = count gap ÷ previous column. Red highlights larger gaps. A negative value means the next count is higher.');
 heading(s,39,['Segment','Signup to onboarding','Onboarding to created','Created to tested','Tested to published','Published to paid']);
 for(let i=0;i<=n;i++){const r=40+i,src=10+i,gap=30+i;formula(s,`A${r}`,`=A${src}`);for(let j=0;j<5;j++){const col=String.fromCharCode(66+j),prev=String.fromCharCode(67+j);formula(s,`${col}${r}`,`=IF(ISNUMBER(${col}${gap}),IF(${prev}${src}=0,"n.a.",${col}${gap}/${prev}${src}),"Missing input")`);}}
 percent(s,`B40:F${40+n}`);scale(s,`B40:F${39+n}`,['#FFF8F7',C.red],[0,1]);total(s,40+n,'F');
 text(s,'A48','The case allows publishing without a test and paying without publishing. Use the Publishing and paid tab for matched groups.');
 text(s,'A49','The original total ARPU is rounded to $95. Here the total is weighted by paid accounts, so segment revenue adds up.');
 chart(s,`A9:A${end}`,`J9:J${end}`,'G19','L31','Estimated monthly revenue ($)',C.purple,'$#,##0');
 chart(s,`A29:A${29+n}`,`B29:B${29+n}`,'G33','L45','Did not complete onboarding (people)',C.pink);
 s.freezePanes.freezeRows(9);s.freezePanes.freezeColumns(1);
 return {end,t};
}
const cr=buildMain(creators,'Case study by creator',segmentData);const pr=buildMain(products,'Case study by first product',productData);
text(products,'A51','Both tabs describe the same people. Do not add creator and product totals together.');
val(products,'A53','Revenue difference between the two splits');formula(products,'D53',`=J${pr.t}-'By creator'!J${cr.t}`);money(products,'D53');
text(products,'A54','Rounded average revenue produces slightly different totals. This is not evidence of additional revenue.');

base(paid,'Publishing and paid conversion',65);
text(paid,'A4','Yellow cells contain the case data. Percentages and differences recalculate when you edit them.');
text(paid,'A5','“Paid” means the creator bought a beehiiv plan. It does not mean a reader paid for a newsletter.');
text(paid,'A7',SOURCE);
heading(paid,9,['Publishing status','People','Paid beehiiv','Share who paid beehiiv','Did not pay','Share who did not pay','Share of all paying accounts']);
paid.getRange('A10:C12').values=[['Published a real post',1900,297],['Sent a test only',1500,45],['Never sent anything',6600,105]];input(paid,'B10:C12');
val(paid,'A13','Did not publish\nSubtotal: the two rows above');formula(paid,'B13','=IF(COUNT(B11:B12)=2,SUM(B11:B12),"Missing input")');formula(paid,'C13','=IF(COUNT(C11:C12)=2,SUM(C11:C12),"Missing input")');val(paid,'A14','Total: all three groups');formula(paid,'B14','=IF(COUNT(B10:B12)=3,SUM(B10:B12),"Missing input")');formula(paid,'C14','=IF(COUNT(C10:C12)=3,SUM(C10:C12),"Missing input")');
for(let r=10;r<=14;r++){formula(paid,`D${r}`,`=IF(COUNT(B${r}:C${r})=2,IF(B${r}=0,"n.a.",C${r}/B${r}),"Missing input")`);formula(paid,`E${r}`,`=IF(COUNT(B${r}:C${r})=2,B${r}-C${r},"Missing input")`);formula(paid,`F${r}`,`=IF(ISNUMBER(E${r}),IF(B${r}=0,"n.a.",E${r}/B${r}),"Missing input")`);formula(paid,`G${r}`,`=IF(AND(ISNUMBER(C${r}),ISNUMBER(C$14)),IF(C$14=0,"n.a.",C${r}/C$14),"Missing input")`);}
paid.getRange('B10:C12').dataValidation={rule:{type:'whole',operator:'greaterThanOrEqual',formula1:0}};
paid.getRange('B10:C12').conditionalFormats.addCustom('OR(NOT(ISNUMBER(B10)),B10<0)',{fill:C.red});paid.getRange('C10:C12').conditionalFormats.addCustom('C10>B10',{fill:C.red});
percent(paid,'D10:D14');percent(paid,'F10:G14');paid.getRange('B10:C14').setNumberFormat('#,##0');paid.getRange('E10:E14').setNumberFormat('#,##0');total(paid,14,'G');scale(paid,'D10:D12',['#FFF0ED',C.green]);scale(paid,'F10:F12',['#FFF8F7',C.red]);
paid.getRange('A13:G13').format.fill='#F3F3F6';paid.getRange('A13:G13').format.rowHeight=43;paid.getRange('A13').format.wrapText=true;paid.getRange('A13').format.font.bold=true;
text(paid,'A16','Subtotal = test only + never sent. The total counts each person once. Paid share = paying people ÷ people in that row.');
val(paid,'A18','Paid rate: publishers compared with non-publishers');paid.getRange('A18').format.wrapText=true;paid.getRange('A18:G18').format.rowHeight=40;formula(paid,'D18','=IF(AND(ISNUMBER(D10),ISNUMBER(D13)),IF(D13=0,"n.a.",D10/D13),"Check inputs")');paid.getRange('D18').setNumberFormat('0.00"x"');
val(paid,'A19','Difference between their paid rates');formula(paid,'D19','=IF(AND(ISNUMBER(D10),ISNUMBER(D13)),(D10-D13)*100,"Check inputs")');paid.getRange('D19').setNumberFormat('0.00" percentage points"');paid.getRange('D19').format.columnWidth=24;
text(paid,'A20','The case rounds the multiple to 8.4x. Association does not prove publishing caused payment.');
heading(paid,23,['Group to investigate','People','Of group','Meaning']);
val(paid,'A24','Tested but did not publish');formula(paid,'B24','=B11');formula(paid,'C24',`=IF('By creator'!F${cr.t}=0,"n.a.",B24/'By creator'!F${cr.t})`);val(paid,'D24','Of all test senders');
val(paid,'A25','Created but did not publish');formula(paid,'B25',`='By creator'!E${cr.t}-'By creator'!G${cr.t}`);formula(paid,'C25',`=IF('By creator'!E${cr.t}=0,"n.a.",B25/'By creator'!E${cr.t})`);val(paid,'D25','Of all post creators');
val(paid,'A26','Published but did not pay');formula(paid,'B26','=E10');formula(paid,'C26','=F10');val(paid,'D26','Of all publishers');
percent(paid,'C24:C26');paid.getRange('B24:B26').setNumberFormat('#,##0');
text(paid,'A28','Created-but-unpublished assumes publishing requires creating a post. These groups overlap; do not add them.');
text(paid,'A29','Use the test-only row above to measure who did not publish. Subtracting all publishers from all test senders gives a different answer.');
chart(paid,'A9:A12','D9:D12','A32','H46','Paid conversion by publishing status',C.purple,'0%');
heading(paid,49,['Do the tables match?','Difference','Should be']);val(paid,'A50','Signups compared with creator table');formula(paid,'B50',`=IF(ISNUMBER(B14),B14-'By creator'!C${cr.t},"Missing input")`);val(paid,'C50',0);val(paid,'A51','Paid accounts compared with creator table');formula(paid,'B51',`=IF(ISNUMBER(C14),C14-'By creator'!H${cr.t},"Missing input")`);val(paid,'C51',0);paid.getRange('B50:B51').conditionalFormats.add('cellIs',{operator:'notEqual',formula:0,format:{fill:C.red}});
paid.getRange('A1:A65').format.columnWidth=37;

base(signals,'Other case-study signals',105);signals.getRange('A1:A105').format.columnWidth=39;signals.getRange('B1:B105').format.columnWidth=18;signals.getRange('C1:C105').format.columnWidth=22;
text(signals,'A4',SOURCE);text(signals,'A5','The survey and feature figures have their own populations. They are not extra signup cohorts.');
heading(signals,7,['Timing','Value','Unit']);
signals.getRange('A8:C12').values=[['First posts within 14 days',0.85,'Share of first posts'],['Early window',14,'Days after signup'],['Later publish chance below',0.05,'For users unpublished at day 14'],['First post to paid',19,'Median days'],['Paid conversion window',90,'Days after signup']];input(signals,'B8:B12');percent(signals,'B8');percent(signals,'B10');
text(signals,'A14','The case says “below 5%”, not exactly 5%. Separate medians cannot be added into a median total journey.');
heading(signals,16,['Creator group','Days to first post','Audience at first send']);signals.getRange('A17:C20').values=[['Migrating',3,4800],['Experienced',6,250],['Business / brand',7,60],['Starting from scratch',9,12]];input(signals,'B17:C20');signals.getRange('B17:C20').setNumberFormat('#,##0');
text(signals,'A22','Both columns are medians. Audience is measured among first senders, not users who never published.');
heading(signals,24,['Device measure','Share','Calculated complement']);signals.getRange('A25:B26').values=[['Signups on mobile',0.57],['First real posts on desktop',0.84]];input(signals,'B25:B26');formula(signals,'C25','=1-B25');formula(signals,'C26','=1-B26');percent(signals,'B25:C26');
text(signals,'A28','Complements mean other devices. These percentages do not identify how many people switched devices.');
heading(signals,30,['Feature used','Publishing-rate multiple','Measure']);signals.getRange('A31:C33').values=[['Started from a template',1.6,'Association'],['AI tools in first draft',1.3,'Association'],['AI assistant onboarding (MCP)',3,'Association']];input(signals,'B31:B33');signals.getRange('B31:B33').setNumberFormat('0.0"x"');
text(signals,'A35','The case does not supply group sizes or exact comparison definitions. These are not causal lift estimates.');
val(signals,'A37','Non-publisher survey respondents');val(signals,'B37',1200);input(signals,'B37');signals.getRange('B37').setNumberFormat('#,##0');
heading(signals,39,['Reason for not publishing','Share','Implied respondents']);
signals.getRange('A40:B44').values=[['Do not know what to write',0.31],['Too few subscribers',0.24],['Just exploring',0.19],['Editor or design felt complex',0.14],['Still setting up website / branding',0.12]];input(signals,'B40:B44');
for(let r=40;r<=44;r++)formula(signals,`C${r}`,`=B${r}*$B$37`);val(signals,'A45','Total');formula(signals,'B45','=SUM(B40:B44)');formula(signals,'C45','=SUM(C40:C44)');percent(signals,'B40:B45');signals.getRange('C40:C45').setNumberFormat('#,##0');total(signals,45,'C');scale(signals,'B40:B44',['#FFF5FC','#ECB8DE']);
text(signals,'A47','Estimated counts = each rounded share × survey size above. The case does not supply exact response counts.');
chart(signals,'A39:A44','B39:B44','E37','L51','Reported reasons for not publishing',C.purple,'0%');
heading(signals,54,['Assignment requirement','Amount','Unit']);signals.getRange('A55:C60').values=[['Preparation budget: lower end',3,'Hours'],['Preparation budget: upper end',4,'Hours'],['Experiments to propose',3,'Experiments'],['Functional prototype',1,'Prototype'],['Panel session',60,'Minutes'],['Suggested presentation',30,'Minutes']];val(signals,'A61','Suggested discussion');val(signals,'B61',30);val(signals,'C61','Minutes');val(signals,'A62','Share solution in advance');val(signals,'B62',1);val(signals,'C62','Day before panel');
text(signals,'A63','The case asks for a maximum of 3–4 hours of preparation. It does not require a minimum of 3 hours.');
text(signals,'A64','Panel named in the case: Tyler (CEO), Darren (CMO), Jake and Shreya (Product), Sisi (Design).');
text(signals,'A66','Original file: https://github.com/shigol/beehiiv/blob/main/case/Growth_PM_Case_study.pdf');

base(scenario,'What if conversion improves?',55);scenario.tabColor=C.navy;
text(scenario,'A4','Edit yellow cells. A change of 1 percentage point turns 2% into 3%. Revenue is estimated per month for this signup cohort.');
val(scenario,'A5','Percentage to change');val(scenario,'C5','Paid conversion');input(scenario,'C5');scenario.getRange('C5').dataValidation={rule:{type:'list',values:['Paid conversion','Published','Sent a test','Created a post','Onboarded']}};
val(scenario,'A6','Assumed effect on paying');val(scenario,'C6',1);input(scenario,'C6');percent(scenario,'C6');
text(scenario,'D6','100%: 10% more activity means 10% more paying accounts. 0%: no change in paying accounts.');
text(scenario,'A7','This assumption applies only to onboarding, creating, testing or publishing. The case does not tell us their effect on revenue.');
text(scenario,'A8','Paying accounts are creators who bought a beehiiv plan. Revenue here is money beehiiv receives from those creators.');
function scenarios(name,source,first,n,header){
 val(scenario,`A${header-1}`,name);scenario.getRange(`A${header-1}`).format.font.bold=true;
 heading(scenario,header,['Segment','Signups','Current rate','Change in percentage points','New rate','Current paid','Expected paid','New monthly revenue','Revenue increase ($)','Revenue increase (%)']);
 for(let i=0;i<n;i++){const r=header+1+i,src=first+i;
 formula(scenario,`A${r}`,`='${source.name}'!A${src}`);formula(scenario,`B${r}`,`='${source.name}'!C${src}`);
 formula(scenario,`C${r}`,`=IF(B${r}=0,"n.a.",IF($C$5="Paid conversion",'${source.name}'!H${src},IF($C$5="Published",'${source.name}'!G${src},IF($C$5="Sent a test",'${source.name}'!F${src},IF($C$5="Created a post",'${source.name}'!E${src},'${source.name}'!D${src}))))/B${r})`);
 val(scenario,`D${r}`,0);formula(scenario,`E${r}`,`=IF(ISNUMBER(C${r}),IF(ISNUMBER(D${r}),C${r}+D${r}/100,"Missing change"),"n.a.")`);
 formula(scenario,`F${r}`,`='${source.name}'!H${src}`);
 formula(scenario,`G${r}`,`=IF(ISNUMBER(E${r}),IF(OR(E${r}<0,E${r}>1),"Rate outside 0-100%",IF($C$5="Paid conversion",B${r}*E${r},IF(AND(ISNUMBER($C$6),$C$6>=0,$C$6<=1),IF(C${r}=0,IF(D${r}=0,F${r},"No baseline rate"),MIN(B${r},MAX(0,F${r}*(1+(E${r}/C${r}-1)*$C$6)))),"Check assumption"))),"Check rate")`);
 formula(scenario,`H${r}`,`=IF(ISNUMBER('${source.name}'!I${src}),IF('${source.name}'!I${src}<0,"Check revenue input",IF(ISNUMBER(G${r}),ROUND(G${r}*'${source.name}'!I${src},2),"Check rate")),"Missing revenue input")`);formula(scenario,`I${r}`,`=IF(ISNUMBER(H${r}),ROUND(H${r}-'${source.name}'!J${src},2),"Check inputs")`);formula(scenario,`J${r}`,`=IF(ISNUMBER(I${r}),IF('${source.name}'!J${src}=0,"n.a.",I${r}/'${source.name}'!J${src}),"Check inputs")`);
 }
 const end=header+n,t=end+1;val(scenario,`A${t}`,'Total');for(const c of ['B','F','G','H','I'])formula(scenario,`${c}${t}`,`=IF(COUNT(${c}${header+1}:${c}${end})<${n},"Check inputs",SUM(${c}${header+1}:${c}${end}))`);
 formula(scenario,`J${t}`,`=IF(ISNUMBER(I${t}),IF(H${t}-I${t}=0,"n.a.",I${t}/(H${t}-I${t})),"Check inputs")`);
 input(scenario,`D${header+1}:D${end}`);scenario.getRange(`D${header+1}:D${end}`).setNumberFormat('0.0" pp"');scenario.getRange(`B${header+1}:B${t}`).setNumberFormat('#,##0');scenario.getRange(`F${header+1}:G${t}`).setNumberFormat('#,##0.0');percent(scenario,`C${header+1}:C${end}`);percent(scenario,`E${header+1}:E${end}`);percent(scenario,`J${header+1}:J${t}`);money(scenario,`H${header+1}:I${t}`);total(scenario,t,'J');scenario.getRange(`I${header+1}:I${end}`).conditionalFormats.add('cellIs',{operator:'greaterThan',formula:0,format:{fill:C.green}});scenario.getRange(`I${header+1}:I${end}`).conditionalFormats.add('cellIs',{operator:'lessThan',formula:0,format:{fill:C.red}});
}
scenarios('By creator',creators,10,5,10);scenarios('By first product',products,10,3,21);
text(scenario,'A28','The two tables model the same signup cohort in different ways. Never add their revenue totals together.');
text(scenario,'A29','Expected paid accounts may be fractional. This is a scenario estimate, not a forecast of actual customers.');
val(scenario,'A32','Paid conversion by publishing status');scenario.getRange('A32').format.font.bold=true;
text(scenario,'A33','The case gives no revenue per paying account for these groups. Enter your estimate in yellow to see the revenue effect.');
heading(scenario,35,['Publishing status','People','Current paid rate','Change in percentage points','New paid rate','Expected paid','Revenue per paying account / month (assumed)','New monthly revenue','Revenue increase ($)']);
for(let i=0;i<3;i++){const r=36+i,src=10+i;formula(scenario,`A${r}`,`='Publishing and paid'!A${src}`);formula(scenario,`B${r}`,`='Publishing and paid'!B${src}`);formula(scenario,`C${r}`,`='Publishing and paid'!D${src}`);val(scenario,`D${r}`,0);formula(scenario,`E${r}`,`=IF(COUNT(C${r}:D${r})=2,C${r}+D${r}/100,"Enter change")`);formula(scenario,`F${r}`,`=IF(ISNUMBER(E${r}),IF(OR(E${r}<0,E${r}>1),"Check rate",B${r}*E${r}),"Check rate")`);val(scenario,`G${r}`,null);formula(scenario,`H${r}`,`=IF(ISNUMBER(G${r}),IF(G${r}<0,"Check estimate",IF(ISNUMBER(F${r}),ROUND(F${r}*G${r},2),"Check rate")),"Enter estimate")`);formula(scenario,`I${r}`,`=IF(ISNUMBER(H${r}),ROUND(H${r}-'Publishing and paid'!C${src}*G${r},2),"Check inputs")`);}
input(scenario,'D36:D38');input(scenario,'G36:G38');scenario.getRange('D36:D38').setNumberFormat('0.0" pp"');percent(scenario,'C36:C38');percent(scenario,'E36:E38');scenario.getRange('F36:F38').setNumberFormat('#,##0.0');money(scenario,'G36:I38');
for(let r=36;r<=38;r++)formula(scenario,`I${r}`,`=IF(ISNUMBER(H${r}),ROUND(H${r}-'Publishing and paid'!C${r-26}*G${r},2),H${r})`);
for(const [r,first,count,label] of [[39,37,2,'Did not publish\nSubtotal: the two rows above'],[40,36,3,'Total: all three groups']]){val(scenario,`A${r}`,label);for(const col of ['B','F','H','I'])formula(scenario,`${col}${r}`,`=IF(COUNT(${col}${first}: ${col}38)=${count},SUM(${col}${first}:${col}38),"Check inputs")`);formula(scenario,`C${r}`,`='Publishing and paid'!D${r-26}`);formula(scenario,`E${r}`,`=IF(ISNUMBER(F${r}),IF(B${r}=0,"n.a.",F${r}/B${r}),"Check inputs")`);}
scenario.getRange('A39:I39').format.fill='#F3F3F6';scenario.getRange('A39:I39').format.rowHeight=43;scenario.getRange('A39').format.wrapText=true;total(scenario,40,'I');percent(scenario,'C39:C40');percent(scenario,'E39:E40');scenario.getRange('B36:B40').setNumberFormat('#,##0');scenario.getRange('F39:F40').setNumberFormat('#,##0.0');money(scenario,'H39:I40');
for(const [r,first,n] of [[39,37,2],[40,36,3]])for(const col of ['H','I'])formula(scenario,`${col}${r}`,`=IF(COUNT(G${first}:G38)<${n},"Add estimates",IF(COUNT(${col}${first}:${col}38)=${n},SUM(${col}${first}:${col}38),"Check inputs"))`);
text(scenario,'A41','The subtotal combines test only and never sent. Revenue totals need an estimate for every included group. Zero means no revenue.');
scenario.getRange('G36:G38').dataValidation={rule:{type:'decimal',operator:'greaterThanOrEqual',formula1:0}};
scenario.getRange('C6').dataValidation={rule:{type:'decimal',operator:'between',formula1:0,formula2:1}};
scenario.getRange('A1:A55').format.columnWidth=30;scenario.getRange('C1:C55').format.columnWidth=20;scenario.getRange('D1:D55').format.columnWidth=18;scenario.getRange('G1:I55').format.columnWidth=18;scenario.getRange('A10:J10').format.rowHeight=54;scenario.getRange('A21:J21').format.rowHeight=54;scenario.getRange('A35:I35').format.rowHeight=68;

// Restore-after-edit checks prove that dependent formulas recalculate.
wb.recalculate();
const get=(s,c)=>s.getRange(c).values[0][0];
assert.equal(get(creators,'J15'),42358);assert.equal(get(products,'J13'),42513);assert.equal(get(paid,'B14'),10000);assert.equal(get(paid,'C14'),447);
assert.ok(Math.abs(get(paid,'D18')-8.441052631578948)<1e-10);
assert.equal(get(creators,'B35'),3620);assert.ok(Math.abs(get(paid,'C24')-1500/3150)<1e-10);
val(scenario,'D11',1);assert.equal(get(scenario,'I11'),2597);assert.equal(get(scenario,'H16'),44955);val(scenario,'D11',0);
val(scenario,'C5','Published');val(scenario,'D11',1);assert.ok(Math.abs(get(scenario,'I11')-5194*53/740)<0.005);val(scenario,'C6',0);assert.equal(get(scenario,'I11'),0);val(scenario,'C6',1);val(scenario,'D11',0);val(scenario,'C5','Paid conversion');
val(creators,'H10',107);assert.equal(get(creators,'J15'),42407);val(creators,'H10',106);
val(creators,'I10',0);assert.equal(get(creators,'J10'),0);val(creators,'I10',null);assert.equal(get(creators,'J15'),'Missing input');val(creators,'I10',49);
val(signals,'B37',1000);assert.equal(get(signals,'C40'),310);val(signals,'B37',1200);
// Verify every segment's one-percentage-point change, across every selectable milestone.
let scenarioChecks=0;
for(const [source,data,first] of [[creators,segmentData,11],[products,productData,22]]){
 for(let i=0;i<data.length;i++){
  const r=first+i,d=data[i];
  for(const [milestone,index] of [['Paid conversion',6],['Published',5],['Sent a test',4],['Created a post',3],['Onboarded',2]]){
   val(scenario,'C5',milestone);val(scenario,`D${r}`,1);
   const expected=milestone==='Paid conversion'?d[1]*0.01*d[7]:d[6]*d[7]*d[1]*0.01/d[index];
   assert.ok(Math.abs(get(scenario,`I${r}`)-expected)<0.0051,`${source.name} ${d[0]} ${milestone}`);scenarioChecks++;
   if(milestone!=='Paid conversion'){val(scenario,'C6',0);assert.equal(get(scenario,`I${r}`),0);scenarioChecks++;val(scenario,'C6',1);}
   val(scenario,`D${r}`,0);
  }
 }
}
val(scenario,'C5','Paid conversion');
val(scenario,'D11',-1);assert.equal(get(scenario,'I11'),-2597);val(scenario,'D11',100);assert.equal(get(scenario,'G11'),'Rate outside 0-100%');val(scenario,'D11',null);assert.equal(get(scenario,'E11'),'Missing change');val(scenario,'D11',0);
val(creators,'I10',null);assert.equal(get(scenario,'H11'),'Missing revenue input');assert.equal(get(scenario,'H16'),'Check inputs');val(creators,'I10',0);assert.equal(get(scenario,'H11'),0);val(creators,'I10',49);
val(scenario,'C5','Published');val(scenario,'C6',null);assert.equal(get(scenario,'G11'),'Check assumption');val(scenario,'C6',1.1);assert.equal(get(scenario,'G11'),'Check assumption');val(scenario,'C5','Paid conversion');assert.equal(get(scenario,'H11'),5194);val(scenario,'C6',1);
assert.equal(get(paid,'B13'),8100);assert.equal(get(paid,'C13'),150);assert.ok(Math.abs(get(paid,'D13')-150/8100)<1e-12);
val(paid,'B11',1600);assert.equal(get(paid,'B13'),8200);assert.equal(get(paid,'B14'),10100);assert.equal(get(scenario,'B39'),8200);assert.equal(get(scenario,'B40'),10100);val(paid,'B11',1500);
val(paid,'C11',46);assert.equal(get(paid,'C13'),151);assert.equal(get(paid,'C14'),448);assert.ok(Math.abs(get(scenario,'F39')-151)<1e-10);val(paid,'C11',null);assert.equal(get(paid,'C14'),'Missing input');val(paid,'C11',45);
for(let r=36;r<=38;r++){val(scenario,`D${r}`,1);val(scenario,`G${r}`,100);assert.ok(Math.abs(get(scenario,`I${r}`)-get(scenario,`B${r}`))<1e-8);val(scenario,`D${r}`,0);}
assert.equal(get(scenario,'H39'),15000);assert.equal(get(scenario,'H40'),44700);assert.equal(get(scenario,'I40'),0);
val(scenario,'D37',1);assert.equal(get(scenario,'F39'),165);assert.equal(get(scenario,'I39'),1500);assert.equal(get(scenario,'I40'),1500);val(scenario,'D37',null);assert.equal(get(scenario,'E37'),'Enter change');assert.equal(get(scenario,'H40'),'Check inputs');val(scenario,'D37',0);
val(scenario,'G37',0);assert.equal(get(scenario,'H37'),0);val(scenario,'G37',-1);assert.equal(get(scenario,'H37'),'Check estimate');
for(let r=36;r<=38;r++)val(scenario,`G${r}`,null);
assert.equal(get(scenario,'H40'),'Add estimates');assert.equal(get(scenario,'F40'),447);
wb.recalculate();
const checks=await wb.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#NUM!|#NULL!|#SPILL!|#CALC!',options:{useRegex:true,maxResults:30},summary:'Final formula error scan'});
console.log(checks.ndjson);
for(const [s,range,file] of [[scenario,'A1:K29','scenario'],[scenario,'A32:K41','scenario-status'],[creators,'A1:L31','creators'],[creators,'A28:L49','gaps'],[products,'A1:L31','products'],[paid,'A1:H29','paid'],[paid,'A32:H46','paid-chart'],[signals,'A1:H35','signals'],[signals,'A37:L66','survey']]){const img=await wb.render({sheetName:s.name,range,scale:1.5,format:'png'});await fs.writeFile(`${OUT}/${file}-preview.png`,new Uint8Array(await img.arrayBuffer()));}
const xlsx=await SpreadsheetFile.exportXlsx(wb);await xlsx.save(`${OUT}/beehiiv-case-study.xlsx`);
const audit={creatorRevenue:get(creators,'J15'),productRevenue:get(products,'J13'),weightedARPU:get(creators,'I15'),onboardingLoss:get(creators,'B35'),onboardingLossRate:get(creators,'B45'),trueTestNonpublishRate:get(paid,'C24'),paidAssociation:get(paid,'D18'),nonpublishers:{people:get(paid,'B13'),paid:get(paid,'C13'),rate:get(paid,'D13'),subtotalOf:'Test only + never sent; excluded from total to avoid double counting'},inputEditTests:'Passed: paid count, zero/missing/negative revenue, survey size, blank/out-of-range changes, blank/out-of-range assumption, subtotal edits, all status revenue scenarios; source values restored',scenarioChecks,sheets:5};
await fs.writeFile(`${OUT}/verification.json`,JSON.stringify(audit,null,2));console.log(JSON.stringify(audit));
