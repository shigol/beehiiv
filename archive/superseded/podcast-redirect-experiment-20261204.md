# Experiment 1: get podcast movers through the redirect

> **Status, 5 December 2026:** Superseded on 4 and 5 December 2026. Eugene widened the experiment from the redirect to the whole import flow. The host card, the 20 to 50% range, the one-sided A/B test and the questions below are out of date. Current pages: [opportunity 1](../../case/experiments/opportunity-1-podcast-import.md) and [the PRD](../../case/experiments/podcast-import-flow.html) ([live](https://claude.ai/artifact/Md8V7iVGeshEjfXhqhH4xY)). The host facts from this page were moved to the opportunity 1 page.


Rewritten 3 December 2026. The first version described product screens I had not checked. This one uses only what I could verify: beehiiv's help article on importing a podcast ([article](https://beehiivhelp.zendesk.com/hc/en-us/articles/39460221594647-Importing-your-podcast-to-beehiiv), updated 4 November 2026) and the redirect pages of eight old hosts that the article links to ([saved copies](../../archive/raw/product/podcast-redirect-hosts-20261203/README.md)).

**Not verified:** the beehiiv app itself. I'm not signed in, so I can't see what the Podcasts dashboard shows when an import finishes. Anything below about that screen is marked "not verified".

**Update, 4 December 2026.** Eugene's live screenshots show more than the help page: a premium question, and "New episode" and Distribution locked until beehiiv finds the redirect. The new flow is designed in [podcast-import-flow.html](../../case/experiments/podcast-import-flow.html) ([live page](https://claude.ai/artifact/Md8V7iVGeshEjfXhqhH4xY)), with the screens in the [archive](../../archive/raw/product/podcast-import-wizard-20261204/README.md).

## What a podcast mover does today

| Step | Where | What happens | Source |
|---|---|---|---|
| 1. Start the import | beehiiv, Podcasts, "Import podcast" (or the arrow next to Create show, then "Import show") | A wizard asks five questions. The first is which host they're leaving, from a list of 20 (Acast, ART19, Blubrry, Buzzsprout, Captivate, Castos, Libsyn, Megaphone, Omny Studio, Podbean, Podigee, Podomatic, Podspace, RedCircle, RSS.com, Simplecast, SoundCloud, Spotify for Creators, Spreaker, Transistor) or "Other" | beehiiv article |
| 2. Paste the feed | beehiiv | They paste the old RSS feed address, confirm they own the content, and press "Submit for import" | beehiiv article |
| 3. Wait | beehiiv | "Import progress can be monitored from your Podcasts dashboard." What the dashboard says when it ends is not verified | beehiiv article |
| 4. Redirect | The old host, not beehiiv | The article says to confirm the full import first, then set a 301 redirect at the old host. It links redirect steps for 15 hosts | beehiiv article |
| 5. Publish | beehiiv, Podcasts, the show, "New episode" | Import only brings the back catalogue. New episodes are published here from now on | beehiiv article |

Why it matters: step 4 is the only step that happens outside beehiiv, and beehiiv's own article says that without it, listeners on the old feed "won't automatically see new episodes you publish on beehiiv." Confidence: high, from beehiiv's article.

## Why movers stall at the redirect

Eugene's view is that 20 to 50% of podcast movers get stuck here. The host pages suggest why. The redirect is rarely just a setting. On several hosts it sits next to cancelling, downgrading or losing data:

| Host | What the redirect page says | Source |
|---|---|---|
| Buzzsprout | The button is "Redirect RSS Feed and Downgrade to the Buzzsprout Free Plan". Keep the account at least three weeks | [Buzzsprout](https://www.buzzsprout.com/help/9-transfer-away-from-buzzsprout) |
| Acast | "Export any listen and revenue data you want to keep, as you will lose access once the redirect is in place." | [Acast](https://learn.acast.com/en/articles/5087325-how-to-redirect-your-podcast-cancel-your-subscription-or-delete-your-account) |
| Captivate | beehiiv links to "How do I cancel a podcast?". The redirect is inside "Cancel Show", after which the dashboard is no longer accessible | [Captivate](https://help.captivate.fm/en/articles/3385348-how-do-i-cancel-a-podcast) |
| RSS.com | Keep paying for 45 to 90 days. Redirects are not available after you cancel | [RSS.com](https://help.rss.com/en/support/solutions/articles/44001245023) |
| Spotify for Creators | Up to 7 days to complete. Wait at least a week before deleting the account | [Spotify](https://support.spotify.com/us/creators/article/switching-away-from-spotify-for-creators-with-a-301-redirect/) |
| RedCircle | Wait about 30 days before deleting the show | [RedCircle](https://support.redcircle.com/redirecting-your-podcast-away-from-redcircle) |
| Transistor | The redirect stays "permanently and for free, even after you cancel" | [Transistor](https://support.transistor.fm/en/article/how-to-forward-your-transistor-podcast-feed-301-redirect-1r1j8lj/) |

**Can a mover undo the redirect?** (checked 4 December 2026)

| Host | Undo | Source |
|---|---|---|
| Podbean | Yes. Delete the address in the "Redirect to a New Feed" field | [Podbean](https://help.podbean.com/support/solutions/articles/25000013419-setting-a-301-feed-redirect) |
| Spotify for Creators | Not documented. The page only covers adding the redirect, and warns that uploaded videos are not kept after you move | [Spotify](https://support.spotify.com/us/creators/article/switching-away-from-spotify-for-creators-with-a-301-redirect/) |
| Buzzsprout | Not documented. The same button also schedules a downgrade to the free plan | [Buzzsprout](https://www.buzzsprout.com/help/9-transfer-away-from-buzzsprout) |
| RSS.com | Yes, it has a page on removing a redirect | [RSS.com](https://help.rss.com/en/support/solutions/articles/44002122366-how-to-delete-remove-the-redirect-of-my-podcast-) |

Even where a host lets you remove it, apps that already followed the redirect keep the new address. The dependable way back is a second redirect, from beehiiv to the old host, which beehiiv supports ([moving away from beehiiv](https://beehiivhelp.zendesk.com/hc/en-us/articles/42122854137623)). Confidence: medium, from general podcast-app behaviour, not tested.

On top of that, beehiiv does not import download history: "tracking starts fresh from your import date forward" (beehiiv article).

Why it matters: the redirect is the moment a mover risks losing their stats, their listeners and their old account, with a different waiting rule on every host. That fits Eugene's lens that people stall on fear of irreversible loss, not on effort. Confidence: medium. The host pages are facts. That this is why movers stall is our reading, not measured.

Two more gaps in today's help:
- 5 of the 20 hosts in beehiiv's own wizard have no redirect link in the article: ART19, Castos, Omny Studio, Podigee and Podspace.
- The wizard already records the host in step 1, so beehiiv knows which guide each mover needs. The article still shows one list of 15 links to everyone.

## What we change

**Version 1: a host-specific redirect card, plus a check.**
1. When the import finishes, the mover sees one card for the host they picked in the wizard. It says:
   - where the redirect setting is,
   - what they will lose and should export first (their stats, on every host),
   - how long to keep the old account, and whether the redirect survives cancelling.
2. Cards for all 20 wizard hosts. The 5 missing ones get written first.
3. beehiiv already has the old feed address from step 2. It requests that address and sees whether it now redirects to the beehiiv feed. The card then says "redirect is live" or "not yet".
4. Once live, the card says when it's safe to cancel the old host, by that host's rule (for example three weeks on Buzzsprout).

**Version 2: an agent, on a few hosts.** It opens the redirect page at the old host in the mover's own browser, says what to click, and confirms with the same check. Start with hosts where the step is a single field (Transistor, Podbean). It is the first agent for "beehiiv moves you over".

## When

- **In the mover's journey:** when the import finishes. Earlier is unsafe, since the article says to confirm the full import first.
- **In our order:** first of the three experiments. It's the smallest build, and the feed check is reused by the AI move later.

## Hypothesis

If podcast movers get their own host's redirect steps, including what to export and when it's safe to cancel, and are told when the redirect is live, more of them will set the redirect and publish their next episode on beehiiv within 14 days of signup.

The mechanism: without the redirect, an episode published on beehiiv reaches none of the old listeners. So a mover who hasn't redirected keeps publishing on the old host, and never publishes on beehiiv. This is an assumption.

## Metrics

Decided with Eugene, 4 December 2026. They follow [our metric](../../case/metric.md), read for podcast movers.

Final set, agreed with Eugene on 4 December 2026. It matches the live page. X marks numbers only beehiiv has. Each metric counts everyone who starts a podcast import, in the group they were put in, from the day they start the import.

| Role | Metric | How we measure | Today | Goal |
|---|---|---|---|---|
| Primary | Publish within 14 days | Share who publish a new episode within 14 days of starting the import. Imports don't count | About 20%. Assumption | Up. The test can see +5 points |
| Secondary | Import finished | Share whose episodes all reach beehiiv | X% | Up |
| Secondary | Redirect found | Share whose old RSS points to beehiiv within 14 days | X% | Up |
| Secondary | Days to first post | Median days from import start to first new episode | Migrators: 3 days from signup (case) | Fewer |
| Secondary | Support tickets | Tickets about the move per 100 import starters | X per 100 | Fewer |
| Guardrail | Second episode | Share of first-time publishers who publish again within 30 days | X% | No drop |
| Guardrail | Still paying | Share with an active paid plan at day 90 | Podcast signups: 3.8% pay (case) | No drop |

Left out on purpose: episodes lost (the redirect step only comes after the import, so it can't happen), listeners kept (downloads per show are too noisy at this size), still paying at 6 months (too slow), and a drop-off breakdown (a diagnostic, not a metric). The even split between groups is a setup check, not a metric.

If the redirect rate rises and publishing doesn't, the redirect wasn't the block.

## Expected uplift

Revised 4 December 2026. The board's opportunity 2 counts only the about 50 migrators a week who pay and never publish. This experiment is not limited to payers: the import and the redirect both work on the free trial ([migrator journey](../../case/migrator-journey.md), step 8). So it is sized on its own here.

| Step | Number a week | Where it comes from |
|---|---:|---|
| Podcast signups | 900 | Case, table 2 |
| Podcast movers | about 225 | Eugene, 4 December 2026: 25% of podcast signups are imports. Not in the case. beehiiv knows the real number from the onboarding answer "I have one" |
| Publish today | about 45 (20%) | Assumption. The case caps it: only 95 podcasters a week publish at all (table 2), so at most 42% of 225 movers |
| Stuck at the redirect | 45 to 113 | Eugene: 20 to 50% of movers |
| Get through with the fix, half of the stuck | 22 to 56 | Assumption |
| Value | about $600 to $1,500 a month from each week's signups | $26.90 a month for each extra migrator publisher ([value per publisher](../../case/value-per-publisher.md)) |
| Migrator publishing | plus 1.5 to 3.8 points (of 1,500) | 22 to 56 divided by 1,500 |

At the middle of Eugene's range, 35% stuck, it is about 39 more publishers and about $1,060 a month. The money is modest. The point is strategic: a second product per creator, and the first agent.

One limit sits right after the redirect. On the Free plan, publishing new episodes can be blocked at 5,000 downloads in a billing period ([beehiiv help](https://beehiivhelp.zendesk.com/hc/en-us/articles/44993555085719-Understanding-usage-based-billing-for-podcast-downloads)). Once the redirect is live, the old listeners' downloads count on beehiiv. So a mover with a sizeable show may meet a paid wall at their first new episode. Why it matters: some of the gain may need the mover to pay, which ties this experiment to the price question too. Confidence: high that the limit exists, low on how many movers it hits.

## Test design

Decided with Eugene, 4 December 2026: an A/B test on the whole import flow, one-sided, able to catch a 5-point lift in publishing.

- **Who:** everyone who starts a podcast import. Half get the new flow, half today's wizard.
- **Smallest lift we must catch:** 5 points, from about 20% to 25%. The 20% is an assumption: the case says only 95 of 900 podcasters publish a week (table 2), so movers are at most 42%.
- **One-sided:** the test asks only "is the new flow better?". That needs fewer people than asking "better or worse?". We ship only on a win, so "worse" and "no better" lead to the same decision. Harm is watched by the guardrails.
- **Settings:** 5% chance of a false win, 80% chance of catching a real 5-point lift.
- **Sample size:** about 860 movers per group, 1,720 in all.
- **Length:** at about 225 movers a week (Eugene's assumption), about 8 weeks of signups, plus the 14-day window. The answer comes about 10 weeks after launch.
- **Expected effect:** about 12 points (28 more publishers out of 225). So 5 points leaves a wide margin if we are too hopeful.

| Version of the test | People per group | Weeks of signups at 225 a week |
|---|---:|---:|
| One-sided, 5 points (chosen) | 860 | 7.7 |
| Two-sided, 5 points | 1,094 | 9.7 |
| Two-sided, 10 points | 294 | 2.6 |
| 5% relative lift (20% to 21%) | 25,600 | over 4 years, not possible |

Formula for comparing two shares: n per group = (z_α × √(2p̄(1−p̄)) + 0.84 × √(p₁(1−p₁) + p₂(1−p₂)))² ÷ (p₂ − p₁)², with z_α = 1.645 one-sided. p₁ is today's share, p₂ the target, p̄ their average.

If movers turn out far fewer than 225 a week, the test gets longer in proportion. beehiiv knows the real number from the onboarding answer "I have one".

## What happens next, decided before we start

- **The redirect rate rises by 15 points or more, and publishing rises:** ship the card for all hosts. Build version 2, the agent, on two single-field hosts.
- **The redirect rate rises, publishing doesn't:** the redirect wasn't what stopped them. Stop here. Ask 10 movers who redirected but didn't publish what stopped them.
- **The redirect rate doesn't rise:** the card isn't enough. Try the agent on one host, or stop if movers don't want help.
- **Stop at once if:** support tickets rise in the test group.

## Risks

- **Redirecting too early loses episodes.** The card only appears after the import finishes.
- **Hosts change their screens and rules.** The cards need an owner. The live check catches a redirect that wasn't really set.
- **Fewer movers than we guess** makes even the redirect test slow. Then host by host.
- **We may be wrong about fear.** The host pages show the risk exists. They don't show it is why movers stall.

## Questions for Eugene

1. Can you sign in to beehiiv in the built-in browser? Then I can check what the Podcasts dashboard says when an import finishes, and whether it already mentions the redirect.
2. The case's migrator row is "Migrating newsletter from another platform". This page uses its $26.90 value for podcast movers, but a 20% publishing rate, because the podcast row caps it. Is that the right mix?
3. Agent as version 2, after the card? Or both at once?

## Bottom line

Podcast movers do every step inside beehiiv except the redirect, which they set at the old host. On several hosts that step comes with a downgrade (Buzzsprout), a loss of stats (Acast) or a "Cancel Show" button (Captivate), and waiting rules range from 7 days to 90. beehiiv's wizard already knows each mover's host, but the help shows everyone the same 15 links, and 5 of the 20 hosts in the wizard have none. Sized on its own, not as part of the payers in opportunity 2, it is worth about $600 to $1,500 a month from each week's signups and 1.5 to 3.8 points of migrator publishing, on about 225 movers a week (Eugene: 25% of podcast signups are imports) with 20 to 50% stuck. The test is a one-sided A/B on the whole import flow, sized to catch a 5-point lift in publishing: about 860 movers a group, an answer about 10 weeks after launch.
