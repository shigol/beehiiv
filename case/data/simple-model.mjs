import fs from 'node:fs/promises';
import assert from 'node:assert/strict';

// One scenario table, with the original case tables available on one reference tab.
export async function buildSimpleModel({wb,overview:s,sourceView:src,creators,products,paid,signals,OUT}) {
 const palette={navy:'#0D0B28',purple:'#3936B8',input:'#FFF5D6',green:'#C8E9D8',red:'#F6B9B3',soft:'#F1EFFA',gray:'#625D74'};
 const plan={sheets:[],hideSheets:['What if','By creator','By product','Publishing and paid','Other signals']};
 function sheetSpec(sheet,rows,cols,widths){
  const spec={name:sheet.name,rows,cols,widths,merges:[],formats:[],rowHeights:{},validations:[],conditional:[]};plan.sheets.push(spec);
  sheet.showGridLines=false;sheet.getRangeByIndexes(0,0,rows,cols).format={font:{name:'Arial',size:11,color:palette.navy},verticalAlignment:'center',rowHeightPx:30};
  widths.forEach((v,i)=>sheet.getRangeByIndexes(0,i,rows,1).format.columnWidthPx=v);
  return spec;
 }
 const m=sheetSpec(s,36,8,[135,75,80,100,100,85,130,130]);
 const d=sheetSpec(src,110,11,[220,95,100,100,100,105,105,105,110,110,100]);
 function set(sheet,a,v){sheet.getRange(a).values=[[v]];}
 function f(sheet,a,v){sheet.getRange(a).formulas=[[v]];}
 function fmt(sheet,spec,range,style){sheet.getRange(range).format=style;spec.formats.push({range,style});}
 function merge(sheet,spec,range){sheet.mergeCells(range);spec.merges.push(range);}
 function height(sheet,spec,row,px){sheet.getRangeByIndexes(row-1,0,1,spec.cols).format.rowHeightPx=px;spec.rowHeights[row]=px;}
 function header(sheet,spec,row,labels){sheet.getRangeByIndexes(row-1,0,1,labels.length).values=[labels];fmt(sheet,spec,`A${row}:${String.fromCharCode(64+labels.length)}${row}`,{fill:palette.navy,font:{name:'Arial',size:11,bold:true,color:'#FFFFFF'},wrapText:true,horizontalAlignment:'center'});height(sheet,spec,row,56);}
 function percent(range){fmt(s,m,range,{numberFormat:'0.00%',horizontalAlignment:'right'});}
 function currency(range){fmt(s,m,range,{numberFormat:'$#,##0.00',horizontalAlignment:'right'});}
 function input(range){fmt(s,m,range,{fill:palette.input,font:{name:'Arial',size:11,color:'#25418A'}});}
 function note(row,text){merge(s,m,`A${row}:F${row}`);set(s,`A${row}`,text);fmt(s,m,`A${row}:F${row}`,{wrapText:true,font:{name:'Arial',size:10,color:palette.gray}});height(s,m,row,36);}
 const metrics=['Completed onboarding','Created a post','Sent a test','Published a post','Paid beehiiv'];
 const groups=['Creator type','Product type'];
 set(src,'A2','Original case data');merge(src,d,'A2:H2');fmt(src,d,'A2:H2',{font:{name:'Arial',size:17,bold:true,color:palette.navy}});
 set(src,'A3','Illustrative weekly signup cohort. Paid conversion within 90 days. Monthly ARPU is rounded in the case.');merge(src,d,'A3:H3');height(src,d,3,42);fmt(src,d,'A3:H3',{wrapText:true});
 set(src,'A4','Source: Growth PM Case study, pages 1–3. These are separate activity totals, not a sequential funnel.');merge(src,d,'A4:H4');height(src,d,4,40);fmt(src,d,'A4:H4',{wrapText:true});
 const sourceHeaders=['Creator group','Signups',...metrics,'Revenue per paid creator / month'];
 header(src,d,6,sourceHeaders);header(src,d,16,['Product',...sourceHeaders.slice(1)]);
 for(const [from,start,n] of [[creators,7,5],[products,17,3]]){
  for(let i=0;i<n;i++)for(let c=0;c<8;c++){
   const oldCol=c===0?'A':String.fromCharCode(66+c),cell=`'${from.name}'!${oldCol}${10+i}`;
   f(src,`${String.fromCharCode(65+c)}${start+i}`,c===0?`=${cell}`:`=IF(ISNUMBER(${cell}),${cell},"Missing source")`);
  }
  fmt(src,d,`B${start}:G${start+n-1}`,{numberFormat:'#,##0',horizontalAlignment:'right'});fmt(src,d,`H${start}:H${start+n-1}`,{numberFormat:'$#,##0.00',horizontalAlignment:'right'});
  const total=start+n,oldTotal=10+n;set(src,`A${total}`,'Total (case)');
  for(let c=1;c<=6;c++)f(src,`${String.fromCharCode(65+c)}${total}`,`='${from.name}'!${String.fromCharCode(66+c)}${oldTotal}`);
  set(src,`H${total}`,95);fmt(src,d,`A${total}:H${total}`,{fill:palette.soft,font:{name:'Arial',size:11,bold:true,color:palette.navy}});fmt(src,d,`B${total}:G${total}`,{numberFormat:'#,##0'});fmt(src,d,`H${total}`,{numberFormat:'$#,##0.00'});
 }
 set(src,'A13','Creator revenue: $42,358/month. Product revenue: $42,513/month. Do not add them: they describe the same cohort.');merge(src,d,'A13:H13');height(src,d,13,40);fmt(src,d,'A13:H13',{wrapText:true});
 set(src,'A14','The $155 difference comes from the case’s separately rounded revenue per paid creator.');merge(src,d,'A14:H14');height(src,d,14,36);
 header(src,d,23,['Publishing status','People','Paid beehiiv','Paid rate','Did not pay','Did not pay %','Share of paid']);
 for(let i=0;i<5;i++)for(let j=0;j<7;j++)f(src,`${String.fromCharCode(65+j)}${24+i}`,`='Publishing and paid'!${String.fromCharCode(65+j)}${10+i}`);
 fmt(src,d,'B24:C28',{numberFormat:'#,##0'});fmt(src,d,'E24:E28',{numberFormat:'#,##0'});fmt(src,d,'D24:D28',{numberFormat:'0.00%'});fmt(src,d,'F24:G28',{numberFormat:'0.00%'});height(src,d,27,58);fmt(src,d,'A24:G28',{wrapText:true});
 fmt(src,d,'A27:G27',{fill:'#F3F3F6'});fmt(src,d,'A28:G28',{fill:palette.soft,font:{name:'Arial',size:11,bold:true,color:palette.navy}});
 set(src,'A30','“Did not publish” combines test only and never sent. It is a subtotal, not a fourth group.');merge(src,d,'A30:H30');height(src,d,30,40);fmt(src,d,'A30:H30',{wrapText:true});
 set(src,'A32','Additional case signals and assignment details');merge(src,d,'A32:H32');fmt(src,d,'A32:H32',{font:{bold:true,name:'Arial',size:14}});
 // Preserve all signal labels, values, and derived counts, referencing the existing sheet.
 for(let row=4;row<=66;row++){
  const values=signals.getRange(`A${row}:C${row}`).values[0];
  for(let c=0;c<3;c++)if(values[c]!==null&&values[c]!==undefined&&values[c]!=='')f(src,`${String.fromCharCode(65+c)}${row+30}`,`='Other signals'!${String.fromCharCode(65+c)}${row}`);
  if(values[0]&&values.slice(1).every(x=>x===null||x===undefined||x===''))merge(src,d,`A${row+30}:H${row+30}`);
 }
 fmt(src,d,'A34:H96',{wrapText:true});for(let row=34;row<=96;row++)height(src,d,row,48);
 // Percentage cells retain the source meaning instead of appearing as decimal fractions.
 for(const range of ['B38','B40','B55:C56','B70:B75'])fmt(src,d,range,{numberFormat:'0.0%'});
 fmt(src,d,'B61:B63',{numberFormat:'0.0"x"'});
 set(src,'B60','Publishing\nrate multiple');
 for(const row of [37,46,54,60,69,84])fmt(src,d,`A${row}:C${row}`,{fill:palette.navy,font:{name:'Arial',size:11,bold:true,color:'#FFFFFF'},wrapText:true});
 set(s,'A2','beehiiv revenue model');merge(s,m,'A2:F2');height(s,m,2,38);fmt(s,m,'A2:F2',{font:{name:'Arial',size:17,bold:true,color:palette.navy}});
 merge(s,m,'A3:F3');set(s,'A3','One week’s signups. Paid within 90 days. Revenue in USD per month.');fmt(s,m,'A3:F3',{font:{name:'Arial',size:10,color:palette.gray}});
 for(const [a,b,label] of [['A','B','Current / month'],['C','D','Change / month'],['E','F','New total / month']]){
  merge(s,m,`${a}4:${b}4`);merge(s,m,`${a}5:${b}5`);set(s,`${a}4`,label);fmt(s,m,`${a}4:${b}5`,{fill:palette.soft});fmt(s,m,`${a}5:${b}5`,{font:{name:'Arial',size:17,bold:true,color:palette.purple}});currency(`${a}5:${b}5`);
 }
 height(s,m,4,26);height(s,m,5,38);
 for(const [r,label] of [[7,'Improve'],[8,'Compare'],[9,'Extra people who pay (%)']]){merge(s,m,`A${r}:B${r}`);set(s,`A${r}`,label);}
 merge(s,m,'C7:F7');merge(s,m,'C8:F8');merge(s,m,'D9:F9');
 set(s,'C7','Paid beehiiv');set(s,'C8','Creator type');set(s,'C9',null);
 for(const [range,values] of [['C7',metrics],['C8',groups]]){s.getRange(range).dataValidation={rule:{type:'list',values}};m.validations.push({range,values});}
 input('C7:F8');input('C9');input('C13:C17');percent('C9');percent('B13:C17');
 for(const range of ['C9','C13:C17']){s.getRange(range).dataValidation={rule:{type:'decimal',operator:'between',formula1:0,formula2:1}};m.validations.push({range,min:0,max:1});}
 f(s,'D9','=IF(C7="Paid beehiiv","Not needed for paid conversion","Your estimate, not supplied by the case")');fmt(s,m,'D9:F9',{wrapText:true,font:{name:'Arial',size:10,color:palette.gray}});height(s,m,9,38);
 note(11,'Edit yellow cells. Blank targets keep current rates. Clear targets when changing the action or comparison.');
 header(s,m,12,['Group','Current %','Your target %','Extra paying creators','Revenue change / month','New revenue / month']);height(s,m,12,64);
 header(s,m,26,['Group','Signups','Action count','Paying creators','Revenue per paid creator','Extra doing action','Extra payers before limit']);
 set(s,'A24','Calculation details');merge(s,m,'A24:F24');set(s,'A25','Selected action column');merge(s,m,'A25:C25');f(s,'D25',`=MATCH(C7,'Source data'!C6:G6,0)`);
 for(let i=0;i<5;i++){
  const r=13+i,h=27+i,cr=7+i,pr=17+i;
  const source=(col)=>`IF($C$8="Creator type",'Source data'!${col}${cr},${i<3?`'Source data'!${col}${pr}`:'""'})`;
  const selected=i<3?`INDEX('Source data'!C${pr}:G${pr},1,$D$25)`:'""';
  for(const [dest,col] of [['A','A'],['B','B'],['D','G'],['E','H']])f(s,`${dest}${h}`,`=${source(col)}`);
  f(s,`C${h}`,`=IF($C$8="Creator type",INDEX('Source data'!C${cr}:G${cr},1,$D$25),${selected})`);
  f(s,`A${r}`,`=A${h}`);
  f(s,`B${r}`,`=IF(A${h}="","",IF(COUNT(B${h}:C${h})<2,"Missing source",IF(B${h}=0,"No signups",C${h}/B${h})))`);
  f(s,`F${h}`,`=IF(A${h}="","",IF(COUNT(B${h}:E${h})<4,"Missing source",IF(C${r}="",0,IF(NOT(ISNUMBER(C${r})),"Enter a rate",IF(OR(C${r}<0,C${r}>1),"Use 0–100%",ROUND(C${r}*B${h}-C${h},10))))))`);
  f(s,`G${h}`,`=IF(A${h}="","",IF(NOT(ISNUMBER(F${h})),F${h},IF(F${h}=0,0,IF($C$7="Paid beehiiv",F${h},IF(AND(ISNUMBER($C$9),$C$9>=0,$C$9<=1),F${h}*$C$9,"Add estimate")))))`);
  f(s,`D${r}`,`=IF(A${h}="","",IF(NOT(ISNUMBER(G${h})),G${h},IF(OR(D${h}+G${h}<0,D${h}+G${h}>B${h}),"Check target",G${h})))`);
  f(s,`E${r}`,`=IF(A${h}="","",IF(ISNUMBER(D${r}),ROUND(D${r}*E${h},2),D${r}))`);
  f(s,`F${r}`,`=IF(A${h}="","",IF(ISNUMBER(E${r}),ROUND(D${h}*E${h}+E${r},2),E${r}))`);
 }
 f(s,'A5','=IF(COUNT(D27:E31)=IF(C8="Creator type",10,6),SUMPRODUCT(D27:D31,E27:E31),"Missing source")');
 set(s,'A18','Total');f(s,'D18','=IF(COUNT(D13:D17)=IF(C8="Creator type",5,3),SUM(D13:D17),"Check inputs")');f(s,'E18','=IF(COUNT(E13:E17)=IF(C8="Creator type",5,3),SUM(E13:E17),"Check inputs")');f(s,'F18','=IF(COUNT(F13:F17)=IF(C8="Creator type",5,3),SUM(F13:F17),"Check inputs")');f(s,'C5','=E18');f(s,'E5','=F18');
 fmt(s,m,'D13:D18',{numberFormat:'#,##0.00',horizontalAlignment:'right'});currency('E13:F18');fmt(s,m,'A18:F18',{fill:palette.soft,font:{name:'Arial',size:11,bold:true,color:palette.navy}});
 note(20,'All percentages use each group’s signups. This is a scenario, not a measured step-by-step funnel.');
 note(21,'Revenue is for one weekly signup cohort after conversion within 90 days. USD per month, not cash collected in 90 days.');
 note(22,'Earlier actions need your estimate of the additional people who would pay because of the change. Fractional people are expected values.');
 for(const [operator,color] of [['greaterThan',palette.green],['lessThan',palette.red]]){s.getRange('E13:E17').conditionalFormats.add('cellIs',{operator,formula:0,format:{fill:color}});m.conditional.push({range:'E13:E17',operator,color});}
 fmt(s,m,'A13:F17',{wrapText:true});for(let r=13;r<=18;r++)height(s,m,r,38);
 fmt(s,m,'A26:G31',{wrapText:true});for(let r=27;r<=31;r++)height(s,m,r,40);
 for(const [row,px] of Object.entries({1:6,2:28,3:22,4:20,5:28,6:6,7:28,8:28,9:36,10:6,11:30,12:54,13:28,14:28,15:28,16:28,17:28,18:28,19:8}))height(s,m,+row,px);
 // Independently expected outcomes, then restore the illustrative 3% beginner target.
 const get=a=>s.getRange(a).values[0][0];const eq=(a,n)=>assert.ok(Math.abs(get(a)-n)<1e-7,`${a}: ${get(a)} != ${n}`);
 eq('A5',42358);eq('E5',42358);set(s,'C13',0.03);eq('D13',53);eq('C5',2597);eq('E5',44955);
 set(s,'C14',0.065);eq('D14',14);eq('C5',3745);set(s,'C14',null);
 set(s,'C7','Published a post');set(s,'C13',0.2);assert.equal(get('E13'),'Add estimate');assert.equal(get('E5'),'Check inputs');set(s,'C9',0.1);eq('D13',32);eq('C5',1568);eq('E5',43926);set(s,'C9',0);eq('C5',0);
 set(s,'C9',1);set(s,'C13',0);assert.equal(get('D13'),'Check target');set(s,'C13',1.1);assert.equal(get('E13'),'Use 0–100%');set(s,'C13','bad');assert.equal(get('E13'),'Enter a rate');
 set(s,'C13',null);set(s,'C9',null);set(s,'C7','Paid beehiiv');set(s,'C8','Product type');eq('A5',42513);eq('E5',42513);set(s,'C13',0.06);eq('D13',88);eq('C5',8008);eq('E5',50521);
 set(s,'C13',null);
 for(const [kind,n,rows] of [['Creator type',5,[7,8,9,10,11]],['Product type',3,[17,18,19]]]){
  set(s,'C8',kind);
  for(const metric of metrics){set(s,'C7',metric);set(s,'C9',0.1);
   for(let i=0;i<n;i++){
    const r=13+i,raw=src.getRange(`A${rows[i]}:H${rows[i]}`).values[0];
    const rate=raw[2+metrics.indexOf(metric)]/raw[1];set(s,`C${r}`,rate+0.01);
    const expected=raw[1]*0.01*(metric==='Paid beehiiv'?1:0.1);
    eq(`D${r}`,expected);eq(`E${r}`,Math.round(expected*raw[7]*100)/100);set(s,`C${r}`,null);
   }
  }
 }
 set(s,'C8','Creator type');set(s,'C7','Paid beehiiv');set(s,'C9',null);set(s,'C13',0.03);wb.recalculate();
 for(const [sheet,spec] of [[s,m],[src,d]]){spec.values=sheet.getRangeByIndexes(0,0,spec.rows,spec.cols).values;spec.formulas=sheet.getRangeByIndexes(0,0,spec.rows,spec.cols).formulas;}
 plan.tests={baselineCreator:42358,baselineProduct:42513,paidTarget:{target:0.03,extraPaid:53,extraMonthlyRevenue:2597,totalMonthlyRevenue:44955},publishingTarget:{target:0.20,assumedPayingShare:0.10,extraPaid:32,extraMonthlyRevenue:1568,totalMonthlyRevenue:43926},tested:['blank targets','multiple disjoint groups','missing assumption','zero assumption','negative impossible paid total','rate above 100%','text rate','product switch']};
 await fs.writeFile(`${OUT}/simple-model.json`,JSON.stringify(plan,null,2));
 for(const [sheet,range,name] of [[s,'A1:F22','revenue-model'],[src,'A1:H30','source-data'],[src,'A34:H64','source-signals'],[src,'A65:H96','source-survey']]){const png=await wb.render({sheetName:sheet.name,range,scale:1.5,format:'png'});await fs.writeFile(`${OUT}/${name}.png`,new Uint8Array(await png.arrayBuffer()));}
 console.log(JSON.stringify({simpleModelTests:plan.tests}));
}
