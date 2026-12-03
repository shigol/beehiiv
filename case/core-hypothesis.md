# The core hypothesis for migrator experiments

Written 3 December 2026 with Eugene, as the backbone for every migrator experiment.

## The hypothesis

**We believe migrators don't stall because moving is hard or expensive. They stall when they must commit to a step they can't undo before they can see that it worked. The trial adds one more such step: paying before they can test the move.**

**If we let migrators see each step work before they commit to it, more will publish their first post within 14 days, from 46% today to at least 51%, and no fewer will still be paying at day 90.**

Who it covers: the 510 migrators a week who finish onboarding but never publish, 150 who never start a post and 360 who start one and stop. It does not explain the 300 who leave before onboarding ends, before any of these steps ([value per publisher](value-per-publisher.md)).

Why 5 points: it is about the smallest lift a two-week test on all migrators can detect ([panel notes](../archive/process/pm-panel-playing-field-20261201.md)). Smaller lifts may be real but we could not see them.

## Why we believe it

- Price may not be the wall. At least 95 migrators a week send to more than 2,500 readers without paying within 90 days ([trial limit](../knowledge/product/subscriber-limit-on-trial.md)). The case cannot separate price from timing. That is what the first test is for.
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

Migrators stall when they must commit to a one-way step before they can see it worked, and the trial adds paying before testing. The hypothesis covers the 510 migrators a week who finish onboarding but never publish, not the 300 who leave earlier. Success is migrator publishing from 46% to at least 51% within 14 days, with no fewer still paying at day 90. A test that unlocks the move with a card on file against no card until the first send would tell price apart from seeing it work.
