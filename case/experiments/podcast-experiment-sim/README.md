# Bayesian stop check, 5 December 2026

Re-run of the Bayesian setup in the podcast import PRD: 16 import starters a day per group, 20% base rate, outcomes count after 14 days, weekly looks from week 4, ship at a 95% chance of better.

| Stop at | True +5 points: ships | No real lift: ships anyway | Median stop if it works |
|---|---|---|---|
| Week 10 | 88% | 14%, about 1 in 8 | Week 5 |
| Week 12 | 94% | 17% | Week 5 |

The PRD says "1 in 8" and "stop at week 10", so the option card now says "up to 10", not "up to 12". Run: `python3 bayes.py` (800 runs per cell).

## Bottom line
With a week-10 stop, the Bayesian setup ships a real +5 point lift 88% of the time and a flow with no lift about 1 time in 8. Stopping at week 12 instead raises both numbers a little.
