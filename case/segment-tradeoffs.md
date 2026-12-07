# Where the money is, and what each segment choice costs

> **Status, 5 December 2026:** The two safe bets quoted on this page (the free first send and the podcast redirect, sized on 1 and 2 December) were replaced on 3 December by Eugene's own three experiments. Their numbers are kept below as they were, marked "replaced". Current sizing: opportunity 1, the podcast import flow, about $500 a month and 1.2 points of migrator publishing ([opportunity 1](experiments/opportunity-1-podcast-import.md)). Current decisions: [decisions](decisions.md).

Written 2 December 2026 for Eugene's question: where does the money come from, which segments bring it, which segments are the biggest opportunity, and what are the top three trade-offs between them? It uses everything gathered so far. That covers tables 1 to 3 of the [case PDF](Growth_PM_Case_study.pdf), the [onboarding screens](../archive/raw/product/onboarding-what-are-you-building-20261201/README.md), the [2,500 cap during the trial](../knowledge/product/subscriber-limit-on-trial.md), the [podcast move](../knowledge/segments/SUBSTACK-MIGRATION-JOURNEY.md), the [playing field](../archive/superseded/playing-field.md) and the [safe-bet sizing, replaced](../archive/superseded/safe-bets-sizing.md). It was challenged from the revenue, activation, data, Tyler and skeptical-panel viewpoints used in the [panel notes](../archive/process/pm-panel-playing-field-20261201.md).

"Monthly revenue" below means the new monthly plan revenue that one week of signups brings once it converts within 90 days: paid accounts times average revenue per paying account. The case calls its numbers "directionally representative".

## 1. Where the money comes from

| Segment | Share of signups | Share of paying accounts | Monthly revenue | Share of revenue | Revenue per signup |
|---|---:|---:|---:|---:|---:|
| Migrators | 15% | 56% (250 of 447) | $29,500 | 70% | $19.67 |
| Experienced writers | 14% | 17% (77) | $6,314 | 15% | $4.51 |
| No experience (beginners) | 53% | 24% (106) | $5,194 | 12% | $0.98 |
| Business | 5% | 2% (8) | $1,080 | 3% | $2.16 |
| Exploring or skipped | 13% | 1% (6) | $270 | 1% | $0.21 |
| **Total** | 100% | 447 | $42,358 | 100% | $4.24 |

Source: [case table 1](Growth_PM_Case_study.pdf), our arithmetic.

By product: newsletter brings $34,580 (81%), digital products $4,125 (10%) and podcast $3,808 (9%). Revenue per signup is almost the same for newsletter ($4.43) and podcast ($4.23). Source: [case table 2](Growth_PM_Case_study.pdf).

What this says:

- **Most of the money is migrators.** 15% of signups bring 70% of new revenue. One migrator signup is worth about 20 times one beginner signup ($19.67 against $0.98).
- **They pay more because their lists are bigger.** Prices rise with subscriber count. The median migrator sends their first post to 4,800 subscribers, which is over the 2,500 Free cap ([case page 3](Growth_PM_Case_study.pdf), [pricing check](../knowledge/product/subscriber-limit-on-trial.md)). So the cap is likely one of the things that turns migrators into payers. Confidence: medium. The case's own numbers strain it: at least 95 migrators sent above the cap without paying ([playing field](../archive/superseded/playing-field.md)).
- **Payment does not always follow publishing.** 150 of 447 paying accounts never published ([case table 3](Growth_PM_Case_study.pdf)). In our model, about 50 of the 250 paying migrators never published. Why it matters: some money arrives at the import or plan step, before any post.
- **Podcast is small in money but not cheap per person.** A podcast signup is worth about as much as a newsletter signup. Podcast is small only because it has 900 signups a week.
- **Onboarding already sorts people by money.** The live screen asks "I have one" for each product, and then list size (1-5k up to 250k+), podcast downloads, or digital product revenue ([screens](../archive/raw/product/onboarding-what-are-you-building-20261201/README.md)). So beehiiv knows on day one who is likely to be worth $118 a month.

## 2. The biggest opportunities

