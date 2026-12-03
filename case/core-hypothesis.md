# The core hypothesis for migrator experiments

Written 3 December 2026 with Eugene, as the backbone for every migrator experiment.

## Background

We walked the migrator journey step by step ([migrator journey](migrator-journey.md)). Two things stand out.

1. **Migrators must pay before they can move.** Until they pay, a migrator cannot:
   - bring more than 2,500 readers. The whole list waits, not just the extra ([trial limit](../knowledge/product/subscriber-limit-on-trial.md))
   - bring paying readers, or charge anyone
   - keep paid posts paid. Without a paid tier they import free to read
   - use their own web address, or keep old links working
   - send a test to anyone but themselves
   - earn from beehiiv's ads or sell sponsorships

   Source: the [trial article](https://beehiivhelp.zendesk.com/hc/en-us/articles/22101553752471), checked 3 December 2026. So most migrators are asked to pay before they have seen anything work.
2. **Even after paying, the move is hard.** Eleven steps follow, including a Stripe move of about 30 steps, waits of up to 72 hours for the payer copy and the domain, and 6 to 8 weeks of domain warming.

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

## Questions, with our best-guess answers

No one will give us this data, so we estimate it. Script: [migrator_chain.py](data/migrator_chain.py). It starts from the 1,200 migrators a week who finish onboarding, 690 who publish and 250 who pay (case table 1), and our model's split of payers: about 200 publish and 50 do not ([value per publisher](value-per-publisher.md), rows 9 and 10). It adds four labelled guesses. Every answer is consistent with the case totals. Confidence: low.

| Question | Best guess, a week | Based on |
|---|---:|---|
| 1. How many migrators are asked to pay? | About 720 (60% of 1,200) | Guess 1. At least half of migrator publishers send to 4,800 or more, plus some with paying readers or their own domain |
| 2. Of those, how many pay, and how many leave? | About 225 pay, about 270 leave | Guess 2: 90% of the 250 payers were asked to pay. Leavers are what remains after payers and workarounds |
| 3. How many cut their list to avoid paying? | About 225 | Guess 3: migrators never asked to pay publish at 58% (88% start a post, 66% of those publish, case table 1). Workarounds fill the rest of the 690 publishers |
| 4. Of those who pay, how many never send a first post? | About 50 | Our model. The case allows anything from 0 to 150 ([case data](data/README.md)) |
| 5. Of those, how many cancel within 90 days? | About 30 | Guess 4: 60%, since they got nothing from paying |
| 6. Do paying migrators stay as long as others? | Unknown | Assume the same. A finished move (payers, domain, redirects) makes leaving costly, so they may stay longer |

What the estimates say:
- **The price leak is the bigger one.** About 270 a week leave when asked to pay, against about 50 who pay and never publish.
- **About 200 stalled migrators a week were never asked to pay.** The chain does not explain them, so the trial is not the whole story.
- **The 16.7% is likely inflated.** If 30 of the 250 cancel, the share still paying at day 90 is about 14.7%.
- **The main guess moves the price leak.** If 40% are asked to pay, about 170 leave. At 70%, about 320.

What would change our minds: if few leave at the price, the price leak is not real. If almost every payer publishes and stays, the after-paying leak is not real. If both are small, our bets need another reason.

## Bottom line

Walking the journey shows migrators must pay before they can move, and the move stays hard after paying. Our best guess is that about 720 of the 1,200 migrators a week who finish onboarding are asked to pay: about 225 pay, about 225 cut their list to fit, and about 270 leave. About 50 pay and never publish, and about 30 of them cancel, so the 16.7% paid share is likely nearer 14.7% still paying. About 200 stalled migrators a week are never asked to pay, so the trial is not the whole story. Every figure rests on four labelled guesses.
