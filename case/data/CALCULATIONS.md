# Calculations, with the math shown

Every number in [README.md](README.md) comes from here. Inputs are the case PDF tables, re-checked against the PDF text on 2026-11-24. Reproduce with `python3 case/data/calc.py` (output: [calc_output.txt](calc_output.txt)).

> Interpretation audit, 30 November 2026: see [the case audit](../../knowledge/audit/case-audit.md). Aggregate ratios below are not observed transitions. The 2.16 and 4.68 results are models, not causal decompositions. Revenue scenarios are sensitivity examples.

## 1. Do the tables add up?

- Intent table columns: 5,300 + 1,400 + 1,500 + 500 + 1,300 = 10,000 signups. Onboarded 3,380 + 980 + 1,200 + 300 + 520 = 6,380. Created 2,302 + 758 + 1,050 + 200 + 260 = 4,570. Test 1,452 + 548 + 900 + 140 + 110 = 3,150. Published 740 + 350 + 690 + 70 + 50 = 1,900. Paid 106 + 77 + 250 + 8 + 6 = 447. All match the totals.
- Product table columns add up to the same totals.
- ARPU: (106 x 49 + 77 x 82 + 250 x 118 + 8 x 135 + 6 x 45) / 447 = $94.76. By product: $95.11. The case says $95, so ARPU is weighted by paid users.
- Table 3: 1,900 + 1,500 + 6,600 = 10,000 users, and 297 + 45 + 105 = 447 paid.
- Rounding: 150 / 8,100 = 1.852%, shown as 1.9% in the table and 1.85% in the text. 15.63 / 1.852 = 8.44x. With 1.9%: 8.23x.

## 2. Where the 10,000 end up

- Test senders who published = 3,150 test senders − 1,500 test-only = **1,650**. So 1,900 − 1,650 = **250 publishers never sent a test** (13%).
- Created a post but sent nothing = 4,570 created − 1,650 − 1,500 − 250 = **1,170** (assumes every publisher created a post).
- Check: never created (10,000 − 4,570 = 5,430) + created but sent nothing (1,170) = 6,600 = table 3's "never sent anything". It reconciles.
- Test-only per segment is at least test senders − publishers: no-experience 1,452 − 740 = 712, experienced 198, migrating 210, business 70, exploring 60. Sum 1,250. The other 250 are the publishers who skipped the test.

## 3. Step rates and the gap

These are aggregate column ratios, not conditional transition probabilities. The 250 publishers without a test are not allocated by segment. Opposite actual segment overlap rankings fit the supplied tables, so this algebra cannot locate the weakest step. Algebraic gap between no-experience and experienced creators, per step (no-experience rate divided by experienced rate): onboarding 0.91, create 0.88, test 0.87, publish per test sender 0.80. On a log scale the four steps hold 16%, 22%, 23% and 39% of the gap (ln of each ratio over the sum). Against migrators: 19%, 21%, 26%, 34%.

Match experienced creators at one step only, keep the others: onboarding +72 publishers a week, create +100, test +108, final step +187. Match migrators: +188, +211, +266, +373.

## 4. Taking apart the 8.4x

- **Fairer comparison:** publishers 297 / 1,900 = 15.6%, test-only 45 / 1,500 = 3.0%. 15.6 / 3.0 = **5.2x**. Test-only against never sent: 3.0 / 1.6 = 1.9x.
- **Intent mix alone.** Assume payment and publication are statistically independent within every intent group, so each user receives the group paid rate. This is stronger than assuming zero causal effect. Expected paid publishers = Σ publishers × segment paid rate = 740 × 2.0% + 350 × 5.5% + 690 × 16.7% + 70 × 1.6% + 50 × 0.46% = 150.4. That is 7.9% of 1,900. Non-publishers: Σ (signups − publishers) × segment rate = 296.6, which is 3.66% of 8,100. Ratio **2.16x**. On a log scale, ln 2.16 / ln 8.44 = **36%** of the 8.4x.
- **One shared multiplier r inside every segment (a model).** For each segment, non-publishers convert at a and publishers at a × r, with a = paid / (publishers × r + non-publishers). Solve for the r that makes paid publishers add up to 297: **r = 4.68**. Non-publishers against publishers: no-experience 1.3% and 6.2%, experienced 2.9% and 13.4%, migrating 6.2% and 29.0%, business 1.1% and 4.9%, exploring 0.4% and 1.9%. Paid publishers: 46, 47, 200, 3, 1. On the product split the same method needs r = 8.38, so product type explains almost none of the 8.4x, while the intent-based model yields a larger composition contrast. Neither identifies the actual share explained by intent.
- **Bounds without any model:** migrators have 250 paid. All non-publishers together have only 150 paid. So at least 250 − 150 = 100 paid migrators published. At most 250 did. Migrators are 34% to 84% of the 297 paid publishers.
- One in three paid never published: 150 / 447 = 34%.

## 5. Sizing

