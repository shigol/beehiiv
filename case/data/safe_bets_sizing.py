"""Sizing the two safe bets (1 Dec 2026). Inputs marked GUESS are our assumptions, not case data.
Case inputs: case PDF tables 1 and 2. Run: python3 case/data/safe_bets_sizing.py"""
SIGNUPS = 10_000
# --- Bet 1: the newsletter import cap moment (migrators) ---
MIG, MIG_PUB, MIG_PAID, MIG_ARPU = 1500, 690, 250, 118          # case table 1
non_pub = MIG - MIG_PUB                                           # 810
cases1 = {  # share of migrator non-publishers stopped by a held import (GUESS), share recovered (GUESS), paid share among recovered (GUESS)
  "low":    dict(blocked=0.10, recovered=0.25, paid=0.23),
  "likely": dict(blocked=0.20, recovered=0.35, paid=0.40),
  "high":   dict(blocked=0.30, recovered=0.45, paid=0.60),
}
# downside: share of today's migrator payers who, warned earlier, trim to 2,500 and stay free instead (GUESS)
trim = {"low": 0.06, "likely": 0.03, "high": 0.0}   # worst downside paired with the low case
print("BET 1  import cap moment, migrators")
for k, c in cases1.items():
    extra = non_pub * c["blocked"] * c["recovered"]
    gain = extra * c["paid"] * MIG_ARPU
    loss = MIG_PAID * trim[k] * MIG_ARPU
    print(f"  {k:6} extra publishers {extra:5.0f}/wk | migrator rate {MIG_PUB/MIG:.1%} -> {(MIG_PUB+extra)/MIG:.1%} | overall +{extra/SIGNUPS*100:.2f} pts"
          f" | new paid {extra*c['paid']:4.0f} | +${gain:,.0f}/mo  minus trim loss ${loss:,.0f} = net ${gain-loss:,.0f}/mo per weekly cohort | x52 cohorts ${ (gain-loss)*52*12/1e6:.2f}M ARR")
# --- Bet 2: podcast RSS redirect (migrating podcasters) ---
POD, POD_PUB, POD_CREATED, POD_ARPU = 900, 95, 290, 112           # case table 2
cases2 = {  # share of podcast signups moving an existing show (GUESS), their non-publish rate (GUESS),
            # share of those stopped by the redirect step (GUESS), recovered (GUESS), paid share among recovered (GUESS)
  "low":    dict(movers=0.20, nonpub=0.85, blocked=0.20, recovered=0.25, paid=0.10),
  "likely": dict(movers=0.35, nonpub=0.80, blocked=0.30, recovered=0.35, paid=0.20),
  "high":   dict(movers=0.50, nonpub=0.75, blocked=0.35, recovered=0.40, paid=0.30),
}
print("BET 2  podcast redirect, migrating podcasters")
for k, c in cases2.items():
    stuck = POD * c["movers"] * c["nonpub"] * c["blocked"]
    extra = stuck * c["recovered"]
    gain = extra * c["paid"] * POD_ARPU
    print(f"  {k:6} movers {POD*c['movers']:4.0f}/wk, stuck at redirect {stuck:4.0f}, extra publishers {extra:4.1f}/wk | podcast rate {POD_PUB/POD:.1%} -> {(POD_PUB+extra)/POD:.1%}"
          f" | overall +{extra/SIGNUPS*100:.2f} pts | new paid {extra*c['paid']:.1f} | +${gain:,.0f}/mo per weekly cohort | x52 ${gain*52*12/1e6:.2f}M ARR")

# --- Bet 1, version B (Eugene, 1 Dec 2026 17:22 Tbilisi): one free first send to the full imported list, then pay ---
# Not a warning. The cap is lifted once: import everything, send the first post to everyone, then pay to keep sending above 2,500.
cases1b = {  # blocked (GUESS, same as above), recovered = share of blocked who now send (GUESS, higher: the block is gone),
             # paid = share of recovered who pay after the free send (GUESS), lost = share of today's 250 migrator payers who
             # pay today at the held import but, given a free first send, never pay (GUESS)
  "low":    dict(blocked=0.10, recovered=0.50, paid=0.25, lost=0.08),
  "likely": dict(blocked=0.20, recovered=0.65, paid=0.30, lost=0.04),
  "high":   dict(blocked=0.30, recovered=0.65, paid=0.55, lost=0.01),
}
print("BET 1B  one free first send to the full list, then pay")
for k, c in cases1b.items():
    extra = non_pub * c["blocked"] * c["recovered"]
    gain = extra * c["paid"] * MIG_ARPU
    loss = MIG_PAID * c["lost"] * MIG_ARPU
    print(f"  {k:6} extra publishers {extra:5.0f}/wk | migrator rate {MIG_PUB/MIG:.1%} -> {(MIG_PUB+extra)/MIG:.1%} | overall +{extra/SIGNUPS*100:.2f} pts"
          f" | new paid {extra*c['paid']:4.0f}, lost payers {MIG_PAID*c['lost']:.0f} | +${gain:,.0f}/mo minus ${loss:,.0f} = net ${gain-loss:,.0f}/mo per weekly cohort | x52 ${(gain-loss)*52*12/1e6:.2f}M ARR")

