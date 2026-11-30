# What the case evidence supports

Reviewed on 30 November 2026 against all four pages of the [original assignment](../../case/Growth_PM_Case_study.pdf), its text, the calculations, and all seven charts. The main inputs reconcile. Several conclusions go beyond those inputs. These corrections matter because the panel explicitly asks for rigor and an honest account of what the data can establish.

The [independent check](../../tools/audit/check_case.py) reproduces the core arithmetic and constructs counterexamples. Confidence is high for the mathematical findings below. Customer explanations remain hypotheses.

## The actual assignment takes priority

The assignment concerns the share of new users publishing a genuine first post. It asks for a view on that metric, three experiments from a safe bet to a larger swing, prioritization, and one functional prototype with first-time, empty, success, and error states. It also asks for eligibility, test and control, sample size or runtime, guardrails, a kill condition, a first release scope, and concrete AI use. The panel session is one hour, with roughly half for presentation. The designed solution should be shared the previous day.

The PDF says preparation is intended to take three to four hours. This knowledge base can be much deeper, but the eventual presentation should demonstrate judgment through a focused solution. A long report is not itself the requested deliverable. Confidence: high. Source: PDF pages 1, 3, and 4.

The public job application's prior-work video is separate context. It must not replace the actual case brief or be assumed to be a new task for Eugene at this stage.

## A ratio between two totals is not a funnel transition

The existing analysis divides 740 beginner publishers by 1,452 beginner test senders and calls the result a 51% test-to-publish rate. It divides 350 experienced publishers by 548 test senders to obtain 64%. However, the PDF explicitly says some publishers did not send a test.

Across the whole cohort, 3,150 test senders minus 1,500 test-only users gives 1,650 people who both tested and published. The remaining 250 publishers never tested. We do not know how those 250 are distributed across intent groups. Nor do the aggregate tables establish which event happened first among the 1,650.

Two allocations both fit the supplied totals, including the counts of people who created a post:

| People who both tested and published | Allocation one | Allocation two |
|---|---:|---:|
| No experience | 490 | 700 |
| Experienced | 350 | 140 |
| Migrating | 690 | 690 |
| Business | 70 | 70 |
| Exploring or skipped | 50 | 50 |
| Total | 1,650 | 1,650 |

In the first allocation, 33.7% of beginner test senders published, compared with 63.9% of experienced test senders. In the second, beginners reach 48.2% and experienced writers 25.5%. The ranking reverses without changing any supplied table.

Therefore, the claims that the final step is the weakest, explains 39% of the gap, or would yield 187 extra publishers if fixed are not identified behavioral findings. A telescoping ratio decomposition is algebraically valid, but it cannot locate a real bottleneck. The 1,500 test-only users are a valid investigation population. Calling them one click from publishing assumes readiness, event order, and absence of other blockers. Confidence: high. Sources: PDF pages 1 to 3; [counterexample checks](../../tools/audit/check_case.py).

## The case does not establish the causal contribution of publishing

The paid-rate ratio is 8.441. Publishers have 297 paid accounts among 1,900 users. Non-publishers have 150 among 8,100. Those are observed associations in an illustrative case, not experimental effects.

The 2.16 ratio in the original analysis assumes that, within each intent group, publishing status and payment are statistically independent. It is a useful hypothetical demonstration that group composition can create a gap. It is not a measured amount of confounding. A zero causal effect does not imply statistical independence: motivation, audience size, budget, and prior commitment can still affect both behaviors within each group.

Likewise, the common within-group multiplier of 4.68 is one model consistent with aggregate margins. It is not a recovered segment-level observation or a causal adjustment. The 36% logarithmic comparison must not be described as the percentage of the actual gap explained by intent. Confidence: high. Sources: [original calculations](../../case/data/CALCULATIONS.md), PDF tables, and the model's stated independence and shared-multiplier assumptions.

## Scenario revenue is not an estimated return

The model can illustrate why prioritization might change with segment economics. It cannot establish that an additional beginner publisher is worth one third as much as the headline suggests, or that migrator work will return $1.8 million. Those results depend on a chosen lift, an unobserved allocation of paid accounts, a causal assumption, stable average revenue, and no churn. A zero or negative effect on paid conversion is also compatible with the evidence.

There is a timing problem too. Multiplying 52 signup cohorts by their eventual 90-day conversion includes conversions after the calendar year ends. The resulting annualized revenue is the run rate after those cohorts mature, assuming no churn. It is not automatically a year-end run rate or first-year revenue. Adding a nine-day median to a nineteen-day median does not identify a 28-day median journey. Confidence: high for these limits. Sources: PDF timing and conversion definitions; [calculation code](../../case/data/calc.py).

