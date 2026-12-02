# What one more person publishing is worth

Written 2 December 2026, rewritten the same day to be simpler. Numbers come from the [case PDF](Growth_PM_Case_study.pdf). The sums are ours, and they are also in the [8.4x workbook](data/8x-explained.xlsx).

## The question

If a product change gets one more migrator to publish, how much money does beehiiv make? And how does that compare with one more beginner?

## What the case tells us

For migrators (case table 1):
- 1,500 sign up a week.
- 690 publish, and 810 don't.
- 250 pay, at $118 a month.

For beginners:
- 5,300 sign up a week.
- 740 publish, and 4,560 don't.
- 106 pay, at $49 a month.

For everyone together (case table 3): 297 people who published paid, and 150 people who didn't publish paid.

## What the case doesn't tell us

Three questions the case leaves open:

1. Of the 250 migrators who paid, how many published?
2. Of the 106 beginners who paid, how many published?
3. How much more often does a migrator who publishes pay than one who doesn't?

The case only gives the split for everyone together (297 publishers paid, 150 non-publishers paid), not for each group. Question 3 is the number we need, and it follows from question 1.

## Our guess

We guess that inside every group, people who publish pay about 4.7 times as often as people who don't.

Why 4.7? It is the only number that makes the five groups add up to the case's real total of 297 publishers who paid. A smaller number gives too few, and a bigger one gives too many.

**The equation.** For each group, call the share of non-publishers who pay x. Publishers then pay k times x.

- Paid in the group = non-publishers × x + publishers × k × x
- So x = paid ÷ (non-publishers + k × publishers)
- Publishers who paid in the group = publishers × k × x

Do that for all five groups and add up the publishers who paid. Then find the k where the total equals 297. There is no neat formula for k, so we try values: k = 4 gives 283, k = 5 gives about 303, and k = 4.68 gives 297.

Migrators at k = 4.68: 250 = 810 × x + 690 × 4.68 × x = 4,039 × x. So x = 6.2%, and publishers pay 4.68 × 6.2% = 29.0%. That gives 690 × 29.0% = about 200 migrator publishers who paid.

## The calculation for both groups

k = 4.68 for both. Rows 1 to 4 come from case table 1. The rest is our arithmetic.

| Step | Migrators | Beginners |
|---|---:|---:|
| 1. Signups | 1,500 | 5,300 |
| 2. Published | 690 | 740 |
| 3. Didn't publish (1 minus 2) | 810 | 4,560 |
| 4. Paid | 250 | 106 |
| 5. k × published (4.68 × row 2) | 3,229 | 3,463 |
| 6. Row 3 plus row 5 | 4,039 | 8,023 |
| 7. Share of non-publishers who pay, x (row 4 ÷ row 6) | 6.2% | 1.3% |
| 8. Share of publishers who pay (4.68 × row 7) | 29.0% | 6.2% |
| 9. Publishers who paid (row 2 × row 8) | about 200 | about 46 |
| 10. Non-publishers who paid (row 3 × row 7) | about 50 | about 60 |
| 11. Check: row 9 plus row 10 equals row 4 | 250 | 106 |
| 12. Gap in share who pay (row 8 minus row 7) | 22.8 points | 4.9 points |
| 13. Paying account, a month (case table 1) | $118 | $49 |
| 14. One more publisher is worth, a month (row 12 × row 13) | about $26.90 | about $2.40 |

## A worked example: migrators

With the 4.7 guess, the 250 paying migrators split like this:
- About 200 published. That is 29% of the 690 who published.
- About 50 didn't publish. That is 6% of the 810 who didn't.

So a migrator who publishes is about 23 points more likely to pay (29% minus 6%).

One more migrator publishing is therefore worth 23% of $118, about **$27 a month**.

## The same for beginners

With the same guess, the 106 paying beginners split like this:
- About 46 published. That is 6% of the 740 who published.
- About 60 didn't publish. That is 1.3% of the 4,560 who didn't.

So a beginner who publishes is about 5 points more likely to pay. One more beginner publishing is worth 5% of $49, about **$2.40 a month**.

## The answer

One more migrator publishing is worth about 11 beginners publishing.

| Group | One more publisher is worth, a month |
|---|---:|
| Migrators | about $27 |
| Experienced writers | about $9 |
| Business | about $5 |
| Beginners | about $2.40 |
| Just exploring | about $0.70 |

## A simpler check

Skip the guess. Divide the people who paid by the people who published:
- Migrators: 250 of 690 is 36%. 36% of $118 is about $43.
- Beginners: 106 of 740 is 14%. 14% of $49 is about $7.

That gives about 6 times instead of 11. It is too high for both groups, because it treats everyone who paid as if they published. Either way, the answer points the same direction.

## How many people we could reach

The money per person is only half the picture. The other half is how many people start a post and never publish it (case table 1, "Created a post" minus "Published"):
- Beginners: 2,302 minus 740 is 1,562 a week.
- Migrators: 1,050 minus 690 is 360 a week.

So there are about 4 times as many beginners to help, but each is worth about a tenth as much.

## How sure we are

Not very sure about the exact numbers. Three things could be wrong:

1. The 4.7 may differ between groups. The case doesn't let us check.
2. Publishing may not cause paying at all. People who were going to pay anyway may simply also be the ones who publish.
3. Someone nudged into publishing may not behave like someone who published on their own.

So treat $27 and $2.40 as the most each could be, not as a forecast.

## How this fits with the case's 8.4 times

The case says publishers pay 8.4 times as often as everyone else. Part of that is only about who publishes. Migrators publish the most and also pay the most. Even if publishing changed nothing, that alone would make publishers look 2.2 times more likely to pay. So not all of the 8.4 times comes from publishing.

## What to ask beehiiv

1. Inside each group, what share of people who published paid, and what share of people who didn't publish paid? That one answer replaces the 4.7 guess.
2. Has a past test raised publishing? What did it do to payment by day 90?

## Bottom line

The case tells us how many migrators and beginners paid, but not how many of those payers published. We fill that gap with one guess: publishers pay about 4.7 times as often as non-publishers in every group, which is the only number that matches the case's total. On that guess, one more migrator publishing is worth about $27 a month and one more beginner about $2.40, so about 11 times. A simpler check gives about 6 times. Beginners who start a post and never publish outnumber migrators about 4 to 1 (1,562 against 360). Both money figures are the most they could be, because publishing may not cause all of the paying.
