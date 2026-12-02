# What one extra publisher is worth, step by step

Written 2 December 2026 at Eugene's request. It sets out how we got "4 times more stalled posts", "k = 4.68" and "$27 against $2.40". Each step says what we have, what we don't know, what we assume and what we want to learn. All case numbers come from the [case PDF](Growth_PM_Case_study.pdf), checked against the PDF on 2 December 2026. The arithmetic is our own. It is also in the [8.4x workbook](data/8x-explained.xlsx) and [CALCULATIONS.md](data/CALCULATIONS.md).

## Step 1. Stalled posts: beginners have about 4 times as many

**What we have.** Case table 1, the "Created a post" and "Published a non-test post" columns.

| Segment | Created a post | Published | Started but did not publish |
|---|---:|---:|---:|
| No experience | 2,302 | 740 | 1,562 |
| Experienced | 758 | 350 | 408 |
| Migrating | 1,050 | 690 | 360 |
| Business | 200 | 70 | 130 |
| Exploring or skipped | 260 | 50 | 210 |

1,562 divided by 360 is 4.3. So beginners have about 4 times as many stalled posts as migrators.

**What we don't know.** Whether every publisher created a post first. The case says its columns are "not strictly sequential".

**What we assume.** Every publisher created a post. If some did not, the stalled counts are a little higher.

**What we want to learn.** How many people created a post, sent a test and published, as overlapping groups, by segment.

## Step 2. Paying publishers: we know the total, not the split

**What we have.**
- Case table 1 gives paid accounts per segment: 106, 77, 250, 8 and 6, adding to 447.
- Case table 3 gives paid accounts by publishing status for everyone: 297 publishers paid (15.6% of 1,900) and 150 non-publishers paid (1.85% of 8,100).

**What we don't know.** How the 297 paying publishers split across segments. So we cannot see how often publishers pay inside each segment.

**What we assume.** Nothing yet. This is the gap the next step fills.

**What we want to learn.** Paid rates for publishers and for non-publishers inside each segment. That one table would replace our model.

## Step 3. The model: k = 4.68

**What we have.** The per-segment counts from step 2 and the total of 297.

**What we assume.** Inside every segment, publishers pay k times as often as non-publishers, and k is the same for all five segments.

For each segment: paid accounts = r times non-publishers, plus k times r times publishers. Here r is that segment's paid rate for non-publishers. Any k gives an r for each segment, and so a number of paying publishers. We look for the k at which they add up to 297.

| k | Paying publishers, all segments |
|---:|---:|
| 1, publishing does nothing | 150 |
| 3 | 256 |
| 4 | 283 |
| **4.68** | **297** |
| 8.4 | 343 |

The check at 4.68:

| Segment | Signups | Publishers | Paid | Non-publishers' paid rate | Publishers' paid rate | Paying publishers |
|---|---:|---:|---:|---:|---:|---:|
| No experience | 5,300 | 740 | 106 | 1.3% | 6.2% | 45.8 |
| Experienced | 1,400 | 350 | 77 | 2.9% | 13.4% | 46.9 |
| Migrating | 1,500 | 690 | 250 | 6.2% | 29.0% | 199.9 |
| Business | 500 | 70 | 8 | 1.1% | 4.9% | 3.5 |
| Exploring or skipped | 1,300 | 50 | 6 | 0.4% | 1.9% | 0.9 |
| **Total** | | | | | | **296.9** |

**What we don't know.** Whether k really is the same everywhere. It could be higher for beginners and lower for migrators, or the reverse. Many different splits fit the same 297.

**What we want to learn.** The same table as in step 2. If k differs by segment, every number in step 4 changes.

## Step 4. Value of one extra publisher: about $27 against $2.40

**What we have.** The paid rates from step 3, and case table 1's paid revenue per paying account.

**The arithmetic.** One extra publisher adds the gap between the two paid rates, times the monthly revenue of a paying account.

