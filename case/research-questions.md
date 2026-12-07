# Assumptions to check, and the research questions I would run

Written 7 December 2026. Updated the same day, when Eugene asked to split two different things:

1. **Data assumptions.** Numbers we already use in the case, guessed by Eugene or by us. Each one is checked with one query on data beehiiv already has. We learn whether our sizes are right, not something new about users.
2. **Research questions.** Things we don't know about migrators that would change the strategy, not just a number. Five use data, five use interviews and watching people.

Sources read in full: every line of the [case PDF](Growth_PM_Case_study.pdf), Eugene's [Google Sheet](https://docs.google.com/spreadsheets/d/1O7uj_YCrlu0KzTm7x5SIJ-v-cX7nWGsya0jONHnh-Xo/edit), every frame of the [Miro board](https://miro.com/app/board/uXjVEI1dZWQ=/), [decisions](decisions.md), the [PRD for experiment 1](experiments/podcast-import-flow.html) and [experiment 2](experiments/opportunity-2-experiments.html).

Every migrator item covers newsletter and podcast movers together, as one segment.

## List 1. Data assumptions to check

★ marks the ones that move the most money or decide the order of the work.

| # | Assumption | Whose | What rests on it | How we check it |
|---|---|---|---|---|
| ★ 1 | Publishing causes paying. Publishers pay 4.68 times as often as non-publishers, the same inside every segment | Ours | $26.90 a month per extra migrator publisher, so every dollar size: $500 for experiment 1, $970 for experiment 2 | For migrators who paid within 90 days, which came first: the plan upgrade or the first non-test send? Read lists under 2,500 only, where nobody must pay to send. Then count the pay rates of migrator publishers and non-publishers |
| ★ 2 | 10% of the 360 stalled migrators are stopped by the trial walls | Eugene's | Experiment 2: 36 publishers, $970 a month | Compare publishing within 14 days for imports of 2,000 to 2,500 and of 2,500 to 3,000. They differ only in the wall |
| ★ 3 | 25% of podcast signups bring an existing show | Eugene's | Experiment 1: 225 movers a week | Share of podcast signups who answer "I have one" in onboarding |
| ★ 4 | 80% of movers who finish onboarding start the import | Eugene's | Experiment 1: 94 a week enter it, which sets how long an A/B experiment takes (33 weeks two-sided) | RSS imports started, out of movers who finished onboarding |
| ★ 5 | 40% of import starters get stuck | Eugene's | Experiment 1: 37 stuck, 19 won back, $500 a month | Imports started against redirects detected, within 14 days |
| ★ 6 | Everyone who finishes the import publishes | Eugene's | Experiment 1's 60% baseline | First new episode within 14 days, out of movers whose redirect was detected |
| 7 | Movers finish onboarding at the podcast rate, 52% | Ours | That the chain fits the case's 95 podcast publishers. At the migrators' 80%, new podcasters would publish about 1% | Onboarding completion for podcasters who answer "I have one" |
| 8 | Podcast movers are worth the same $26.90 as newsletter movers | Eugene's | Experiment 1's dollar size | Pay rate and plan price of podcast movers against newsletter movers |
| 9 | Payers keep paying $118 a month | Ours | $26.90 multiplies a gap in paying by $118, as if nobody cancels | Share still paying at day 30, 90 and 180. Split out payers who upgraded within 2 days of a held import |
| 10 | "Audience at first send" in the case counts readers who got the post | Ours | The case shows at least 95 migrators a week sending to 4,800 or more without paying, against a 2,500 cap. Either the cap has a way around it, or the number counts held readers | Delivered emails against list size, for migrators who published without paying |
| 11 | 85% of first posts happen within 14 days of signup | Ours | The 16% headline baseline (19% × 85%) and experiment 2's 39% baseline (46% × 85%) | Days from signup to first non-test post |
| 12 | The MCP "3 times more likely to publish" is caused by the MCP | The case's number, our reading | How strongly we argue experiment 3 | Compare MCP users with non-MCP users of the same segment, list size and onboarding speed |
| 13 | The new flow gets half of the stuck through | Ours | Experiment 1's 19 extra publishers | No query answers it. Only the launch does: before and after, or the experiment |

Assumptions 1 to 6 set both experiments' sizes. They take about a day of queries, before anything is built.

## List 2. Research questions

These are about how migrators decide and move. The answers change what we build next, not only how big it is.

### At a glance

| # | Question | How | What it decides |
|---|---|---|---|
| ★ 1 | What predicts a finished move in the first 48 hours? | Data | Which step to fix after experiments 1 and 2, and the order of onboarding |
| ★ 2 | Is "published within 14 days" the right goal for migrators? | Data | The metric for every migrator experiment |
| 3 | Does the old platform decide whether the move works? | Data | Which move path to build next, and for which platform |
| 4 | How many stalled migrators come back later, and when? | Data | Whether to win back stalled movers with reminders timed to their old plan |
| 5 | Why do podcast signups finish onboarding least (52%)? | Data | Whether the next fix for podcast movers is in onboarding, before the import |
| ★ 6 | What stopped the stalled migrators, in their own words? | Talk and watch | Hypothesis 1 (the move is too hard) against hypothesis 2 (the price comes first) |
| 7 | What makes a creator decide to move, and what are they afraid to lose? | Talk | Which fear the product removes first, and what we promise at signup |
| 8 | How did migrators who published in 3 days order their move? | Talk and watch | Whether the plan puts the first post before the one-way steps |
| 9 | Which steps will a migrator hand to an agent, and which never? | Watch | The scope of experiment 3 |
| 10 | Where exactly do podcast movers freeze at the redirect? | Watch | What goes into version 1 of experiment 1 |

