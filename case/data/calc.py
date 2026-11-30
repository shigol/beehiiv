"""All case-data math. Run: python3 case/data/calc.py > case/data/calc_output.txt"""
from math import log
I = {  # intent: signups, onboarded, created, test, published, paid, arpu
 'No experience':   (5300,3380,2302,1452,740,106,49),
 'Experienced':     (1400, 980, 758, 548,350, 77,82),
 'Migrating':       (1500,1200,1050, 900,690,250,118),
 'Business':        ( 500, 300, 200, 140, 70,  8,135),
 'Just exploring':  (1300, 520, 260, 110, 50,  6,45)}
P = {'Newsletter':(7800,5150,3900,2750,1700,380,91),
     'Podcast':(900,470,290,170,95,34,112),
     'Digital products':(1300,760,380,230,105,33,125)}
def tot(T): return [sum(v[i] for v in T.values()) for i in range(6)]
print("== Totals check")
for name,T in (('intent',I),('product',P)):
    t=tot(T); arpu=sum(v[5]*v[6] for v in T.values())/t[5]
    print(name, t, "paid-weighted ARPU %.2f"%arpu)
print("\n== Aggregate column ratios (not observed transitions)")
hdr="%-17s %6s %8s %8s %9s %8s %9s %9s %8s"
print(hdr%("segment","onb","cre|onb","test|cre","pub|test*","pub|cre","pub|sign","paid|sig","paid/pub"))
for T in (I,P):
    for k,v in T.items():
        s,o,c,t,p,pd,_=v
        print(hdr%(k,f"{o/s:.0%}",f"{c/o:.0%}",f"{t/c:.0%}",f"{p/t:.0%}",f"{p/c:.0%}",f"{p/s:.1%}",f"{pd/s:.1%}",f"{pd/p:.0%}"))
    print()
print("* pub|test is a ratio, not a pure step: some publishers never sent a test.")
print("\n== Net count differences (not tracked transitions; membership assumptions required)")
for T in (I,P):
    for k,v in T.items():
        s,o,c,t,p,pd,_=v
        print("%-17s signup->onb %5d | onb->create %5d | create->publish %5d"%(k,s-o,o-c,c-p))
t=tot(I); print("ALL               signup->onb %5d | onb->create %5d | create->publish %5d"%(t[0]-t[1],t[1]-t[2],t[2]-t[4]))
print("\n== Where the 10,000 end up (table 3 + funnel, assuming columns nest)")
pub,testonly,never=1900,1500,6600
pub_with_test=3150-testonly; pub_no_test=pub-pub_with_test
created_nothing_sent=4570-3150-pub_no_test
print("publishers who also sent a test (event order unknown):",pub_with_test,"(%.0f%%)"%(100*pub_with_test/pub),"| published with no test:",pub_no_test)
print("never onboarded",10000-6380,"| onboarded, never created",6380-4570,"| created, sent nothing",created_nothing_sent,"| test only",testonly,"| published",pub)
print("check never-sent = never created + created-sent-nothing:",10000-4570+created_nothing_sent,"vs 6600")
print("minimum test-only per intent segment (test - published):",{k:max(0,v[3]-v[4]) for k,v in I.items()}, "sum",sum(max(0,v[3]-v[4]) for v in I.values()))
print("\n== The 8.4x")
print("publishers %.2f%% | non-publishers %.3f%% | ratio %.2f | with the rounded 1.9%%: %.2f"%(29700/1900,15000/8100,(297/1900)/(150/8100),(297/1900)/0.019))
print("publishers vs test-only: %.2fx | test-only vs never-sent: %.2fx"%((297/1900)/(45/1500),(45/1500)/(105/6600)))
print("share of all paid who never published: %.0f%%"%(100*150/447))
# mix-only counterfactual
ep=sum(v[4]*v[5]/v[0] for v in I.values()); en=sum((v[0]-v[4])*v[5]/v[0] for v in I.values())
print("If payment and publishing were independent within each intent group (hypothetical): publishers %.1f%% vs non %.2f%% -> %.2fx"%(100*ep/1900,100*en/8100,(ep/1900)/(en/8100)))
print("log comparison of hypothetical ratio with observed ratio (NOT explained causal share): %.0f%%"%(100*log((ep/1900)/(en/8100))/log((297/1900)/(150/8100))))
# uniform within-segment multiplier r
def pubpaid(r,T): return sum(v[4]*r*v[5]/(v[4]*r+(v[0]-v[4])) for v in T.values())
for name,T in (('intent',I),('product',P)):
    lo,hi=1.0,200.0
    for _ in range(100):
        m=(lo+hi)/2
        (lo,hi)=(m,hi) if pubpaid(m,T)<297 else (lo,m)
    r=(lo+hi)/2; print(f"\nSame within-segment multiplier r that reproduces 297 paid publishers ({name}): r = {r:.2f}")
    for k,v in T.items():
        s,o,c,t,p,pd,arpu=v; a=pd/(p*r+(s-p)); 
        print("  %-17s non-pub %.2f%% | pub %.1f%% | paid publishers %.0f | paid non-pub %.0f | extra paid per extra publisher if fully causal %.3f"%(k,100*a,100*a*r,p*a*r,(s-p)*a,a*(r-1)))
