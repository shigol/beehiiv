"""Run F sizing: one rule for all 18 experiments (3 December 2026).

Rule: case group x one labelled guess x case value. Points = extra publishers / 1,500 migrator signups.
Hypothesis 1 (asked to pay before the move works): 360 migrators a week start a post and never publish
(case table 1: 1,050 - 690). Value of one more migrator publisher: $26.90 a month (value-per-publisher.md, row 14).
Hypothesis 2 (paid, move too hard, never publish): about 50 a week (our model, value-per-publisher.md rows 9-10).
Value: $118 a month, one migrator plan kept (case table 1).
"""
from math import ceil

H1 = dict(group=360, value=26.90)
H2 = dict(group=50, value=118.0)
SIGNUPS = 1500

EXPERIMENTS = [
    # (hypothesis, tier, name, guess out of 100)
    ("H1", "low", "Show the 2,500 limit up front", 1),
    ("H1", "low", "Import the first 2,500, hold only the rest", 4),
    ("H1", "low", "Refund the first month if the first send never goes out", 1),
    ("H1", "medium", "Whole list in, send to 2,500 now, pay to reach the rest", 5),
    ("H1", "medium", "Card on file unlocks the full move, charged at trial end", 6),
    ("H1", "medium", "First full send free, no card", 7),
    ("H1", "big", "A migrator trial unlocked by proof of ownership", 10),
    ("H1", "big", "See your newsletter on beehiiv before you pay", 8),
    ("H1", "big", "Pay from what you earn, for paid newsletters", 6),
    ("H2", "low", "A person reaches out on day 5 to payers with no send", 10),
    ("H2", "low", "The move in the right order, with a check after each risky step", 5),
    ("H2", "low", "Send the move to your computer", 2),
    ("H2", "medium", "A live move tracker that confirms each step", 10),
    ("H2", "medium", "One-click Stripe move", 6),
    ("H2", "medium", "A specialist moves it with you on a call", 15),
    ("H2", "big", "AI moves you over", 20),
    ("H2", "big", "A move you can undo for 30 days", 15),
    ("H2", "big", "Moved in 14 days or your money back", 20),
]


def size(h, guess):
    p = H1 if h == "H1" else H2
    people = p["group"] * guess / 100
    return people, people * p["value"], 100 * people / SIGNUPS


def n_per_arm(p1, p2):
    """Two-sided 5% test, 80% power, normal approximation."""
    z = 1.96 + 0.8416
    return ceil(z * z * (p1 * (1 - p1) + p2 * (1 - p2)) / (p2 - p1) ** 2)


if __name__ == "__main__":
    for h, tier, name, g in EXPERIMENTS:
        people, money, pts = size(h, g)
        print(f"{h} {tier:6s} {g:3d} in 100  {people:5.1f} people  ${money:7,.0f}/mo  +{pts:.1f} pts  {name}")
    for h, p in (("H1", H1), ("H2", H2)):
        tenth = p["group"] / 10
        print(f"{h}: each 1 in 10 of the group = {tenth:.0f} people, ${tenth * p['value']:,.0f}/mo, +{100 * tenth / SIGNUPS:.1f} pts")
    print("Break-even: one lost migrator plan ($118) = %.1f extra publishers ($26.90)" % (118 / 26.90))
    print("n per arm, 46% -> 51%:", n_per_arm(0.46, 0.51))
    print("n per arm, 50% -> 60%:", n_per_arm(0.50, 0.60))
    print("n per arm, 40% -> 45%:", n_per_arm(0.40, 0.45))
    print("Table 3 check: paid non-publishers 150 = 45 test-only + 105 never sent; never sent share %.0f%%" % (100 * 105 / 150))
    print("Cap check: at least %d migrator publishers send to 4,800+, only 250 pay, so at least %d send above 2,500 unpaid" % (ceil(690 / 2), ceil(690 / 2) - 250))
