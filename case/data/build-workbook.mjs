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
 // Several separate tables share each sheet. Freezing nine introductory rows
 // consumes the viewport; freezing column A clips overflowing headings in Sheets.
 // Leave these short sections unfrozen so each scrolls normally.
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

base(scenario,'Change a percentage. See the revenue impact.',32);scenario.tabColor=C.navy;
const simulatorGroups=[['All creators',creators,15],...segmentData.map((d,i)=>[d[0],creators,10+i]),...productData.map((d,i)=>[d[0],products,10+i])];
const simulatorMerges=['A2:E2','A4:B4','C4:E4','A6:D6','A7:B7','D7:E7','A9:E9','A10:E10','A18:E18','A19:E19','A21:E21','A24:D24','A32:E32'];
const simulatorWidths=[150,85,100,130,130];
const simulatorHeights={1:8,2:36,3:8,4:36,5:8,6:32,7:40,8:8,9:30,10:30,11:44,12:34,13:34,14:34,15:34,16:36,18:50,19:48,21:40,23:42,24:36,26:44,27:36,28:36,29:36,30:36,31:36,32:48};
for(const range of simulatorMerges)scenario.mergeCells(range);
scenario.getRange('A1:E32').format.wrapText=true;
simulatorWidths.forEach((width,i)=>scenario.getRangeByIndexes(0,i,32,1).format.columnWidthPx=width);
for(const [row,height] of Object.entries(simulatorHeights))scenario.getRange(`A${row}:E${row}`).format.rowHeightPx=height;
val(scenario,'A4','Choose a group');val(scenario,'C4','All creators');input(scenario,'C4:E4');scenario.getRange('C4').dataValidation={rule:{type:'list',values:simulatorGroups.map(g=>g[0])}};
const selectedSource=(col)=>simulatorGroups.reduceRight((rest,[label,sheet,row])=>`IF($C$4="${label}",IF(ISNUMBER('${sheet.name}'!${col}${row}),'${sheet.name}'!${col}${row},"Missing source"),${rest})`,'"Choose a group"');
val(scenario,'A6','Current beehiiv revenue per month: all signups');formula(scenario,'E6',`=IF(OR($C$4="Newsletter",$C$4="Podcast",$C$4="Digital products"),'By product'!J13,'By creator'!J15)`);
scenario.getRange('E6').setNumberFormat('$#,##0.00');scenario.getRange('E6').format.font={bold:true,size:14,color:C.purple};
val(scenario,'A7','Of extra people, share who pay (your estimate)');val(scenario,'C7',null);input(scenario,'C7');percent(scenario,'C7');text(scenario,'D7','Needed only for the first four rows.');
text(scenario,'A9','Enter a target in yellow, such as 3%. Leave it empty to keep the current rate.');
text(scenario,'A10','Each row is a separate scenario. Do not add the results together.');
heading(scenario,11,['Improve this','Current %','Your target %','Monthly revenue change','New total monthly revenue']);scenario.getRange('A11:E11').format.rowHeightPx=44;
val(scenario,'A23','Group signups');formula(scenario,'B23',`=${selectedSource('C')}`);val(scenario,'D23','Paying accounts');formula(scenario,'E23',`=${selectedSource('H')}`);
val(scenario,'A24','Monthly revenue per paying account');formula(scenario,'E24',`=${selectedSource('I')}`);scenario.getRange('B23').setNumberFormat('#,##0');scenario.getRange('E23').setNumberFormat('#,##0');scenario.getRange('E24').setNumberFormat('$#,##0.00');
heading(scenario,26,['How the change works','Extra people','Extra paying accounts']);scenario.getRange('A26:C26').format.rowHeightPx=44;
const milestones=[['Completed onboarding','D'],['Created a post','E'],['Sent a test','F'],['Published a real post','G'],['Paid beehiiv','H']];
for(let i=0;i<milestones.length;i++){
 const r=12+i,detail=27+i,[label,col]=milestones[i],source=selectedSource(col);
 val(scenario,`A${r}`,label);formula(scenario,`A${detail}`,`=A${r}`);
 formula(scenario,`B${r}`,`=IF(ISNUMBER($B$23),IF($B$23>0,IF(ISNUMBER(${source}),(${source})/$B$23,"Missing source"),"No signups"),"Missing source")`);
 val(scenario,`C${r}`,null);
 formula(scenario,`B${detail}`,`=IF(ISNUMBER(B${r}),IF(ISBLANK(C${r}),0,IF(ISNUMBER(C${r}),IF(AND(C${r}>=0,C${r}<=1),ROUND($B$23*(C${r}-B${r}),10),"Use 0% to 100%"),"Enter a percentage")),"Missing source")`);
 if(i<4)formula(scenario,`C${detail}`,`=IF(ISNUMBER(B${detail}),IF(B${detail}=0,0,IF(AND(ISNUMBER($C$7),$C$7>=0,$C$7<=1),IF(ISNUMBER($E$23),IF(OR($E$23+B${detail}*$C$7<0,$E$23+B${detail}*$C$7>$B$23),"Check paid total",ROUND(B${detail}*$C$7,10)),"Missing source"),"Enter paid share")),B${detail})`);
 else formula(scenario,`C${detail}`,`=B${detail}`);
 formula(scenario,`D${r}`,`=IF(ISNUMBER(C${detail}),IF(ISNUMBER($E$24),IF($E$24>=0,ROUND(C${detail}*$E$24,2),"Check revenue"),"Missing source"),C${detail})`);
 formula(scenario,`E${r}`,`=IF(ISNUMBER(D${r}),IF(ISNUMBER($E$6),ROUND($E$6+D${r},2),"Missing source"),D${r})`);
}
input(scenario,'C12:C16');percent(scenario,'B12:C16');scenario.getRange('B12:C16').setNumberFormat('0.00%');scenario.getRange('B27:C31').setNumberFormat('#,##0.00');scenario.getRange('D12:E16').setNumberFormat('$#,##0.00');
for(const range of ['C12:C16','C7'])scenario.getRange(range).dataValidation={rule:{type:'decimal',operator:'between',formula1:0,formula2:1}};
scenario.getRange('D12:D16').conditionalFormats.add('cellIs',{operator:'greaterThan',formula:0,format:{fill:C.green}});
scenario.getRange('D12:D16').conditionalFormats.add('cellIs',{operator:'lessThan',formula:0,format:{fill:C.red}});
scenario.getRange('A16:E16').format.borders={top:{style:'thin',color:C.purple}};scenario.getRange('A16').format.font.bold=true;
text(scenario,'A18','For earlier steps, estimate the share of extra people who would start paying because of the change. The case does not give this percentage.');
text(scenario,'A19','Paid beehiiv needs no assumption: extra paying accounts × monthly revenue per account = revenue change.');
text(scenario,'A21','Rates use all group signups. Displayed rates are rounded; calculations use counts. People can skip testing or pay before publishing.');
text(scenario,'A32','Clear targets to reset. Targets stay when you change groups. Each scenario changes this group only; revenue totals cover all signups.');

