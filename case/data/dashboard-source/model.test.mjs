import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {scenario,investigation} from './model.mjs';
const q=JSON.parse(readFileSync(new URL('./reviewed.json',import.meta.url))).queries;
const creators=q.creators.rows, products=q.products.rows;
const near=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8,`${actual} != ${expected}`);
const beginner=creators[0];
let r=scenario(creators,beginner.segment,'paid',.03);
assert.equal(r.status,'valid'); near(r.extraPaid,53);near(r.extraRevenue,2597);near(r.baselineRevenue,42358);near(r.scenarioRevenue,44955);
r=scenario(creators,beginner.segment,'published',.2,.1);
near(r.extraMilestone,320);near(r.extraPaid,32);near(r.extraRevenue,1568);near(r.scenarioRevenue,43926);
assert.equal(scenario(creators,beginner.segment,'published',.2).status,'unknown');
near(scenario(creators,beginner.segment,'published',.2,0).extraRevenue,0);
near(scenario(creators,beginner.segment,'published',740/5300,.1).extraRevenue,0);
near(scenario(creators,beginner.segment,'paid',.0201).extraPaid,.53);
for(const target of [-.01,.01,1.01,NaN]) assert.notEqual(scenario(creators,beginner.segment,'paid',target).status,'valid');
for(const share of [-.01,1.01,NaN]) assert.equal(scenario(creators,beginner.segment,'published',.2,share).status,'invalid');
assert.equal(scenario([{segment:'Capacity check',signups:100,paid:90,published:10,arpu:10}],'Capacity check','published',1,1).status,'invalid');
const c=investigation(creators), p=investigation(products);
assert.equal(c[0].segment,'No experience');assert.equal(c[0].missing,4560);near(c[0].missingShare,4560/8100);
assert.equal(p[0].segment,'Newsletter');assert.equal(p[0].missing,6100);
for(const rows of [creators,products]) {
  assert.equal(rows.reduce((n,r)=>n+r.signups,0),10000);
  assert.equal(rows.reduce((n,r)=>n+r.paid,0),447);
  for(const row of rows) for(const milestone of ['onboarded','created','tested','published','paid']) {
    r=scenario(rows,row.segment,milestone,row[milestone]/row.signups,.1);
    near(r.extraRevenue,0);near(r.arpu,row.arpu);near(r.signups,row.signups);
  }
}
near(scenario(products,'Newsletter','paid',.06).baselineRevenue,42513);
r=scenario(creators,beginner.segment,'published',1-.8,.1);
near(r.extraMilestone,320);near(r.extraRevenue,1568);
console.log('Passed revenue examples, exact baselines, missing/zero assumptions, validation, capacity, fractional accounts, segment changes and both cohort reconciliations.');
