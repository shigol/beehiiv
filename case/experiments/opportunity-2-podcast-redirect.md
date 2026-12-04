# Opportunity 2: fix the whole podcast import flow

Written 4 December 2026 for the board frame "Why migrators don't finish the move, new copy" ([board](https://miro.com/app/board/uXjVEI1dZWQ=/?moveToWidget=3458764692464107203)). Full experiment: [podcast redirect](podcast-redirect.md).

## The claim

- Hypothesis 2: the move is too hard, whether the migrator paid or not.
- The case shows it: about 50 migrators a week pay and still never publish (case, plus our Excel table).
- One hard step is moving a podcast: import, redirect, then the first new episode.
- Podcasts are new (April 2026), already 9% of signups, and a product beehiiv keeps investing in. See the next section.
- Opportunity 2: fix the whole import flow, not just the redirect, and about $760 a month comes from each week's signups.
- Eugene, 4 December 2026: "We are not fixing the redirect. We are fixing the import itself, the whole flow."

## Why podcasts matter to beehiiv

- **New and already sizeable.** Podcasts launched on 2 April 2026, "included on every plan" ([release](https://product.beehiiv.com/p/podcasts)). The case already puts them at 9% of signups, 900 a week (table 2).
- **beehiiv says it is moving beyond the newsletter.** The launch note: "When we first launched beehiiv, everything revolved around one thing: your newsletter. Today, that changes." ([release](https://product.beehiiv.com/p/podcasts))
- **It keeps investing.** Spotify Open Access for podcasts (25 June 2026), an automation that fires when a new episode goes live (30 July, [release](https://product.beehiiv.com/p/upgrade-your-podcast)), podcast ads with dynamic ad insertion across the back catalogue (27 October, [release](https://product.beehiiv.com/p/podcasts-that-pay)), and video podcasts teased (6 November, [release](https://product.beehiiv.com/p/product-roundup-week-of-november-2-2026)).
- **The CEO bets on creators who do several things.** Tyler Denk: "The most successful creators today are not just newsletter writers, or YouTubers, or podcasters." ([Forever summer](https://mail.bigdeskenergy.com/p/forever-summer))
- **It earns on top of the plan:** on Lite and Pro, beehiiv charges $1.25 per 1,000 downloads above the plan's allowance ([download billing](https://beehiivhelp.zendesk.com/hc/en-us/articles/44993555085719-Understanding-usage-based-billing-for-podcast-downloads)), and on programmatic podcast ads the creator keeps 50 to 60%, with the rest going to beehiiv and its ad partners ([podcast ads](https://beehiivhelp.zendesk.com/hc/en-us/articles/44481899429783)).

Why it matters: a mover who brings a show is a multi-product customer from day one, in an area beehiiv is actively building. Confidence: high on the facts. Whether podcasts grew after launch week by week is not public; the case gives one typical week.

## Why the move blocks publishing

- A podcast moves in three steps: import, redirect, publish (beehiiv's [import article](https://beehiivhelp.zendesk.com/hc/en-us/articles/39460221594647-Importing-your-podcast-to-beehiiv)).
- The redirect is the only step done outside beehiiv. The mover sets it on the old host's website.
- In beehiiv today, "New episode" stays locked until beehiiv detects the redirect (live product, 4 December 2026).
- So a mover stuck at the redirect cannot publish a new episode on beehiiv.
- Imported episodes do not count as published. Only the first new episode does.

## Why movers get stuck

- On Buzzsprout, the button is "Redirect RSS Feed and Downgrade to the Buzzsprout Free Plan".
- On Acast, you lose access to your stats once the redirect is in place.
- On Captivate, the redirect sits inside "Cancel Show".
- Hosts say to keep the old account for 7 to 90 days afterwards.
- So the step feels final, and people put it off. This is our reading, not measured.
- Sources: [host pages](../../archive/raw/product/podcast-redirect-hosts-20261203/README.md).

## Two key assumptions

1. **Podcast movers are migrators.** Eugene's assumption. Anyone who answers "I have one" in onboarding, for a newsletter or a podcast, is a migrator. The case's row is named "Migrating newsletter from another platform", so the case does not say this.
2. **A podcast migrator is worth the same as a newsletter migrator, $26.90 a month for each extra publisher.** Eugene's assumption: migration is migration. The case's podcast row is lower (3.8% pay, at $112), but it mixes movers with people starting from scratch. The case does not say whether the 1,500 migrators behind $26.90 include any podcast-first signups. Table 1 splits the 10,000 signups by intent, and table 2 splits the same 10,000 by what they want to create first, but the case never crosses the two. The row's name, "Migrating newsletter from another platform", suggests newsletters only.

## The calculation, step by step

| # | Step | Sum | Result | Source |
|---|---|---|---|---|
| 1 | Podcast signups a week | | 900 | Case, table 2 |
| 2 | Bring an existing show | 900 × 25% | 225 | 25% is Eugene's assumption |
| 3 | Stuck somewhere in the podcast move | 225 × 25% | about 56 | 25% is Eugene's assumption |
| 4 | Get through after the fix | 56 ÷ 2 | about 28 | Half is our assumption |
| 5 | Chance to pay, migrator who publishes | | 29.0% | Our Excel table |
| 6 | Chance to pay, migrator who doesn't publish | | 6.2% | Our Excel table |
| 7 | Value of one extra publisher | (29.0% − 6.2%) × $118 | about $26.90 a month | $118 migrator plan from the case, table 1 |
| 8 | Money | 28 × $26.90 | about $760 a month from each week's signups | Steps 4 and 7 |
| 9 | Publishing points | 28 ÷ 1,500 | plus 1.9 points, 46% to about 47.9% | 1,500 migrators a week, case table 1 |

Each 10 points of the stuck share is worth about 11 publishers and $300 a month.

## Where it can be attacked, and the answer

1. **"Are podcast movers migrators?"** Eugene's definition: anyone who answers "I have one" for a newsletter or a podcast in onboarding. The case's row is named "Migrating newsletter". If the panel rejects that, the money stays, and the 1.9 points become 0.3 points of all 10,000 signups.
2. **"Is 25% of all 225?"** Yes. The fix covers the whole flow, from the start of the import to the first new episode, so every mover is in scope. A fix aimed only at the redirect would reach fewer: with the case's 52% podcast onboarding rate (470 of 900) as a stand-in, about 117 movers, 29 stuck, about 15 won back and about $390 a month.
3. **"Is 28 more realistic?"** Only 95 podcasters a week publish today (case). 28 more would be about 30% more podcast publishers.
4. **"Is $26.90 right for podcasts?"** It is the newsletter migrator value. In the podcast row only 34 of 900 pay (3.8%), at $112. So it is probably on the high side for podcasts.
5. **"Can you add it to opportunity 1?"** No. A stuck podcast mover may also be among the 360 who start a post and never publish, or the 50 who pay and never publish.

## Bottom line

About 225 podcast movers a week (Eugene's assumption, 25% of the case's 900 podcast signups) must import their show and set a redirect on the old host before beehiiv unlocks "New episode". If 25% get stuck somewhere in that move (Eugene's assumption) and a fix to the whole import flow gets half of them through, that is about 28 more publishers, about $760 a month from each week's signups, and 1.9 points of migrator publishing. A fix aimed only at the redirect would reach fewer movers, worth about $390.
