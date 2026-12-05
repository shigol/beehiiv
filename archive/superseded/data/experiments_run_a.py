"""Sizing for case/experiments/run-a.md. One method for all 18 experiments.

Population (case table 1 and our value-per-publisher table):
  H1: 360 migrators a week start a post and never publish (1,050 - 690).
  H2: about 50 migrators a week pay and never publish (value-per-publisher rows 9-10).
One labelled guess per experiment: the share of that group who publish because of it.
Value: H1 $26.90 a month per extra migrator publisher, H2 $118 a month per plan kept.
Points: extra publishers / 1,500 migrator signups (migrator rate), / 10,000 (overall).
"""
from math import ceil
POP = {"H1": 360, "H2": 50}
VAL = {"H1": 26.90, "H2": 118.0}

EXPS = [
 ("H1","safe","Show the price on day one",0.03),
 ("H1","safe","Move guarantee",0.05),
 ("H1","safe","A person calls when an import is held",0.05),
 ("H1","medium","Pay at the send, not at the import",0.10),
 ("H1","medium","Card on file unlocks the whole move",0.08),
 ("H1","medium","First full send free",0.12),
 ("H1","big","Pay after it works",0.20),
 ("H1","big","Paying readers pay for the plan",0.05),
 ("H1","big","Sender passport",0.15),
 ("H2","safe","Podcast redirect help",0.04),
 ("H2","safe","Move receipt",0.10),
 ("H2","safe","Safe defaults for the paid move",0.06),
 ("H2","medium","Copy the look from the old URL",0.10),
 ("H2","medium","One switch-over flow with checks",0.20),
 ("H2","medium","Old links redirected for you",0.06),
 ("H2","big","AI moves you over",0.40),
 ("H2","big","Undo the move",0.20),
 ("H2","big","Free done-for-you move",0.30),
]

def n_per_arm(p, d, z=1.96 + 0.8416):
    return ceil(2 * z * z * p * (1 - p) / d / d)

print(f"{'hyp':3} {'tier':6} {'experiment':42} guess  extra  $/mo   mig.pts  overall.pts")
for h, t, name, g in EXPS:
    extra = POP[h] * g
    print(f"{h:3} {t:6} {name:42} {g:4.0%} {extra:6.1f} {extra*VAL[h]:6.0f} {extra/1500*100:7.2f} {extra/10000*100:9.2f}")

print("\nEach 10% of the group:")
for h in POP:
    e = POP[h] * 0.10
    print(h, round(e, 1), "publishers,", round(e * VAL[h]), "$/mo,", round(e / 1500 * 100, 2), "migrator points")

print("\nSample needed, 50-50 split, 5% two-sided, 80% power:")
# all migrators, base 46%
for g in (0.05, 0.10, 0.20):
    d = 360 * g / 1500
    print(f"H1 {g:.0%} on all migrators: lift {d*100:.1f} pts, {2*n_per_arm(0.46, d):,} migrators")
# enrolled at the wall: base is 690/1050 = 66% of post starters publishing; guess the wall population
# Enrol only migrators who reach a paywall screen. Without beehiiv's count we use the 360 + their publishing peers
# as a stand-in: of 1,050 post starters, 360 don't publish (34%).
for g in (0.05, 0.10, 0.20):
    d = 360 * g / 1050
    print(f"H1 {g:.0%} on post starters only: lift {d*100:.1f} pts on 66%, {2*n_per_arm(0.657, d):,} post starters")
# H2: payers, base 200/250 = 80% publish
for g in (0.2, 0.4):
    d = 50 * g / 250
    print(f"H2 {g:.0%} on paying migrators: lift {d*100:.1f} pts on 80%, {2*n_per_arm(0.80, d):,} paying migrators (case: 250 a week)")
