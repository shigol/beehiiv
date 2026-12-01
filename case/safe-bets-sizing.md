# Sizing the two safe bets: the import cap moment and the podcast redirect

Written 1 December 2026. Eugene picked two safe bets and asked how much each could move the publish rate and revenue. This page sizes both as low, likely and high cases. Every guess is labelled. The arithmetic is in [safe_bets_sizing.py](data/safe_bets_sizing.py), which anyone can rerun and change.

Case inputs come from the [case PDF](Growth_PM_Case_study.pdf), tables 1 and 2. "Per weekly cohort" means the monthly revenue that one week of signups adds once it has converted. The yearly figures assume 52 such cohorts, no churn and stable prices. They are scenarios, not forecasts. Confidence in every result below: low, because the key inputs are guesses.

## The two bets

1. **The import cap moment, for newsletter migrators.** Keep the 2,500 subscriber cap, because it likely drives payment. Show it at the onboarding size question instead of at the last import step, and make the plan choice clear. Onboarding already asks list size, so anyone answering 5-25k or more is known to collide with the cap on day one ([playing field](playing-field.md), [trial cap check](../knowledge/product/subscriber-limit-on-trial.md)).
2. **The redirect, for podcasters moving an existing show.** Assume the redirect at the old host is their biggest block to a first new episode. Cheap version: detect the old host, deep link to its redirect setting, and check automatically that the redirect works. The help docs confirm that import does not publish future episodes. The first new episode is a separate step after import and redirect ([podcast hosting notes](../knowledge/product/sections/podcasts-podcast-hosting.md)).

## Bet 1: the import cap moment

**Facts from the case.** 1,500 migrators sign up a week. 690 publish (46%), so 810 do not. 250 pay, at $118 a month on average.

**Guesses.**

| Input | Low | Likely | High | Basis |
|---|---:|---:|---:|---|
| Share of the 810 non-publishers stopped by a held import | 10% | 20% | 30% | Guess. The median migrator publisher sends to 4,800, so many lists are over the cap. But the case also shows at least 95 migrators sending above the cap without paying, which suggests the cap binds less than we think. |
| Share of those we recover by warning early | 25% | 35% | 45% | Guess. Warning cannot help people who will not pay and will not trim. |
| Share of recovered people who pay | 23% | 40% | 60% | Low is the model gap between migrator publishers and non-publishers (29% against 6%, from [the 8.4x workbook](data/8x-explained.xlsx)). Higher because keeping a list over 2,500 requires paying. |
| Share of today's 250 migrator payers who, warned early, trim to 2,500 and stay free | 6% | 3% | 0% | Guess. This is the downside: today some pay after investing effort in the import. |

**Results.**

| | Low | Likely | High |
|---|---:|---:|---:|
| Extra publishers a week | 20 | 57 | 109 |
| Migrator publish rate | 46% to 47.3% | 46% to 49.8% | 46% to 53.3% |
| Overall publish rate | plus 0.2 points | plus 0.6 points | plus 1.1 points |
| Extra paying accounts a week | 5 | 23 | 66 |
| Net new monthly revenue per weekly cohort | minus $1,200 | plus $1,800 | plus $7,700 |
| Yearly run rate after 52 cohorts | minus $0.8M | plus $1.1M | plus $4.8M |

Why it matters: this is the only bet where the revenue can go negative. The low case loses money because a few current payers trimming their list outweighs a few recovered publishers. That is why the paid share per signup has to be the guardrail, and why this bet should not offer "import what fits" in its first version.

## Bet 2: the podcast redirect

**Facts from the case.** 900 podcast signups a week. 95 publish an episode (10.6%). 34 pay, at $112 a month on average.

**Guesses.**

