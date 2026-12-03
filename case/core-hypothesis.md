# The core hypothesis for migrator experiments

Written 3 December 2026 with Eugene, as the backbone for every migrator experiment.

## The hypothesis (Eugene's chain, 3 December 2026)

Eugene's model of what happens to migrators, with what the case can and cannot say at each step:

| Step | What happens | What the case says |
|---|---|---|
| 1 | Migrators sign up | 1,500 a week ([funnel](funnel.md)) |
| 2 | Some are asked to pay: a list over 2,500, paying readers or their own domain | Not in the case. At least half of migrator publishers sent to 4,800 or more ([funnel](funnel.md)) |
| 3 | Some refuse and leave | Not in the case. They would sit inside the 510 who finish onboarding but never publish, because the cap shows only at the last import step ([trial limit](../knowledge/product/subscriber-limit-on-trial.md)) |
| 4 | Some pay | 250 a week pay within 90 days, 16.7% ([funnel](funnel.md)) |
| 5 | They try to move, and it is very hard | The trial blocks 3 steps and partly blocks 6 ([migrator journey](migrator-journey.md)) |
| 6 | Some give up, never publish, and stop paying | Between 0 and 150 of the 250 migrator payers never published ([case data](data/README.md)). Our model puts it at about 50 ([value per publisher](value-per-publisher.md), row 10). Cancellations are invisible: the case counts any payment within 90 days |
| 7 | Some pay, move and succeed | Between 100 and 250 pay and publish |

Three additions to the chain:
- **A workaround branch.** The only free way past the cap is to cut the list to 2,500 and send. At least 95 migrators a week send above 2,500 without paying ([trial limit](../knowledge/product/subscriber-limit-on-trial.md)), so some likely take it: they publish, don't pay and never fully move. Our inference.
- **Step 3 comes late.** The cap shows only at the last import step, after the look, forms and tiers are set up, so those who refuse leave after real effort.
- **Not every migrator reaches step 2.** A small free newsletter on a platform address is never asked to pay. The 300 who leave before onboarding ends are outside the chain.

**So migrators leak at two points.**

- **Leak A, at the price (step 3).** Asked to pay before they have seen the move work, some leave.
- **Leak B, after paying (steps 5 and 6).** Some pay, find the move too hard, never publish and cancel. This leak also inflates the 16.7%, because they still count as paid.

**If we let migrators finish the move before paying (fixes leak A) and make the move itself easier (fixes leak B), then more migrators will publish within 14 days, from 46% to at least 51%, and more will still be paying at day 90.**

Which fix aims at which leak:
- Leak A: trust instead of trial limits, so the move unlocks before payment ([trust for movers](trust-for-movers.md)).
- Leak B: the podcast redirect help, copying the look from the old address, and AI moves you over ([AI moves you over](ai-moves-you-over.md)).

Why 51%: 5 points is about the smallest lift a two-week test on all migrators can detect ([panel notes](../archive/process/pm-panel-playing-field-20261201.md)). The 300 who leave before onboarding ends are outside both leaks.

## Why we believe it

- Price may not be the wall. At least 95 migrators a week send to more than 2,500 readers without paying within 90 days ([trial limit](../knowledge/product/subscriber-limit-on-trial.md)). The case cannot separate price from timing. That is what the first test is for.
- The trial blocks what a migrator needs to test. Of the 11 steps after paying, it fully blocks 3 (paid tiers, paying readers, the web address) and partly blocks 6 ([migrator journey](migrator-journey.md)).
- The scariest steps are one-way switches with a blind wait: moving payers, the podcast redirect, the domain switch, the first send and closing the old account ([migrator journey](migrator-journey.md)).
- beehiiv's own migrate page answers only questions about loss: readers, search traffic, payers and the domain.

## How we'll know

- **Main measure:** share of migrators who publish a non-test post within 14 days ([metric](metric.md)).
- **It must not cost money:** share still paying at day 90, and revenue per signup from plans still active at day 90.
- **Safety:** spam reports and paused accounts.

## What would prove it wrong

- **Leak A is small:** few held imports are abandoned, and those who leave say the reason was not the price.
- **Leak B is small:** almost every migrator who pays goes on to publish and is still paying at day 90.
- **Price itself is the wall, not its timing:** unlocking the move with a card on file, charged at trial end, works as well as no payment until the first full send.
- **We bought first posts with churn:** publishing rises but fewer are still paying at day 90.

## Questions we want to ask beehiiv's data

1. How many migrators are asked to pay? (List over 2,500, paying readers or their own domain.)
2. Of those, how many pay, and how many leave without paying?
3. How many cut their list to 2,500 to avoid paying?
4. Of those who pay, how many never send a first post?
5. Of those, how many cancel within 90 days?
6. Do migrators who pay stay as long as other paying customers?

What the answers tell us: if question 2 shows many leave, leak A is real. If questions 4 and 5 show many pay, never publish and cancel, leak B is real. If both are small, the chain is wrong and our bets need another reason.

## Bottom line

Eugene's chain gives migrators two leaks: some leave when asked to pay before they have seen the move work, and some pay, find the move too hard, never publish and cancel. The case bounds the second group at between 0 and 150 of the 250 migrator payers a week, and cannot see cancellations at all, so the 16.7% may be inflated. Letting migrators move before paying targets the first leak, while the podcast, copy-the-look and AI-move bets target the second. Success is migrator publishing from 46% to at least 51% within 14 days, with more still paying at day 90.
