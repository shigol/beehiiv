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

[Open the workbook](../../outputs/01a22b4f-77c6-76f1-a7de-2976a3ae5e50/beehiiv-case-study.xlsx). The first sheet models percentage changes and shows new revenue, the dollar increase and percentage increase. The remaining sheets contain both signup tables, the publishing-status table and all numerical signals. Yellow cells are editable. Completion rates, count gaps, percentage gaps and revenue shares calculate from the counts. Six native charts and conditional formatting respond to edits.

The creator split implies $42,358 in monthly cohort revenue and the product split $42,513. The $155 difference comes from multiplying independently rounded segment ARPUs; do not add the two totals. A one-percentage-point increase in beginner paid conversion adds 53 expected paying accounts and $2,597 monthly at the supplied $49 ARPU. Confidence: high for arithmetic on illustrative inputs.

Earlier-stage revenue sensitivity uses a clearly labeled, editable proportional carry-through assumption, initially 100%. This is a scenario, not an identified causal effect. Revenue by publishing-status group requires an ARPU assumption because the case does not provide it. Those inputs are deliberately blank. Original case data remains in the source PDF. The percentage-gap matrices are differences between aggregate columns, not matched user transition rates.

The publishing table has three separate groups. The grey “Did not publish” row combines the test-only and never-sent groups: 1,500 plus 6,600 gives 8,100 people, and 45 plus 105 gives 150 paying accounts. Its paid rate is 150 divided by 8,100, or 1.85%. The purple total counts only the three separate groups: 10,000 people and 447 paying accounts. The scenario table uses the same subtotal rule. “Paid” means a creator bought a beehiiv plan, not a reader subscription. Confidence: high. Source: original PDF pages 1 and 3.

The second verification pass checked the exported file independently against the PDF with [387 numeric assertions](../../tools/audit/check_case_workbook.py). The builder also passed 72 scenario checks across all eight segments and all five selectable milestones, plus tests for missing values, zero revenue, invalid rates, negative estimates and subtotal edits. Missing revenue inputs no longer become zero, and blank assumptions no longer imply no effect. Explanatory text no longer retains stale percentages after edits. The assignment's preparation budget is correctly described as a maximum of three to four hours, not a minimum of three.

Formula-error scans found no matches. The changed sheets were rendered and visually reviewed. The XLSX contains six native charts with formula bindings and matching colors. Native Excel application behavior has not been separately tested. [Verification receipt](../../outputs/01a22b4f-77c6-76f1-a7de-2976a3ae5e50/verification.json).

## Reproduction and presentation

Run `python3 case/data/calc.py` for the original models with corrected qualifications. Run `python3 tools/audit/check_case.py` for independent arithmetic and counterexamples. [CALCULATIONS.md](CALCULATIONS.md) explains formulas. [case-numbers.html](case-numbers.html) and the [charts](charts/) are local presentation artifacts. The separately hosted Claude artifact does not automatically update when these files change.

## Bottom line

The case supplies coherent counts and an 8.44 paid-rate association. It identifies large populations worth investigating, including 1,500 test-only users and 1,562 beginner creators who did not publish. It does not identify the final-step bottleneck, a causal revenue return, or the number of device switchers.

The editable workbook exposes the supplied data, calculated gaps and revenue sensitivity while keeping unsupported causal assumptions visible. Non-publishers are a subtotal of two existing groups, so they are not added again to the 10,000-person total. Its saved values and editable scenarios have separate verification checks.
