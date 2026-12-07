# Opportunity 1: fix the whole podcast import flow

This is hypothesis 1 and opportunity 1 on the Miro board, frame "4. Hypotheses and the three experiments" ([board](https://miro.com/app/board/uXjVEI1dZWQ=/)). Written 4 December 2026, renumbered and merged on 5 December 2026. The flow, metrics, experiment design, scope and risks live in one place, the PRD: [podcast-import-flow.html](podcast-import-flow.html) ([live page](https://claude.ai/artifact/Md8V7iVGeshEjfXhqhH4xY), "Podcast import, without the fear and friction"). This page holds the why and the sizing.

## The claim

1. Hypothesis 1: moving to beehiiv is too hard, whether the migrator paid or not.
2. Our estimate from the case points to it: about 50 migrators a week pay and still never publish (case table 1, plus our [value per publisher](../value-per-publisher.md) table). The 50 are evidence only. They have no opportunity of their own.
3. One hard step is moving a podcast: import, redirect, then the first new episode.
4. Eugene, 4 December 2026: "We are not fixing the redirect. We are fixing the import itself, the whole flow."
5. Opportunity 1 is worth about $500 a month from each week's signups and 1.2 points of migrator publishing. Confidence on the board: medium to high.

## Why podcasts matter to beehiiv

- **New and already sizeable.** Podcasts launched on 2 April 2026, "included on every plan" ([release](https://product.beehiiv.com/p/podcasts)). The case puts them at 9% of signups, 900 a week (table 2).
- **beehiiv says it is moving beyond the newsletter.** The launch note: "When we first launched beehiiv, everything revolved around one thing: your newsletter. Today, that changes." ([release](https://product.beehiiv.com/p/podcasts))
- **It keeps investing.** Spotify Open Access (25 June 2026), an automation when a new episode goes live (30 July, [release](https://product.beehiiv.com/p/upgrade-your-podcast)), podcast ads with dynamic ad insertion across the back catalogue (27 October, [release](https://product.beehiiv.com/p/podcasts-that-pay)), and video podcasts teased (6 November, [release](https://product.beehiiv.com/p/product-roundup-week-of-november-2-2026)).
- **The CEO bets on creators who do several things.** Tyler Denk: "The most successful creators today are not just newsletter writers, or YouTubers, or podcasters." ([Forever summer](https://mail.bigdeskenergy.com/p/forever-summer))
- **It earns on top of the plan.** On Lite and Pro, beehiiv charges $1.25 per 1,000 downloads above the plan's allowance ([download billing](https://beehiivhelp.zendesk.com/hc/en-us/articles/44993555085719-Understanding-usage-based-billing-for-podcast-downloads)). On programmatic podcast ads the creator keeps 50 to 60%, and the rest goes to beehiiv and its ad partners ([podcast ads](https://beehiivhelp.zendesk.com/hc/en-us/articles/44481899429783)).

Why it matters: a mover who brings a show is a multi-product customer from day one, in an area beehiiv is building. Confidence: high on the facts. Weekly podcast growth after launch is not public.

## Why the move blocks publishing

- A podcast moves in three steps: import, redirect, publish (beehiiv's [import article](https://beehiivhelp.zendesk.com/hc/en-us/articles/39460221594647-Importing-your-podcast-to-beehiiv)).
- The redirect is the only step done outside beehiiv. The mover sets it on the old host's website.
- In beehiiv today, "New episode" and Distribution stay locked until beehiiv detects the redirect. The wizard still ends with "You're all set" (live product, 4 December 2026, [screens](../../archive/raw/product/podcast-import-wizard-20261204/README.md)).
- So a mover stuck at the redirect cannot publish a new episode on beehiiv.
- Imported episodes do not count as published. Only the first new episode does (Eugene, 4 December 2026).
- The import and the redirect work on the trial. Dynamic podcast ads also work on the trial (Eugene checked his trial account on 5 December 2026). After the trial they need Lite or above.

## Why movers get stuck

The redirect is rarely just a setting. On several hosts it sits next to cancelling, downgrading or losing data. Checked 3 and 4 December 2026, [saved host pages](../../archive/raw/product/podcast-redirect-hosts-20261203/README.md).

| Host | What the redirect page says | Can it be undone? |
|---|---|---|
| Buzzsprout | The button is "Redirect RSS Feed and Downgrade to the Buzzsprout Free Plan". Keep the account at least three weeks ([page](https://www.buzzsprout.com/help/9-transfer-away-from-buzzsprout)) | Not documented |
| Acast | "Export any listen and revenue data you want to keep, as you will lose access once the redirect is in place." ([page](https://learn.acast.com/en/articles/5087325-how-to-redirect-your-podcast-cancel-your-subscription-or-delete-your-account)) | Not checked |
| Captivate | The redirect sits inside "Cancel Show", after which the dashboard is gone ([page](https://help.captivate.fm/en/articles/3385348-how-do-i-cancel-a-podcast)) | Not checked |
| RSS.com | Keep paying for 45 to 90 days. No redirects after you cancel ([page](https://help.rss.com/en/support/solutions/articles/44001245023)) | Yes ([page](https://help.rss.com/en/support/solutions/articles/44002122366-how-to-delete-remove-the-redirect-of-my-podcast-)) |
| Spotify for Creators | Up to 7 days. Wait at least a week before deleting the account ([page](https://support.spotify.com/us/creators/article/switching-away-from-spotify-for-creators-with-a-301-redirect/)) | Not documented |
| RedCircle | Wait about 30 days before deleting the show ([page](https://support.redcircle.com/redirecting-your-podcast-away-from-redcircle)) | Not checked |
| Transistor | The redirect stays "permanently and for free, even after you cancel" ([page](https://support.transistor.fm/en/article/how-to-forward-your-transistor-podcast-feed-301-redirect-1r1j8lj/)) | Not checked |
| Podbean | Delete the address in the "Redirect to a New Feed" field ([page](https://help.podbean.com/support/solutions/articles/25000013419-setting-a-301-feed-redirect)) | Yes |

- beehiiv does not import download history: "tracking starts fresh from your import date forward" ([import article](https://beehiivhelp.zendesk.com/hc/en-us/articles/39460221594647-Importing-your-podcast-to-beehiiv)).
- 5 of the 20 hosts in beehiiv's wizard have no redirect link in the help article: ART19, Castos, Omny Studio, Podigee and Podspace.
- On the Free plan, publishing new episodes can stop at 5,000 downloads in a billing period ([download billing](https://beehiivhelp.zendesk.com/hc/en-us/articles/44993555085719-Understanding-usage-based-billing-for-podcast-downloads)). After the redirect, old listeners' downloads count on beehiiv, so a sizeable show can meet a paid wall at its first new episode.

Why it matters: the redirect is the moment a mover risks their stats, listeners and old account, with a different waiting rule on every host. That fits Eugene's lens: people stall on fear of irreversible loss, not on effort. Confidence: medium. The host pages are facts. That this is why movers stall is our reading, not measured.

## Assumptions

1. **Podcast movers are migrators.** Eugene's assumption. Anyone who answers "I have one" in onboarding, for a newsletter or a podcast, is a migrator. The case's row is named "Migrating newsletter from another platform", so the case does not say this.
2. **A podcast migrator is worth the same as a newsletter migrator, $26.90 a month for each extra publisher.** Eugene's assumption: migration is migration. The case's podcast row is lower (3.8% pay, at $112), but it mixes movers with people starting from scratch. The case never crosses its intent table with its product table.
3. **25% of podcast signups bring an existing show.** Eugene's assumption.
4. **80% of those who finish onboarding start the import.** Eugene's assumption.
5. **40% of them get stuck while importing the show.** Eugene's assumption, inside his first range of 20 to 50% (3 December).
6. **Everyone who finishes the import publishes.** Eugene's assumption. It sets today's rate for the experiment, about 60%.
7. **The fix gets half of the stuck through to publishing.** Our assumption.

## The calculation

| # | Step | Sum | Result | Source |
|---|---|---|---|---|
| 1 | Podcast signups a week | | 900 | Case, table 2 |
| 2 | Bring an existing show | 900 × 25% | 225 | Eugene's assumption |
| 3 | Finish onboarding | 225 × 52% | about 117 | Case, table 2, podcast row |
| 4 | Start the import | 117 × 80% | about 94 | Eugene's assumption |
| 5 | Get stuck while importing | 94 × 40% | about 37 | Eugene's assumption |
| 6 | Get through after the fix | 37 ÷ 2 | about 19 | Our assumption |
| 7 | Chance to pay, migrator who publishes | | 29.0% | [Value per publisher](../value-per-publisher.md), row 8 |
| 8 | Chance to pay, migrator who doesn't publish | | 6.2% | Same table, row 7 |
| 9 | Value of one extra publisher | (29.0% − 6.2%) × $118 | about $26.90 a month | $118 from case table 1 |
| 10 | Money | 19 × $26.90 | about $500 a month from each week's signups | Steps 6 and 9 |
| 11 | Publishing points | 19 ÷ 1,500 | plus 1.2 points, 46% to about 47.2% of migrators | Case table 1 |

Each 10 points of the stuck share is worth about 5 publishers and $125 a month.

The chain fits the case. Today 56 of the 94 import starters publish, under the case's 95 podcast publishers a week (table 2). The other 39 are new podcasters, about 6%. Eugene changed the chain on 7 December 2026, and later that day set the stuck share at 40% (from 20%) to size the bigger end of his own range, after the earlier one (225 movers, 56 stuck, 28 won back, $760) gave more mover publishers than the case allows.

## The experiment, in short

Every detail is in the PRD. In one view, as of 5 December 2026:

- **Our call: ship without an experiment.** The pain is clear, the new flow removes steps and takes nothing away, and an experiment holds half of the movers back for 9 to 33 weeks.
- **Primary metric:** share who publish a new episode within 14 days of starting the import. Imports don't count. Today about 60% (Eugene's assumptions: 56 of 94 import starters, since everyone who finishes the import publishes). MDE +5 points, to 65%. That is the smallest lift worth catching. We expect about +20 points (19 more of 94).
- **If beehiiv wants an experiment anyway:** about 13 import starters a day (94 a week, from Eugene's assumptions). Two-sided classic: 33 weeks, 1,470 per group. One-sided classic: 27 weeks, 1,158 per group. Bayesian: 9 weeks, up to 24, checked weekly from week 4. Only new accounts that open the podcast import are in it, and the coin flips before step 1.
- **Ad breaks:** for shows with dynamic ads, beehiiv places the breaks by default within 24 hours of the import. An unticked checkbox lets the creator do it by hand instead. Details in [ad breaks](podcast-ad-breaks-automation.md).
- **Post-MVP:** "Do it for me" (beehiiv sets the redirect, the first step towards a migrate-for-you agent), breaks exactly where they were, and video.

## Where it can be attacked, and the answer

1. **"Are podcast movers migrators?"** Eugene's definition says yes. If the panel rejects it, the money stays, and the 1.2 points become about 0.2 points of all 10,000 signups.
2. **"Does the chain fit the case?"** Yes: 56 movers publish today, under the case's 95 podcast publishers. It needs movers to finish onboarding at the podcast rate, 52%. At the migrators' rate, 80%, 86 movers would publish today. That leaves 9 of the 95 for 675 new podcasters, about 1%, which is not believable.
3. **"Is 19 realistic?"** Only 95 podcasters a week publish today (case table 2). 19 more is about 20% more podcast publishers.
4. **"Is $26.90 right for podcasts?"** It is the newsletter migrator value. In the podcast row only 34 of 900 pay (3.8%), at $112. So it is probably on the high side for podcasts.
5. **"Can you add it to opportunity 2?"** No. A stuck podcast mover may also be among the 360 migrators who start a post and never publish, which opportunity 2 counts.

## Bottom line

Of the case's 900 podcast signups a week, about 225 bring a show (Eugene's assumption), 117 finish onboarding (case, 52%) and 94 start the import (Eugene's assumption, 80%). If 40% of them get stuck (Eugene's assumption) and a fix to the whole import flow gets half of those through (our assumption), that is about 19 more publishers, about $500 a month from each week's signups, and 1.2 points of migrator publishing. The chain fits the case's 95 podcast publishers. Our call is to ship it without an experiment. If beehiiv wants one, a Bayesian experiment answers in 9 to 24 weeks.
