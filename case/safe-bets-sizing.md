# Sizing the two safe bets: the import cap moment and the podcast redirect

Written 1 December 2026. Eugene picked two safe bets and asked how much each could move the publish rate and revenue. This page sizes both as low, likely and high cases. Every guess is labelled. The arithmetic is in [safe_bets_sizing.py](data/safe_bets_sizing.py), which anyone can rerun and change.

Case inputs come from the [case PDF](Growth_PM_Case_study.pdf), tables 1 and 2. "Per weekly cohort" means the monthly revenue that one week of signups adds once it has converted. The yearly figures assume 52 such cohorts, no churn and stable prices. They are scenarios, not forecasts. Confidence in every result below: low, because the key inputs are guesses.

## Final estimate: one method for both bets

This is the final version, fixed on 1 December 2026. Earlier versions on this page changed because each one used a different method. Version 1 stacked several guesses. Version 2 changed the cap design to a free first send. Version 3 counted only migrators who had already started a post, but counted podcast movers from the start. That mismatch is why the numbers kept moving. This version uses the same four steps for both bets and only changes if beehiiv gives us a real input.

**The method.**

1. Start from everyone in the segment who does not publish and meets the block.
2. Take one guess: the share of them stopped by that block. We use 25% for both bets.
3. Once unblocked, they publish at 66%, the rate at which migrators who start a post publish (690 of 1,050, [case table 1](Growth_PM_Case_study.pdf)).
4. Of those, 29% pay, the paid rate of migrator publishers in our model ([8.4x workbook](data/8x-explained.xlsx)).

Both groups already have an audience, so both use migrator rates.

| Step | Free first send (migrators) | Podcast redirect (movers) |
|---|---:|---:|
| Do not publish today | 810 (1,500 minus 690, case table 1) | 240 (300 movers, 20% publish today) |
| Meet the block | 405 (half are over 2,500: median publisher list 4,800) | 240 (all movers meet the redirect) |
| Stopped by it, the one guess | 101 (25%) | 60 (25%) |
| Publish once unblocked, 66% | 67 | 40 |
| Pay, 29% | 19 | 12 |
| Monthly revenue per weekly cohort | about $2,300 (at $118) | about $1,300 (at $112) |
| Overall publish rate | plus 0.7 points | plus 0.4 points |

The podcast column needs two more labelled guesses that the case does not give: 1 in 3 podcast signups moves a show, and 20% of movers publish today. The case caps the second one, because only 95 podcasters publish a week in total. beehiiv knows both numbers from the onboarding "I have one" answer.

**Together:** 19.0% to about 20.1% overall, and about $3,600 a month per weekly cohort, or about $2.2M a year after 52 weekly cohorts with no churn.

**If the guess is wrong.** Every 10 points of the blocked share is worth about 27 migrator publishers and $900 a month, or about 16 podcast publishers and $500 a month. So at 10% blocked the two bets add about 0.4 points and $1,400 a month. At 50% they add about 2.1 points and $7,100 a month.

**The migrator downside.** The free first send breaks even if 19 of today's 250 paying migrators send once for free and never pay.

## Superseded versions, kept for the record

### Version 3: a chain tied to case numbers

Eugene asked on 1 December 2026 what each number rests on, and said he does not expect big lifts in a core product that beehiiv has already optimized. So this version builds each estimate as a chain. Each step uses a case number where one exists, and the guesses are kept to one per bet. It replaces the earlier ranges further down, which are kept for the record.

**Bet 1: one free first send to the full list, then pay**

| Step | Number | Basis |
|---|---:|---|
| Migrators who started a post and did not publish, a week | 360 | Case table 1: 1,050 started, 690 published |
| Of those, lists over 2,500 subscribers | about 180 | Half. The median migrator publisher sends to 4,800 (case page 3), so at least half of publishers are over the cap. We assume the same for those who stalled. |
| Of those, stopped by the held import rather than something else | about 45 | **Guess: 1 in 4.** Low 1 in 8, high 1 in 2. No case number exists. beehiiv can count held imports directly. |
| Of those, publish once the block is gone | about 30 | 66%, the rate at which migrators who start a post publish (690 of 1,050, case table 1) |
| Of those, upgrade to paid | about 9 | 29%, the paid rate of migrator publishers in our model ([8.4x workbook](data/8x-explained.xlsx)) |
| New monthly revenue per weekly cohort | about $1,000 | 9 times $118 |

Result: about 30 extra publishers a week. That is 0.3 points on the overall rate (19.0% to 19.3%), and migrators go from 46% to 48%. Revenue is about $1,000 a month per weekly cohort, or about $0.6M a year after 52 weekly cohorts, assuming no churn. Low and high: 15 to 59 publishers, $500 to $2,000 a month. The downside: it breaks even if 9 of today's 250 paying migrators send once for free and never pay.

The chain leaves out migrators who quit at the import before starting a post (450 a week), so it errs low.

**Bet 2: the podcast redirect**