Extra paid per extra publisher:
- Headline: 15.63% − 1.85% = 13.8 points for anyone.
- Segment model, fully causal: a × (r − 1). No-experience 0.049, experienced 0.105, migrating 0.228, business 0.039, exploring 0.015.
- Half causal: half of that.

ARR a year = extra paid a week × 52 × segment ARPU × 12. No churn, no expansion. When a scenario adds publishers in several groups, the headline column weights ARPU by the extra publishers, because the headline gives each one the same lift. The model column weights it by the extra paying users in each group. (Fixed 2026-11-24: the model column for B and D had used the publisher weighting, which undercounted migrator revenue.) This is a run rate after 52 signup cohorts have matured through their conversion windows, not a guaranteed calendar-year-end run rate or first-year cash revenue. Scenario B's headline uses the test-only paid rate (3.0%) as its baseline, a gap of 12.6 points, because those users already sent a test. B's model leg allows for test-only users already paying more than their groups' average non-publisher rate. Their group mix alone predicts 2.32%. They pay 3.0%, so k = 1.29, and each gains a(r − 1.29), not a(r − 1). That gives about 1,230 paying users and $1.31M, not 1,335 and $1.42M. On paying users B and E (1,280) are level within the model's error. (Fixed 2026-11-24, twice: the model column for B first used the plain group average. A first correction then compared test-only users with all non-publishers, k = 1.62, which ignored that they include more migrators.)

| Scenario | How the publishers are found | Publishers/wk | Paid/yr headline | Paid/yr model | Paid/yr half | ARR/yr headline | ARR/yr model |
|---|---|---|---|---|---|---|---|
| A | no-exp creators 2,302 × 46% − 740 | +319 | 2,285 | 807 | 403 | $1.34M | $0.47M |
| B | 300 test-only users, split like the 1,250 floor | +300 | 1,971 | 1,230 | 615 | $1.67M | $1.31M |
| C | 5,300 × 70% × 68.1% × 32.1% − 740 | +72 | 518 | 183 | 91 | $0.30M | $0.11M |
| D | 100 spread like the 8,100 non-publishers | +100 | 717 | 355 | 177 | $0.55M | $0.35M |
| E | migrator creators 1,050 × 76% − 690 | +108 | 774 | 1,280 | 640 | $1.10M | $1.81M |

Useful rules of thumb: +1 point of overall publish rate = +100 publishers a week = +5,200 a year. Today's new paid revenue: 447 × $95 = $42,465 of new monthly revenue per weekly cohort, or about $26.5M of new annual revenue a year before churn.

## 6. Mix shift

- Move 5% of signups (500) from no-experience (14.0%) to exploring (3.85%): 1,900 − 500 × (14.0% − 3.85%) = 1,849, so 18.5%. Move 10%: 18.0%.
- Move 5% from no-experience to migrating (46%): 1,900 + 500 × 32% = 2,060, so 20.6%.
- Without exploring: 1,850 / 8,700 = 21.3%.

## 7. Survivorship baselines for the multipliers

- Creators publish at 1,900 / 4,570 = 41.6%, which is 2.19x the 19% of all signups.
- Onboarded users publish at 1,900 / 6,380 = 29.8%, which is 1.57x.
- Test senders: 1,650 / 3,150 = 52.4%, which is 2.76x.
- If x is the share of creators who start from a template, the others publish at 41.6% / (1 + 0.6x). At x = 20%: template users 59%, others 37%. For AI at 20%: 51% against 39%. For MCP among all signups at 5%: 52% against 17%.

## 8. Timing

- By day 14: 85% × 1,900 = 1,615. Later: 285. Still not published at day 14: 10,000 − 1,615 = 8,385. 285 / 8,385 = **3.4%**, under the case's "below 5%".
- The medians of time to first post and time from first post to paid cannot be added to estimate the median total journey. Their populations and joint timing distribution are not supplied.

## 9. Device

Mobile signups = 5,700. First posts sent from mobile = 16% × 1,900 = 304. If mobile signups publish at the same rate as desktop ones (19%), they make 1,083 publishers, so at least 1,083 − 304 = 779 switched to desktop. At half the desktop rate: 757 publishers, at least 453 switched. At a quarter: 473 publishers, at least 169 switched.

## 10. Exit survey

31 + 24 + 19 + 14 + 12 = 100. This does not establish the questionnaire format or absence of other categories. 1,200 is 15% of one week's 8,100 non-publishers. If respondents are typical, a week has about 2,500 "don't know what to write", 1,900 "too few subscribers", 1,500 "just exploring", 1,100 "editor or design complex", 1,000 "website or branding". "Just exploring" at signup among non-publishers is 1,250 / 8,100 = 15.4%, against 19% in the survey.

## Bottom line

All case tables add up, and the $95 average revenue matches when weighted by paying users. There are 250 publishers who never tested. The 39% algebraic decomposition does not identify a behavioral bottleneck. The device-switching figures depend on assumptions; zero switchers also fits the observed margins.