The rounded onboarding example should use about 72 extra publishers when its other rates come from exact case counts. About 69 comes from combining rounded inputs. Raising publish-per-created to exactly 46% gives about 319 additional publishers. Matching the experienced group's exact rate of 350 divided by 758 gives about 323. State which comparison is used. Confidence: high. Source: independent checks.

## The median audience cannot describe people who never sent

The median beginner audience of twelve is measured at first send. It describes people who reached that event. It does not tell us the audience of non-publishers or the frequency of zero-subscriber errors. A median of twelve is also not evidence that zero is common.

The empty-audience publishing rule is a credible mechanism from documentation. Its prevalence, the current error experience, and its incremental effect on publishing need observation. Similarly, the median migrator audience of 4,800 suggests a plan-limit mechanism among first senders, but does not establish that most of all 1,500 migrator signups must pay. Confidence: high for the population distinction, unknown for prevalence. Sources: PDF page 3 and the [product audit](product-audit.md).

## Marginal device shares do not measure handoff

The case reports 5,700 mobile signups and 1,596 desktop first posts. All 1,596 desktop publishers could fit within the 4,300 desktop signups. The remaining 304 first posts could fit within mobile signups. Zero device switchers is therefore compatible with those margins.

The old estimates of at least 169 to 779 switchers depend on assumed relative publishing rates by signup device. They are scenarios, not an observed range or a lower bound. The public role names device continuity as an area of work, which makes it worth investigating independently of the case's inability to quantify it. Confidence: high. Sources: PDF page 3, [role evidence](../../archive/raw/audit/role-competition-check-20261130.md), independent checks.

## The survey summary does not reveal the questionnaire

The five reported reasons total 100%. That does not prove a single-choice questionnaire with no other option. A summary can normalize categories, combine free text, omit categories, or round results. Nor does 1,200 respondents divided by one week's 8,100 non-publishers establish a response rate without a shared sampling window.

The survey cannot establish that the 14% citing editor or design complexity meant the website builder. Reddit respondents and case-survey respondents are different populations. The absence of a named account-lock category does not prove that beehiiv's internal data misses account locks. Confidence: high for the limits. Sources: PDF page 3; [market audit](market-methods-audit.md).

## Reported feature multipliers need their own denominators

The 1.3 AI multiplier, 1.6 template multiplier, and 3.0 MCP multiplier lack exposure counts, comparison definitions, dates, and controls. Comparing them with the 2.19 ratio of post creators to all signups does not establish negative AI or template effects. The denominators may differ.

There is also a timing bias to investigate. People must remain engaged long enough to use a feature, and the feature may be selected after several other steps. Segment or match on information known before exposure, or randomize eligibility; do not condition the main analysis on a behavior the treatment changes. Confidence: high that these definitions are missing; the presence and size of bias are unmeasured. Source: PDF page 3.

## Five Whys with a stopping rule

Question: why did 1,562 beginners who created a post not publish in the reported window?

1. They did not reach the publishing event. This is the observed outcome, not yet an explanation.
2. Possible reasons include content uncertainty, insufficient audience, readiness concerns, technical blockers, interruptions, or low intent. The survey supports investigating some of these, but is not segmented to this group.
3. A chosen explanation needs evidence from that population. For example, inspect failed publish attempts before attributing the gap to an empty audience.
4. If attempts fail, distinguish an unclear recovery path from a necessary eligibility control. Observe what the user understood and what state the system recorded.
5. If recovery is the cause, test whether a targeted intervention increases genuine publishing and repeat value without increasing accidental sends or abuse.

Stop at step two until the necessary observation exists. A complete-sounding five-step story would manufacture certainty.

## What survives the challenge

The assignment's tables reconcile. The cohort has 1,900 publishers and 447 paid accounts. Migrators account for 250 of those paid accounts, or 55.9%. There are 1,500 test-only users and, under the natural assumption that publishing requires creating a post, 1,562 beginner post creators who did not publish. These are meaningful populations for investigation. They do not by themselves identify the best experiment. Confidence: high for arithmetic. Source: PDF tables and independent checks.

## Bottom line

The inputs are coherent, but the old analysis sometimes presents a model or an aggregate ratio as user behavior. We can defend the population sizes and observed paid-rate gap. We cannot yet defend a specific final-step bottleneck, a causal revenue lift, a typical non-publisher audience, or a measured device-handoff rate.