A first version of this chain gave only about 11 publishers and $150 a month. Eugene asked why it was so low. It had two mistakes. It started only from podcasters who had already started an episode, but the redirect bites during the move, before any new episode exists. And after the fix it used average podcast rates, but someone moving a show already has an audience and a publishing habit, like a newsletter migrator.

| Step | Number | Basis |
|---|---:|---|
| Podcast signups moving an existing show, a week | about 300 | **Guess: 1 in 3** of 900. Onboarding asks this ("I have one"), so beehiiv knows it. |
| Of those, not publishing today | about 240 | **Guess: they publish at 20% today.** The case caps this: only 95 podcasters publish a week in total, so 300 movers cannot already publish at the newsletter migrators' 46%. |
| Of those, stopped by the redirect | about 80 | **Guess: 1 in 3**, following Eugene's view that it is their main block. Low 1 in 4, high 1 in 2. |
| Of those, publish once it is fixed | about 53 | 66%, the rate at which newsletter migrators who start a post publish (case table 1) |
| Of those, upgrade to paid | about 15 | 29%, the model paid rate of migrator publishers |
| New monthly revenue per weekly cohort | about $1,700 | 15 times $112 |

Result: about 53 extra podcast publishers a week. That is 0.5 points overall, and podcast goes from 10.6% to about 16.4%. Revenue is about $1,700 a month per weekly cohort, or about $1.1M a year after 52 weekly cohorts. Low and high: 20 to 79 publishers, $640 to $2,600 a month. The low case assumes only 1 in 6 podcast signups is a mover. Eugene's floor of 5 more movers in every 100 publishing gives 15, below the low case.

Why it matters: per person affected, podcast movers are worth about as much as newsletter migrators. The lift looks large inside podcast because podcast publishing starts so low, at 95 a week.

**Both together:** about 0.8 points on the overall rate (19.0% to about 19.8%) and about $2,700 a month per weekly cohort, or about $1.7M a year after 52 weekly cohorts.

Why it matters: built from case rates, the safe bets move the share metric by under 1 point, as Eugene expected. Their value is in revenue from creators who already have an audience.

### Versions 1 and 2

### The two bets

1. **One free first send to the full list, for newsletter migrators.** Keep the 2,500 subscriber cap. But once, let a migrator import their whole list and send their first post to everyone for free. The message is plain: "We are giving you this free way to import and publish your first post to your whole audience. After that, you will need to pay." Onboarding already asks list size, so anyone answering 5-25k or more can be offered this on day one ([playing field](playing-field.md), [trial cap check](../knowledge/product/subscriber-limit-on-trial.md)). This is Eugene's design of 1 December 2026. It replaced a first version that only warned about the cap earlier.
2. **The redirect, for podcasters moving an existing show.** Assume the redirect at the old host is their biggest block to a first new episode. Cheap version: detect the old host, deep link to its redirect setting, and check automatically that the redirect works. The help docs confirm that import does not publish future episodes. The first new episode is a separate step after import and redirect ([podcast hosting notes](../knowledge/product/sections/podcasts-podcast-hosting.md)).

## Bet 1: one free first send to the full list

**Facts from the case.** 1,500 migrators sign up a week. 690 publish (46%), so 810 do not. 250 pay, at $118 a month on average.

**Guesses.**

| Input | Low | Likely | High | Basis |
|---|---:|---:|---:|---|
| Share of the 810 non-publishers stopped by a held import | 10% | 20% | 30% | Guess. The median migrator publisher sends to 4,800, so many lists are over the cap. But the case also shows at least 95 migrators sending above the cap without paying, which suggests the cap binds less than we think. |
| Share of those who now send their first post | 50% | 65% | 65% | Guess. The block is gone, so this is higher than for a warning. Some still stall on other steps, such as sending pauses or confidence about moving paid readers. |
| Share of those who pay after the free send | 25% | 30% | 55% | Low is the model gap between migrator publishers and non-publishers (29% against 6%, from [the 8.4x workbook](data/8x-explained.xlsx)). Higher because a second send to the full list requires paying, after a good first experience. |
| Share of today's 250 migrator payers who pay today to release a held import, but would send once for free and never pay | 8% | 4% | 1% | Guess. This is the downside. |

**Results.**

| | Low | Likely | High |
|---|---:|---:|---:|
| Extra publishers a week | 40 | 105 | 158 |
| Migrator publish rate | 46% to 48.7% | 46% to 53.0% | 46% to 56.5% |
| Overall publish rate | plus 0.4 points | plus 1.0 points | plus 1.6 points |
| Extra paying accounts a week, minus lost payers | 10 minus 20 | 32 minus 10 | 87 minus 2 |
| Net new monthly revenue per weekly cohort | minus $1,200 | plus $2,500 | plus $10,000 |
| Yearly run rate after 52 cohorts | minus $0.7M | plus $1.6M | plus $6.2M |

Why it matters: the free first send roughly doubles the likely effect of a warning (105 extra publishers against 57) because it removes the block instead of explaining it. It can still lose money in the low case, if more of today's payers send once and leave than new people pay.

