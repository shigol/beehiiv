# What one more person publishing is worth

Written 2 December 2026 at Eugene's request, and simplified the same day. It explains three numbers we use:

- Beginners have about 4 times as many people who started a post but never published it as migrators do.
- Publishers pay about 4.7 times as often as people who don't publish, inside each group.
- One more migrator who publishes is worth about $27 a month. One more beginner who publishes is worth about $2.40.

Each step says what we have, what we don't know, what we assume and what we want to learn. The numbers come from the [case PDF](Growth_PM_Case_study.pdf), checked on 2 December 2026. The sums are ours. They are also in the [8.4x workbook](data/8x-explained.xlsx) and [CALCULATIONS.md](data/CALCULATIONS.md).

## Step 1. Who started a post but never published it

**What we have.** Case table 1, the columns "Created a post" and "Published a non-test post".

| Group | Started a post | Published | Started but never published |
|---|---:|---:|---:|
| Beginners (no experience) | 2,302 | 740 | 1,562 |
| Experienced writers | 758 | 350 | 408 |
| Migrators | 1,050 | 690 | 360 |
| Business | 200 | 70 | 130 |
| Just exploring | 260 | 50 | 210 |

1,562 divided by 360 is 4.3. So about 4 times as many beginners as migrators started a post and gave up.

**What we don't know.** Whether everyone who published started a post first. The case says its columns are "not strictly sequential".

**What we assume.** Everyone who published started a post first.

**What we want to learn.** For each of the five groups (beginners, experienced writers, migrators, business, just exploring), the path each person took. The case counts each step separately, so we can't tell whether the same people appear in each column. For migrators, we know 1,050 started a post, 900 sent a test and 690 published. We don't know how many of the 690 also sent a test, or how many of the 900 who tested never published. For everyone together, table 3 lets us work out that 1,650 sent a test and published, and 250 published without a test. The case doesn't give that split by group.

## Step 2. Who paid: we know the total, but not by group

**What we have.**
- Case table 1 gives how many paid in each group: 106, 77, 250, 8 and 6. That adds up to 447.
- Case table 3 gives, for everyone together: 297 of the people who published paid, and 150 of the people who didn't publish paid.

**What we don't know.** How the 297 people who published and paid split across the five groups. So we can't see how often publishers pay inside each group.

**What we want to learn.** Inside each group, the share of publishers who pay and the share of non-publishers who pay. That one table would replace the estimate below.

## Step 3. Our estimate: publishers pay 4.68 times as often

**What we assume.** Inside every group, people who publish pay a fixed number of times more often than people who don't. We use the same number for all five groups. We call it the multiplier.

**How we find it.** Try different multipliers. For each one, work out how many publishers would pay in each group. Keep the one where the five groups add up to the real 297.

| Multiplier | Publishers who paid, all groups |
|---:|---:|
| 1, meaning publishing makes no difference | 150 |
| 3 | 256 |
| 4 | 283 |
| **4.68** | **297, matches the case** |
| 8.4 | 343 |

What 4.68 gives for each group:

| Group | Signups | Published | Paid | Share who pay, didn't publish | Share who pay, published | Publishers who paid |
|---|---:|---:|---:|---:|---:|---:|
| Beginners | 5,300 | 740 | 106 | 1.3% | 6.2% | 45.8 |
| Experienced writers | 1,400 | 350 | 77 | 2.9% | 13.4% | 46.9 |
| Migrators | 1,500 | 690 | 250 | 6.2% | 29.0% | 199.9 |
| Business | 500 | 70 | 8 | 1.1% | 4.9% | 3.5 |
| Just exploring | 1,300 | 50 | 6 | 0.4% | 1.9% | 0.9 |
| **Total** | | | | | | **296.9** |

**What we don't know.** Whether the multiplier really is the same in every group. It could be bigger for beginners and smaller for migrators, or the other way round. Many different splits add up to the same 297.

**What we want to learn.** The same table as in step 2. If the multiplier differs by group, every number in step 4 changes.

## Step 4. What one more publisher is worth: about $27 against $2.40

**What we have.** The shares from step 3, and from case table 1 what a paying account pays a month in each group.