print("\n== Migrators bound")
print("migrator paid 250; all non-publisher paid 150 -> at least",250-150,"and at most 250 of the 297 paid publishers are migrators (%.0f%%-%.0f%%)"%(100*100/297,100*250/297))
print("if migrators take 200 of 297, publishers in the other 4 segments convert at %.1f%%"%(100*97/1210))
print("\n== Timing check")
early=0.85*1900; late=1900-early; still=10000-early
print("published by day 14: %.0f | after day 14: %.0f | not yet published at day 14: %.0f | later-publish chance %.1f%% (case says <5%%)"%(early,late,still,100*late/still))
print("\n== Exit survey vs population")
print("options sum to",31+24+19+14+12,"% (question format and omitted categories unknown)")
print("non-publishers per week 8100; survey n=1200 = %.0f%% of one week"%(100*1200/8100))
print("'just exploring' signups among non-publishers: %d = %.1f%%; survey says 19%%"%(1250,100*1250/8100))
print("\n== Revenue frame")
print("new paid per week 447 x $95 = $%d MRR per weekly cohort; x52 = %d new paid a year, $%.1fM new ARR a year before churn"%(447*95,447*52,447*95*12*52/1e6))
print("\n== Sizing (52 weeks; ARR = paid x ARPU x 12, no churn)")
def size(label,dp,seg,share):
    a_r=None
    print(f"\n{label}: +{dp:.0f} publishers/wk, +{dp*52:,.0f}/yr, overall publish rate {19+dp/100:.1f}%")
    for c in share:
        print(f"   causal fraction {c}: ", end="")
        for segname,per in seg:
            pd=dp*per*c; arpu=I[segname][6] if segname in I else 95
            print(f"[{segname}] +{pd:.1f} paid/wk, +{pd*52:,.0f}/yr, +${pd*52*arpu*12/1e3:,.0f}K mature-cohort annualized revenue  ", end="")
        print()

print("\n== Algebraic ratio decomposition only; does NOT locate a behavioral bottleneck")
steps=["onboard","create|onboard","test|create","publish|test"]
def rates(v): s,o,c,t,p,*_=v; return [o/s,c/o,t/c,p/t]
for ref in ('Experienced','Migrating'):
    a,b=rates(I['No experience']),rates(I[ref]); gaps=[log(y/x) for x,y in zip(a,b)]; G=sum(gaps)
    print(f" vs {ref}: total {I[ref][4]/I[ref][0]:.1%} vs 14.0% ->", ", ".join(f"{s} {g/G:.0%} (ratio {x/y:.2f})" for s,g,x,y in zip(steps,gaps,a,b)))

print("\n== Ratio substitutions only; not intervention effects or observed transitions")
s,o,c,t,p,*_=I['No experience']; base=rates(I['No experience'])
for ref in ('Experienced','Migrating'):
    rr=rates(I[ref])
    for i,st in enumerate(steps):
        x=base[:]; x[i]=rr[i]; newp=s*x[0]*x[1]*x[2]*x[3]
        print(f"  {st:15s} at {ref} level: +{newp-p:4.0f} publishers/wk")

def sz(label,dp_by_seg,base=150/8100):
    dp=sum(dp_by_seg.values())
    naive=dp*(297/1900-base)  # B moves test-only users, who already pay 3.0%, so it passes base=45/1500
    model=sum(d*a for seg,d in dp_by_seg.items() for a in [MODEL[seg]])
    # The naive gap gives every new publisher the same lift, so its revenue uses ARPU weighted by publishers.
    # The model's extra paying users differ by segment, so its revenue uses ARPU weighted by those paying users.
    arpu_pub=sum(d*I[seg][6] for seg,d in dp_by_seg.items())/dp
    arpu_model=sum(d*MODEL[seg]*I[seg][6] for seg,d in dp_by_seg.items())/model
    # B's users already pay 3.0%. Their group mix alone predicts sum(d*a)/dp, where a is each group's
    # non-publisher rate in the model. k is how far above that mix they pay (about 1.29), so each gains a*(r-k), not a*(r-1).
    if base!=150/8100:
        k=base/(sum(d*MODEL[seg]/(r-1) for seg,d in dp_by_seg.items())/dp)
        print(f"   test-only users pay {k:.2f} times what their group mix predicts")
        model*=(r-k)/(r-1)
    print(f"\n{label}: +{dp:.0f} publishers/wk = +{dp*52:,.0f}/yr; overall publish rate 19.0% -> {19+dp/100:.1f}%")
    for name,paid,arpu in ((f"naive gap ({(297/1900-base)*100:.1f} points)",naive,arpu_pub),("segment model, fully causal",model,arpu_model),("segment model, half causal",model/2,arpu_model)):
        print(f"   {name:30s}: +{paid:5.1f} paid/wk, +{paid*52:6,.0f}/yr, +${paid*52*arpu*12/1e6:.2f}M mature-cohort annualized revenue (ARPU ${arpu:.0f}, no churn)")
