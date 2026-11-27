#!/usr/bin/env python3
"""Segment sizing model for beehiiv (2026-11-27). Run: python3 -I knowledge/segments/model.py
Every input is listed with its source in knowledge/segments/README.md. Our assumptions are marked ASSUME."""

# Anchors (public)
PAYING = (15_000, 20_000)          # Tyler, Jul 2026 (Kafka podcast)
PLAN_MRR = 3_000_000               # Tyler, Nov 2026 (Big Desk Energy, chapter 5)
LARGEST_ORGS = 799                 # beehiiv for Enterprise 2026 report, business cohort
INDUSTRY = {"software": .3482, "training_coaching": .1032, "publishing": .0769, "entertainment": .0547,
            "capital_markets": .0445, "consumer_services": .0364, "broadcast_media": .0344,
            "education_mgmt": .0283, "other": .273}

# Case flow: new paying users a week and paid ARPU (case PDF)
CASE = {"no_experience": (5300, .020, 49), "experienced": (1400, .055, 82), "migrating": (1500, .167, 118),
        "business": (500, .016, 135), "exploring": (1300, .005, 45)}

def case_flow():
    rows = {k: (n * p, n * p * a) for k, (n, p, a) in CASE.items()}
    tp = sum(r[0] for r in rows.values()); tm = sum(r[1] for r in rows.values())
    print("Case flow: new paying users a week and new monthly revenue a week")
    for k, (p, m) in rows.items():
        print(f"  {k:14s} {p:6.1f} paying ({p/tp:5.1%})  ${m:8,.0f} new MRR ({m/tm:5.1%})")
    print(f"  total          {tp:6.1f} paying          ${tm:8,.0f} new MRR; average ${tm/tp:.0f} a month\n")

# Largest-orgs split by industry (ASSUME: which industries count as which segment)
media = INDUSTRY["publishing"] + INDUSTRY["broadcast_media"] + INDUSTRY["entertainment"]
brands = INDUSTRY["software"] + INDUSTRY["capital_markets"] + INDUSTRY["consumer_services"] + INDUSTRY["education_mgmt"]
indep = INDUSTRY["training_coaching"]
other = INDUSTRY["other"]
def largest_split():
    print("Largest 799 organizations by industry (other split evenly across the three, ASSUME)")
    for name, sh in [("media companies", media), ("brands and marketing teams", brands), ("independents and coaches", indep)]:
        s = sh + other / 3
        print(f"  {name:28s} {sh:5.1%} named, {s:5.1%} with a third of 'other' = about {LARGEST_ORGS*s:.0f} orgs")
    print()

# Segment stock model: (paying accounts low, mid, high), (average $ a month low, mid, high). ASSUME all.
SEG = {
    "Creators under 10K subscribers":        ((9_000, 11_000, 13_000), (70, 90, 105)),   # revised from 85 (CFO view)
    "Creators 10K to 75K subscribers":       ((3_000, 4_500, 6_000), (170, 200, 240)),
    "Newsletter businesses 75K+":            ((400, 550, 700), (600, 800, 1_100)),
    "Media companies":                       ((150, 250, 400), (800, 1_200, 3_000)),    # revised from 1,500 (CFO view)
    "Brands, large (sales-led)":             ((300, 370, 450), (600, 900, 1_500)),
    "Brands, small (self-serve)":            ((700, 1_000, 1_300), (100, 135, 160)),
}
def stock():
    tot_n = sum(v[0][1] for v in SEG.values()); tot_r = sum(v[0][1] * v[1][1] * 12 for v in SEG.values())
    print("Stock model, middle case (paying accounts, plan revenue a year)")
    for k, ((nl, nm, nh), (al, am, ah)) in SEG.items():
        r = nm * am * 12
        print(f"  {k:36s} {nm:6,d} ({nm/tot_n:5.1%})  ${r/1e6:5.1f}M ({r/tot_r:5.1%})  range ${nl*al*12/1e6:.1f}M to ${nh*ah*12/1e6:.1f}M")
    print(f"  total {tot_n:,d} paying (public: {PAYING[0]:,}-{PAYING[1]:,}); ${tot_r/1e6:.1f}M a year (public: ${PLAN_MRR*12/1e6:.0f}M)")

if __name__ == "__main__":
    case_flow(); largest_split(); stock()
