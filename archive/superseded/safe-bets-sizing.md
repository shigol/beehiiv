# Sizing the two safe bets: one free first send, and the podcast redirect

> **Status, 5 December 2026:** Superseded on 3 December 2026. Eugene replaced the two safe bets with his own three experiments. The free first send was dropped. The podcast sizing here (1 in 3 movers, $112) was replaced by the board's sizing: 225 movers, 25% stuck, $26.90 each, about $760 a month. Current pages: [decisions](../../case/decisions.md), [opportunity 1](../../case/experiments/opportunity-1-podcast-import.md).


Written 1 December 2026. Cleaned on 2 December 2026: earlier versions of this sizing used different methods and gave different numbers. They are removed from this page and remain in the Git history. Only the final method is below.

Eugene picked two safe bets and asked how much each could move the publish rate and revenue. Every guess is labelled. The arithmetic is in [safe_bets_sizing.py](data/safe_bets_sizing.py). The script still prints the earlier versions too; use only its last block, the one that applies the same method to both bets.

Case inputs come from the [case PDF](../../case/Growth_PM_Case_study.pdf), tables 1 and 2. "Per weekly cohort" means the monthly revenue that one week of signups adds once it has converted. The yearly figures assume 52 such cohorts, no churn and stable prices. They are scenarios, not forecasts. Confidence in every result below: low, because the key input is a guess.

## The two bets