**The sum.** One more person publishing moves them from the "didn't publish" share to the "published" share. Multiply the difference by what a paying account pays a month.

| Group | Difference in share who pay | Paying account, a month | One more publisher is worth, a month |
|---|---:|---:|---:|
| Migrators | 29.0% minus 6.2% = 22.8 points | $118 | about $26.90 |
| Experienced writers | 13.4% minus 2.9% = 10.5 points | $82 | about $8.60 |
| Business | 4.9% minus 1.1% = 3.9 points | $135 | about $5.20 |
| Beginners | 6.2% minus 1.3% = 4.9 points | $49 | about $2.40 |
| Just exploring | 1.9% minus 0.4% = 1.5 points | $45 | about $0.70 |

So one more migrator publishing is worth about 11 beginners publishing.

**What we don't know.**
- Whether publishing makes people pay at all. The people who were going to pay anyway may simply also be the ones who publish.
- Whether someone nudged into publishing behaves like someone who published on their own.

**What we assume.** The whole difference comes from publishing, and prices stay the same. So these numbers are the most it could be.

**What we want to learn.** From a test: of people helped to publish, how many paid by day 90, compared with a group that wasn't helped. Also, whether beehiiv has run such a test before.

## Step 5. A simpler check that skips the estimate

**What we have.** Case table 1 only.

**The sum.** Divide the people who paid by the people who published, then multiply by what a paying account pays a month.

| Group | Paid for each publisher | Paying account, a month | Each publisher is worth |
|---|---:|---:|---:|
| Migrators | 250 of 690 = 36% | $118 | about $43 |
| Experienced writers | 77 of 350 = 22% | $82 | about $18 |
| Business | 8 of 70 = 11% | $135 | about $15 |
| Beginners | 106 of 740 = 14% | $49 | about $7 |
| Just exploring | 6 of 50 = 12% | $45 | about $5 |

Here a migrator publisher is worth about 6 beginner publishers.

**What we don't know.** How many people in each group paid without publishing. This check counts all of them as if publishing did it, so every number comes out too high.

**The result.** The two ways give 6 to 11 times. Either way, one more migrator publishing is worth many beginners publishing.

## Step 6. How this fits with the 8.4 times in the case

**What we have.** Case table 3: 15.6% of publishers pay, against 1.85% of everyone else. That is 8.4 times.

**The sums.**
- Suppose publishing made no difference inside any group, a multiplier of 1. Publishers would still pay 2.2 times as often as everyone else. That is only because of who publishes: migrators publish the most, and they also pay the most.
- With a multiplier of 4.68, the groups match the real 297 publishers who paid, and so the real 8.4 times.

**What it means.** 2.2 and 4.7 are two separate "what if" numbers, not two parts of 8.4. Multiplied together they give about 10. The plain reading: part of the 8.4 times is about who publishes, and part may be publishing itself.

**What we don't know.** How much of the 8.4 times publishing itself causes. It could be almost none or most of it.

**What we want to learn.** Only a test with a control group, or a group kept back for a long time, can show it.

## Questions for the panel, in order

1. Inside each group, what share of publishers pay, and what share of non-publishers pay? This replaces steps 2 to 5.
2. Only if we work on the last step before publishing: in each group, how many people who sent a test went on to publish? The test email itself is not a lever. It only shows how close someone got. Neither safe bet depends on it, because the import cap and the podcast redirect block people before they write.
3. Has a past test raised publishing, and what did it do to payment by day 90? This answers step 4.

## Bottom line

About 1,562 beginners a week start a post and never publish it, against 360 migrators, so about 4 times as many. The case tells us 297 publishers paid in total, but not how they split by group. If publishers pay 4.68 times as often as non-publishers in every group, the groups add up to that 297. On that estimate, one more migrator publishing is worth about $27 a month and one more beginner about $2.40, about 11 times. A simpler check gives about 6 times. Because of who publishes, publishers would pay 2.2 times as often even if publishing changed nothing, so not all of the 8.4 times comes from publishing. One table from beehiiv, the share who pay by publishing status inside each group, would replace the estimate.