# --- Bet 2 floor (Eugene, 1 Dec 2026 17:23 Tbilisi): at least 5 points more podcast movers finish the import and publish ---
print("BET 2 floor  5 points more movers finish the move and publish")
for k, c in cases2.items():
    movers = POD * c["movers"]
    model = movers * c["nonpub"] * c["blocked"] * c["recovered"]
    floor = movers * 0.05
    extra = max(model, floor)
    gain = extra * c["paid"] * POD_ARPU
    print(f"  {k:6} movers {movers:.0f}: model {model:.1f} ({model/movers:.1%} of movers), floor {floor:.1f} -> use {extra:.1f}/wk | podcast {POD_PUB/POD:.1%} -> {(POD_PUB+extra)/POD:.1%} | overall +{extra/SIGNUPS*100:.2f} pts | +${gain:,.0f}/mo per weekly cohort")

# --- Version 3 (Eugene, 1 Dec 2026 17:31 Tbilisi): an anchored chain, each step tied to a case number, modest by design ---
print("V3 anchored chain")
stuck = 1050 - 690                 # migrators who started a post and did not publish (case table 1)
for name, cap_share in (("low", 0.125), ("likely", 0.25), ("high", 0.5)):
    over_cap = stuck * 0.5         # half have lists over 2,500: median migrator publisher list is 4,800 (case, page 3); assumed to transfer
    blocked = over_cap * cap_share # GUESS: share of those whose reason is the held import
    send = blocked * 690 / 1050    # once unblocked, they publish like other migrators who started a post: 66% (case table 1)
    paid = send * 0.29             # model paid rate of migrator publishers, 29% (8x workbook, k = 4.68)
    print(f"  {name:6} over cap {over_cap:.0f}, blocked {blocked:.1f}, publish {send:.1f} (+{send/100:.2f} pts overall, migrators {690/1500:.1%} -> {(690+send)/1500:.1%}), pay {paid:.1f}, +${paid*118:,.0f}/mo; breaks even if {paid:.0f} of 250 current payers send free and leave")
pod_stuck = 290 - 95               # podcasters who started an episode and did not publish (case table 2)
for name, movers in (("low", 0.2), ("likely", 1/3), ("high", 0.5)):
    m = pod_stuck * movers         # GUESS: share moving an existing show
    blocked = m * 0.5              # Eugene's assumption: the redirect is their biggest block, taken as half
    send = blocked * 95 / 290      # publish like other podcasters who started an episode: 33% (case table 2)
    paid = send * 0.127            # model paid rate of podcast publishers, 12.7%
    print(f"  pod {name:6} movers stuck {m:.0f}, blocked {blocked:.1f}, publish {send:.1f} (+{send/100:.2f} pts), pay {paid:.2f}, +${paid*112:,.0f}/mo")

# --- V3 podcast corrected (Eugene asked why podcast is so low, 1 Dec 2026 17:35 Tbilisi) ---
# Fixes: start from all movers (the redirect bites during the move, before an episode is started), and use migrator-like
# rates after the fix (an existing show with an audience). Constraint from the case: only 95 podcast publishers a week in
# total, so movers cannot already publish at the newsletter migrators' 46%. We assume movers publish at 20% today.
print("V3 podcast corrected")
for name, mover_share, blocked_share in (("low", 1/6, 0.25), ("likely", 1/3, 1/3), ("high", 1/3, 0.5)):
    movers = 900 * mover_share             # GUESS: share of podcast signups moving a show
    pub_now = movers * 0.20                # GUESS: movers publish at 20% today (must keep total under 95)
    nonpub = movers - pub_now
    blocked = nonpub * blocked_share       # GUESS, after Eugene: the redirect is a main block
    send = blocked * 690/1050              # publish once unblocked: migrators' 66% start-to-publish (case table 1)
    paid = send * 0.29                     # model paid rate of migrator publishers
    print(f"  {name:6} movers {movers:.0f} (publishing now {pub_now:.0f} of 95), blocked {blocked:.0f}, publish {send:.1f} (+{send/100:.2f} pts, podcast {95/900:.1%} -> {(95+send)/900:.1%}), pay {paid:.1f}, +${paid*112:,.0f}/mo, x52 ${paid*112*624/1e6:.2f}M")

# --- FINAL (1 Dec 2026 17:36 Tbilisi): one method for both bets ---
# Start from everyone in the segment who does not publish and is exposed to the block.
# One guess per bet: the share of them stopped by that block. Same guess (25%) for both.
# After the fix they behave like migrators: 66% publish (690/1050, case table 1). Each extra publisher adds the model lift
# in the chance of paying: 29.0% minus 6.2% = 22.8 points (k*x - x for migrators, k = 4.68). Corrected 2 Dec 2026 from 29%.
print("FINAL")
exposed = {"migrators over the cap": (810 * 0.5, 118),   # 810 non-publishers, half over 2,500 (median publisher list 4,800)
           "podcast movers": (900/3 * 0.8, 112)}         # 1 in 3 podcast signups move a show, 20% of them publish today
tot_p = tot_r = 0
for name, (n, arpu) in exposed.items():
    per10 = n * 0.10 * 0.66
    blocked = 0.25
    pubs = n * blocked * 0.66; pay = pubs * 0.228; rev = pay * arpu
    tot_p += pubs; tot_r += rev
    print(f"  {name}: exposed {n:.0f}; each 10% blocked = {per10:.0f} publishers, ${per10*0.228*arpu:,.0f}/mo; at 25%: {pubs:.0f} publishers (+{pubs/100:.2f} pts), {pay:.1f} payers, ${rev:,.0f}/mo")
print(f"  together: +{tot_p/100:.2f} pts (19.0% -> {19+tot_p/100:.1f}%), ${tot_r:,.0f}/mo per weekly cohort, ${tot_r*624/1e6:.1f}M a year after 52 cohorts")
