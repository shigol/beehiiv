# What the case data says

The [original case](../Growth_PM_Case_study.pdf) provides an illustrative weekly cohort, not a production data export. Its tables reconcile. The audit on 30 November 2026 corrected interpretations that treated aggregate ratios as funnel transitions or model outputs as measured effects. The full reasoning and counterexamples are in the [case audit](../../knowledge/audit/case-audit.md). The previous write-up is preserved in the [historical archive](../../archive/old-summaries/case-data-20261124-pre-audit.md).

## Counts we can defend

| Intent | Signups | Onboarded | Created a post | Tested | Published | Paid within 90 days | Paid monthly ARPU |
|---|---:|---:|---:|---:|---:|---:|---:|
| No experience | 5,300 | 3,380 | 2,302 | 1,452 | 740 | 106 | $49 |
| Experienced | 1,400 | 980 | 758 | 548 | 350 | 77 | $82 |
| Migrating | 1,500 | 1,200 | 1,050 | 900 | 690 | 250 | $118 |
| Business | 500 | 300 | 200 | 140 | 70 | 8 | $135 |
| Exploring or skipped | 1,300 | 520 | 260 | 110 | 50 | 6 | $45 |
| Total | 10,000 | 6,380 | 4,570 | 3,150 | 1,900 | 447 | About $95 |

The product split gives the same totals. Paid-weighted ARPU is $94.76 by intent and $95.11 by product, consistent with the rounded $95. Confidence: high. Source: PDF page 2 and [independent verification](../../tools/audit/check_case.py).

## Publishing and payment are associated

Publishers pay at 297 divided by 1,900, or 15.63%. Non-publishers pay at 150 divided by 8,100, or 1.852%. The ratio is 8.44. Test-only users pay at 3%, so the ratio against that different population is 5.21. Neither comparison is randomized. Confidence: high for arithmetic, unknown for causal effect. Source: PDF page 3.

Migrators are 15% of signups and 55.9% of new paid accounts. At least 100 and at most 250 of the 297 paid publishers must be migrators. Also, 150 of 447 paid users, or 33.6%, did not publish. These figures do not establish which behavior caused payment or whether payment preceded publishing. Confidence: high. Source: PDF tables.

## The test-only population is real, but its bottleneck is unknown

There are 1,500 users who sent a test but did not publish. Combining the tables gives 1,650 who both tested and published and 250 publishers who never tested. Event order is not reported.