We rank segments by value at stake: the money that would follow if the people who started a post but did not publish went on to publish. This uses our model, in which publishers pay about 4.7 times as often as non-publishers inside every segment ([8.4x workbook](data/8x-explained.xlsx)). It is an upper bound, not a forecast. The full derivation is in [value per publisher](value-per-publisher.md).

| Rank | Segment | People who started a post and stopped, a week | Value of one extra publisher | Monthly value at stake | Safe bet sized on 2 December (replaced) |
|---|---|---:|---:|---:|---|
| 1 | Migrators, newsletter and podcast | 360 newsletter, plus podcast movers | about $27 | about $9,700 for newsletter, plus about $2,200 for all of podcast | Free first send: about 67 publishers, $1,800 a month. Podcast redirect: about 40 publishers, $1,000 a month |
| 2 | Experienced writers | 408 | about $8.60 | about $3,500 | None sized yet |
| 3 | Beginners | 1,562 | about $2.40 | about $3,700 | None sized yet |

Sources: [playing field](../archive/superseded/playing-field.md), [safe-bet sizing, replaced](../archive/superseded/safe-bets-sizing.md).

Business and exploring stay off. Together they hold less than $1,000 a month at stake.

The ranking puts migrators first for money, but beginners first for the case's metric. Raising beginners from 32% to 40% of those who start a post adds about 181 publishers a week. The free first send, now replaced, added about 67 ([funnel](funnel.md)).

## How underserved each segment is

Money is one dimension. The other is how badly each segment is served today: of the people who start a post, how many get stuck and never publish ([case table 1](Growth_PM_Case_study.pdf), created a post minus published, divided by created a post). Eugene's addition, 2 December 2026.

| Segment | Get stuck | Value of one extra publisher |
|---|---:|---:|
| Migrators | 34% (360 of 1,050) | about $27 |
| Experienced writers | 54% (408 of 758) | about $8.60 |
| Business | 65% (130 of 200) | about $5.20 |
| Beginners | 68% (1,562 of 2,302) | about $2.40 |
| Exploring | 81% (210 of 260) | about $0.70 |

The two dimensions point opposite ways. Migrators are worth the most but are already the best served. Beginners are the worst served but worth the least. Experienced writers sit in the middle on both: each is worth about 3.5 beginners, and half of them get stuck. Why it matters: this makes experienced writers a stronger candidate than the money ranking alone suggests. Confidence: medium, because "started a post" is only one sign of intent.

## 3. Top three trade-offs between each pair

### Migrators against beginners

1. **Money against the metric.** One extra migrator publisher is worth about $27 a month, and one beginner about $2.40. But beginners have 1,562 stalled posts a week against 360. The same relative lift moves the share metric about four times more with beginners. The case scores the share metric. The panel will also ask about money.
2. **Plumbing against motivation.** Migrators stall on mechanics: the held import, sending pauses on the first big send, moving paid readers, and the podcast redirect. That is engineering work across billing, imports and deliverability. Beginners stall on belief and content: "don't know what to write" (31%) and "too few subscribers" (24%) ([case page 3](Growth_PM_Case_study.pdf)). That is design, lifecycle email and possibly AI. One team cannot do both well in one quarter.
3. **Revenue risk against quality risk.** Migrator levers touch the cap, which likely sells plans. The free first send, now replaced, would have lost money if more than 15 of today's 250 paying migrators sent once and left. Beginner levers carry almost no revenue risk. Their risk is empty wins: web-only posts to nobody, or a first post to 12 subscribers that is never followed by a second.

### Migrators against experienced writers

1. **A big prize that is already working, against more headroom.** Migrators already bring $29,500 a month, and 66% of those who start a post publish. Experienced writers bring $6,314, and only 46% of starters publish ([case table 1](Growth_PM_Case_study.pdf)). There is more room to improve per experienced writer, but less money on each one.
2. **Narrow fixes against shared fixes.** The cap and the redirect help only migrators. Experienced writers stall at the test and at publish, so their fixes sit at Review and send readiness, which every segment uses. A shared fix spreads its benefit, but also its risk.
3. **Taking share from rivals against growing new businesses.** Migrators are switchers from Substack, Mailchimp and podcast hosts, the competitive story Tyler tells ([founder views](../knowledge/founder/VIEWS.md)). Experienced writers start on beehiiv with a median of 250 subscribers, under the cap. So the cap does not push them to pay. Their payment comes later, as their lists grow and they use growth and earning tools. The payback is slower.

