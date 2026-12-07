# The playing field: segments, their funnels, then levers

> **Superseded, 7 December 2026:** moved out of case/ because it is no longer current. It holds the segment and lever map of 1 and 2 December, from before Eugene picked migrators and his own three experiments. Its question on the 2,500 cap is now framed as a mismatch in the case (7 December). The current plan is in [decisions](../../case/decisions.md).

> **Status, 5 December 2026:** the segment and lever map from 1 and 2 December. Eugene then picked migrators (2 December) and his own three experiments (3 December). The current plan is in [decisions](../../case/decisions.md).

Revised 1 December 2026 after Eugene's challenge. Corrected 2 December 2026: the podcast redirect does block a mover's first new episode.

> **Status, 5 December 2026:** Eugene chose migrators as the focus on 2 December, and on 4 December counted podcast movers as migrators (Eugene's assumption). The line below that said "newsletter is the focus, podcast only on the side" is replaced: experiment 1 is the podcast import flow. Current decisions: [decisions](../../case/decisions.md). The first version chose segments partly by whether a test could read them. That was the wrong order. This version works in three steps:

1. Choose segments by value at stake and strategy.
2. Read each chosen segment's own funnel and find its weakest step.
3. Only then list the levers that fit that weak step.

Testability decides how we learn in each segment, not which segments we play in.

Numbers come from the [case PDF](../../case/Growth_PM_Case_study.pdf), tables 1 and 2, which the case calls "directionally representative". Derived numbers are our arithmetic. The five-lens panel behind this page is in [the panel notes](../process/pm-panel-playing-field-20261201.md). Already settled: [the metric](../../case/metric.md), and digital products out of scope.

## Step 1. Choose segments by value at stake

**How we measure value.** The case does not give paid rates for publishers and non-publishers inside each segment. So we use our model from [the 8.4x workbook](../../case/data/8x-explained.xlsx): one shared multiplier of about 4.7 between publishers and non-publishers inside every segment. Under that model, one extra publisher adds this much monthly revenue on average. "Stuck" means people who started a post but did not publish.

| Segment | Signups a week | Value of one extra publisher | People stuck after starting a post | Monthly value if all stuck people published |
|---|---:|---:|---:|---:|
| Migrators | 1,500 | about $27 | 360 | about $9,700 |
| No experience | 5,300 | about $2.40 | 1,562 | about $3,700 |
| Experienced | 1,400 | about $8.60 | 408 | about $3,500 |
| Business | 500 | about $5.20 | 130 | about $700 |
| Exploring or skipped | 1,300 | about $0.70 | 210 | about $140 |
| Podcast (product view) | 900 | about $11 | 195 | about $2,200 |

The value column is a model and an upper bound. Publishing may cause less payment than this, or none. Confidence: medium. The arithmetic: a segment's paid rate for non-publishers equals its paid accounts divided by non-publishers plus 4.68 times publishers. The value of one extra publisher is the difference in paid rates times the segment's revenue per paying account.

**The choice:**

- **Migrators, first.** The most value at stake, about $9,700 a month per weekly cohort, from only 360 people. One extra migrator publisher is worth about 11 times a beginner on this model. Strategically they are the Substack and Mailchimp switching story Tyler tells, and he called 20 Mailchimp movers himself in February 2026 ([founder views](../../knowledge/founder/VIEWS.md)).
- **Beginners, second.** About $3,700 at stake, and by far the most people: 1,562 stuck a week. They are the segment that moves the share metric. Strategically they fit Tyler's view that "every founder, creator, and media operator should have a newsletter".
- **Experienced writers, third.** About $3,500 at stake, nearly the same as beginners, from a quarter of the people. Each publisher is worth about 3.5 times a beginner.
- **Podcast, through movers.** About $2,200 at stake for all podcast signups. The value per publisher (about $11) is a little higher than for a newsletter (about $9), but newsletter brings 81% of new revenue ([segment trade-offs](../../case/segment-tradeoffs.md)). Podcast stays on the field through creators moving an existing show. Since 4 December 2026 they count as migrators, worth $26.90 each (Eugene's assumptions), and the podcast import flow is experiment 1 ([opportunity 1](../../case/experiments/opportunity-1-podcast-import.md)).
- **Off:** business (about $700) and exploring (about $140).

Why it matters: value and headcount point at different groups. Migrators hold the money. Beginners hold the share metric. Both stay on the field, read separately.

## Step 2. Each segment's own funnel

Each rate is that step's count divided by the previous step's count. The last column, publishers per test sender, is a ratio, not a true step: some people publish without a test. Source: [case PDF](../../case/Growth_PM_Case_study.pdf), table 1 and table 2.

| Segment | Finished onboarding | Started a post, of those onboarded | Sent a test, of those who started | Publishers per test sender | Weakest step |
|---|---:|---:|---:|---:|---|
| Migrators | 80% | 88% | 86% | 77% | The last step, from test to publish |
| No experience | 64% | 68% | 63% | 51% | The last step, then starting a post |
| Experienced | 70% | 77% | 72% | 64% | The last step, then the test |
| Podcast | 52% | 62% | 59% | 56% | Onboarding, the lowest of any group except exploring |

What each funnel says:

- **Migrators** move well through every step until the end. They start and test posts at high rates, then publishers equal only 77% of test senders, their lowest ratio. That is exactly where an import held above the 2,500 cap would bite: the post is ready, the audience is not ([trial cap check](../../knowledge/product/subscriber-limit-on-trial.md)).
- **Beginners** lose ground at every step, and the gap to migrators grows along the funnel: 16 points at onboarding, 20 at starting a post, 23 at the test, 26 at publish. So their problem gets worse the closer they get to sending, not better.
- **Experienced writers** are steady to the start of a post, then lose ground at the test and at publish. They know how to write, so the back half of the flow is the suspect.
- **Podcast** loses half its signups in onboarding, before anyone records or uploads anything. That points to setup, not to content.

## Step 3. Levers that fit each weak step

"Real" means a mechanism we can change that plausibly causes publishing. "Self-selection" means the number mostly shows who chooses the feature.

**Migrators, weak step: from test to publish**

| Lever | Real or self-selection | Note |
|---|---|---|
| The 2,500 subscriber cap during the trial, with the import held in full | Real mechanism | The cap shows only at the last import step. But the case numbers strain it: at least 345 migrator publishers sent to 4,800 or more, while only 250 migrators paid. So at least 95 sent above the cap without converting. Ask Jake first. |
| Sending readiness on the first big send: account review pauses, Smart Warming (beehiiv's gradual sending ramp) | Real | A paused first send looks like "never published". Source: [migration journey](../../knowledge/segments/SUBSTACK-MIGRATION-JOURNEY.md). |
| Confidence that paid readers and billing moved correctly | Real for paid newsletters | Stripe migration and Apple subscribers are the highest-stress steps in the migration journey. |
| A "we've moved" first post | An idea | A post every migrator needs to send anyway. |
| Templates, AI writing | Not a fit | Migrators already have content. |

**Beginners, weak steps: from test to publish, then starting a post**

| Lever | Real or self-selection | Note |
|---|---|---|
| "Too few subscribers to bother" (24% of 1,200 surveyed) | A belief, partly real | Median beginner audience at first send is 12. A web-only post is allowed. |
| An empty email audience blocks an email post | Real mechanism, frequency unknown | Open question: does the owner count as an active subscriber? |
| The product steers to the test | Real, low confidence | The dashboard showed "Send a test post", and the seven-task checklist had no first-post task. One existing account, 30 November ([observation](../../knowledge/product/onboarding/live-account-observation-20261130.md)). |
| "Don't know what to write" (31%) | A real stated pain, mechanism unclear | Fits the step of starting a post. The survey is not split by segment. |
| Templates (1.6 times) and AI writing (1.3 times) | Mostly self-selection | Both already ship. Use them as a default or invitation to test, not as proof. |
| Lifecycle email inside the 14 days | Real as a channel | Median beginner first post is day 9, so help has to land on days 1 to 10. |
| Mobile to desktop (57% of signups on mobile, 84% of first posts from desktop) | Unproven | The totals fit zero device switchers. The mobile editor shipped on 19 October 2026 ([releases](../../knowledge/releases/README.md)). |

**Experienced writers, weak steps: the test and the publish**

| Lever | Real or self-selection | Note |
|---|---|---|
| Sending readiness at Review | Real | Same blockers as migrators, smaller lists (median 250). |
| "Editor or design felt complex" (14%) | Real stated pain | More likely here than for beginners, who stall earlier. Not split by segment. |
| Website and branding setup competing with sending (12%) | Partly real | The website may be their real goal. |
| The MCP connection, beehiiv through an AI assistant (3 times) | Mostly self-selection | Power users connect. It fits this group best, and it already ships to free users. |

**Podcast, weak step: onboarding**

| Lever | Real or self-selection | Note |
|---|---|---|
| Show setup before the first episode | Likely real | Half of podcast signups never finish onboarding. |
| Moving an existing show: feed import, then a redirect at the old host | Real block | Until the redirect at the old host is live, listening apps follow the old feed, so a first new episode on beehiiv does not reach existing listeners. The help center says to finish the import before setting the redirect ([import guide](../../knowledge/product/articles/39460221594647-importing-your-podcast-to-beehiiv.md)). An earlier version of this page said the redirect does not block publishing. That was wrong. How many movers stall here is unknown. |

How we learn about podcast: with 900 signups a week, small changes cannot be read in a normal test. Use bigger changes and qualitative reads, such as interviews with podcasters who stalled in onboarding and session recordings.

## The case flattens a multi-choice question

Onboarding on 1 December 2026 asks "What are you building?" and says "Pick everything that fits". It lists Newsletter, Podcast, Community and Digital products. Each has three answers: "I have one", "I want to start" and "Not for me" ([screenshot and transcript](../raw/product/onboarding-what-are-you-building-20261201/README.md)). Confidence: high for what the screen shows.

- **The case gives each user one product and one intent.** Table 2 says the split is by "what they told us they want to create first". The live screen lets one person answer for all four products. So the case is a simplification, and some users are really several things at once. Why it matters: the newsletter and podcast rows in the case are not clean, separate groups of people.
- **"I have one" on newsletter is the closest match to the case's migrators.** The screen itself does not show the case's other labels: no experience, experienced, business and exploring. They may come from another question we have not seen.
- **Multi-channel creators can be identified at signup.** Someone who answers "I have one" for both newsletter and podcast is an existing creator moving more than one channel. Eugene's hypothesis is that they are the most valuable migrators. The case has no data on them. They also face both migrations at once, including the podcast redirect at the old host. Confidence: low, a hypothesis.
- **Community is on the screen but not in the case.** The case has no row for people who come for community first.
- **Choosing "I have one" opens a size question.** Newsletter asks "Subscriber list size": 1-5k, 5-25k, 25-100k, 100-250k or 250k+. Podcast asks average monthly downloads, from under 1k to 50k+. Digital products asks average monthly revenue, from under $1k to $50k+. Community asks no size ([screenshots](../raw/product/onboarding-what-are-you-building-20261201/README.md)). Confidence: high for what the screens show.
- **So beehiiv knows a migrator's size on day one.** Anyone who picks 5-25k or larger will certainly hit the 2,500 Free cap on import. beehiiv could warn them, or route them, before they upload anything. Why it matters: the cap collision we found is predictable at signup, not only at the last import step.
- **The smallest newsletter bucket hides the cap.** 1-5k runs from 1,000 to 5,000 and straddles 2,500. The median migrator at first send has 4,800 subscribers, which sits inside this bucket. So for the most common migrator, onboarding cannot tell who will hit the cap.
- **There is no newsletter bucket under 1,000.** A creator with 200 subscribers and one with 4,999 give the same answer. Why it matters: tiny existing lists, who are close to beginners, cannot be told apart from near-cap migrators.

## Wins beyond the obvious

1. **The cap contradiction above.** The case's own numbers do not fit the cap story. Some migrators may start directly on a paid plan.
2. **The trial lasts 14 days, and so does the publishing window.** 85% of first posts happen by day 14. The cliff may be the trial ending, which would make part of this a pricing question.
3. **The case data may predate the 19 October 2026 releases** that moved the Send test button and added the mobile editor.
4. **One third of paid accounts never published** (150 of 447). Pushing everyone to publish must not slow them down.
5. **Count a first post only if it reaches at least one reader who is not the owner.** This blocks web-only posts to nobody from inflating the metric.

## Questions that change the field

1. How do 345 or more migrators send to over 4,800 subscribers when only 250 migrators pay?
2. What period does the case data cover, before or after 19 October 2026?
3. Does the owner count as an active subscriber for a first email post?
4. Is the drop after day 14 tied to the trial ending?
5. Why do half of podcast signups stop in onboarding?
6. How did the case assign one product and one intent to each user when onboarding lets them pick several? How many say "I have one" to both newsletter and podcast, and how do they convert?

## Bottom line

Segments are chosen by value at stake. Migrators hold about $9,700 a month per weekly cohort, against about $3,700 for beginners and $3,500 for experienced writers. Migrators are the focus, and since 4 December podcast movers count as migrators. Their first new episode is blocked until the redirect at the old host is live, which makes the podcast import flow experiment 1. Each segment's own funnel points to a different weak step: migrators stall only at the final publish, beginners lose more ground at every step toward sending, experienced writers slip at the test and publish, and podcast loses half its signups in onboarding. The MCP, template and AI multipliers are mostly self-selection. The case numbers show at least 95 migrators sending above the 2,500 cap without paying, which must be explained before the cap leads. The live onboarding lets users pick several products and asks list size, so the case's one-product split is a simplification, anyone answering 5-25k or more will certainly hit the cap, and the 1-5k bucket hides who will.
