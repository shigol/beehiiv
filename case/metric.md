# Our point of view on the metric

Settled by Eugene on 1 December 2026, on the Miro board ([board](https://miro.com/app/board/uXjVEI1dZWQ=/), frame "1. The metric: our point of view"). This page is the repository copy, written 2 December 2026. Numbers come from the [case PDF](Growth_PM_Case_study.pdf). Derived numbers are our arithmetic.

## The primary metric

**The share of new publication owners who publish a non-test post within 14 days of signup, read by segment.** Today that is about 16%. The case says 19% publish, and 85% of first posts happen within 14 days, so 19% times 85% gives about 16%. Confidence: high for the arithmetic, medium for the 14-day window, which is our choice.

Why 14 days: it matches the trial length and covers 85% of first posts, so a test can be read in weeks instead of waiting 90 days for payment.

Why by segment: migrators publish at 46% and beginners at 14% ([funnel](funnel.md)). A change in the mix of signups can move the overall number without any product change.

## Secondary metrics

- Days from signup to first post.
- A second post within 30 days of the first. This checks that a first post is the start of a habit, not a one-off.

## Guardrails

- Onboarding completion.
- Spam reports and paused accounts.
- Revenue from new signups, counting only plans still active at day 90. Read early at day 30, and finally at day 90.
- The share of new owners still paying at day 90, not "paid at some point". The case counts any payment within 90 days, so someone who pays only to unlock a move and then cancels still counts (added 3 December 2026).
- Still paying at 6 months: the share of day-90 payers still paying at day 180, by user type. A follow-up check, not a reason to wait to ship. The case has no retention data.

## Why the 8.4x needs care

Publishers pay 8.4 times as often as non-publishers. In our model, inside each segment publishers pay only about 4.7 times as often. The mix of segments alone, with no within-segment gap at all, would produce about 2.2 times ([8.4x workbook](data/8x-explained.xlsx)). Why it matters: raising publishing will not raise payment by 8.4 times. Even 4.7 times is a model, not a causal effect.

## Scope

Digital products are out of scope. This is an assumption, not something the case says.

## Top risks to the metric

1. Payment is too rare to read fast, so revenue can only be a slow guardrail.
2. Migrators are too few to read small changes fast.
3. Onboarding changes can change how people answer the segment question, which moves people between segments.

The live onboarding lets one person pick several products ("Pick everything that fits"), while the case gives each user one product and one intent ([playing field](../archive/superseded/playing-field.md)). So "by segment" needs a rule for people who pick several. One open proposal from the playing field: count a first post only if it reaches at least one reader who is not the owner.

## How experiment 1 reads it

The podcast import PRD reads the same metric for podcast movers: the share who publish a new episode within 14 days of starting the import. Imports don't count. Today about 60%, from Eugene's assumptions (56 of 94 import starters). See [the PRD](experiments/podcast-import-flow.html).

## Bottom line

The primary metric is the share of new publication owners who publish a non-test post within 14 days, read by segment, about 16% today. Secondaries are days to first post and a second post within 30 days of the first. Guardrails are onboarding completion, spam reports and paused accounts, and revenue and the share still paying at day 30 and day 90, with a 6-month retention check. In our model the case's 8.4x is about 4.7x inside each segment, and segment mix alone would give 2.2x, so publishing gains will not carry the full 8.4x into payment. Experiment 1 reads the same metric for podcast movers, from the start of the import, about 60% today from Eugene's assumptions.
