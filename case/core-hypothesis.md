# Why migrators don't finish the move: our two hypotheses

Written 3 December 2026 with Eugene. Rewritten on 5 December 2026 and updated on 7 December 2026 to match the board as it stands now, frame "4. Hypotheses and the three experiments" ([board](https://miro.com/app/board/uXjVEI1dZWQ=/)). Every earlier sizing round (60% or 80% asked to pay, $9,500, $7,600, $1,180 and others) is replaced and kept only in [the history copy](../archive/superseded/core-hypothesis-history-20261204.md).

## 1. Background

We walked the migrator journey step by step ([migrator journey](migrator-journey.md)). Two things stand out.

**Migrators must pay before they can move.** Until they pay, a migrator can't:
- bring more than 2,500 readers. The whole list waits, not just the extra ([trial limit](../knowledge/product/subscriber-limit-on-trial.md))
- create paid tiers, so they can't charge anyone
- bring paying readers
- keep paid posts paid. Without a paid tier, they import free to read
- use their own web address, or keep old links working

The trial also blocks test emails to anyone else and the newsletter Ad Network, but neither stops the move. Dynamic podcast ads do work on the trial (Eugene checked his trial account on 5 December 2026). Source: beehiiv's [trial article](https://beehiivhelp.zendesk.com/hc/en-us/articles/22101553752471), checked 3 December 2026. So most migrators are asked to pay before they have seen anything work.

**Even after paying, the move is hard.** The hard part is not the number of steps. It is a few complex steps where a mistake is costly ([migrator journey](migrator-journey.md)):
- **Paying readers:** a Stripe move of about 30 steps. Pause old billing at the wrong time and readers are charged twice. The data copy "may take up to 72 hours, generally much faster".
- **Web address:** DNS records, then a redirect for every old link, or old links and Google traffic break.
- **Podcast:** set the redirect at the old host too early and listeners miss episodes.
- The risky clicks happen on the old platform, where beehiiv can't see or help.

On the board this row now lists the steps after paying, in journey order, by how they feel ([migrator journey](migrator-journey.md)):
- Annoying, takes time: 3. Set up paid tiers. 4. Rebuild sign-up forms. 5. Bring old posts. 6. Bring readers.
- Scary, could lose money: 7. Bring paying readers. 8. Bring the podcast. 9. Switch the web address. 10. Send the first post.

Domain warming (6 to 8 weeks) runs on its own and holds no email back, so it is not friction the writer feels. Confidence: high for the documented warnings.

## 2. The two hypotheses, as on the board

| | Hypothesis 1: the move is too hard, paid or not | Hypothesis 2: the price comes before they see it work |
|---|---|---|
| The claim | Moving to beehiiv is too hard, whether the migrator paid or not | Asked to pay before they see the move work, migrators stop |
| Case evidence | About 50 migrators a week pay and still never publish ([value per publisher](value-per-publisher.md), rows 9 and 10). Evidence only, no opportunity of its own | 360 migrators a week start a post but never publish (1,050 − 690, case table 1) |
| Opportunity | Opportunity 1: fix the whole podcast import flow. Experiment 1 (safe bet), with experiment 3, "beehiiv moves you" (big swing, a proof of concept with no sizing) | Opportunity 2: let migrators move before they pay. Experiment 2 (medium bet), a full reverse trial on Pro ([experiment 2](experiments/opportunity-2-experiments.html)) |
| Assumptions | 900 podcast signups a week (case). 25% bring a show (Eugene's assumption): 225. 52% finish onboarding (case): 117. 80% start the import (Eugene's assumption): 94. 40% get stuck (Eugene's assumption): 37. Everyone who finishes the move publishes (Eugene's assumption): 56 today. Half of the stuck get through with the fix (our assumption): 19 more. Podcast movers are migrators and are worth $26.90 each (Eugene's assumptions) | 10% of the 360 stop because of the trial walls and would publish if they could finish the move first, Eugene's assumption |
| Sizing | 19 more publishers. About $500 a month from each week's signups. Plus 1.2 points, 46% to about 47.2% of migrators | 36 more publishers. About $970 a month from each week's signups. Plus 2.4 points, 46% to about 48.4% |
| Confidence on the board | Medium to high | Low to medium |
| Full page | [Opportunity 1](experiments/opportunity-1-podcast-import.md), [experiment 3](experiments/experiment-3-beehiiv-moves-you.html) | [Experiment 2](experiments/opportunity-2-experiments.html) |

One extra migrator publisher is worth $26.90 a month in both ([value per publisher](value-per-publisher.md)). The two opportunities overlap, so they must not be added together: a stuck podcast mover may also be among the 360.

## 3. A mismatch in the case

Found 3 December 2026. Reframed on 7 December 2026 at Eugene's point. The median migrator first send goes to 4,800 readers ([funnel](funnel.md)). So at least half of the 690 migrator publishers, 345 or more, send to more than 2,500 readers. If the 2,500 trial cap forced payment, all of them would have paid. But only 250 migrators pay in 90 days, and about 200 of those publish. So at least about 145 migrators a week send to big lists without paying. On the trial that shouldn't be possible: an import over 2,500 is held in full until the user pays. Either the case counts held readers, or there is a way around the limit. beehiiv's data will tell (data question 2 in [research questions](research-questions.md)). Why it matters: these people published, so they say nothing about how many the wall stops. No value of Eugene's 10%, even 0%, explains them (Eugene, 7 December). It is a puzzle in the case data, not evidence for or against hypothesis 2. Confidence: high that the numbers clash, low on why.

## 4. How beehiiv could measure the real size in a day

- Hypothesis 1: count migrators who started an import (newsletter or podcast) and had no new post or episode by day 14. Split podcast movers by where they stopped: import, redirect or first episode.
- Hypothesis 2: count migrators who hit a paid wall (an import held over 2,500, paid tiers, a custom domain) and never upgraded. Then count how many of them never published.

## 5. How we'll measure it

- **Main measure:** share of migrators who publish a non-test post within 14 days ([metric](metric.md)).
- **It must not cost money:** share still paying at day 90, and revenue per signup from plans still active at day 90.
- **Safety:** spam reports and paused accounts.

## 6. What would prove us wrong

- **Hypothesis 1: movers rarely get stuck.** Most podcast movers who start an import publish a new episode within 14 days, and almost every payer publishes and stays.
- **Hypothesis 2: few leave at the price.** Few held imports are abandoned, or those who leave say price was not the reason.
- **The price itself is the wall, not when it's asked.** Unlocking the move with a card on file, charged at trial end, works as well as no payment until the first full send.
- **We bought first posts with churn.** Publishing rises, but fewer are still paying at day 90.

If both drop-outs turn out small, our bets need another reason.

## Bottom line

Migrators drop out for two reasons, and the board now sizes each one with only case numbers and labelled assumptions. Hypothesis 1, the move is too hard whether they paid or not, is opportunity 1: fixing the whole podcast import flow gives about 19 more publishers, about $500 a month from each week's signups and 1.2 points of migrator publishing, with medium to high confidence. Hypothesis 2, the price comes before they see the move work, is opportunity 2: if 10% of the 360 who start a post and never publish are stopped by the trial walls (Eugene's assumption), opening them gives about 36 more publishers, about $970 a month and 2.4 points, with low to medium confidence. The case has a mismatch: at least 95 migrators a week (about 145 on our model) send to lists over 2,500 without paying, which the trial shouldn't allow. They published, so they don't tell us how many the wall stops.
