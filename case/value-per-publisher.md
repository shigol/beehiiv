# What one more person publishing is worth

Written 2 December 2026. Rewritten the same day to be clearer, with no numbers changed. Case numbers come from the [case PDF](Growth_PM_Case_study.pdf), tables 1 and 3. The sums are ours and are also in the [8.4x workbook](data/8x-explained.xlsx).

The same story is on the [Miro board](https://miro.com/app/board/uXjVEI1dZWQ=/?moveToWidget=3458764692218662963), next to the frame "1. The metric: our point of view". Eugene's working sheet is in his [Google Sheet](https://docs.google.com/spreadsheets/d/1O7uj_YCrlu0KzTm7x5SIJ-v-cX7nWGsya0jONHnh-Xo/edit?gid=183244185#gid=183244185).

## The question

If a product change gets one more person to publish, how much more money does beehiiv make? And is that number different for a migrator and a beginner?

## Why we can't just use the case's 8.4x

The case says publishers pay 15.6% and non-publishers 1.85%, so 8.4 times as often (case table 3). That number mixes all groups together, and the groups are not mixed evenly.

1. **Migrators are crowded into the publisher pile.** They are 36% of publishers (690 of 1,900) but only 10% of non-publishers (810 of 8,100).
2. **Migrators pay more as a group.** 16.7% of all migrator signups pay (250 of 1,500), against 2.0% of beginners (106 of 5,300). This counts publishers and non-publishers together.
3. **So the publisher pile looks better partly because it holds more migrators.** The test: pretend publishing changes nothing. Then each group's publishers pay at that group's overall rate.

| Group | Publishers | Group's paid rate | Publishers who would pay |
|---|---:|---:|---:|
| Beginners | 740 | 2.0% (106 of 5,300) | 15 |
| Experienced | 350 | 5.5% (77 of 1,400) | 19 |
| Migrators | 690 | 16.7% (250 of 1,500) | 115 |
| Business | 70 | 1.6% (8 of 500) | 1 |
| Exploring | 50 | 0.5% (6 of 1,300) | 0.2 |
| **Total** | **1,900** | | **about 150** |

- Publishers: 150 of 1,900 pay, which is 7.9%.
- Non-publishers: the other 297 of the 447 payers (447 minus 150), out of 8,100, which is 3.7%. It is a coincidence that 297 and 150 are the case's two totals swapped.
- 7.9% against 3.7% is **2.2x, with publishing doing nothing at all.**

Why it matters: part of the 8.4x is only who publishes. To pick a segment we need the gap inside each group.

## What the case gives, and what it doesn't

The case gives, for each group: signups, publishers, payers and price (table 1). It gives one total for everyone: 297 payers published and 150 did not (table 3).

It does not say, inside a group, how many payers published. For example, of the 250 migrators who paid, how many published? That is the missing number.

## Our one assumption

Inside every group, publishers pay **k times** as often as non-publishers, with the same k in every group. Each group has its own base rate, called x: the share of its non-publishers who pay.

For each group, the people who paid must add up:

> non-publishers × x + publishers × k × x = paid in that group

Across all groups, the paying publishers must add up to the case's 297:

> sum of (publishers × k × x) over the five groups = 297

That is six equations (one per group, plus the total) and six unknowns (five x values and one k). They have one answer: **k = 4.68**. We found it by trying values: k = 4 gives 283 paying publishers, k = 5 gives 303, and k = 4.68 gives 297.

Why it matters: the assumption is the weak point. If beehiiv shares paid rates by publishing status inside each group, we drop it.

## The full table

k = 4.68 in every group. Rows 1, 2, 4, 13 and 15 are from case table 1. Everything else is our arithmetic.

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
| 15. Created a post | 2,302 | 758 | 1,050 | 200 | 260 | 4,570 |
| 16. Started a post and never published it (row 15 minus row 2) | 1,562 | 408 | 360 | 130 | 210 | 2,670 |
| 17. Money at stake if all of them published, a month (row 16 × row 14) | about $3,700 | about $3,500 | about $9,700 | about $700 | about $140 | **about $17,700** |

How to read it, with migrators as the example:

- **Row 7.** 250 = 810 × x + 690 × 4.68 × x, so x = 250 ÷ 4,039 = 6.2%. A migrator who doesn't publish pays 6.2% of the time.
- **Row 8.** A migrator who publishes pays 4.68 × 6.2% = 29.0% of the time.
- **Rows 9 to 11.** That gives about 200 paying migrator publishers and 50 paying non-publishers, which add back to the case's 250. Across all groups they add to 297 and 150, the case's totals.
- **Row 12.** Publishing adds 22.8 points. We use this gap, not the 29.0%, because 6.2% would have paid anyway.
- **Row 14.** 22.8% × $118 = about $27 a month. For a beginner it is about $2.40, so one migrator is worth about 11 beginners.
- **Row 17.** Migrators hold the most, about $9,700 a month. Beginners and experienced writers hold about the same, $3,700 and $3,500, but beginners need almost four times as many people to get there (1,562 against 408). Each figure is a ceiling: it assumes everyone who started a post publishes.

## A check without the assumption

Divide payers by publishers, as if every payer published:

- Migrators: 250 of 690 is 36%. 36% of $118 is about $43.
- Beginners: 106 of 740 is 14%. 14% of $49 is about $7.

That is about 6 times, against 11 times in the table. Both numbers are too high here, because some payers never published. Either way migrators come out well ahead.

## How sure we are

Not very sure of the exact figures. Three things could be wrong:

1. The 4.68 may differ between groups. The case doesn't let us check.
2. Publishing may not cause paying. People who were going to pay anyway may also be the ones who publish.
3. Someone nudged into publishing may not behave like someone who published on their own.

So treat $27 and $2.40 as the most each could be, not as a forecast.

## What to ask beehiiv

1. Inside each group, what share of publishers paid, and what share of non-publishers paid? This one answer replaces the 4.68 assumption.
2. Has a past test raised publishing? What did it do to payment by day 90?

## Bottom line

The case's 8.4x mixes groups. Migrators are 36% of publishers but 10% of non-publishers, and they pay more as a group, so publishers would look 2.2 times better even if publishing did nothing. Assuming the same gap inside every group, the case's totals give publishers paying 4.68 times as often as non-publishers. On that assumption, one more migrator publishing is worth about $27 a month and one more beginner about $2.40, about 11 times apart (a simpler check gives 6 times). Across the 2,670 people a week who start a post and never publish it, up to about $17,700 a month is at stake, about $9,700 of it with migrators.
