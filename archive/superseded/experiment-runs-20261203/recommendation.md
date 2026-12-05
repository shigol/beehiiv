# Our three migrator experiments

> **Status, 5 December 2026:** Not used. Eugene found these experiment runs not useful on 3 December 2026 ("Yet again, it was not useful") and set his own three experiments. Kept for history. Current pages: [decisions](../../../case/decisions.md).


Written 3 December 2026. This replaces the earlier recommendation, which was built without a full read of the case. Eugene asked for the work to be redone after reading "every single line" of the [case](../../../case/Growth_PM_Case_study.pdf). Three new separate runs each read the whole case first, listed every case line they used, and designed nine experiments for each hypothesis: [run D](run-d.md), [run E](run-e.md) and [run F](run-f.md). Each took 30 to 40 minutes. This page compares them and picks three. The earlier runs [A](run-a.md), [B](run-b.md) and [C](run-c.md) are kept for history.

The two hypotheses are on the board frame "Migrators, by the case numbers" and in [core hypothesis](../../../case/core-hypothesis.md):
- **Hypothesis 1, the price.** 360 migrators a week start a post and never publish. We think the trial asks them to pay before they see the move work. Confidence: low. Eugene's rate for a full fix: 1 in 10.
- **Hypothesis 2, the hard move.** About 50 migrators a week pay and never publish. We think the move is too hard even after paying. Confidence: high. Eugene's rate for a full fix: 1 in 5.

## What a full read of the case adds

Each of these comes from a case line the earlier runs missed or used weakly. All three new runs found them.

1. **The case itself says people pay without publishing.** The table note says "some convert to paid without ever publishing". Table 3 counts 150 a week across all segments, a third of the 447 paid accounts. Why it matters: hypothesis 2's group exists by the case's own words. Only the migrator share, about 50, is our model. Confidence: high for the 150.
2. **Most of them never sent anything, not even a test.** 105 of the 150 never sent anything (table 3). Why it matters: they stall in the setup and the move, before writing. So the fix is help with the move, not with the first send. Confidence: medium, because table 3 is not split by segment.
3. **Two case lines cut against hypothesis 1.** The median migrator sends to 4,800 readers, so at least 345 of the 690 migrator publishers send to more than the 2,500 trial limit. Only 250 migrators pay, so at least 95 a week send big lists without paying. And the median time from first post to paid is 19 days, so publishers usually pay weeks after they publish, not before. Why it matters: the price wall may stop fewer migrators than the trial rules suggest. Test it cheaply before building big for it. Confidence: medium.
4. **The trial and the publishing window are the same 14 days.** 85% of first posts come in the first 14 days, and the trial lasts 14 days. The median migrator publishes on day 3. Why it matters: help for a stuck migrator has to arrive by about day 5.
5. **The exit survey can't see either hypothesis.** Its five answers add up to 100%, and none is price or moving. "Too few subscribers to bother" (24%) is what a migrator sees when the import is held. Why it matters: adding two answers to the survey is the cheapest way to measure both hypotheses.
6. **Of the case's helper signals, only the MCP fits migrators.** Using the MCP connection (beehiiv through an AI assistant) to finish onboarding goes with 3 times more publishing. Templates go with 1.6 times, and AI writing with 1.3 times. Migrators already have their words, so the AI bet for them is about doing the move, not writing. All three are associations, not proof.

## Where the three runs agree and disagree

| | Run D | Run E | Run F |
|---|---|---|---|
| Safe bet | Your best 2,500 readers now (price) | Your best 2,500 readers now (price) | A person reaches out on day 5 (hard move) |
| Medium | A card unlocks the move, pay on day 14 (price) | Tell me when it's safe to click (hard move) | Whole list in, 2,500 sendable now, pay for the rest (price) |
| Big swing | AI moves you over (hard move) | Pay when it works (price). AI moves you over second | AI moves you over (hard move) |
| Prototype | The safe bet | The safe bet | The medium, which is the 2,500 idea |

- **All three would prototype the same thing:** letting a migrator whose import is over the limit bring 2,500 readers in now, instead of holding the whole list. D and E call it the safe bet, and F calls it the medium.
- **All three keep a day-5 person for stuck payers.** F picks it. D and E run it alongside as research, because 50 a week is too few for a clean test.
- **Two of three pick AI moves you over as the big swing.** The third ranks it second.

## Our pick

The rule behind it: put the cheap test on the doubtful hypothesis, and the build on the hypothesis we are surer of.

