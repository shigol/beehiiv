# Why migrators don't finish the move: our core hypothesis

> **Status, 5 December 2026:** History only. This is the core hypothesis page as it stood on 4 December 2026, with every sizing round from 3 and 4 December. Many numbers here contradict each other on purpose: each round replaced the one before. The current page is [core hypothesis](../../case/core-hypothesis.md).


Written 3 December 2026 with Eugene. This is the backbone for every migrator experiment. The math is in [migrator_chain.py](../../case/data/migrator_chain.py).

## 1. Background

We walked the migrator journey step by step ([migrator journey](../../case/migrator-journey.md)). Two things stand out.

**Migrators must pay before they can move.** Until they pay, a migrator can't:
- bring more than 2,500 readers. The whole list waits, not just the extra ([trial limit](../../knowledge/product/subscriber-limit-on-trial.md))
- bring paying readers, or charge anyone
- keep paid posts paid. Without a paid tier, they import free to read
- use their own web address, or keep old links working

The trial also blocks test emails to anyone else and beehiiv's ad tools, but neither stops the move. Source: beehiiv's [trial article](https://beehiivhelp.zendesk.com/hc/en-us/articles/22101553752471), checked 3 December 2026. So most migrators are asked to pay before they have seen anything work.

**Even after paying, the move is hard.** The hard part is not the number of steps. It is a few complex steps where a mistake is costly ([migrator journey](../../case/migrator-journey.md)):
- **Paying readers:** a Stripe move of about 30 steps. Pause old billing at the wrong time and readers are charged twice. The data copy "may take up to 72 hours, generally much faster".
- **Web address:** DNS records, then a redirect for every old link, or old links and Google traffic break.
- **Podcast:** set the redirect at the old host too early and listeners miss episodes.
- The risky clicks happen on the old platform, where beehiiv can't see or help.

On the board this row now lists the steps after paying, in journey order, by how they feel ([migrator journey](../../case/migrator-journey.md)):
- Annoying, takes time: 3. Set up paid tiers. 4. Rebuild sign-up forms. 5. Bring old posts. 6. Bring readers.
- Scary, could lose money: 7. Bring paying readers. 8. Bring the podcast. 9. Switch the web address. 10. Send the first post.

Domain warming (6 to 8 weeks) runs on its own and holds no email back, so it is not friction the writer feels. Confidence: high for the documented warnings.

## 2. What we think happens

1. Migrators sign up: 1,500 a week ([funnel](../../case/funnel.md)).
2. Many are asked to pay, because they have more than 2,500 readers, paying readers or their own web address.
3. Some refuse and leave. They meet the price late, at the last import step, after setting up the look and forms.
4. Some cut their list to 2,500 and carry on for free. They publish, but never fully move.
5. Some pay.
6. Of those, some find the move too hard, never publish and cancel.
7. The rest pay, move and succeed.

Not everyone follows this path. A small free newsletter on a platform address is never asked to pay. And 300 a week leave before onboarding ends, before any of this.

## 3. The hypothesis

**Migrators drop out at two points:**
- **At the price.** Asked to pay before they have seen the move work, some leave.
- **After paying.** Some pay, find the move too hard, never publish and cancel. They still count as paid in the case, so the 16.7% paid share may be inflated.

**If migrators can move before they pay, and the move gets easier, then more will publish within 14 days, from 46% to at least 51%, and more will still be paying at day 90.**

Why 51%: 5 points is about the smallest lift a two-week test on all migrators can detect ([panel notes](../process/pm-panel-playing-field-20261201.md)).

Which bet fixes which drop-out:
- **At the price:** unlock the move by trust, pay after it works ([trust for movers](../../case/trust-for-movers.md)).
- **After paying:** podcast redirect help, copying the look from the old address, and AI moves you over ([AI moves you over](../../case/ai-moves-you-over.md)).

## 4. Questions, with our best-guess answers

No one will give us this data, so we estimate it. We start from case numbers for the 1,200 migrators a week who finish onboarding: 690 publish and 250 pay ([funnel](../../case/funnel.md)). Our earlier model splits the payers into about 200 who publish and 50 who don't ([value per publisher](../../case/value-per-publisher.md), rows 9 and 10). Then we add four labelled guesses. Every answer adds up to the case totals. Confidence: low.

| Question | Best guess, a week | Based on |
|---|---:|---|
| 1. How many are asked to pay? | About 720 | Guess: 60% of 1,200. At least half of migrator publishers send to 4,800 or more, plus some with paying readers or their own domain |
| 2. Of those, how many pay, and how many leave? | About 225 pay, about 270 leave | Guess: 90% of the 250 payers were asked to pay |
| 3. How many cut their list to avoid paying? | About 225 | Guess: those never asked to pay publish at 58%, the migrator rate (88% start a post, 66% of those publish). Cutters make up the rest of the 690 publishers |
| 4. Of those who pay, how many never send a first post? | About 50 | Our model. The case allows anything from 0 to 150 ([case data](../../case/data/README.md)) |
| 5. Of those, how many cancel within 90 days? | About 30 | Guess: 60%, since they got nothing from paying |
| 6. Do paying migrators stay as long as other payers? | Unknown | We assume the same. A finished move makes leaving costly, so they may stay longer |

## 5. What the guesses tell us

- **The price is the bigger drop-out.** About 270 a week leave when asked to pay, against about 50 who pay and never publish.
- **About 200 stuck migrators a week were never asked to pay.** So the trial is not the whole story.
- **The 16.7% is likely nearer 14.7% still paying at day 90**, if 30 of the 250 cancel.
- **One guess matters most:** the share asked to pay. At 40%, about 170 leave at the price. At 70%, about 320.
- **A check against the case breaks the model (found 3 December 2026, when Eugene asked if 60% is too low).** The median migrator first send goes to 4,800 readers ([funnel](../../case/funnel.md)). So at least half of the 690 migrator publishers, 345 or more, send to more than 2,500 readers. If the 2,500 trial cap forced payment, all of them would have paid. But only 250 migrators pay in 90 days, and about 200 of those publish. So at least about 145 migrators a week send to big lists without paying. Our model goes the other way: it has about 490 of the 690 publishers sending to 2,500 or fewer, which would put the median under 2,500. Possible reasons: the cap does not bind everyone (for example, a free plan with a bigger allowance at the time of the data, or a held import released by support), or the case numbers are made up for the exercise and don't fit together. Why it matters: the case data itself suggests the price wall stops fewer migrators than we assumed, which weakens hypothesis 1. A higher "asked to pay" share makes the clash worse, not better. Confidence: high that the numbers clash, low on why.

## 6. Opportunity size for each hypothesis

Added 3 December 2026 after Eugene asked how big each one is. One method for both: people affected a week, times the money each is worth a month. All money is a month, for one weekly cohort of migrators. Per-publisher values come from [value per publisher](../../case/value-per-publisher.md) (case table 1, plus our 4.68 assumption).

| | Hypothesis 1: they leave at the price | Hypothesis 2: they pay but never publish |
|---|---|---|
| People affected a week | About 270 (range 170 to 320, set by the guess of how many are asked to pay) | About 50 (the case allows 0 to 150) |
| What fixing it gains | New publishers who would otherwise be lost | Payers who publish instead of cancelling. They already pay, so the gain is the cancellations avoided |
| Value of each | $26.90 a month, one more migrator publisher | $118 a month, one migrator plan kept. About 30 of the 50 cancel |
| Ceiling, a month | About $7,300 (range $4,500 to $8,600) | About $3,500 |
| Ceiling on the metric | Plus 18 points: migrators publishing goes from 46% to 64% | Plus 3 points: 46% to 49% |
| Each 10% of the group won back | 27 publishers, about $730 a month, plus 1.8 points | 5 publishers, about $350 a month, plus 0.3 points |

Why it matters: hypothesis 1 is about twice the money and five times the metric. Hypothesis 2 is smaller but safer money, because those writers have already paid. Confidence: low. Both groups come from our guesses, not measured data.

**Board version, rebuilt the same day with Eugene's assumption that 80% are asked to pay.** On the board it is one left-to-right story in section 3: three paths (pay, asked but don't pay, never asked), each ending in publish or not, with every assumption tagged and listed with its reason. This replaces the table above on the board, and it adds up to the case's 690 publishers.
- 1,200 finish onboarding (case). 960 are asked to pay (assumption, 80%). 240 are not.
- 250 pay (case). We assume all of them were asked. About 50 never publish (our model), about 200 do.
- 710 are asked and don't pay. 950 never pay in all, so 75% of non-payers were asked.
- 460 never pay and never publish (1,200 − 690 − 50). At the same 75%, about 345 of them were asked: they leave at the price.
- The other asked non-payers, about 365, still publish: they cut their list to 2,500, or the cap did not stop them.
- Of the 240 never asked, about 125 publish for free (690 − 200 − 365) and about 115 never publish.
- Check: publishers 200 + 365 + 125 = 690. Non-publishers 50 + 345 + 115 = 510.

