# How big and how long a test must be at beehiiv

Our own math on the case numbers, 2026-11-25. The findings that matter are in [README.md](README.md). This file holds the tables. The script is [power.py](power.py). Run it with `python3 knowledge/methods/power.py`.

Every row assumes a 50-50 split, 95% confidence and 80% power. "Weeks" means weeks of that group's signups before you stop enrolling. After that, wait 14 days to read publishing, or 90 days to read payment. "Smallest lift" is the smallest relative lift the test can reliably see.

| Who is in the test | Signups a week | Base rate | Weeks for a 10% lift | Weeks for a 5% lift | Smallest lift after 2 weeks | Smallest lift after 4 weeks |
|---|---|---|---|---|---|---|
| All signups, publish | 10,000 | 19.0% | 1.4 | 5.5 | 8.3% | 5.8% |
| All signups, pay within 90 days | 10,000 | 4.5% | 7.0 | 27.5 | 19.1% | 13.4% |
| No experience, publish | 5,300 | 14.0% | 3.8 | 14.9 | 13.9% | 9.7% |
| No experience, pay | 5,300 | 2.0% | 30.4 | 118.9 | 41.8% | 28.8% |
| Migrating, publish | 1,500 | 46.0% | 2.5 | 9.9 | 11.1% | 7.9% |
| Migrating, pay | 1,500 | 16.7% | 10.9 | 42.6 | 23.9% | 16.7% |
| Started a post, publish | 4,570 | 41.6% | 1.0 | 3.9 | 7.0% | 4.9% |
| Sent a test, publish | 3,150 | 52.4% | 0.9 | 3.6 | 6.7% | 4.8% |
| No experience and started a post, publish | 2,302 | 32.1% | 3.0 | 11.7 | 12.2% | 8.6% |

A one-point absolute lift for all signups (19% to 20%) needs 4.9 weeks.

## What a publishing win would add to paid, and how long that takes to see

Take a test that adds 190 publishers a week, a 10% lift. How many more paying users does that bring, and how long would a test need to see it?

| If publishing causes payment at | Extra paying users a week | Relative lift in paid | Weeks of all signups to see it, plus 13 weeks of waiting |
|---|---|---|---|
| The headline gap: 15.6% against 1.85% | 26 | 5.8% | 20 |
| The fairer gap: 15.6% against 3.0% for test-only users | 24 | 5.4% | 24 |
| A third of the headline gap, close to our model in [case/data](../../case/data/README.md) | 9 | 1.9% | 178 |

## Simple limits

- A 4-week test of all signups can only catch a drop in paid conversion bigger than about 13% relative. Smaller harms stay hidden. So paid conversion works as a tripwire for big damage, not as proof of a gain.
- One surface can host about 9 tests a year in a row if each must see a 5% lift (about 55,000 signups plus a 2-week wait each). At a 10% lift it is about 37.
- These numbers ignore the split between trial and Free, holdouts, ramp-up days and weekly cycles. Real tests should run in whole weeks.

## Bottom line

Publishing is easy to test at beehiiv: a 10% lift shows up in about 1.4 weeks of all signups, plus 14 days of waiting. Payment is not. Even if the full 8.4 times gap were causal, a 10% publishing lift adds only about 26 paying users a week, and seeing that takes about 20 weeks. If the real effect is a third of the gap, it takes 178 weeks. So paid conversion can only work as an alarm for big damage, not as proof of a gain.