- **Safe bet: your best 2,500 readers now** (hypothesis 1). It is cheap, can be undone, and it measures whether the price wall is real.
- **Medium: tell me when it's safe to click** (hypothesis 2). It is from run E, and versions of it appear in runs A, B, C and F. It is also the checking layer the AI move needs.
- **Big swing: AI moves you over** (hypothesis 2). It is built on the medium's checks.
- **Alongside, with no build:** a named person contacts paying migrators with no send by day 5, plus two new exit-survey answers. Neither is one of the three, but both start on day one.

"Pay when it works" (run E's big swing) waits until the safe bet shows the price wall is real.

## How every number is sized

One rule for the three:
- Eugene's rate is the full fix: 1 in 10 of the 360, or 1 in 5 of the 50.
- The big swing gets the full rate. The safe bet and the medium each fix part of the problem, so they get half.
- Value: one more migrator publisher is worth $26.90 a month ([value per publisher](../../../case/value-per-publisher.md), row 14). One paying migrator kept is worth $118 a month (case table 1).
- Points are extra publishers out of the 1,500 migrators who sign up a week. Money is a month, for one weekly cohort.
- The 50 may sit inside the 360, so the sizes are never added together.

## The three, in the case's format

### Safe bet: your best 2,500 readers now

- **Hypothesis.** If a migrator whose import is over the 2,500 trial limit can bring their 2,500 most engaged readers in at once, more will publish within 14 days, with no fewer paying by day 90.
- **Insight.** Today an import over the limit is held whole, "including subscribers who would fit" ([trial limit](../../../knowledge/product/subscriber-limit-on-trial.md)). The limit shows only at the last import step. So the median migrator, at 4,800 readers, ends the import with an empty list, and an empty list can't receive a post. beehiiv's own Substack and Mailchimp guides already tell movers to leave unengaged readers out of the first 2 to 4 weeks of sends. The product just doesn't connect the limit with that advice. And the normal order in the case is publish first, pay later, a median of 19 days apart.
- **What we'd change.** At the import's review step, when the file is over the limit: "Bring your 2,500 most engaged readers now. The rest wait for a plan." Rank by the old platform's rating column (Substack's activity rating, Mailchimp's member rating), or newest if there is none. Then go straight to the first post. One email if the rest stay held.
- **Primary metric.** Of migrators whose import goes over the limit, the share who publish a non-test post within 14 days of signup.
- **Guardrails.** Share still paying at day 90 in the same group. Spam reports and paused accounts on first sends.
- **Expected lift.** 1 in 20 of the 360 (half of Eugene's rate, because they can send, but only to part of the list): 18 more publishers a week, about $480 a month, migrators 46% to 47.2%. Each 1 in 10 of the 360 is worth about $970 a month and 2.4 points.
- **Test.** Split at the moment an import goes over the limit, not at signup. Today's hold against best 2,500 now. A third arm, a card that unlocks everything charged on day 14 (run D), shows whether the wall is the price or its timing. About 1,560 in each arm sees a 5-point lift. beehiiv's count of over-limit imports sets the run time.
- **Kill it if** publishing doesn't rise, or day-90 paying falls by more than the gain pays for. One lost plan costs as much as about 4.4 extra publishers ($118 against $26.90).

### Medium: tell me when it's safe to click

- **Hypothesis.** If beehiiv tells a paying migrator exactly when each one-way step on the old platform is safe, more paying migrators will publish within 14 days and keep paying.
- **Insight.** The case says some people pay and never publish, and 105 of 150 never sent anything. For a migrator, every scary step has one shape: a click on the old platform, then a blind wait. Pause Substack billing too late and readers are "charged twice". Redirect the podcast before every episode is in and listeners miss them. The Stripe copy and the domain each take up to 72 hours ([migrator journey](../../../case/migrator-journey.md)). beehiiv already tracks its own side of each step. The writer doesn't know when it's done.
- **What we'd change.** After payment, a move plan built from the onboarding answers (paid readers, podcast, own domain). beehiiv watches its own status for the Stripe copy, the podcast import and the domain records. When each is done, an in-app alert and an email: "Now pause billing on Substack. Here's the page." Afterwards it confirms the next renewal charged once. Eugene's podcast redirect help lives here as one of the alerts.
- **Primary metric.** Of paying migrators, the share who publish a non-test post within 14 days of signup.
- **Guardrails.** Still paying at day 90. Double-charge and refund tickets. Spam reports and paused accounts.
- **Expected lift.** 1 in 10 of the 50 (half of Eugene's rate, because it tells them when but doesn't do the work): 5 more payers publish and stay, about $590 a month, plus 0.3 points.
- **Test.** About 50 qualify a week, too few to see a small lift. Half get the alerts and half don't. About 385 in each half sees a 10-point lift. Read it before and after while it runs.
- **Kill it if** publishing among payers doesn't rise, or double charges don't fall.

### Big swing: AI moves you over

- **Hypothesis.** If an agent does the move and checks each step, and the writer only approves the one-way steps, more paying migrators will publish within 14 days and keep paying.
- **Insight.** Using the MCP connection to finish onboarding goes with 3 times more publishing, the strongest helper signal in the case, though some of it is self-selection. Today the MCP can't import readers, paying readers or a podcast feed ([MCP test](../../../knowledge/product/migration-through-mcp.md)). The hard steps fail on order and timing, and an agent that checks each step before the next is good at exactly that.
- **What we'd change.** Start with paying migrators from Substack. The agent uses beehiiv's own importers, and the medium's checks tell it when each step is done. The Substack side runs in the writer's own browser, because Substack's terms forbid someone else logging in as the writer ([AI moves you over](../../../case/ai-moves-you-over.md)). The writer approves each one-way step: pausing old billing, the podcast redirect, the domain and the first send. The domain and the podcast redirect can be pointed back.
- **Primary metric.** Of paying migrators offered the agent, the share who publish a non-test post within 14 days.
- **Guardrails.** Any double charge or lost paying reader. Still paying at day 90. Spam reports and support tickets.
- **Expected lift.** 1 in 5 of the 50 (Eugene's full rate, because it does the work): 10 more payers publish and stay, about $1,180 a month, plus 0.7 points. If the safe bet proves the price wall is real and the trial opens up for movers, the agent can reach the 360 too. Each 1 in 10 of them adds about $970 a month and 2.4 points.
- **Kill it if** the agent causes any double charge in early use, or it doesn't beat the day-5 person on first sends.

## Prioritisation

| | Safe: best 2,500 now | Medium: safe to click | Big: AI moves you over |
|---|---|---|---|
| Effort | Low to medium. Split one import into two, rank by a column | Medium. The statuses exist. Add alerts and a plan screen | High. An agent, importers in the MCP, browser work |
| Confidence | Medium that it helps those it reaches, low on how many | High that the problem is real, medium that alerts are enough | Medium on feasibility, low on size |
| Lift | About $480 a month, +1.2 points | About $590 a month, +0.3 points | About $1,180 a month, +0.7 points |
| What it teaches | Whether the price wall is real | Where paying movers get stuck | Whether an agent can replace a person |
| Order | First, and the one to design end to end | Second, on a different group, so it can run alongside | Third, built on the medium's checks and the day-5 calls |

**Before any of it:** one data pull and two survey answers. How many migrator imports go over 2,500 a week, and how many of those writers never publish. How many paying migrators have no send by day 5 and by day 14, and how many cancel by day 90. Add "I'd have to pay before I could bring my list" and "Moving my newsletter was too hard" to the exit survey.

**Why this order.** The safe bet is the only test that both lifts the metric and checks the shakiest part of our plan. The medium touches only people who have already paid, so it doesn't compete with the safe bet. The big swing needs the medium's checks, and the day-5 calls write its script.

**What we design end to end: the safe bet.** All three runs pointed at it. It has every state the case asks for. First time: "Your file has 4,812 readers. Your trial holds 2,500." Empty: no rating column, so fall back to newest. Success: "2,500 readers are in. 2,312 are waiting." Error: fewer valid addresses than expected after clean-up. Plus the email touchpoint.

## Changes from Eugene's three of 2 December

- **Big swing:** unchanged, AI moves you over.
- **Medium:** copying the look is replaced. All three runs found it removes an annoyance, not a fear.
- **Safe bet:** podcast redirect help becomes one alert inside the medium. It reaches only movers with a show, a group the case doesn't count.

## Bottom line

Three runs that read every line of the case agree on the change to prototype: let migrators whose import is over the trial limit bring their 2,500 most engaged readers in now, instead of holding the whole list. Our three are that as the safe bet (about $480 a month, +1.2 points), "tell me when it's safe to click" for paying migrators as the medium (about $590, +0.3 points), and AI moves you over as the big swing (about $1,180, +0.7 points). The cheap test goes on the price hypothesis, because the case cuts against it: at least 95 migrators a week send big lists without paying, and payment comes a median 19 days after the first post. The build goes on the hard move, which the case confirms: 150 accounts a week pay without publishing, and 105 of them never sent anything.