**Simplified for the board on 3 December 2026.** Eugene said the derived split was hard to follow and hard to defend. The board now tags only five plain guesses, and leaves case numbers and subtractions untagged:
- 8 in 10 of the 1,200 hit a paywall (960). Most bring more than 2,500 readers, the free limit.
- Everyone who pays hit the paywall first, so 710 are asked and don't pay.
- 4 in 5 payers publish, about 200 (our value-per-publisher table: publishers pay about 4.7 times as often). So about 50 never publish.
- Half of the 710 leave and half publish: about 355 each. That leaves about 135 never-asked publishers and 105 never-asked non-publishers. Check: 200 + 355 + 135 = 690. This is a placeholder: the case numbers only limit the leavers to between about 220 and 460. Every 10% of the 710 is worth about $1,900 a month. Opportunity 1 becomes about $9,500 a month (355 × $26.90), and migrator publishing could go from 46% to 70%.
- All 50 payers who never publish cancel, as a ceiling.

An earlier version used 80% of the 460 (370 leave). That was wrong, because the 80% includes the payers, who were all asked. Eugene asked if the chart adds up to 690, which found a missing branch (the 240 never asked) and this error.

Sizes on the earlier 75% version: hypothesis 1 was up to about $9,300 a month (345 × $26.90). The board now uses the even half above: about $9,500 (355 × $26.90), 46% to 70%. Hypothesis 2 is up to about $5,900 a month (all 50 × $118), and 46% to 49%. The ceiling assumes all 50 cancel, the same way hypothesis 1's ceiling assumes everyone who leaves is won back.

