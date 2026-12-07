# Decisions so far

The one list of what Eugene has decided for the case, newest first within each topic. If another page disagrees with this list, this list wins and the other page is out of date. Each line says what the decision replaced, so old ideas are not argued again. Replaced pages are kept in [archive/superseded](../archive/superseded/README.md).

Started 5 December 2026, from the repository, the Miro board ([board](https://miro.com/app/board/uXjVEI1dZWQ=/)) and the live PRD. Last checked against every chat on 7 December 2026.

## The metric

| Date | Decision | Replaced | Where |
|---|---|---|---|
| 1 Dec | Primary metric: the share of new publication owners who publish a non-test post within 14 days of signup, read by segment. About 16% today (our estimate from the case: 19% × 85%) | The case's plain "% who publish" | [Metric](metric.md), board frame "1. The metric: our point of view" |
| 1 Dec | Digital products are out of scope. Our assumption, not the case's | | [Metric](metric.md) |
| 3 Dec | Guardrail is the share still paying at day 90, not "paid at some point" | | [Metric](metric.md) |
| 4 Dec | Imported posts and episodes don't count as published. Only the first new one does | An open question on imports | [Opportunity 1](experiments/opportunity-1-podcast-import.md) |
| 7 Dec | Share of new paid revenue (board FAQ). Each week's signups bring about $42,400 a month in new paid revenue, across every segment. Experiment 1 adds about 1.2% of it ($500), experiment 2 about 2.3% ($970). The FAQ says about 3.5% together, an upper bound because the two overlap | $970 against $250, and 0.6% (7 December morning, before the stuck share became 40%) |
| 5 Dec | We size in dollars, not only in points of the metric. On the headline metric (all 10,000 signups) experiment 1 adds about 0.2 points (0.28 before 7 December) and experiment 2 about 0.36. What makes them worth it is the value: one extra migrator publisher is worth about $26.90 a month, about 11 beginners | Sizing in points only | [Value per publisher](value-per-publisher.md), board frame "1. The metric: our point of view" |

## Where to play

| Date | Decision | Replaced | Where |
|---|---|---|---|
| 2 Dec | Focus segment: migrators. One extra migrator publisher is worth about $26.90 a month | Segments ranked without a pick | [Value per publisher](value-per-publisher.md), [segment trade-offs](segment-tradeoffs.md) |
| 4 Dec | Podcast movers count as migrators, and are worth the same $26.90. Eugene's assumptions. Migrators are one segment: newsletter and podcast movers together, and the case's migrator numbers (46%, 360 and others) cover both. The case row is labelled "Migrating newsletter from another platform", so reading podcast movers into it is part of Eugene's assumption (noted 7 December) | "Newsletter is the focus, podcast only on the side" (2 December) | [Opportunity 1](experiments/opportunity-1-podcast-import.md) |
| 2 Dec | Judge pain by fear of losing something for good, not by effort | | [Migrator journey](migrator-journey.md) |
| 5 Dec | How we prioritise: the segment first (by value and strategy), then the problems inside it, then confidence. Experiments 1 and 2 were picked because confidence is higher. Since 7 December experiment 2 is worth more ($970 against $500 a month), but experiment 1 is more certain and puts no revenue at risk. We weigh money and confidence together | No prioritisation written down | Board, segment frame |

## Hypotheses and opportunities

As on the board frame "4. Hypotheses and the three experiments". Full page: [core hypothesis](core-hypothesis.md).

| Date | Decision | Replaced |
|---|---|---|
| 4 Dec | Hypothesis 1: the move is too hard, paid or not. Opportunity 1: fix the whole podcast import flow. About $500 a month from each week's signups, plus 1.2 points of migrator publishing (7 December, Eugene's new chain: 225 bring a show, 117 finish onboarding, 94 start the import, 37 stuck at his 40%, 19 won back). Confidence medium to high | "Opportunity 2: podcast redirect" (4 December morning). The 50 payers who never publish lost their own opportunity and are now evidence only. Earlier sizes: $760 and +1.9 points (5 December), and $250 and +0.6 points (7 December morning, at 20% stuck) |
| 4 Dec | Hypothesis 2: the price comes before they see the move work. Opportunity 2: let migrators move before they pay (5 December wording; it was "open the trial walls by trust" until the spam premise fell). 10% of the 360 (Eugene's assumption), about $970 a month, plus 2.4 points. Confidence low to medium | The 60% and 80% "asked to pay" models, and the $9,500 and $7,600 sizes (3 December) |
| 3 Dec | One sizing method for both: people won back, times $26.90 | Several methods with ranges |

## The three experiments

| Date | Decision | Replaced |
|---|---|---|
| 3 Dec | Eugene's own three. Safe bet: the podcast import flow, with a migrate-for-you agent as the next step. Medium: open the trial walls by trust ([trust for movers](../archive/superseded/trust-for-movers.md)). Big swing: AI moves you over, through the MCP connection (using beehiiv through an AI assistant) ([AI moves you over](ai-moves-you-over.md)) | The 2 December three (redirect help, copy the look, AI agent), the two safe bets (free first send, redirect help), nine bets, and runs A to F with their recommendation |
| 3 Dec | "Copy the look from the old address" is dropped | Medium bet of 2 December |
| 4 Dec | Experiment 1 covers the whole podcast import flow, not just the redirect | The redirect card and check of 3 December |
| 5 Dec | The current three. Safe bet: experiment 1, the whole podcast import flow (opportunity 1). Medium bet: experiment 2, a full reverse trial on Pro (opportunity 2). Big swing: experiment 3, "beehiiv moves you", a proof of concept under hypothesis 1 with no sizing | The 3 December medium (open the walls by trust) and big swing (AI moves you over through the MCP). [Trust for movers](../archive/superseded/trust-for-movers.md) is archived |

## Experiment 1: the podcast import flow

The source of truth is the PRD: [podcast-import-flow.html](experiments/podcast-import-flow.html) ([live page](https://claude.ai/artifact/Md8V7iVGeshEjfXhqhH4xY), "Podcast import, without the fear and friction").

| Date | Decision | Replaced |
|---|---|---|
| 4 Dec | Goals: fewer steps, clear what happens next, the fewest "what's going on?" moments | |
| 4 Dec | Emails are placeholders, out of scope for this version | |
| 4 Dec | Ads already stitched into imported files are part of the episode. We don't design for them | A "turn off dynamic ads first and verify" step |
| 5 Dec | For shows with dynamic ads, beehiiv places the ad breaks by default within 24 hours of the import. An unticked checkbox lets the creator do it by hand (today's sheet, step 2b). A gap of up to 24 hours without ads is accepted | "Ask after the import: let beehiiv do it, or do it myself" (4 December evening) |
| 5 Dec | Our call: ship without an experiment. If beehiiv wants one: MDE +5 points (60% to 65%; baseline changed from 20% on 7 Dec, Eugene's assumptions), about 13 import starters a day, only new accounts. Two-sided 33 weeks, one-sided 27 weeks, Bayesian 9 weeks up to 24 | "A one-sided A/B test, answer in about 10 weeks" (4 December) |
| 5 Dec | The metrics table has a "Kill if" column. Support tickets and ad break timing are pointers, not kill rules | |
| 5 Dec | The board's sizing (19 more publishers out of 94 import starters, since 7 December) means about +20 points among movers, 60% to about 80%. The experiment is designed to catch +5, the smallest lift worth catching. +5 is not the forecast | |
| 5 Dec | Out of scope for the PRD: the entry from onboarding and the empty state, mobile, and emails. Questions for engineering come from the risks table, one per risk, and only where an engineer is needed | |
| 7 Dec | The podcast chain (Eugene, 13:10 UTC): 900 podcast signups a week (case) × 25% bring a show (Eugene's) = 225 × 52% finish onboarding (case) = 117 × 80% start the import (Eugene's) = 94 enter the experiment. 40% get stuck (Eugene's; his first range was 20% to 50%) = 37. Everyone who finishes the move publishes (Eugene's), so 56 publish today: a 60% baseline. Half of the stuck get through (ours) = 19 more, about $500 a month, +1.2 points of migrator publishing. It fits the case's 95 podcast publishers a week. Experiment, if beehiiv wants one: MDE 60% to 65%, two-sided 33 weeks, one-sided 27, Bayesian 9 up to 24. The coin flips when a new account opens the import, before step 1 | The 225, 56 and 28 chain and $760. A 20% baseline (our assumption), then 75%. The 20% stuck share of the same morning: 80% to 85%, two-sided 21 weeks, one-sided 17, Bayesian 7 up to 17, $250, +0.6 points |
| 5 Dec | Drop first if the estimate is too high: search by name, then the dynamic ads check. Post-MVP: "Do it for me" (beehiiv sets the redirect), breaks exactly where they were, video | |

## Experiments 2 and 3

Experiment 2: [opportunity-2-experiments.html](experiments/opportunity-2-experiments.html) ([live page](https://claude.ai/artifact/98hCaEbSVgkdhH4Vi8znxY)). Experiment 3: [experiment-3-beehiiv-moves-you.html](experiments/experiment-3-beehiiv-moves-you.html) ([live page](https://claude.ai/artifact/B22RvFxqPtT3XMtr4UEq24)). Both written on 5 December 2026, at a high level with no screens. The rows below are in order, and the last row for each experiment is current.

| Date | Decision | Replaced |
|---|---|---|
| 5 Dec | The case's own numbers argue against experiment 2: at least 95 migrators a week send to 4,800 or more readers without paying, and payers pay a median of 19 days after the first post. The page and the board say so. The go or no-go query comes first for this reason | |
| 5 Dec | Order: experiment 1 first (more confidence, no revenue risk, ships without an experiment), then experiment 2 after its go or no-go query, with experiment 3 small and in parallel. Shown in the board frame "8. Which experiment first" | |
| 5 Dec | Experiment 2, a full reverse trial on Pro: migrators get the real Pro plan for 14 days with no card, then pay or drop to Free (list kept, posts to 2,500 only). Pro over Lite: it removes all friction so we learn the most, it covers every move (unlimited redirects), and Lite stays as the cheaper plan on day 15. First a go or no-go count of migrators who hit a wall and stopped. A/B on new migrators (newsletter and podcast), 10% for 2 weeks then 50/50, MDE +2.4 points, publishing read at week 11, decision at week 13 (money at day 30), then a 10% holdout confirms money at day 90. The write-up starts with the problem, why the setup is as it is, gains, Lite or Pro, and risks (Eugene's ask) | "Open the cap to proven movers" and "import now, pay later" (same morning). The first rested on our 3 December inference that the cap is anti-spam. Eugene challenged it: Free has the same cap forever with unlimited sends, and paying releases a held import with no check |
| 5 Dec | Experiment 3, "beehiiv moves you": v1 is Substack, free newsletters, posts, readers, look, first post drafted. A 30-person trial run with no build, pass at 18 or more publishing in 14 days. Placeholder sizing 15% of the 360 = 54, about $1,450 a month, +3.6 points, for Eugene to set | The first draft's 20% placeholder |
| 5 Dec | Experiment 3 moves to opportunity 1 (the move is too hard, paid or not), as its big swing. Vision: the move starts in the creator's own AI assistant through the MCP; the agent plans, does each step, and asks only at critical steps. Hypothesis has no number. Lift shown as the case ceiling: up to 510 more publishers a week, up to $13,700 a month | Opportunity 2 label, 54 and $1,450 placeholder |
| 5 Dec | Experiment 3 has no opportunity and no lift number. It is a proof of concept: v1 is two podcast-move steps from experiment 1 where the agent works on the old host (the redirect, pasted and approved; the ad breaks, read from the old host and uploaded). Trial run with 30 podcast movers, a person playing the agent. Ambition only: every migrator who starts finishes and publishes, 46% to 80% | Opportunity 1 label, ceiling of 510 and $13,700, Substack v1 |
| 5 Dec | Experiment 3 is a research proof of concept, not an experiment: no metrics and no experiment design. The page shows the ambition (46% to 80%), what v1 teaches us, and why it is not an A/B yet (about 94 podcast import starters a week, from Eugene's assumptions, too few). A later test could sit behind a "Do it for me" button | Metrics table, trial run with 30 movers |
| 7 Dec | Experiment 2 keeps today's trial setup: 14 days from signup, no card. The only change is that every wall is open (Eugene). "Fake migrators" is a risk after launch only: in the A/B, people answer the migrating question before they know about Pro. Day-15 reminder shows the account's own loss: readers who stop getting posts, and income from paying readers | Pro starting at the first import (which made the trial longer for late importers), and "make paying easy" |
| 7 Dec | The 95 migrators who send past the 2,500 limit without paying are a mismatch in the case, not evidence of how many the wall stops: they published, so no value of the 10% explains them (Eugene). Board sticky now "A mismatch in the case"; the 10% stays only on Eugene's assumption sticky. The 19 days (all users) left the sticky | "The case's own numbers argue against experiment 2" (5 December) and "So my assumption: only 10%" |

## Product facts we rely on

| Date | Fact | Source |
|---|---|---|
| 1 Dec | The trial is the Free plan with some Pro features for 14 days, no card. Its 2,500 cap holds an import over the cap in full until the user pays | [Trial cap check](../knowledge/product/subscriber-limit-on-trial.md) |
| 4 Dec | "New episode" and Distribution stay locked until beehiiv detects the redirect | [Live wizard screens](../archive/raw/product/podcast-import-wizard-20261204/README.md) |
| 5 Dec | Dynamic podcast ads work on the trial. After the trial they need Lite or above | Eugene checked his trial account |
| 5 Dec | The pricing page shows "Try for free" under Lite and Pro, but the help article says a trial account is on the Free plan. beehiiv's automated reviews can pause sending at once on spam or bounce signals | [Saved articles](../archive/raw/product/trust-and-safety-20261205/README.md), [pricing](../archive/raw/product/pricing-20261205/README.md) |
| 5 Dec | On the Free plan, and so on the trial (our inference), new podcast episodes pause above 5,000 downloads a month. After the redirect, the old listeners' downloads count. A show that big is expected to pay, so this is a risk line, not a design change | [Download billing](https://beehiivhelp.zendesk.com/hc/en-us/articles/44993555085719-Understanding-usage-based-billing-for-podcast-downloads) |
| 5 Dec | Experiment 2 sizing stays on the 360 a week who start a post and never publish (10% = 36, +2.4). 360 is the floor: some of the 450 who never start a post may also be helped, but we can't size them. Same 36 read within 14 days (39% to 41.4%) and 90 days (46% to 48.4%). Board "Why" stickies rewritten: the cap is the price meter, not a spam rule. | Open question on a wider 810 pool; spam and ownership-proof stickies |

## How we work

| Date | Rule |
|---|---|
| 24 Nov | The repository is the source of truth. Plain English, short full sentences |
| 27 Nov | Every page ends with a "Bottom line", updated whenever the page changes. Every number links to its source |
| 2 Dec | Eugene presents the Miro board, not the repository. What matters must be on the board |
| 3 Dec | Read every line of the case PDF before experiment work. Every product experience must match the real product |
| 4 Dec | Label every assumption Eugene made as "Eugene's assumption". Prefer visuals over text. Experiment metrics come from the case PDF, the board's metric frames and standard practice. PRD lines describe how things work, not what the mock-up shows |
| 4 Dec | The polished podcast prototype was rejected ("The design looks very bad"). No new prototype design work without Eugene's go |
| 4 and 5 Dec | Call the feed address "the RSS". Say "experiment", not "test", for the A/B part |
| 5 Dec | The repository is shared with the panel. Outdated, wrong or irrelevant pages leave case/ for archive/superseded. Panel-member profiles never go in the repository. Questions for engineers come from the risks, never about what we can check ourselves. No Miro tables on the board |
| 7 Dec | Plain English must stay sharp: no soft, slogan-like lines. A "why" gives a reason tied to the metric or money. A "so" line must follow from the facts before it; a guess never follows from data |

## Bottom line

Eugene has settled the metric (share of new publication owners publishing a non-test post within 14 days, about 16% today), the focus segment (migrators, worth about $26.90 a month per extra publisher), two hypotheses with one opportunity each, and his own three experiments. We keep the case's metric and prioritise by dollar value, because on the headline metric the experiments move only about 0.2 and 0.4 points. Experiment 1 goes first: it is worth less than experiment 2 but carries more confidence and no revenue risk. Experiment 1, the safe bet, is the whole podcast import flow, about $500 a month and 1.2 points of migrator publishing, shipped without an experiment. Experiment 2, the medium bet, is a full reverse trial on Pro, about $970 a month and 2.4 points with lower confidence, run as an A/B with a decision at week 13. Together they are at most about 3.5% of the new paid revenue from a week's signups. Experiment 3, the big swing, is a proof of concept with no sizing: an agent does the podcast redirect, then the ad breaks.