# per-segment marginal paid per publisher from the shared-multiplier model (exact r, solved as above)
lo,hi=1.0,200.0
for _ in range(100):
    m=(lo+hi)/2
    (lo,hi)=(m,hi) if pubpaid(m,I)<297 else (lo,m)
r=(lo+hi)/2
MODEL={k:(v[5]/(v[4]*r+(v[0]-v[4])))*(r-1) for k,v in I.items()}
print("\n== SIZING")
sz("A. No experience: publish|create 32% -> 46% (Experienced level)",{'No experience':2302*0.46-740})
sz("B. 20% of the 1,500 test-only users publish (split like the minimum test-only mix)",{k:300*m/1250 for k,m in {'No experience':712,'Experienced':198,'Migrating':210,'Business':70,'Just exploring':60}.items()},base=45/1500)
sz("C. No experience onboarding 64% -> 70%",{'No experience':5300*0.70*(2302/3380)*(740/2302)-740})
sz("D. +1 point overall, spread like today's non-publishers",{k:100*(v[0]-v[4])/8100 for k,v in I.items()})
sz("E. Migrators publish|create 66% -> 76%",{'Migrating':1050*0.76-690})

print("\n== Mix shift: overall rate moves with no product change")
for dx in (0.05,0.10):
    # move dx of signups from No experience to Just exploring
    pub=1900-10000*dx*(0.14-50/1300)
    print(f"  if {dx:.0%} of signups shift from No experience to Just exploring: publish rate {pub/100:.1f}% (from 19.0%)")
pub=1900+10000*0.05*(0.46-0.14); print(f"  if 5% of signups shift from No experience to Migrating: publish rate {pub/100:.1f}%")
print("  publish rate excluding Just exploring: %.1f%%"%(100*1850/8700))

print("\n== Implied rates behind the multipliers (unknown share of users with the trait = x)")
for name,mult,base,den in (("template",1.6,1900/4570,"creators"),("AI in first draft",1.3,1900/4570,"creators"),("MCP in onboarding",3.0,0.19,"signups")):
    for x in (0.05,0.2,0.5):
        non=base/(1+(mult-1)*x)
        print(f"  {name:18s} share {x:.0%} of {den}: users {mult*non:.0%} vs others {non:.0%}")

print("\n== Survivorship baselines for the multipliers")
print("  creators publish at %.1f%% vs all signups 19.0%% -> merely creating a post = %.2fx"%(100*1900/4570,(1900/4570)/0.19))
print("  onboarded users publish at %.1f%% -> merely completing onboarding = %.2fx"%(100*1900/6380,(1900/6380)/0.19))
print("  test senders: 1,650 of 3,150 publish = %.1f%% -> %.2fx vs all signups"%(100*1650/3150,(1650/3150)/0.19))
print("\n== Device scenarios assuming a mobile/desktop partition; unconditional minimum switchers is ZERO")
for mob_rate_ratio in (1.0,0.5,0.25):
    # publish rate of mobile signups = ratio x desktop signups' rate
    d=1900/(0.43+0.57*mob_rate_ratio)/10000; m=d*mob_rate_ratio
    mob_pubs=5700*m
    print(f"  mobile signups publish at {mob_rate_ratio:.0%} of desktop rate: mobile {m:.1%}, desktop {d:.1%}; mobile-signup publishers {mob_pubs:.0f}; at least {max(0,mob_pubs-304):.0f} of them switched to desktop (only 304 first posts are sent from mobile)")

print("\n== Free plan cap vs audience at first send")
print("  Free cap 2,500 subscribers (pricing page). Medians: migrators 4,800 (above cap), experienced 250, business 60, from scratch 12")
print("  => at least half of migrator first sends go to lists larger than Free allows; a plan-limit mechanism is plausible among first senders; its causal share is unknown")
print("\n== Sums of separate medians, NOT estimates of median total journey")
for med in (3,6,7,9): print(f"  median first post day {med} + median 19 days to paid ~ day {med+19} (Pro trial ends day 14)")