| Segment | Gap in paid rate | Monthly revenue per paying account | Value of one extra publisher, a month |
|---|---:|---:|---:|
| Migrating | 29.0% minus 6.2% = 22.8 points | $118 | about $26.90 |
| Experienced | 13.4% minus 2.9% = 10.5 points | $82 | about $8.60 |
| Business | 4.9% minus 1.1% = 3.9 points | $135 | about $5.20 |
| No experience | 6.2% minus 1.3% = 4.9 points | $49 | about $2.40 |
| Exploring or skipped | 1.9% minus 0.4% = 1.5 points | $45 | about $0.70 |

So a migrator publisher is worth about 11 times a beginner.

**What we don't know.**
- Whether publishing causes payment at all. The gap could be people who were going to pay anyway also choosing to publish.
- Whether an extra publisher, nudged by a product change, behaves like today's publishers.

**What we assume.** The model gap is the effect of publishing, and revenue per paying account stays the same. Both make this an upper bound.

**What we want to learn.**
- A test result: paid conversion at day 90 for people pushed to publish, compared with a control group.
- Whether beehiiv has ever run a test that raised publishing, and what it did to payment.

## Step 5. A check without the model

**What we have.** Case table 1 only.

**The arithmetic.** Paid accounts divided by publishers, times revenue per paying account.

| Segment | Paid per publisher | Revenue per paying account | Value per publisher |
|---|---:|---:|---:|
| Migrating | 250 of 690 = 36% | $118 | about $43 |
| Experienced | 77 of 350 = 22% | $82 | about $18 |
| Business | 8 of 70 = 11% | $135 | about $15 |
| No experience | 106 of 740 = 14% | $49 | about $7 |
| Exploring or skipped | 6 of 50 = 12% | $45 | about $5 |

On this check, a migrator publisher is worth about 6 times a beginner.

**What we don't know.** How many payers in each segment never published. This check credits all of them to publishing, so it overstates every value.

**What we assume.** Nothing beyond the case.

**The result.** The two methods give 6 to 11 times. The direction holds either way: one extra migrator publisher is worth many beginner publishers.

## Step 6. How this relates to the 8.4x

**What we have.** Case table 3: publishers pay at 15.6%, non-publishers at 1.85%, so 8.4 times.

**The arithmetic.**
- Set k = 1, meaning publishing changes nothing inside any segment. The segments still produce 150 paying publishers. Publishers would then pay at 7.9% and non-publishers at 3.7%, a gap of 2.2 times. That 2.2 times comes only from who publishes. Migrators publish most and pay most.
- With k = 4.68, the segments reproduce the real 297 paying publishers and the real 8.4 times.

**What it means.** 2.2 and 4.7 are two separate what-ifs, not two factors of 8.4. Multiplied together they give about 10, not 8.4. The plain reading: part of the 8.4 times is mix, and part may be publishing itself.

**What we don't know.** How much of the 8.4 times is caused by publishing. It could be anywhere from nothing to most of it.

**What we want to learn.** The causal share. Only a randomized test or a long holdout can show it.

## Questions for the panel, in order

1. What are the paid rates for publishers and non-publishers inside each segment? This replaces steps 2 to 5.
2. How many people created a post, sent a test and published, as overlapping groups? This firms up step 1.
3. Has any past test raised publishing, and what happened to payment by day 90? This answers step 4's causal question.

## Bottom line

Beginners have 1,562 stalled posts a week against migrators' 360, about 4 times as many. The case gives 297 paying publishers in total but not by segment, so we model a shared multiplier. Publishers paying 4.68 times as often as non-publishers in every segment is the value that reproduces the 297. Under that model one extra migrator publisher is worth about $27 a month and one beginner about $2.40, about 11 times. A check without the model gives about 6 times. Mix alone would create a 2.2 times gap, so not all of the 8.4 times can be credited to publishing. One table from beehiiv, paid rates by publishing status within each segment, would replace the model.
