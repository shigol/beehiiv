// Rates are fractions; inputs are exact source counts. No causal effect is inferred.
export const milestoneLabels = {onboarded:'Completed onboarding',created:'Created a post',tested:'Sent a test',published:'Published',paid:'Paid within 90 days'};
export function investigation(rows, milestone='published') {
  if (!milestoneLabels[milestone]) throw new Error('Unknown milestone');
  const total = rows.reduce((n,r)=>n+r.signups-r[milestone],0);
  return rows.map(r=>({...r,missing:r.signups-r[milestone],missingRate:(r.signups-r[milestone])/r.signups,missingShare:total?(r.signups-r[milestone])/total:0}))
    .sort((a,b)=>b.missing-a.missing);
}
export function scenario(rows, segment, milestone, targetRate, incrementalPaidShare=null) {
  const row=rows.find(r=>r.segment===segment);
  if (!row || !milestoneLabels[milestone]) return {status:'invalid',message:'Select a supplied segment and milestone.'};
  const baselineRate=row[milestone]/row.signups;
  const baselineRevenue=rows.reduce((n,r)=>n+r.paid*r.arpu,0);
  const base={segment,milestone,baselineRate,baselineRevenue,segmentRevenue:row.paid*row.arpu,signups:row.signups,arpu:row.arpu,targetRate};
  if (targetRate===null || !Number.isFinite(targetRate)) return {...base,status:'unknown',message:'Enter a target rate.'};
  if (targetRate<baselineRate-1e-12 || targetRate>1) return {...base,status:'invalid',message:'Target must be between the exact current rate and 100%.'};
  const extraMilestone=Math.max(0,row.signups*targetRate-row[milestone]);
  const growth={...base,extraMilestone,percentagePoints:(targetRate-baselineRate)*100,relativeLift:baselineRate?targetRate/baselineRate-1:null};
  if (milestone!=='paid' && incrementalPaidShare===null) return {...growth,status:'unknown',message:'Revenue is unknown until you explicitly set an incremental paid-conversion assumption.'};
  if (milestone!=='paid' && (!Number.isFinite(incrementalPaidShare)||incrementalPaidShare<0||incrementalPaidShare>1)) return {...growth,status:'invalid',message:'Incremental paid share must be between 0% and 100%.'};
  const extraPaid=extraMilestone*(milestone==='paid'?1:incrementalPaidShare);
  if (extraPaid>row.signups-row.paid+1e-9) return {...growth,status:'invalid',message:'This scenario exceeds the number of currently unpaid accounts. Lower the target or the incremental paid assumption.'};
  const extraRevenue=extraPaid*row.arpu;
  return {...growth,status:'valid',incrementalPaidShare:milestone==='paid'?null:incrementalPaidShare,extraPaid,extraRevenue,scenarioRevenue:baselineRevenue+extraRevenue,scenarioSegmentRevenue:row.paid*row.arpu+extraRevenue};
}
