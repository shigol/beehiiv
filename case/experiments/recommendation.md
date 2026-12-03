# Our three migrator experiments, from three separate runs

Written 3 December 2026. Eugene asked three separate runs to design experiments for the two migrator hypotheses, then for one recommendation in the format the [case](../Growth_PM_Case_study.pdf) asks for. The runs are [run A](run-a.md), [run B](run-b.md) and [run C](run-c.md). Each designed 18 experiments without reading the others. Each run took about 7 minutes, not the hour Eugene asked for.

The two hypotheses are on the board frame "Migrators, by the case numbers" and in [core hypothesis](../core-hypothesis.md):
- **Hypothesis 1, the price.** Confidence: low. 360 migrators a week start a post and never publish. We think the trial asks them to pay before they see the move work.
- **Hypothesis 2, the hard move.** Confidence: high. About 50 migrators a week pay and never publish. We think the move is too hard even after paying.

## Where the three runs agree

- **Big swing: all three picked AI moves you over.** Run B adds a 30-day way back. Why it matters: three separate runs landing on Eugene's own big swing is the strongest signal on this page.
- **Medium: all three picked a version of "see the move work before you pay"** for hypothesis 1. Run A moves the payment to the send. Run B unlocks everything with a card on file. Run C lets a clean first send to the most engaged 2,500 readers release the rest of the list. Why it matters: the runs agree on the lever and differ only on what beehiiv asks for in return.
- **All three warn that the case's own numbers weaken hypothesis 1.** At least about 145 migrators a week send to more than 2,500 readers without paying ([core hypothesis](../core-hypothesis.md), section 5). So the price test must be cheap, and it must come with a data pull.
- **A second clue in the case, found on a full re-read.** For all payers, the median time from first post to paying is 19 days (case, other signals). Migrators are 250 of the 447 payers a week. Only 97 non-migrators publish and pay, so at least about 50 migrators who publish and pay did it 19 days or more after their first post. They published first and paid weeks later, which hypothesis 1 says the trial should stop. Why it matters: it is a second, independent hint that the price wall stops fewer migrators than we think. Confidence: medium, because the case gives the median for all segments together.
- **All three found Eugene's safe and medium picks weak in this frame.** Podcast redirect help reaches about 3 of the 50 stuck payers (its value sits with podcast movers, about $1,000 a month, [safe bets sizing](../safe-bets-sizing.md)). Copying the look removes an annoyance, not a fear.
- **All three say hypothesis 2 is too small for a clean A/B test.** About 50 people a week. Its experiments are read before and after, with a small holdout.

## Where they disagree: the safe bet

- Run A: a move guarantee, full refund if the move fails (hypothesis 1).
- Run B: a person calls every paying migrator who hasn't sent by day 3 (hypothesis 2).
- Run C: bring the 2,500 most engaged readers in now, the rest on payment (hypothesis 1).

We pick run B's call. A safe bet should rest on the hypothesis we are surer of, and that is hypothesis 2. It needs no build. It reaches every one of the 50. Each call records where the move broke, which is the interview data we don't have and the script the AI move needs.

## How every number is sized

One rule, taken from run C and anchored on Eugene's own rates:
- The medium bet uses Eugene's rate for its hypothesis: 1 in 10 of the 360, or 1 in 5 of the 50.
- The safe bet uses half that rate. The big swing uses double.
- Value: one more migrator publisher is worth $26.90 a month ([value per publisher](../value-per-publisher.md), row 14). One paying migrator kept is worth $118 a month (case table 1).
- All money is a month, for one weekly cohort. The 50 may sit inside the 360, so the sizes are not added together.

Runs A and B used their own guesses for the person call and the AI move (40% and 50%). We don't use them, so the three numbers follow one rule.

## The three, in the case's format

### Safe bet: a person helps every paying migrator who hasn't sent by day 3

- **Hypothesis.** If a beehiiv person helps paying migrators through the scary steps, more of them will publish within 14 days and keep paying.
- **Insight.** The median migrator sends a first post on day 3 (case), so a payer with no post by then is already late. Every good public move story we found had a person helping. Kit and Ghost move writers for free with a person ([migrator journey](../migrator-journey.md)). beehiiv offers that only on Enterprise.
- **What we'd change.** On day 3 after paying, a migrator with no published post gets an in-app message and an email offering a 30-minute move call. The person does the paid-reader move, the domain and the first send with them on screen, and logs the step that stopped them. 50 calls of 30 minutes is about 25 hours a week at most.
- **Primary metric.** Share of paying migrators who publish a non-test post within 14 days of paying.
- **Guardrails.** Share still paying at day 90. Support hours for each extra publisher. Spam reports and paused accounts on first sends.
- **Expected lift.** 1 in 10 of the 50: 5 more payers publish and stay, about $590 a month, plus 0.3 points of migrator publishing. Each further 1 in 10 is worth another $590.
- **Test.** Too few people for a clean A/B test. Offer it to all, keep a small holdout that gets no call, and read before and after.
- **Kill it if** publishing among payers doesn't rise, or the support time for each extra publisher costs more than the $118 a month it keeps.

### Medium: see the move work before you pay