### Experienced writers against beginners

1. **The same money from a quarter of the people.** The value at stake is almost equal: about $3,500 against $3,700. Experienced writers reach it through 408 people, beginners through 1,562. Experienced writers are cheaper to reach. Beginners move the share metric more.
2. **Flow against content.** Experienced writers know what to write, so the fix is in the flow: editor complexity (14%), the test step and send readiness. Beginners need help with the content itself. That pulls toward templates and AI drafting, where the case's multipliers (1.6 times and 1.3 times) are mostly self-selection. It also meets Tyler's caution about AI replacing a writer's voice ([brief](../BRIEF.md)).
3. **Repeat value against first value.** An experienced writer's first post is likely to be followed by a second. A beginner's first post to 12 subscribers may not be. If the secondary metric, a second post within 30 days, matters, experienced writers are safer. If only the first post counts, beginners give more.

### Podcast movers against newsletter migrators

Podcast movers are part of the migrator lane, but they compete for the same team.

1. **A bigger lift on a smaller base.** On the 2 December sizing, now replaced, the redirect lifted podcast publishing from 10.6% to about 15% and the free first send lifted newsletter migrators from 46% to about 50%. Today's sizing for the whole podcast import flow is about $500 a month and 1.2 points of migrator publishing ([opportunity 1](experiments/opportunity-1-podcast-import.md)).
2. **Strategy against the core.** Podcast is where beehiiv is expanding. Newsletter holds 81% of revenue, and Tyler calls beehiiv "a newsletter platform first and foremost" ([founder notes](../knowledge/founder/BELIEFS.md)).
3. **Learning differently.** With 900 podcast signups a week, small changes cannot be read in a normal test. Podcast needs bigger changes and interviews. Newsletter migrators can be tested in a few weeks. The onboarding size question also lets us target only those over the cap.

## 4. What the viewpoints said

- **Revenue first:** migrators, because they hold 70% of revenue and the most value per person.
- **Activation:** beginners and experienced writers, because that is where posts are left unfinished and the share metric moves.
- **Data:** migrators and test senders can be read in weeks. Beginners' effect on payment cannot be read in a reasonable time. This shapes method, not choice.
- **Tyler:** migrators, newsletter first, with the podcast move as part of the switching story. No AI that replaces a writer's voice.
- **Skeptical panel:** do not let migrators be the whole headline. They already publish at 46%. Showing that you chose money over the metric on purpose is the signal.

## 5. Where we land

1. **Lead with migrators, newsletter and podcast, as the money lane.** Eugene chose this on 2 December 2026. All three of his experiments live here ([decisions](decisions.md)).
2. **Experienced writers second.** About the same money at stake as beginners, from a quarter of the people, with fixes at Review that help everyone.
3. **Beginners are the place for the share metric.** That is where a bigger swing has to work, because they are 53% of signups.
4. **Multi-channel creators are worth a look.** Someone who answers "I have one" to both newsletter and podcast is visible at signup. Eugene's hypothesis is that they are the most valuable migrators. No case data yet.

## Bottom line

Migrators are 15% of signups and bring 70% of new monthly revenue, $29,500 of $42,358, because their lists are larger and pricing rises with list size. Experienced writers and beginners each hold about $3,500 to $3,700 a month at stake. Experienced writers get there with a quarter of the people, while beginners move the share metric most. The core trade-off is money against the metric: one extra migrator publisher is worth about 11 times a beginner, but beginners have more than four times as many stalled posts. Migrator work is plumbing that touches the plan cap and carries revenue risk. Beginner work is content and motivation and carries a risk of empty first posts. On how underserved each segment is, the order flips: 34% of migrators who start a post get stuck, against 54% of experienced writers and 68% of beginners. Eugene chose migrators as the focus on 2 December 2026.