| Input | Low | Likely | High | Basis |
|---|---:|---:|---:|---|
| Share of podcast signups moving an existing show | 20% | 35% | 50% | Guess. The case does not split podcast by intent. Onboarding offers "I have one" for podcast, so beehiiv knows this number. |
| Share of movers who do not publish | 85% | 80% | 75% | Guess. Among all podcast signups, 89% do not publish. Movers probably do better. |
| Share of non-publishing movers stopped at the redirect | 20% | 30% | 35% | Guess, following Eugene's assumption that it is the biggest block. Podcast onboarding is the weakest step (52%), and that is before import. |
| Share recovered by the cheap fix | 25% | 35% | 40% | Guess. |
| Share of recovered people who pay | 10% | 20% | 30% | Low is the model gap for podcast publishers (13% against 3%). |

**Results.**

| | Low | Likely | High |
|---|---:|---:|---:|
| Extra podcast publishers a week | 8 | 27 | 47 |
| Podcast publish rate | 10.6% to 11.4% | 10.6% to 13.5% | 10.6% to 15.8% |
| Overall publish rate | plus 0.1 points | plus 0.3 points | plus 0.5 points |
| Extra paying accounts a week | 1 | 5 | 14 |
| New monthly revenue per weekly cohort | plus $90 | plus $600 | plus $1,600 |
| Yearly run rate after 52 cohorts | plus $0.05M | plus $0.4M | plus $1.0M |

Why it matters: inside podcast the lift is large, about 3 points on 10.6%. For the overall metric it is small, because podcast is 9% of signups.

## Challenge from several viewpoints, and what changed

- **The case's own numbers.** At least 345 migrator publishers sent to 4,800 or more, but only 250 migrators paid. So at least 95 sent above the cap without paying. If the cap binds less than we think, the low case is more likely. Change: kept the low case at only 10% blocked.
- **A ceiling check.** The first high case for bet 1 gave 122 extra publishers. That is more than the case's own scenario of 76% of migrator post creators publishing, which adds 108. Change: high recovery cut from 50% to 45%, giving 109.
- **Podcast scale.** The first high case for bet 2 meant more than 50 extra episodes a week from 900 signups, while only 195 podcasters a week start an episode and do not publish. Change: high share stopped at the redirect cut from 40% to 35%.
- **A revenue skeptic.** Some recovered migrators would have paid after day 90 anyway, so part of the revenue is pulled forward, not new. Not modelled. It lowers the real numbers.
- **A data PM, on method only.** The likely lift for migrators (plus 3.8 points on 46%) is below what a two-week test can detect (about 5 points). Testing only signups who answer 5-25k or more concentrates the effect, because the size question is asked before anyone is assigned. Podcast, at about 27 extra a week, is too small to A/B test. Ship it, read it before and after, and interview movers.
- **The Tyler lens.** He would likely call both bets fixes to ship, not experiments. That fits "safe bet".

## What the two bets add up to

| | Low | Likely | High |
|---|---:|---:|---:|
| Overall publish rate, from 19.0% | 19.3% | 19.8% | 20.6% |
| Net new monthly revenue per weekly cohort | minus $1,100 | plus $2,400 | plus $9,300 |

Why it matters: together the safe bets most likely add under 1 point to the share metric, but about $2,400 a month per weekly cohort, most of it from migrators. The big swing has to carry the share metric.

## What would sharpen these numbers

1. The share of migrator signups whose import is held today. beehiiv can count held imports directly.
2. How many podcast signups answer "I have one", and their publish rate.
3. How 95 or more migrators send above the cap without paying.
4. Whether today's migrator payers pay at the held-import screen, after investing effort in the import.

## Bottom line

The import cap moment most likely adds about 57 migrator publishers a week, which is 0.6 points on the overall rate and about $1,800 a month per weekly cohort net. Its range runs from a loss of $1,200 to a gain of $7,700, because warning early can also let current payers trim and stay free. The podcast redirect most likely adds about 27 publishers a week: 0.3 points overall, 3 points inside podcast, and about $600 a month per weekly cohort. Together they most likely move the overall rate from 19.0% to about 19.8%. The inputs that decide the result are guesses that beehiiv can measure directly.
