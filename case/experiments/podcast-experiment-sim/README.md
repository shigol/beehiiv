# Bayesian stop check for experiment 1

Re-run on 7 December 2026 for the current setup in the [podcast import PRD](../podcast-import-flow.html). The baseline is 60%: 56 of the 94 weekly import starters publish today (Eugene's assumptions). The smallest lift worth catching is +5 points, to 65%. About 94 import starters a week are split half and half. Outcomes count after 14 days. We look weekly from week 4, ship at a 95% chance that the new flow is better, and stop at week 24.

| Case | Ships | Median stop |
|---|---|---|
| The new flow really adds 5 points | 87% of runs | Week 9 |
| The new flow adds nothing | 20% of runs, about 1 in 5 | Week 24 (no answer) |

This matches the PRD's card: "9 weeks, up to 24" and "1 in 5 experiments still say ship". Run: `python3 bayes.py` (1,500 runs for each case).

The earlier run of 5 December used the old setup (20% baseline, 16 import starters a day per group, stop at week 10). Those numbers are replaced.

## Bottom line
With 94 import starters a week and a 60% baseline, the Bayesian setup ships a real +5 point lift 87% of the time, with a median stop at week 9. If the new flow adds nothing, it still ships about 1 time in 5, against 1 in 20 for a classic experiment.
