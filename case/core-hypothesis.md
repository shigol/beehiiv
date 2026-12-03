# The core hypothesis for migrator experiments

Written 3 December 2026 with Eugene, as the backbone for every migrator experiment.

## The hypothesis

**Migrators don't stall because moving is hard or expensive. They stall when they must commit to something they can't undo before they can see that it worked.**

The trial makes this worse: it asks them to pay before they can test the move.

So if we let migrators see each step work before they commit to it, more of them will publish their first post within 14 days, and no fewer will still be paying at day 90.

## Why we believe it

- Price is not the wall. Migrators pay at 16.7%, against 2.0% for beginners, and at least 95 a week send to more than 2,500 readers without paying within 90 days ([funnel](funnel.md), [trial limit](../knowledge/product/subscriber-limit-on-trial.md)).
- The trial blocks what a migrator needs to test. Of the 11 steps after paying, it fully blocks 3 (paid tiers, paying readers, the web address) and partly blocks 6 ([migrator journey](migrator-journey.md)).
- The scariest steps are one-way switches with a blind wait: moving payers, the podcast redirect, the domain switch, the first send and closing the old account ([migrator journey](migrator-journey.md)).
- beehiiv's own migrate page answers only questions about loss: readers, search traffic, payers and the domain.

## How each experiment tests it

Each experiment removes "commit before you can see it" at one step.

| Experiment | The step where they must commit blind | What lets them see it first |
|---|---|---|
| Safe bet: podcast redirect help | The redirect at the old host | Check the import, then check the redirect works |
| Medium: copy the look from the old address | Choosing a template before the import | See the old look rebuilt before posts arrive |
| Big swing: AI moves you over | The whole move | The agent does each step and shows it worked |
| Trust instead of trial limits | Paying before the move | Unlock the move by proving trust, pay after it works |

## How we'll know

- **Main measure:** share of migrators who publish a non-test post within 14 days ([metric](metric.md)).
- **It must not cost money:** share still paying at day 90, and revenue per signup from plans still active at day 90.
- **Safety:** spam reports and paused accounts.

## What would prove it wrong

- In a test that unlocks the move with a card on file, charged at trial end, migrators publish as much as when they pay nothing until the first full send. Then price is the issue, not seeing it work.
- Migrators whose import was held mostly pay and stay, and those who leave say it was the price.
- Unlocking steps lifts publishing, but fewer are still paying at day 90. Then we bought first posts with churn.

## Open questions for beehiiv's data

1. Of migrators whose import was held, how many paid, cut the list or left?
2. Are migrators who paid at the held import still paying at day 90 and day 180, compared with other payers? The case only counts payment at any point within 90 days.
3. How many migrator signups have a list over 2,500, paying readers or their own domain?

## Bottom line

Migrators stall when they must commit to a one-way step before they can see it worked, and the trial adds paying before testing. They already pay at 16.7%, so price alone is an unlikely wall. Every experiment should let them see a step work before they commit, and be judged on publishing within 14 days without fewer still paying at day 90. A test that unlocks the move with a card on file against no card until the first send would tell price apart from seeing it work.