Within the no-experience group, between 712 and 962 users are test-only. Dividing all 740 beginner publishers by all 1,452 beginner test senders does not give the probability of publishing after a test. The [audit counterexamples](../../knowledge/audit/case-audit.md#a-ratio-between-two-totals-is-not-a-funnel-transition) show that beginners or experienced writers could have the higher overlap rate while preserving every supplied table. Confidence: high.

Assuming every publisher created a post, 2,302 minus 740 gives 1,562 beginner post creators who did not publish. That is a substantial population to investigate. It does not prove they were at Review, ready to send, or one click away. A complete funnel needs event intersections, sequence, eligibility, and the observation window.

## The models illustrate sensitivity

The [calculation script](calc.py) preserves two models:

- If payment and publishing were statistically independent inside every intent group, group composition alone would produce a 2.16 paid-rate ratio. This hypothetical does not measure how much of the observed gap is caused by selection.
- If every intent group shared one within-group paid-rate multiplier, 4.68 would reproduce the total of 297 paid publishers. It is one compatible allocation, not observed segment data or a causal estimate.

The 36% logarithmic comparison must not be called the share of the real gap explained by intent. A zero causal effect can coexist with strong within-group confounding. Confidence: high for the calculations and their limitations. Sources: [CALCULATIONS.md](CALCULATIONS.md) and the case audit.

## What-if publishing changes

These are chosen scenarios, not predicted lifts or an experiment ranking. Each holds other stated rates constant.

| Assumption | Additional publishers per weekly cohort | Overall publication rate |
|---|---:|---:|
| 46% of beginner post creators publish | About 319 | About 22.2% |
| Beginners match the exact experienced rate of 350 divided by 758 | About 323 | About 22.2% |
| 20% of test-only users publish | 300 | 22.0% |
| 76% of migrator post creators publish | 108 | About 20.1% |
| Beginner onboarding reaches 70%, holding the subsequent aggregate rate fixed | About 72 | About 19.7% |

The larger assumed lift produces the larger arithmetic result. That does not establish which intervention is achievable or cost-effective. Confidence: high for arithmetic, unknown for attainability.

The revenue scenarios in the script assume an unobserved segment association becomes causal, constant average revenue, and no churn. The half-effect variant is an assumption, not a confidence interval. Zero or harmful effects remain possible. Multiplying 52 cohorts by eventual 90-day conversion yields mature-cohort annualized revenue; some conversions occur after the year ends. It is not a guaranteed year-end run rate.

## Timing, device, and survey limits

If the timing signal applies to the same cohort and window, 85% of 1,900 publishers gives 1,615 by day fourteen and 285 later. Among 8,385 not yet published, that is 3.4% later publishing. Adding the medians of time to first post and time from post to paid does not identify the median total journey.

The audience median of twelve describes first senders, not people who never sent. The migrator median of 4,800 also describes first senders. The Free cap suggests a possible payment mechanism, not its prevalence or causal contribution.

The 57% mobile signup share and 84% desktop publishing share do not measure handoff. Zero switchers fits the totals. Estimates of 169 to 779 switchers are conditional scenarios.

The survey reasons sum to 100%, but the PDF does not give the questionnaire, sampling window, response rate, or segment breakdown. The 14% reporting editor or design complexity cannot be relabeled website-builder difficulty using unrelated Reddit comments. Confidence: high for these evidence limits. Source: PDF page 3 and case audit.

## Questions for the data team

1. What dates and observation windows do the tables and timing signals cover?
2. What are the event intersections and sequence, especially test, publish, and payment?
3. What are paid rates for publishers and non-publishers inside each intent group?
4. What counts as a genuine post for web-only publishing, imports, podcasts, and digital products?
5. What are the denominators, exposure counts, and plan states behind the feature multipliers?
6. What happens between the last test and abandonment? How many users attempt to publish and hit an error?
7. What is the publishing rate by signup device, and how many users actually switch?
8. What was the survey instrument and who received it?
9. Which events predict repeat publishing and retained payment in later cohorts?

## Editable spreadsheet

[Open the workbook](../../outputs/01a22b4f-77c6-76f1-a7de-2976a3ae5e50/beehiiv-case-study.xlsx) or the [Google Sheets working copy](https://docs.google.com/spreadsheets/d/16w2SN5NKFO0Qe5SIjg0rFngeXoBWOd5EgpN0CVOn8OM/edit#gid=900301). There are now two visible tabs: Revenue model and Source data. Choose one action and compare either creator groups or product groups. The single working table shows the group, current rate, target rate, extra paying creators, monthly revenue change and new monthly revenue. The three figures above show the baseline, combined change and new cohort total. Blank targets keep the current rate. Clear targets before changing the action or comparison.

Rows now represent disjoint groups within one selected comparison, so their revenue changes can be added. Do not combine the creator and product views, which describe the same signups. The shared assumption for earlier actions starts blank. Green means more revenue and red means less revenue. Calculation details are collapsed below the model; the five prior tabs and their charts are preserved but hidden. Source data consolidates the original tables, signals and their definitions. Both files open on the illustrative beginner 3% paid-conversion target. [Implementation and validation receipt](simple-model-verification.json).

The former adjacent-column gap tables were misleading and have been removed, not merely relabeled. Subtracting all paid creators from all publishers does not count publishers who did not pay: some paid creators never published. The same problem applies to subtracting publishers from test senders. Arithmetic checks alone did not catch that interpretation error.

The preserved prior comparison, now hidden, counts people who did not publish by creator and product group. Pink marks the largest count; amber marks the highest percentage of that group's signups. Beginners have the largest count (4,560); explorers have the highest percentage (1,250 / 1,300 = 96.2%). These indicate populations to investigate, not proven bottlenecks or guaranteed revenue opportunities. Broad gradient heatmaps have been removed throughout the workbook. The new main view uses only input and revenue-change colors.

A separate table shows only known populations with their denominators: 3,620 of 10,000 did not complete onboarding; 1,500 of 3,150 test senders did not publish; 1,603 of 1,900 publishers did not pay. The last two use the case's publishing/payment status table. These groups can overlap, use different denominators and do not form a sequential funnel. Segment-level test/publish/pay intersections and event order are not supplied, so those transition losses are unknown.

The creator split implies $42,358 in monthly cohort revenue and the product split $42,513. The $155 difference comes from multiplying independently rounded segment ARPUs; do not add the two totals. A one-percentage-point increase in beginner paid conversion adds 53 expected paying accounts and $2,597 monthly at the supplied $49 ARPU. Confidence: high for arithmetic on illustrative inputs.

For onboarding, creating, testing or publishing, enter an assumption for the share of extra people who would pay. The calculation is extra people multiplied by that assumed share, then by monthly revenue per paying account. This replaces the earlier proportional-effect control, which was hard to understand. The assumption starts blank because the case does not supply it. Paid conversion needs no extra assumption: the additional people are already paying accounts. All scenarios hold revenue per paying account and the other groups constant. These are estimates, not measured causal effects.

For example, raising beginner publishing to 20% adds 320 publishers. Assuming 10% of those extra people pay gives 32 additional paying accounts and $1,568 more monthly revenue. The 10% is an editable assumption, not a case fact. Original case data remains in the source PDF. All milestone percentages use signups as their denominator; they are not sequential funnel transition rates.

The publishing table has three separate groups. The grey “Did not publish” row combines the test-only and never-sent groups: 1,500 plus 6,600 gives 8,100 people, and 45 plus 105 gives 150 paying accounts. Its paid rate is 150 divided by 8,100, or 1.85%. The purple total counts only the three separate groups: 10,000 people and 447 paying accounts. “Paid” means a creator bought a beehiiv plan, not a reader subscription. Confidence: high. Source: original PDF pages 1 and 3.

The [independent verification script](../../tools/audit/check_case_workbook.py) checks exported values against the source. The builder tests target changes across groups and milestones, missing assumptions, zero assumptions, invalid rates and impossible paying-account counts. Missing inputs remain unknown. Explanatory text no longer retains stale percentages after edits. The assignment's preparation budget is correctly described as a maximum of three to four hours, not a minimum of three.

The repaired version passed 322 independent numeric checks and 195 scenario checks, with no cached formula errors. The reduced numeric-check count reflects removal of the misleading gap matrices. Semantic review separately checked that each denominator refers to the population being described; passing calculations alone does not establish a funnel. Google Sheets also recalculated the paid-conversion example, the publishing example, missing and zero assumptions, and a product-group change correctly. Its five-column layout and repaired evidence tables were visually checked at 100% zoom. The source tabs no longer freeze nine rows or the first column, which had consumed the screen and cut through headings. [Scenario verification](google-sheets-verification.json) and [evidence-table repair verification](evidence-repair-verification.json).

The earlier numeric and scenario checks above still cover the preserved tabs. The new model additionally tests each action across all eight creator/product groups, combined group changes, blank targets, unknown and zero assumptions, invalid targets and impossible paid totals. Native Google Sheets recalculation was checked for the paid example, publishing example, missing and zero assumptions, product comparison and blank-target reset. Native Excel application behavior has not been separately tested. The [builder](build-workbook.mjs), [new model module](simple-model.mjs), exported workbook and calculation receipts remain in GitHub; future manual edits to the Google copy are not automatically synchronized. [Workbook verification receipt](../../outputs/01a22b4f-77c6-76f1-a7de-2976a3ae5e50/verification.json).

## Reproduction and presentation

The [interactive PDF dashboard](dashboard-source/README.md) now uses the original case tables as its primary interface. Click a milestone percentage to enter a hypothetical new value and see a prominent monthly revenue change. Show gaps highlights the highest not-reached percentages in each milestone column. These are shares of signups, not sequential drop-offs. Explore groups retains the count comparison, and Supporting data retains the prior charts. Baseline numbers come only from the case; earlier milestones need an explicit paid-conversion assumption. Confidence: high for checked arithmetic, with the PDF's causal limits preserved.

Run `python3 case/data/calc.py` for the original models with corrected qualifications. Run `python3 tools/audit/check_case.py` for independent arithmetic and counterexamples. [CALCULATIONS.md](CALCULATIONS.md) explains formulas. [case-numbers.html](case-numbers.html) and the [charts](charts/) are local presentation artifacts. The separately hosted Claude artifact does not automatically update when these files change.

## Simple workbook explaining the 8.4x

[8x-explained.xlsx](8x-explained.xlsx) teaches the two key numbers step by step, with live formulas. The first tab rebuilds the 8.4x from four case numbers. The second tab has one yellow cell, k, and shows that k = 4.68 makes the estimated paying publishers add up to the case's 297. The third tab sets k to 1 and shows that a gap of about 2.2x would appear even if publishing did nothing, only because of who tends to publish. Confidence: high for the arithmetic. The single shared k is our assumption, not case data. Builder: [build_8x_explainer.py](build_8x_explainer.py).

## Bottom line

The case supplies coherent counts and an 8.44 paid-rate association. It identifies large populations worth investigating, including 1,500 test-only users and 1,562 beginner creators who did not publish. It does not identify the final-step bottleneck, a causal revenue return, or the number of device switchers.

The first tab lets Eugene enter a target percentage and read the revenue impact beside it. Earlier milestones need an explicit estimate of how many extra people would pay. Non-publishers remain a subtotal of two existing groups, so they are not added again to the 10,000-person total.

A small three-tab workbook shows the 8.4x, the 4.7x gap inside each group, and the 2.2x that mix alone would create. The separate dashboard makes the original case percentages interactive and highlights not-reached percentages. Revenue changes remain individual scenarios, with source facts separate from assumptions.