// Restore-after-edit checks prove that dependent formulas recalculate.
wb.recalculate();
const get=(s,c)=>s.getRange(c).values[0][0];
assert.equal(get(creators,'J15'),42358);assert.equal(get(products,'J13'),42513);assert.equal(get(paid,'B14'),10000);assert.equal(get(paid,'C14'),447);
assert.ok(Math.abs(get(paid,'D18')-8.441052631578948)<1e-10);
assert.equal(get(creators,'B35'),3620);assert.ok(Math.abs(get(paid,'C24')-1500/3150)<1e-10);
val(creators,'H10',107);assert.equal(get(creators,'J15'),42407);val(creators,'H10',106);
val(creators,'I10',0);assert.equal(get(creators,'J10'),0);val(creators,'I10',null);assert.equal(get(creators,'J15'),'Missing input');val(creators,'I10',49);
val(signals,'B37',1000);assert.equal(get(signals,'C40'),310);val(signals,'B37',1200);
assert.equal(get(paid,'B13'),8100);assert.equal(get(paid,'C13'),150);assert.ok(Math.abs(get(paid,'D13')-150/8100)<1e-12);
val(paid,'B11',1600);assert.equal(get(paid,'B13'),8200);assert.equal(get(paid,'B14'),10100);val(paid,'B11',1500);
val(paid,'C11',46);assert.equal(get(paid,'C13'),151);assert.equal(get(paid,'C14'),448);val(paid,'C11',null);assert.equal(get(paid,'C14'),'Missing input');val(paid,'C11',45);
let scenarioChecks=0;
assert.equal(get(scenario,'E6'),42358);assert.equal(get(scenario,'B23'),10000);assert.equal(get(scenario,'E23'),447);
for(let r=12;r<=16;r++){assert.equal(get(scenario,`D${r}`),0);assert.equal(get(scenario,`E${r}`),42358);scenarioChecks++;}
val(scenario,'C4','No experience');val(scenario,'C16',0.03);assert.equal(get(scenario,'C31'),53);assert.equal(get(scenario,'D16'),2597);assert.equal(get(scenario,'E16'),44955);scenarioChecks+=3;val(scenario,'C16',null);
val(scenario,'C15',0.20);assert.equal(get(scenario,'C30'),'Enter paid share');val(scenario,'C7',0.10);assert.equal(get(scenario,'C30'),32);assert.equal(get(scenario,'D15'),1568);scenarioChecks+=3;
val(scenario,'C7',0);assert.equal(get(scenario,'D15'),0);val(scenario,'C7',1.1);assert.equal(get(scenario,'C30'),'Enter paid share');val(scenario,'C15',1.1);assert.equal(get(scenario,'B30'),'Use 0% to 100%');val(scenario,'C15','bad');assert.equal(get(scenario,'B30'),'Enter a percentage');scenarioChecks+=4;val(scenario,'C15',null);val(scenario,'C7',null);
const allData=['All creators',10000,6380,4570,3150,1900,447,42358/447];
for(const d of [allData,...segmentData,...productData]){
 val(scenario,'C4',d[0]);assert.equal(get(scenario,'B23'),d[1]);assert.equal(get(scenario,'E23'),d[6]);
 const cohortRevenue=productData.some(p=>p[0]===d[0])?42513:42358;assert.equal(get(scenario,'E6'),cohortRevenue);
 for(let i=0;i<5;i++){
  const r=12+i,detail=27+i,rate=d[i+2]/d[1];assert.ok(Math.abs(get(scenario,`B${r}`)-rate)<1e-12);
  val(scenario,`C${r}`,rate+0.01);val(scenario,'C7',0.10);
  const extraPaid=d[1]*0.01*(i<4?0.1:1),delta=Math.round(extraPaid*d[7]*100)/100;
  assert.ok(Math.abs(get(scenario,`C${detail}`)-extraPaid)<1e-8);assert.ok(Math.abs(get(scenario,`D${r}`)-delta)<0.005);assert.ok(Math.abs(get(scenario,`E${r}`)-(cohortRevenue+delta))<0.005);scenarioChecks+=4;
  val(scenario,`C${r}`,null);val(scenario,'C7',null);
 }
}
val(scenario,'C4','No experience');val(creators,'I10',null);assert.equal(get(scenario,'E24'),'Missing source');assert.equal(get(scenario,'D16'),'Missing source');val(creators,'I10',0);assert.equal(get(scenario,'D16'),0);val(creators,'I10',49);
val(creators,'C10',null);assert.equal(get(scenario,'B23'),'Missing source');assert.equal(get(scenario,'B31'),'Missing source');val(creators,'C10',5300);
val(scenario,'C15',0);val(scenario,'C7',1);assert.equal(get(scenario,'C30'),'Check paid total');val(scenario,'C15',null);val(scenario,'C7',null);val(scenario,'C4','All creators');