- **Hypothesis.** If migrators can bring their whole list in and see a first send land before they pay, more will publish within 14 days, with no fewer paying at day 90.
- **Insight.** Today an import over 2,500 is held whole, so not one reader gets in ([trial limit](../../knowledge/product/subscriber-limit-on-trial.md)). The cap shows only at the last import step. beehiiv's own advice is to leave inactive readers out of the first sends ([migrator journey](../migrator-journey.md)), and a median list of 4,800 crosses beehiiv's 0.30% spam line at about 5 reports. So the first big send is risky for beehiiv too.
- **What we'd change.** On the trial, the whole list imports. The first send goes to the 2,500 most engaged readers. If bounces and spam reports stay under beehiiv's limits, the rest of the list unlocks for the trial. Payment comes at day 14, after they have seen it work.
- **Who's eligible.** Migrators whose import goes over 2,500 on the trial.
- **Primary metric.** Share of eligible migrators who publish a non-test post within 14 days.
- **Guardrails.** Share still paying at day 90, and revenue per migrator from plans still active at day 90. Spam reports, bounces and paused accounts on the first two sends.
- **Expected lift.** 1 in 10 of the 360: 36 more publishers a week, about $970 a month, plus 2.4 points (46% to 48.4%). Each further 1 in 10 is worth another $970.
- **Test.** 50-50 among eligible migrators. beehiiv's count of held imports sets the run time. If there is room, a third arm with a card on file (run B) shows whether the wall is the price itself or its timing.
- **Kill it if** day-90 paying share falls more than publishing rises, or spam reports cross the 0.30% line.

### Big swing: AI moves you over, with a way back

- **Hypothesis.** If an agent does the move and checks each step, and the writer can undo the switch for 30 days, many more paying migrators will publish and keep paying.
- **Insight.** The hard part is not the number of steps. It is a few one-way clicks on other platforms, each followed by a wait of up to 72 hours ([migrator journey](../migrator-journey.md)). An agent can do every step except cancel iPhone-app payers ([AI moves you over](../ai-moves-you-over.md)). We found no newsletter platform that sells an AI move.
- **What we'd change.** beehiiv's agent runs the import, the paid-reader move with the safe moment to pause old billing, the redirects, the domain and the podcast. It checks each step before the next. The Substack side runs in the writer's own browser, because Substack's terms forbid someone else logging in as the writer. The writer approves, gives codes and presses send. For 30 days, one button points the domain and podcast back.
- **Primary metric.** Share of paying migrators who publish a non-test post within 14 days of paying.
- **Guardrails.** Share still paying at day 90. Agent errors on one-way steps, which must be zero. Undo rate. Spam reports.
- **Expected lift.** 2 in 5 of the 50: 20 more payers publish and stay, about $2,360 a month, plus 1.3 points. Each further 1 in 10 is worth another $590.
- **First version.** The agent prepares and checks, and the person from the safe bet presses the one-way buttons with the writer.

## Prioritisation

| | Safe: person call | Medium: see it work first | Big: AI moves you over |
|---|---|---|---|
| Effort | Low. No build, about 25 hours of calls a week | Medium. Moving the cap check from import to send, plus a send check | High. An agent, browser control and checks between steps |
| Confidence | High. Hypothesis 2, and a person is what worked in every good story | Low. Hypothesis 1, and the case shows about 145 sending big without paying | Medium. The pain is well documented, the agent is untested |
| Lift | About $590 a month, +0.3 points | About $970 a month, +2.4 points | About $2,360 a month, +1.3 points |
| Order | Starts at once | Second, after the data pull says many leave at the wall | Third, built on the call notes and on the medium's unlocked trial |

Before anything else, one data pull settles both hypotheses: migrators who hit a paid wall and never upgraded, and how many never published. Paying migrators with no post by day 14, and their cancellations by day 90.

Why this order: the safe bet starts at once on the leak we are surest of and writes the agent's script. The medium tests the bigger, doubtful leak. The big swing needs both, because an agent can't finish a move the trial blocks.

To design end to end, runs B and C both pick the medium. It has every state the case asks for (first-time, empty, success, error), and its result decides whether the bigger hypothesis is real.

## Changes from Eugene's three of 2 December

- Safe bet: podcast redirect help becomes the person call. Podcast help stays a strong idea for podcast movers.
- Medium: copying the look becomes "see the move work before you pay". Copying the look fits better as one step inside the AI move.
- Big swing: unchanged.

## What a full re-read of the case adds

- **The case says its columns are not strictly in order.** Some users publish without a test post, and some pay without publishing. So the board's 150 who finish onboarding but never start a post is a rough split. What is certain: 450 migrators a week never start a post (1,500 minus 1,050). The 360 who start a post and never publish is solid, because nobody publishes without a post.
- **The safe bet helps people who already pay.** The case defines converting as upgrading from the free plan, and these 50 have done that. The case's metric is still the share who publish, and they count in it. Expect a panel question on it.

## Bottom line

Three separate runs designed 18 experiments each and agreed on two of three picks: AI moves you over as the big swing, and letting migrators see the move work before they pay as the medium. The safe bet is a person who helps every paying migrator with no post by day 3, because it rests on the hypothesis we are surer of and needs no build. Sized with one rule on Eugene's rates, they are worth about $590, $970 and $2,360 a month for one weekly cohort, adding 0.3, 2.4 and 1.3 points of migrator publishing. The case's own numbers, about 145 migrators a week sending above the cap without paying, are why the price test comes with a data pull first.
