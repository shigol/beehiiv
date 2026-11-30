from math import sqrt, ceil
from statistics import NormalDist
z=NormalDist().inv_cdf
def n_per_arm(p,rel,alpha=0.05,power=0.8):
    p2=p*(1+rel); pb=(p+p2)/2
    a=z(1-alpha/2)*sqrt(2*pb*(1-pb)); b=z(power)*sqrt(p*(1-p)+p2*(1-p2))
    return ceil((a+b)**2/(p2-p)**2)
def mde(p,n,alpha=0.05,power=0.8):
    lo,hi=0.0001,min(5,(1-p)/p*0.999)
    for _ in range(60):
        m=(lo+hi)/2
        if n_per_arm(p,m,alpha,power)>n: lo=m
        else: hi=m
    return hi
# Started/tested rows are hypothetical scenarios: case intersections do not establish
# pre-publication eligibility or event order. Re-estimate prospective risk and volume.
pops={'All signups':(10000,0.19),'All signups, paid in 90 days':(10000,0.0447),
'No experience':(5300,0.14),'No experience, paid':(5300,0.02),
'Migrating':(1500,0.46),'Migrating, paid':(1500,0.167),
'Started a post (all)':(4570,1900/4570),'Sent a test (all)':(3150,1650/3150),
'Started a post, no experience':(2302,740/2302),'Mobile signups (57%)':(5700,None)}
print("population | weekly | base | n/arm 10% rel | weeks 10% | n/arm 5% | weeks 5% | MDE after 2 wks | MDE after 4 wks")
for k,(w,p) in pops.items():
    if p is None: continue
    n10=n_per_arm(p,0.10); n5=n_per_arm(p,0.05)
    print(f"{k} | {w} | {p:.3f} | {n10} | {2*n10/w:.1f} | {n5} | {2*n5/w:.1f} | {mde(p,w):.3f} | {mde(p,2*w):.3f}")
# absolute lift equivalent: 19% ->20% ; publishers per week
print("19->20% abs:", n_per_arm(0.19,1/19), 2*n_per_arm(0.19,1/19)/10000)
print("paid 4.47% rel 10%:",n_per_arm(0.0447,0.1))
# smaller arm: 10% holdout? 90/10 split, n for 10% arm
# Serial throughput includes outcome maturation; enrollment-only is not serial.
print("serial publication tests/year (continuous enrollment; whole weeks):")
for lift in (0.05, 0.10):
    enrollment = 2 * n_per_arm(0.19, lift) / 10000
    print(lift, int(52 // (enrollment + 2)), int(52 // (ceil(enrollment) + 2)))
print("hypothetical payment effects; not causal estimates:")
for label, gap in [('headline', 297/1900 - 150/8100),
                   ('test-only comparison', 297/1900 - 45/1500),
                   ('one-third headline', (297/1900 - 150/8100)/3)]:
    extra = 190 * gap
    relative = extra / 447
    weeks = 2 * n_per_arm(447/10000, relative) / 10000
    print(label, 'extra payers/week', round(extra, 3), 'relative lift', round(relative, 4),
          'enrollment weeks', round(weeks, 2), 'maturation weeks', round(90/7, 2))