**Risks and guardrails specific to this design.**

- **People who send once and leave.** Guardrail: paid share per migrator signup at day 30 and day 90. Kill it if that falls.
- **Abuse.** A free send to a large imported list invites bought or stale lists. Guardrails: spam complaint rate, bounces, account reviews and paused accounts. Limits to consider: one free send per account, and a maximum list size.
- **Payment moves later.** Today some pay at the import. Now they pay at the second send. A day-30 read may look worse than the day-90 result.
- **Deliverability.** Smart Warming (beehiiv's gradual sending ramp) may slow a very large first send, which would spoil the "good experience".

The first version, which only warned about the cap earlier, sized at 57 extra publishers a week and about $1,800 a month per weekly cohort. Its numbers stay in [the script](data/safe_bets_sizing.py).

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
| Extra podcast publishers a week | 9 | 27 | 47 |
| Podcast publish rate | 10.6% to 11.6% | 10.6% to 13.5% | 10.6% to 15.8% |
| Overall publish rate | plus 0.1 points | plus 0.3 points | plus 0.5 points |
| Extra paying accounts a week | 1 | 5 | 14 |
| New monthly revenue per weekly cohort | plus $100 | plus $600 | plus $1,600 |
| Yearly run rate after 52 cohorts | plus $0.05M | plus $0.4M | plus $1.0M |

**Eugene's floor (1 December 2026).** At least 5 more of every 100 movers finish the import and publish a first new episode. That lifts the low case from about 8 to 9 extra a week, which is 5% of 180 movers. The likely and high cases already sit above the floor, at about 8 and 10 of every 100 movers. So the floor does not change them.

Why it matters: inside podcast the lift is large, about 3 points on 10.6%. For the overall metric it is small, because podcast is 9% of signups.

## Challenge from several viewpoints, and what changed

- **The case's own numbers.** At least 345 migrator publishers sent to 4,800 or more, but only 250 migrators paid. So at least 95 sent above the cap without paying. If the cap binds less than we think, the low case is more likely. Change: kept the low case at only 10% blocked, and it loses money.
- **A ceiling check.** The first high case for the free send gave 182 extra publishers, a migrator rate of 58%. Only 360 migrators a week start a post and do not publish, though the free send can also rescue people who quit at the import before starting a post. Change: high share who send cut from 75% to 65%, giving 158.
- **Podcast scale.** The first high case for bet 2 meant more than 50 extra episodes a week from 900 signups, while only 195 podcasters a week start an episode and do not publish. Change: high share stopped at the redirect cut from 40% to 35%.
- **Eugene asked why bet 1 earns so much.** The first likely case assumed 45% of recovered migrators pay. That is above the 36% paid rate of all migrator publishers (250 of 690), although these are people who held back from paying before. Change: likely cut to 30%, which takes the likely net from about $4,400 to about $2,500 a month per weekly cohort.
- **A revenue skeptic.** Some recovered migrators would have paid after day 90 anyway, so part of the revenue is pulled forward, not new. Not modelled. It lowers the real numbers.
- **A data PM, on method only.** The likely lift for migrators (plus 7 points on 46%) is above what a two-week test can detect (about 5 points). Offering it only to signups who answer 5-25k or more concentrates the effect further, because the size question is asked before anyone is assigned. Podcast, at about 27 extra a week, is too small to A/B test. Ship it, read it before and after, and interview movers.
- **The Tyler lens.** He stresses customer outcomes, audience ownership and no lock-in ([brief](../BRIEF.md), [founder notes](../knowledge/founder/README.md)). Our inference is that a free first send that shows the product working fits those values better than a held import. He would likely call the redirect a fix to ship.

## What the two bets add up to

| | Low | Likely | High |
|---|---:|---:|---:|
| Overall publish rate, from 19.0% | 19.5% | 20.3% | 21.1% |
| Net new monthly revenue per weekly cohort | minus $1,100 | plus $3,100 | plus $11,500 |

Why it matters: together the safe bets most likely add about 1.3 points to the share metric and about $3,100 a month per weekly cohort, most of it from migrators. The big swing still has to carry most of the share metric.

## What would sharpen these numbers

1. The share of migrator signups whose import is held today. beehiiv can count held imports directly.
2. How many podcast signups answer "I have one", and their publish rate.
3. How 95 or more migrators send above the cap without paying.
4. Whether today's migrator payers pay at the held-import screen, and how many of them would leave after one free send.

## Bottom line

One method sizes both bets: the share stopped by the block, 66% of them publishing once unblocked, and 29% of those paying. With 25% blocked, one free first send to a migrator's full list adds about 67 publishers a week, 0.7 points overall, and about $2,300 a month per weekly cohort. The podcast redirect adds about 40 publishers, 0.4 points, and about $1,300 a month. Together they move the overall rate from 19.0% to about 20.1% and add about $3,600 a month per weekly cohort. Each 10 points of the blocked share moves the combined result by about 0.4 points and $1,400 a month, and beehiiv can measure that share directly.
