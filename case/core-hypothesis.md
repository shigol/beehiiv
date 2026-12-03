# Why migrators don't finish the move: our core hypothesis

Written 3 December 2026 with Eugene. This is the backbone for every migrator experiment. The math is in [migrator_chain.py](data/migrator_chain.py).

## 1. Background

We walked the migrator journey step by step ([migrator journey](migrator-journey.md)). Two things stand out.

**Migrators must pay before they can move.** Until they pay, a migrator can't:
- bring more than 2,500 readers. The whole list waits, not just the extra ([trial limit](../knowledge/product/subscriber-limit-on-trial.md))
- bring paying readers, or charge anyone
- keep paid posts paid. Without a paid tier, they import free to read
- use their own web address, or keep old links working

The trial also blocks test emails to anyone else and beehiiv's ad tools, but neither stops the move. Source: beehiiv's [trial article](https://beehiivhelp.zendesk.com/hc/en-us/articles/22101553752471), checked 3 December 2026. So most migrators are asked to pay before they have seen anything work.

**Even after paying, the move is hard.** The hard part is not the number of steps. It is a few complex steps where a mistake is costly ([migrator journey](migrator-journey.md)):
- **Paying readers:** a Stripe move of about 30 steps. Pause old billing at the wrong time and readers are charged twice. The data copy "may take up to 72 hours, generally much faster".
- **Web address:** DNS records, then a redirect for every old link, or old links and Google traffic break.
- **Podcast:** set the redirect at the old host too early and listeners miss episodes.
- The risky clicks happen on the old platform, where beehiiv can't see or help.

On the board this row now lists the steps after paying, in journey order, by how they feel ([migrator journey](migrator-journey.md)):
- Annoying, takes time: 4. Set up paid tiers. 5. Rebuild sign-up forms. 6. Bring old posts. 7. Bring readers.
- Scary, could lose money: 8. Bring paying readers. 9. Bring the podcast. 10. Switch the web address. 11. Send the first post.

Domain warming (6 to 8 weeks) runs on its own and holds no email back, so it is not friction the writer feels. Confidence: high for the documented warnings.

## 2. What we think happens

1. Migrators sign up: 1,500 a week ([funnel](funnel.md)).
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

Why 51%: 5 points is about the smallest lift a two-week test on all migrators can detect ([panel notes](../archive/process/pm-panel-playing-field-20261201.md)).

Which bet fixes which drop-out:
- **At the price:** unlock the move by trust, pay after it works ([trust for movers](trust-for-movers.md)).
- **After paying:** podcast redirect help, copying the look from the old address, and AI moves you over ([AI moves you over](ai-moves-you-over.md)).

## 4. Questions, with our best-guess answers

No one will give us this data, so we estimate it. We start from case numbers for the 1,200 migrators a week who finish onboarding: 690 publish and 250 pay ([funnel](funnel.md)). Our earlier model splits the payers into about 200 who publish and 50 who don't ([value per publisher](value-per-publisher.md), rows 9 and 10). Then we add four labelled guesses. Every answer adds up to the case totals. Confidence: low.

| Question | Best guess, a week | Based on |
|---|---:|---|
| 1. How many are asked to pay? | About 720 | Guess: 60% of 1,200. At least half of migrator publishers send to 4,800 or more, plus some with paying readers or their own domain |
| 2. Of those, how many pay, and how many leave? | About 225 pay, about 270 leave | Guess: 90% of the 250 payers were asked to pay |
| 3. How many cut their list to avoid paying? | About 225 | Guess: those never asked to pay publish at 58%, the migrator rate (88% start a post, 66% of those publish). Cutters make up the rest of the 690 publishers |
| 4. Of those who pay, how many never send a first post? | About 50 | Our model. The case allows anything from 0 to 150 ([case data](data/README.md)) |
| 5. Of those, how many cancel within 90 days? | About 30 | Guess: 60%, since they got nothing from paying |
| 6. Do paying migrators stay as long as other payers? | Unknown | We assume the same. A finished move makes leaving costly, so they may stay longer |

## 5. What the guesses tell us

- **The price is the bigger drop-out.** About 270 a week leave when asked to pay, against about 50 who pay and never publish.
- **About 200 stuck migrators a week were never asked to pay.** So the trial is not the whole story.
- **The 16.7% is likely nearer 14.7% still paying at day 90**, if 30 of the 250 cancel.
- **One guess matters most:** the share asked to pay. At 40%, about 170 leave at the price. At 70%, about 320.

## 6. How we'll measure it

- **Main measure:** share of migrators who publish a non-test post within 14 days ([metric](metric.md)).
- **It must not cost money:** share still paying at day 90, and revenue per signup from plans still active at day 90.
- **Safety:** spam reports and paused accounts.

## 7. What would prove us wrong

- **Few leave at the price.** Few held imports are abandoned, or those who leave say price was not the reason.
- **Almost every payer publishes and stays.** Then the after-paying drop-out is not real.
- **The price itself is the wall, not when it's asked.** Unlocking the move with a card on file, charged at trial end, works as well as no payment until the first full send.
- **We bought first posts with churn.** Publishing rises, but fewer are still paying at day 90.

If both drop-outs turn out small, our bets need another reason.

## Bottom line

Migrators must pay before they can move, and the move stays hard after paying. Our best guess is that of the 1,200 migrators a week who finish onboarding, about 720 are asked to pay: about 225 pay, about 225 cut their list to fit, and about 270 leave. About 50 pay and never publish, and about 30 of them cancel, so the 16.7% paid share is likely nearer 14.7% still paying. About 200 stuck migrators a week are never asked to pay, so the trial is not the whole story. Every figure rests on four labelled guesses.