### Data

**1. What predicts a finished move in the first 48 hours?**
- Why: 690 migrators publish a week and 360 start a post and stop. We picked our two opportunities from the case, without seeing which early steps separate the two groups.
- How: for migrator signups of the last six months, list the steps done in the first 48 hours: import finished, domain connected, paid tier set up, redirect detected, first draft. Compare those who published within 14 days with those who didn't.
- What changes: the step with the biggest gap is the next opportunity. If it is the import or the redirect, hypothesis 1 gains weight. If it is the plan upgrade, hypothesis 2 does.

**2. Is "published within 14 days" the right goal for migrators?**
- Why: a migrator may publish a "we've moved" post on day 3 and leave on day 40. Another may finish the move first and publish on day 20. The metric counts the first and misses the second.
- How: for migrators, which predicts paying at day 90 better: a first post within 14 days, or a finished move within 14 days (list imported and, for podcasts, the redirect detected)?
- What changes: if the finished move predicts better, migrator experiments read it as the primary and keep the first post as a secondary.

**3. Does the old platform decide whether the move works?**
- Why: paying readers, domains and podcast redirects move differently from each platform. One average hides a platform where most moves fail.
- How: publishing within 14 days, and the step where people stop, split by the platform they import from. For podcasts, the host is in the RSS address.
- What changes: the platform with many movers and a low rate gets its own move path first.

**4. How many stalled migrators come back later, and when?**
- Why: some migrators may wait on purpose for their old plan to renew or a sponsor deal to end. The case only covers 14 days, so we can't tell a late mover from a lost one.
- How: the share of migrator signups who publish after day 14, day 30 and day 90, and when they come back.
- What changes: if many publish later, part of the 360 isn't stuck at all, and a reminder timed to their return is cheap revenue.

**5. Why do podcast signups finish onboarding least (52%)?**
- Why: newsletter signups finish at 66% and migrators at 80%. By Eugene's chain, 108 of the 225 with a show leave in onboarding, three times the 37 stuck in the import. Experiment 1 never reaches them.
- How: where podcast signups leave onboarding, split by whether they have a show and by how many products they picked. The live onboarding lets people pick several.
- What changes: if movers leave before the import, the next version of experiment 1 starts the import inside onboarding.

### Talk and watch

**6. What stopped the stalled migrators, in their own words?**
- Why: the exit survey's five reasons cover writing, few subscribers, exploring, the editor and branding. None covers moving or price, so the migrator's problem doesn't show in it.
- How: 12 to 15 migrators who signed up 15 to 45 days ago and never published: newsletter and podcast, under and over 2,500, paid and unpaid. Open their account timeline on screen: "Here you imported your list. What happened next?" Include some of the about 50 a week who paid and still didn't publish. They cleared the price wall, so they are the cleanest test of hypothesis 1.
- What changes: a wall they would pay through later backs hypothesis 2. A scary step (paying readers, redirect, domain) backs hypothesis 1 and grows experiment 3.

**7. What makes a creator decide to move, and what are they afraid to lose?**
- Why: we judge pain by the fear of losing something for good. We have not heard from movers which loss they fear most: readers, paying subscribers, search ranking, links or download history.
- How: switch interviews with 10 creators who moved to beehiiv in the last 3 months and 5 who looked and stayed where they were. Walk through the day they decided, what they checked, and what almost stopped them.
- What changes: the fear named most gets removed first, at signup and in the move. If those who stayed name a fear we don't address, that is a new opportunity.

**8. How did migrators who published in 3 days order their move?**
- Why: the median migrator publishes in 3 days. Our journey map says the move happens in one go. Fast movers may publish a "we've moved" post first and leave paying readers and the domain for later.
- How: interview 8 to 10 of them. Rebuild their steps from account events, then ask what they left for later and why.
- What changes: if most publish before the one-way steps, the onboarding and the agent's plan put the first post early.

**9. Which steps will a migrator hand to an agent, and which never?**
- Why: experiment 3 depends on people letting an agent touch steps that can lose money: paying readers, the redirect and the domain. Asking "would you use an agent?" gets polite yeses.
- How: a person plays the agent for 10 movers, through their own AI assistant, and asks approval for each step. Record where people approve, want a preview, or take over.
- What changes: if people take over at the scary steps, the agent does the safe, slow work and the scary steps stay a guided click.

**10. Where exactly do podcast movers freeze at the redirect?**
- Why: experiment 1 ships without an experiment, so watching people before launch is our only check. The block may be the fear of losing listeners, not finding the setting at the old host, or not trusting "Check now".
- How: 6 to 8 podcasters who host elsewhere go through the new flow, then find the redirect setting at their real old host and stop before saving.
- What changes: if they can't find the setting, host guides or "Do it for me" move into version 1.

## Bottom line

List 1 holds 13 assumptions behind our numbers. The top six set both experiments' sizes: that publishing causes paying (the $26.90), Eugene's 10% at the trial walls (the $970), and his four podcast numbers (25%, 80%, 40% and "everyone who finishes publishes", behind the $500 and the 60% baseline). They take about a day of queries. List 2 holds ten research questions about how migrators decide and move. The top three ask what predicts a finished move in the first 48 hours, whether "published within 14 days" is the right goal for migrators, and what stopped the 360 stalled migrators, in their own words.
