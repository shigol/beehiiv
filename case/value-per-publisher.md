# What one more person publishing is worth

Written 2 December 2026, rewritten the same day to be simpler. Numbers come from the [case PDF](Growth_PM_Case_study.pdf). The sums are ours, and they are also in the [8.4x workbook](data/8x-explained.xlsx).

The same story is laid out as sticky notes on the [Miro board](https://miro.com/app/board/uXjVEI1dZWQ=/?moveToWidget=3458764692218662963), next to the frame "A point of view on the metric". Eugene's working calculation is in his [Google Sheet](https://docs.google.com/spreadsheets/d/1O7uj_YCrlu0KzTm7x5SIJ-v-cX7nWGsya0jONHnh-Xo/edit?gid=183244185#gid=183244185).

## Why we did this, in five steps

1. **The goal.** Choose which segment to invest in.
2. **What that needs.** How much more often publishers pay than non-publishers inside each segment.
3. **What the case gives.** 8.4x, but only for all users mixed together. That mixes two things.
   - **Who is in each pile.** Migrators are 36% of publishers (690 of 1,900) but only 10% of non-publishers (810 of 8,100).
   - **Migrators pay more as a group.** 16.7% of all migrator signups pay, against 2.0% of beginners (case table 1). This counts publishers and non-publishers together.
   - **So the publisher pile pays more partly because it holds more migrators.** Even if publishing changed nothing, publishers would pay 7.9% against 3.7% for non-publishers, which is about 2.2x.
4. **What we did.** Using only the case's numbers, plus one assumption, we found the gap inside each segment. **The assumption:** the gap is the same in every segment, because the case gives only one total to match. The gap that reproduces the case's 297 paying publishers is about 4.7x.
5. **What it tells us.** Publishing is a strong signal, but part of the 8.4x is who publishes. One more migrator publishing is worth roughly 6 to 11 beginners. To confirm it, and to drop the assumption, we ask beehiiv for paid rates by publishing status within each segment.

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

## The six equations

Each group has its own x (the share of its non-publishers who pay). k is the same for all groups. The numbers come from case tables 1 and 3.

First as general equations. For each group g:

- **Group equation:** non-publishers(g) × x(g) + publishers(g) × k × x(g) = paid(g)
- **Total equation:** publishers(1) × k × x(1) + publishers(2) × k × x(2) + ... + publishers(5) × k × x(5) = publishers who paid, all groups

Then with the case numbers:

| Group | Equation |
|---|---|
| Beginners | 4,560 × x1 + 740 × k × x1 = 106 |
| Experienced | 1,050 × x2 + 350 × k × x2 = 77 |
| Migrators | 810 × x3 + 690 × k × x3 = 250 |
| Business | 430 × x4 + 70 × k × x4 = 8 |
| Exploring | 1,250 × x5 + 50 × k × x5 = 6 |
| All groups | 740 × k × x1 + 350 × k × x2 + 690 × k × x3 + 70 × k × x4 + 50 × k × x5 = 297 |

That is six equations with six unknowns (x1 to x5 and k). The only solution is k = 4.68.

## The calculation for every group

k = 4.68 in every group. Rows 1 to 4 and row 13 come from case table 1. The rest is our arithmetic.

| Step | Beginners | Experienced | Migrators | Business | Exploring | Total |
|---|---:|---:|---:|---:|---:|---:|
| 1. Signups | 5,300 | 1,400 | 1,500 | 500 | 1,300 | 10,000 |
| 2. Published | 740 | 350 | 690 | 70 | 50 | 1,900 |
| 3. Didn't publish (row 1 minus row 2) | 4,560 | 1,050 | 810 | 430 | 1,250 | 8,100 |
| 4. Paid | 106 | 77 | 250 | 8 | 6 | 447 |
| 5. k × published (4.68 × row 2) | 3,463 | 1,638 | 3,229 | 328 | 234 | |
| 6. Row 3 plus row 5 | 8,023 | 2,688 | 4,039 | 758 | 1,484 | |
| 7. x, share of non-publishers who pay (row 4 ÷ row 6) | 1.3% | 2.9% | 6.2% | 1.1% | 0.4% | |
| 8. Share of publishers who pay (4.68 × row 7) | 6.2% | 13.4% | 29.0% | 4.9% | 1.9% | |
| 9. Publishers who paid (row 2 × row 8) | 45.8 | 46.9 | 199.9 | 3.5 | 0.9 | **297** |
| 10. Non-publishers who paid (row 3 × row 7) | 60.2 | 30.1 | 50.1 | 4.5 | 5.1 | **150** |
| 11. Check: row 9 plus row 10 equals row 4 | 106 | 77 | 250 | 8 | 6 | 447 |
| 12. Gap in share who pay (row 8 minus row 7) | 4.9 points | 10.5 points | 22.8 points | 3.9 points | 1.5 points | |
| 13. Paying account, a month | $49 | $82 | $118 | $135 | $45 | |
| 14. One more publisher is worth, a month (row 12 × row 13) | **$2.40** | **$8.60** | **$26.90** | **$5.20** | **$0.70** | |
| 15. Created a post (case table 1) | 2,302 | 758 | 1,050 | 200 | 260 | 4,570 |
| 16. Started a post and never published it (row 15 minus row 2) | 1,562 | 408 | 360 | 130 | 210 | 2,670 |
| 17. Money at stake if all of them published, a month (row 16 × row 14) | about $3,700 | about $3,500 | about $9,700 | about $700 | about $140 | **about $17,700** |

How to read it:

- **Two rules fix k.** Row 11 must match the paid count of each group from case table 1. The total of row 9 must match the 297 publishers who paid from case table 3. Only k = 4.68 meets both rules at once. With k = 4 the total of row 9 would be 283, and with k = 5 it would be 303.
- **The bold totals are the check.** Row 9 adds up to 297 and row 10 to 150. Those are exactly the case's numbers for publishers and non-publishers who paid.
- **Row 14 is the answer.** One more migrator publishing is worth about $27 a month. One more beginner is worth about $2.40, so a migrator is worth about 11 beginners.
- **Row 17 puts value and reach together.** It is an upper bound for each group, not a forecast. Migrators hold the most, about $9,700 a month. Beginners and experienced writers hold about the same, $3,700 and $3,500, but beginners need almost four times as many people to get there.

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

## Where this points

The segment choice that follows from these numbers:

1. **Migrators first.** They are worth the most per extra publisher, about $27 a month, and hold the most money at stake, about $9,700 a month.
2. **Experienced writers second.** About $8.60 each, from 408 people a week who started a post and stopped.
3. **Beginners for the share metric.** They are the biggest group, 1,562 a week, so they move the percentage most, but each is worth about $2.40.
4. **Podcast movers as a small bet** inside the migrator lane.

## What to ask beehiiv

1. Inside each group, what share of people who published paid, and what share of people who didn't publish paid? That one answer replaces the 4.7 guess.
2. Has a past test raised publishing? What did it do to payment by day 90?

## Bottom line

The case tells us how many migrators and beginners paid, but not how many of those payers published. We fill that gap with one guess: publishers pay about 4.7 times as often as non-publishers in every group, which is the only number that matches the case's total. On that guess, one more migrator publishing is worth about $27 a month and one more beginner about $2.40, so about 11 times. A simpler check gives about 6 times. Beginners who start a post and never publish outnumber migrators about 4 to 1 (1,562 against 360). Put together, migrators hold about $9,700 a month at stake for each week of signups, beginners about $3,700 and experienced writers about $3,500, out of about $17,700. Both money figures are the most they could be, because publishing may not cause all of the paying.
