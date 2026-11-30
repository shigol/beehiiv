# How big and how long a test must be at beehiiv

Our own math on the case numbers, 2026-11-25. The findings that matter are in [README.md](README.md). This file holds the tables. The script is [power.py](power.py). Run it with `python3 knowledge/methods/power.py`.

Every row uses a fixed-horizon two-sided two-proportion normal approximation, alpha 0.05, 80% power and 50:50 assignment. Rates and weekly volumes are case assumptions, not verified current traffic. The script rounds some segment baselines. These calculations exclude multiple testing, peeking, clustering, uneven allocation and attrition. Started-post and sent-test rows are hypothetical sizing scenarios, not observed prospective eligibility cohorts. In particular, 1,650/3,150 is the case intersection of ever testing and publishing; the tables do not show whether testing happened before publication. A prospective test must establish eligibility and non-publication before assignment, then re-estimate its baseline rate and weekly eligible volume; do not select on treatment-induced or future behavior. "Weeks" means weeks of that group's signups before you stop enrolling. After that, wait 14 days to read publishing, or 90 days to read payment. "Smallest lift" is the smallest relative lift the test can reliably see.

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
| A different observational comparison: 15.6% against 3.0% for test-only users (not a causal adjustment) | 24 | 5.4% | 24 |
| A third of the headline gap, close to our model in [case/data](../../case/data/README.md) | 9 | 1.9% | 178 |

## Simple limits

- Four weeks of enrollment plus 90 days of maturation gives an approximately 13.4% relative-lift MDE in the script. A decline needs its own calculation. Smaller effects remain uncertain; a non-significant result does not show no harm. An explicit non-inferiority margin and its own sample size are needed for a safety claim.
- Fully serial tests: 5% lift needs 54,552 signups, 5.4552 enrollment weeks plus 2 maturation weeks, allowing floor(52/7.4552) = 6 tests/year. At 10%, 13,888 signups need 1.3888 + 2 weeks, allowing 15. Whole-week enrollment yields 6 and 13 respectively. Enrollment-only throughput is about 9 and 37; it is not fully mature serial throughput.
- These numbers ignore the split between trial and Free, holdouts, ramp-up days and weekly cycles. Real tests should run in whole weeks.

## Bottom line

At the assumed traffic, a 10% publishing lift needs about 1.4 weeks of enrollment plus 14 days of maturation. A 10% paid-conversion lift needs about 7 weeks plus 90 days. If a publishing change produces only the modeled smaller payment gain, enrollment can take about 20 to 178 weeks. The available sample and decision horizon determine what can be learned; non-significance does not prove either no benefit or no harm.