1. **One free first send to the full list, for newsletter migrators.** Keep the 2,500 subscriber cap. But once, let a migrator import their whole list and send their first post to everyone for free. The message is plain: "We are giving you this free way to import and publish your first post to your whole audience. After that, you will need to pay." Onboarding already asks list size, so anyone answering 5-25k or more can be offered this on day one ([playing field](../../case/playing-field.md), [trial cap check](../../knowledge/product/subscriber-limit-on-trial.md)). This is Eugene's design of 1 December 2026.
2. **The redirect, for podcasters moving an existing show.** Moving a show to beehiiv has three steps: import the feed, set a redirect at the old host, then publish new episodes on beehiiv. The help center says to confirm the import is complete before setting the redirect ([import guide](https://beehiivhelp.zendesk.com/hc/en-us/articles/39460221594647-Importing-your-podcast-to-beehiiv), [our note](../../knowledge/product/articles/39460221594647-importing-your-podcast-to-beehiiv.md)). Until the redirect is live, listening apps still follow the old feed, so a new episode published on beehiiv does not reach existing listeners. So the redirect blocks the first new episode for a migrating podcaster. Cheap version of the bet: detect the old host, deep link to its redirect setting, and check automatically that the redirect works. Confidence: high for the documented steps, low for how many movers stall here.

## One method for both bets

1. Start from everyone in the segment who does not publish and meets the block.
2. Take one guess: the share of them stopped by that block. We use 25% for both bets.
3. Once unblocked, they publish at 66%, the rate at which migrators who start a post publish (690 of 1,050, [case table 1](../../case/Growth_PM_Case_study.pdf)).
4. Each of them becomes 22.8 points more likely to pay. That is the lift for migrators in our model: publishers pay 29.0%, non-publishers 6.2% ([value per publisher](../../case/value-per-publisher.md)). We use the lift, not the 29%, because about 6% would have paid anyway. Corrected on 2 December 2026, the first version used 29%.

Both groups already have an audience, so both use migrator rates.

| Step | Free first send (migrators) | Podcast redirect (movers) |
|---|---:|---:|
| Do not publish today | 810 (1,500 minus 690, case table 1) | 240 (300 movers, 20% publish today) |
| Meet the block | 405 (half are over 2,500: median publisher list 4,800) | 240 (all movers meet the redirect) |
| Stopped by it, the one guess | 101 (25%) | 60 (25%) |
| Publish once unblocked, 66% | 67 | 40 |
| Extra payers, 22.8 points | 15 | 9 |
| Monthly revenue per weekly cohort | about $1,800 (at $118) | about $1,000 (at $112) |
| Segment publish rate | 46% to about 50.5% | 10.6% to about 15% |
| Overall publish rate | plus 0.7 points | plus 0.4 points |

The podcast column needs two more labelled guesses that the case does not give: 1 in 3 podcast signups moves a show, and 20% of movers publish today. The case caps the second one, because only 95 podcasters publish a week in total. beehiiv knows both numbers from the onboarding "I have one" answer.

**Together:** 19.0% to about 20.1% overall, and about $2,800 a month per weekly cohort, or about $1.8M a year after 52 weekly cohorts with no churn.

**If the guess is wrong.** Every 10 points of the blocked share is worth about 27 migrator publishers and $700 a month, or about 16 podcast publishers and $400 a month. So at 10% blocked the two bets add about 0.4 points and $1,100 a month. At 50% they add about 2.1 points and $5,600 a month.

**The migrator downside.** The free first send breaks even if 15 of today's 250 paying migrators send once for free and never pay.

Why it matters: built from case rates, the safe bets move the share metric by about 1 point. Their value is mostly revenue from creators who already have an audience. The big swing has to carry most of the share metric.

## Risks and guardrails for the free first send

- **People who send once and leave.** Guardrail: paid share per migrator signup at day 30 and day 90. Kill it if that falls.
- **Abuse.** A free send to a large imported list invites bought or stale lists. Guardrails: spam complaint rate, bounces, account reviews and paused accounts. Limits to consider: one free send per account, and a maximum list size.
- **Payment moves later.** Today some pay at the import. Now they pay at the second send. A day-30 read may look worse than the day-90 result.
- **Deliverability.** Smart Warming (beehiiv's gradual sending ramp) may slow a very large first send, which would spoil the good first experience.

## Challenges from several viewpoints

- **The case's own numbers.** At least 345 migrator publishers sent to 4,800 or more, but only 250 migrators paid. So at least 95 sent above the cap without paying. If the cap binds less than we think, the blocked share is nearer 10%, and the free send can lose money.
- **A revenue skeptic.** Some recovered migrators would have paid after day 90 anyway, so part of the revenue is pulled forward, not new. Not modelled. It lowers the real numbers.
- **A data PM, on method only.** The free send lifts migrators by about 4.5 points on 46%. That is just under the 5.1 points a two-week test can detect ([panel notes](../process/pm-panel-playing-field-20261201.md)). Offering it only to signups who answer 5-25k or more concentrates the effect, because the size question is asked before anyone is assigned. The podcast bet, at about 40 extra a week, is too small for a normal A/B test. Ship it, read it before and after, and interview movers.
- **The Tyler lens.** He stresses customer outcomes, audience ownership and no lock-in ([brief](../../BRIEF.md), [founder notes](../../knowledge/founder/README.md)). Our inference is that a free first send that shows the product working fits those values better than a held import. He would likely call the redirect a fix to ship.

## What would sharpen these numbers

1. The share of migrator signups whose import is held today. beehiiv can count held imports directly.
2. How many podcast signups answer "I have one", and their publish rate.
3. How 95 or more migrators send above the cap without paying.
4. Whether today's migrator payers pay at the held-import screen, and how many of them would leave after one free send.

## Bottom line

One method sizes both bets: the share stopped by the block, 66% of them publishing once unblocked, and each becoming 22.8 points more likely to pay. With 25% blocked, one free first send to a migrator's full list adds about 67 publishers a week, 0.7 points overall, and about $1,800 a month per weekly cohort. The podcast redirect, which blocks a migrating podcaster's first new episode from reaching existing listeners, adds about 40 publishers, 0.4 points, and about $1,000 a month. Together they move the overall rate from 19.0% to about 20.1% and add about $2,800 a month per weekly cohort. Each 10 points of the blocked share moves the combined result by about 0.4 points and $1,100 a month, and beehiiv can measure that share directly.