**How beehiiv could measure the real size in a day:**
- Hypothesis 1: count migrators who hit a paid wall (an import held over 2,500, paid tiers, a custom domain) and never upgraded. Then count how many of them never published.
- Hypothesis 2: count paying migrator accounts with no published post by day 14 and by day 30. Then look at their cancellation rate by day 90, against payers who published.

**Rebuilt on the case stages on 3 December 2026 (new Miro frame "Migrators, by the case numbers").** A fresh first-principles review found the chart above rests on a made-up fork (80% asked to pay) and skips the case's own stages. Eugene chose to rebuild on the case stages in a separate frame and keep the old one. The new frame uses only case numbers and our Excel table:
- Each week 1,500 migrators sign up, 1,200 finish onboarding, 1,050 start a post and 690 publish (46%). Source: case table 1.
- Drop-outs are subtractions: 300 never finish onboarding (1,500 − 1,200), 150 never start a post (1,200 − 1,050), 360 start a post but never publish (1,050 − 690). You can't publish without starting a post, so the 690 are inside the 1,050.
- 250 pay within 90 days (case). About 200 of them publish and about 50 never do (our [value-per-publisher table](../../case/value-per-publisher.md), rows 9 and 10).
- Opportunity 1 (the 360): about $970 a month if 1 in 10 come back and publish (36 × $26.90), and 2.4 more points of publishing (36 of 1,500). Assumption: 1 in 10, set low because confidence in the price hypothesis is low (Eugene, 3 December 2026).
- Opportunity 2 (the 50): about $1,180 a month if 1 in 5 publish and keep paying (10 × $118 a month, the case's migrator plan), and 0.7 more points of publishing (10 of 1,500). Assumption: 1 in 5, set higher because confidence that the move is too hard is high (Eugene, 3 December 2026).
- Confidence and the question for beehiiv's data. Hypothesis 1, the price, confidence low: of migrators who hit a paid wall (an import held over 2,500 readers, paid tiers, a custom domain) and didn't upgrade, how many never published? Hypothesis 2, the hard move, confidence high: of migrators who paid, how many had no published post by day 14, and did they cancel by day 90 more often than payers who published?
- Check: 300 + 150 + 360 + 690 = 1,500, and 200 + 50 = 250.
- The 50 are among the 810 who never publish (300 + 150 + 360), so some may also be in the 360. The two opportunities overlap and should not be added together.
The rates are guesses set by confidence, so the chart never assumes everyone succeeds. Every arrow is a straight line, and each drop-out sits directly under the step it leaves from.

## 7. How we'll measure it

- **Main measure:** share of migrators who publish a non-test post within 14 days ([metric](../../case/metric.md)).
- **It must not cost money:** share still paying at day 90, and revenue per signup from plans still active at day 90.
- **Safety:** spam reports and paused accounts.

## 8. What would prove us wrong

- **Few leave at the price.** Few held imports are abandoned, or those who leave say price was not the reason.
- **Almost every payer publishes and stays.** Then the after-paying drop-out is not real.
- **The price itself is the wall, not when it's asked.** Unlocking the move with a card on file, charged at trial end, works as well as no payment until the first full send.
- **We bought first posts with churn.** Publishing rises, but fewer are still paying at day 90.

If both drop-outs turn out small, our bets need another reason.

## New copy of the board frame, 4 December 2026

Eugene asked for a new copy of the frame "Why migrators don't finish the move" after he spotted that opportunity 2 counted payers only. The new frame, "Why migrators don't finish the move, new copy" ([board](https://miro.com/app/board/uXjVEI1dZWQ=/?moveToWidget=3458764692464107203)), sits under the original. Revised the same day at his suggestion:
- Section 2 is "Paid or not, the move is hard", because the podcast import and redirect work on the trial.
- Section 1 adds a fifth wall: on Free, new episodes can be blocked past 5,000 downloads a month ([beehiiv help](https://beehiivhelp.zendesk.com/hc/en-us/articles/44993555085719)).
- Hypothesis 2 is now "the move is too hard, paid or not". The about 50 who pay and never publish stay on the board as evidence for it, without an opportunity of their own.
- The podcast redirect is shown as one hard step under hypothesis 2. It is the new opportunity 2: about 225 podcast movers a week (Eugene's assumption, 25% of the case's 900 podcast signups), about 56 stuck in the podcast move (Eugene's assumption, 25%), and about $760 a month from each week's signups and 1.9 points if half of the stuck publish (our assumption) ([podcast redirect](podcast-redirect-experiment-20261204.md)).
- The check line and the confidence questions sit in the same frame. The opportunities overlap and must not be added together.

## Bottom line

Migrators must pay before they can move, and the move stays hard after paying. The board's chart follows the 1,200 migrators a week who finish onboarding, assuming 80% are asked to pay. 250 pay: about 200 publish and about 50 never do. About 710 are asked and don't pay: we guess half publish anyway and half leave, about 355 each. About 240 are never asked: about 135 publish and about 105 don't. That adds up to the case's 690 publishers. Eugene pointed out that letting people try the move does not mean all of them publish. So the board sizes each opportunity on the share who would succeed. Opportunity 1 (Eugene's choice): given the chance, the 355 do as well as payers did, 4 in 5 publish (200 of 250). That is 284 × $26.90, about $7,600 a month, and migrator publishing goes from 46% to 65%. This is optimistic because payers are more committed. The case's own fallback is 66% (690 of 1,050 migrators who started a post published it), about $6,300 a month. Opportunity 2: an easier move saves half (the 4 in 5 rate cannot apply, because these 50 already failed at the move) of the 50 payers who never publish, 25 × $118, about $3,000 a month, 46% to 48%. The earlier 60% model (720 asked, 270 leave) is kept above for history only. The newer board frame "Migrators, by the case numbers" drops the made-up 80% fork and uses only case stages: of 1,500 migrators a week, 360 start a post but never publish and about 50 pay but never publish. If 1 in 10 of the 360 come back, that is about $970 a month and 2.4 points of publishing. If 1 in 5 of the 50 publish and keep paying, that is about $1,180 a month. Confidence is low for the price hypothesis and high for the hard move. The new board copy makes the podcast redirect opportunity 2, for movers on trial or paid: about $760 a month from each week's signups.