wb.recalculate();
const checks=await wb.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#NUM!|#NULL!|#SPILL!|#CALC!',options:{useRegex:true,maxResults:30},summary:'Final formula error scan'});
console.log(checks.ndjson);
for(const [s,range,file] of [[scenario,'A1:E21','scenario'],[scenario,'A23:E32','scenario-details'],[creators,'A1:L31','creators'],[creators,'A28:L49','gaps'],[products,'A1:L31','products'],[paid,'A1:H29','paid'],[paid,'A32:H46','paid-chart'],[signals,'A1:H35','signals'],[signals,'A37:L66','survey']]){const img=await wb.render({sheetName:s.name,range,scale:1.5,format:'png'});await fs.writeFile(`${OUT}/${file}-preview.png`,new Uint8Array(await img.arrayBuffer()));}
const xlsx=await SpreadsheetFile.exportXlsx(wb);await xlsx.save(`${OUT}/beehiiv-case-study.xlsx`);
const simulatorManifest={sheetName:'What if',range:'A1:E32',values:scenario.getRange('A1:E32').values,formulas:scenario.getRange('A1:E32').formulas,groups:simulatorGroups.map(g=>g[0]),merges:simulatorMerges,columnWidthsPx:simulatorWidths,rowHeightsPx:simulatorHeights,inputRanges:['C4:E4','C7','C12:C16'],percentageRanges:['C7','B12:C16'],moneyRanges:['E6','E24','D12:E16'],countRanges:['B23','E23','B27:C31'],headerRanges:['A11:E11','A26:C26'],colors:C};
await fs.writeFile(`${OUT}/simulator-cells.json`,JSON.stringify(simulatorManifest,null,2));
const audit={creatorRevenue:get(creators,'J15'),productRevenue:get(products,'J13'),weightedARPU:get(creators,'I15'),onboardingLoss:get(creators,'B35'),onboardingLossRate:get(creators,'B45'),trueTestNonpublishRate:get(paid,'C24'),paidAssociation:get(paid,'D18'),nonpublishers:{people:get(paid,'B13'),paid:get(paid,'C13'),rate:get(paid,'D13'),subtotalOf:'Test only + never sent; excluded from total to avoid double counting'},inputEditTests:'Passed: direct percentage targets across all nine groups and five milestones, unknown versus zero paying assumption, out-of-range targets, impossible paid totals, missing source values, subtotal edits; source values restored',scenarioChecks,sheets:5};
await fs.writeFile(`${OUT}/verification.json`,JSON.stringify(audit,null,2));console.log(JSON.stringify(audit));
