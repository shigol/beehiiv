# beehiiv knowledge brief

Last substantively audited: 30 November 2026. Case work up to 5 December 2026 is summed up in the section on solving the case below, and every decision is listed in [decisions](case/decisions.md). This is the starting point for Eugene's Growth PM hiring project. GitHub is the shared source of truth for Claude and Codex. Read the [audit](knowledge/audit/README.md) alongside this brief. The [coverage record](knowledge/audit/COVERAGE.md) distinguishes indexed sources from material actually read or visually inspected. The previous brief is preserved [here](archive/old-summaries/BRIEF-20261127-pre-audit.md).

The captured-content pass covers all 1,899 original Markdown files, all 3,419 saved images and the four-page case PDF. Targeted repeat reviews challenged contradictions and decision implications. This does not mean three complete rereads, independent verification of every assertion or review of every linked video. Machine-payload and legibility limits are recorded in coverage. Confidence: high from the per-file review receipts.

## The assignment

The actual [case PDF](case/Growth_PM_Case_study.pdf) asks how to raise the share of new users publishing a genuine first post. Bring a view on the metric, three experiments spanning a safe bet to a big swing, prioritization, and one functional prototype. The chosen design needs first-time, empty, success, and error states, experiment eligibility and allocation, a success measure, guardrails, a kill condition, a first-release scope, and concrete AI use. The intended preparation time is three to four hours. The panel session is one hour, and the designed solution should be shared the previous day. Confidence: high. Source: all four PDF pages, visually checked.

The public Senior Product Manager, Growth role spans signup through payment, including device continuity, trials, activation, checkout, lifecycle recovery, and onboarding through AI assistants. It values fast prototypes and sound analysis. The case is the direct instruction for this stage; the public application's prior-work video is separate context. Confidence: high for the posting. Sources: [role](case/role.md), [current employer check](archive/raw/audit/role-competition-check-20261130.md).

The PDF identifies Tyler as CEO, Darren as CMO, Jake and Shreya as Product, and Sisi as Design. Confidence: high. Source: the case PDF.

## What beehiiv is trying to build

beehiiv began with infrastructure for newsletter businesses and now combines newsletters, websites, podcasts, communities, digital products, subscriptions, growth tools, and advertising. The Head of Product explicitly frames adjacent formats around newsletter-first creators. The expansion is not sufficient evidence of abandoning newsletters. Integration also has limits: newsletter and podcast ad campaigns are operated separately, community history cannot be imported, and some podcast analytics remain in external dashboards. The [decision model](knowledge/audit/DECISION-MODEL.md) records these boundaries. Confidence: high for stated strategy. Sources: [strategy evidence](archive/raw/audit/strategy-check-20261130.md), [releases](knowledge/releases/README.md).

Our strategic interpretation is that a shared audience, publishing workflow, and monetization system can reduce fragmentation and increase customer value. That thesis competes with the risk of more setup, choice, and complexity. Feature adoption alone cannot tell us whether consolidation improves retention or economics. Confidence: medium as a strategic hypothesis. Source: [strategy audit](knowledge/audit/strategy-audit.md).

There are two growth problems to distinguish: beehiiv acquiring and retaining paying publishers, and publishers acquiring and retaining readers. Recommendations, referral programs, reader-facing branding, and advertising can connect them. More readers, more feature use, or more first posts do not automatically establish more retained beehiiv revenue.

## The case numbers

The PDF labels its data directionally representative of a typical week, not exact. Both tables total 10,000 signups, 6,380 onboarding completions, 4,570 post creators, 3,150 test senders, 1,900 publishers, and 447 paid accounts. Confidence: high for transcription and arithmetic. Sources: [funnel](case/funnel.md), [data analysis](case/data/README.md), [independent checks](tools/audit/check_case.py).

| Intent | Share of signups | Publish among signups | Paid accounts | Monthly revenue per paid account |
|---|---:|---:|---:|---:|
| No experience | 53% | 14.0% | 106 | $49 |
| Experienced | 14% | 25.0% | 77 | $82 |
| Migrating | 15% | 46.0% | 250 | $118 |
| Business | 5% | 14.0% | 8 | $135 |
| Exploring or skipped | 13% | 3.8% | 6 | $45 |

Publishers pay at 15.63%, compared with 1.852% for non-publishers, an 8.44 ratio. Against test-only users, whose paid rate is 3%, the ratio is 5.21. These are associations. Migrators account for 55.9% of paid accounts. About one third of paid accounts did not publish. None of these facts establishes that publishing caused payment.

The most useful investigation populations are the 1,500 test-only users and, assuming publication requires creating a post, the 1,562 beginner post creators who did not publish. The data does not show that they were ready to send or one click from success. A previous claim that beginners lose the most ground after testing is unsupported: the counts are not a sequential funnel. Opposite true segment overlap rankings fit the same tables. Confidence: high. Source: [case audit](knowledge/audit/case-audit.md).

The 2.16 composition ratio and 4.68 common within-group multiplier in earlier analysis are models. They do not quantify the actual share of confounding or recover causal effects. Revenue scenarios such as $0.47 million for beginners and $1.81 million for migrators depend on assumed lifts, causal effects, stable revenue, and no churn. They are not forecasts. Fifty-two cohorts with ninety-day conversion can mature after the calendar year ends.

## Timing, audience, device, and motivation

The case says 85% of first posts happen within fourteen days. Median time to first post is three days for migrators, six for experienced creators, seven for businesses, and nine for creators starting from scratch. A separate nineteen-day median from first post to payment cannot be added to obtain a median signup-to-paid journey. Confidence: high. Source: PDF page 3.

Median audience at first send is 4,800 for migrators, 250 for experienced creators, sixty for businesses, and twelve for creators starting from scratch. These are first-sender populations. They do not describe non-publishers or prove zero-audience errors are common. The Free limit of 2,500 creates a plausible payment mechanism for larger senders, but its causal contribution is unknown. The 14-day trial does not lift it: on 1 December 2026 Eugene's trial account showed "Free Plan, 2,500 subs", and an import over the cap is held whole until the user pays ([details](knowledge/product/subscriber-limit-on-trial.md)). The case's own numbers strain this story. At least 345 migrator publishers sent to 4,800 or more, but only 250 migrators paid, so at least 95 sent above the cap without converting. Some may start on a paid plan, or the illustrative data may be loose. Ask before building on the cap ([playing field](case/playing-field.md)).

Mobile accounts for 57% of signups and desktop for 84% of first posts. Those marginal shares do not measure handoff. Zero switchers fits the counts. The public role nevertheless explicitly names device continuity as work to address. Confidence: high. Sources: PDF, role, case audit.

The survey of 1,200 non-publishers reports content uncertainty at 31%, too few subscribers at 24%, exploring at 19%, editor or design complexity at 14%, and website or branding setup at 12%. Its sampling window, questionnaire, response rate, and segment breakdown are not supplied. Totals of 100% do not prove a forced-choice questionnaire without an other option. Reddit complaints cannot identify what these separate respondents meant.

Template use, first-draft AI, and onboarding through an AI assistant are associated with 1.6, 1.3, and 3 times publishing respectively. Comparison populations, exposure counts, plan states, and controls are missing. Comparing these with post-creator rates does not demonstrate a negative or positive causal effect. Source: case audit.

## Product facts and their boundaries

Current plan names are Free, Lite, Pro, and Enterprise. Prices depend on subscriber tier and billing cadence. The advertised $49 Lite and $95 Pro monthly equivalents in the yearly view are entry-tier prices, not prices for 100,000 subscribers. Current public limits and entitlements belong in the [product](knowledge/product/README.md) and [revenue](knowledge/revenue/README.md) pages. Historical Launch, Scale, and Max screenshots remain historical.

The trial is a Free account with temporary access to selected Pro capabilities for fourteen days and no required card. It is not unrestricted Pro. Permanent Free restrictions do not describe every trial session. Read access through AI assistants can still support analysis and guidance, even when drafting or publishing is gated. Actual first-publication plan cohorts are unknown. Confidence: high for documented rules. Source: [product audit](knowledge/audit/product-audit.md).

A post flow has Compose, Audience, Email, Web, and Review tabs. They are not five mandatory traversals: documentation permits jumping to Review, and audience choices can hide an irrelevant tab. A preset welcome email is distinct from paid automation workflows. Those distinctions invalidate blanket claims that every post needs five steps or every welcome email is paid.

Documentation says an empty selected email audience can block publishing or scheduling. An email-only scheduled post can return to draft if its audience is empty at execution; email plus web has different behavior. These are documented mechanisms, not measured sources of lost activation. Inspect the current UI and prevalence before choosing a solution. A recent article edit does not date every screenshot. Sources: product audit and [recorded walkthrough](knowledge/product/onboarding/desktop-walkthrough.md).

The November 24 walkthrough covers signup through phone verification. A [November 30 live observation](knowledge/product/onboarding/live-account-observation-20261130.md) adds an existing account’s dashboard, seven-task checklist, writing controls and trial automation banner. This is not a clean first signup or an observed publish error. A screenshot about adding another publication cannot establish what all new users see. Other help screenshots contain first-post shortcuts, so the categorical claim that the product never prompts a first post is unsafe.

Recommendations and paid recommendations are already unified. AI onboarding, guided imports, drafting through assistants, two current website builders, mobile editing, and Tip Jar have already shipped in some form. Check current availability, plan, and task behavior before presenting an idea as a missing feature. Sources: [release timeline](knowledge/releases/TIMELINE.md), product audit.

Email acceptance is different from inbox placement. Opens can include automated activity. Filtered clicks are not perfect ground truth, and click-to-open rates retain an unreliable open denominator. Sending eligibility, verification, suppression, and warming are relevant constraints when optimizing speed to first value. Source: product audit.

## Leadership views

Tyler emphasizes fast execution, audience ownership, customer outcomes, and monetization. He has publicly described complexity as a churn problem. That statement supports a hypothesis to investigate; it does not measure how many new users abandon because of feature breadth. Counting releases or help articles cannot establish how much engineering attention onboarding received. Source: [founder](knowledge/founder/README.md), strategy audit.

His AI writing views are context-dependent. He criticizes replacement of personal authorship while also describing useful AI assistance for frequent curated newsletters and using drafting tools himself. Do not frame an AI concept as either automatically approved or prohibited by the CEO. Confidence: high for the contrast in recorded statements, unknown for his response to a specific proposal.

Darren emphasizes financial outcomes, durable habits, acquisition quality, and the reader-to-creator loop. His reported 6.4% conversion among prior readers compared with 3.7% among others is an association, not proof that reader exposure caused the difference. Source: [CMO](knowledge/cmo/README.md).

## Business model, segments, and competition

The [creator calculator](calculator/README.md) now applies a verified monthly/yearly price ladder and documented monetization rules. Its [fee map](knowledge/revenue/OFFICIAL-FEE-MAP.md) distinguishes known fees from advertising margins and partner costs that public pricing/support pages do not disclose. Pro is necessary for the chosen newsletter sponsorship storefront; Lite can cover the remaining basic creator scenario. Confidence: high for documented eligibility, conditional for actual account charges.

Plan fees and advertising or paid-recommendation economics are distinct revenue streams. Creator subscription income, creator earnings, marketplace volume, company annualized revenue, recurring revenue, and cash billing are different measures. Public statements do not establish the accounting basis of every figure. The repository's gross-to-net bridge and churn residual are scenarios, not verified financial disclosures. Sources: [revenue](knowledge/revenue/README.md), strategy audit.

beehiiv serves creators, newsletter businesses, media companies, and businesses using content to support other products. The 799-account enterprise report describes a selected population. Its industry mix does not reveal the entire customer base, and industry is not a reliable substitute for business model. Estimated segment shares in the repository remain explicitly low-confidence assumptions. Source: [segments](knowledge/segments/README.md).

Substack combines publishing with reader discovery and a share of paid-subscription revenue. Kit competes in creator email marketing, automation, commerce, and AI workflows. Ghost combines owned publishing and membership infrastructure with open-social capabilities. A comparison that says beehiiv alone has AI integration, that Ghost has no discovery, or that beehiiv brings no readers is too categorical. Compare a specific customer task, economics, and distribution mechanism. Sources: [differentiation](knowledge/market/competitors/DIFFERENTIATION.md), [market audit](knowledge/audit/market-methods-audit.md).

## What customers and reports can tell us

Reddit, Trustpilot, public first posts, and surviving publications reveal possible mechanisms and language worth testing. They cannot estimate the incidence of failure among all new users. A public crawl preferentially finds visible publications. Reviewers self-select. Silence about mobile is not evidence that abandoned mobile users never speak publicly. Source: [sentiment](knowledge/market/sentiment/README.md).

The paid-newsletter, enterprise, and AI reports deepen understanding of monetization, audience growth, and platform usage. They are not onboarding experiments. A median paid-tier setup at forty-five days does not rule out earlier monetization motivation. Comparing 24,233 MCP organizations with 15,000 to 20,000 paying customers does not prove most MCP users are Free or trial; even matching populations would only imply a minimum nonpaying share of about 17% to 38%. Sources: [reports](knowledge/reports/README.md), strategy audit.

## How we will make project decisions

Use the actual assignment as the constraint. Start with a segment and a real task. Observe the obstacle, identify competing explanations, and check whether the relevant feature already exists. A committee of PM, design, engineering, data, CEO, and investor perspectives challenges the decision; it does not substitute for customer evidence.

The Five Whys must stop when evidence runs out. For every proposed explanation, write what would falsify it. A prototype should reveal the proposed mechanism, handle empty and error states, and be testable. Measure genuine publishing with repeat value and retained payment as downstream checks, preserving sending quality and user intent. Small paid effects may require long observation; sample-size limitations are specific to the assumed effect and population. Sources: [methods](knowledge/methods/README.md), [counterarguments](case/counter-arguments.md).

## The most valuable remaining evidence

The priorities are the current authenticated first-post journey, actual publish-error behavior, device continuity, and trial-state differences. Internal questions include the case period, event definitions, intersection counts, pay-before-publish behavior, feature-exposure denominators, survey design, and repeat-use relationships. These are listed in [open questions](case/open-questions.md) and the [research backlog](knowledge/audit/NEXT.md).

## Solving the case: where we stand (5 December 2026)

Every decision, with what it replaced, is in [decisions](case/decisions.md). Replaced work is in [archive/superseded](archive/superseded/README.md).

**The metric.** The share of new publication owners who publish a non-test post within 14 days of signup, read by segment, about 16% today (our estimate from the case: 19% × 85%). Secondaries are days to first post and a second post within 30 days. Guardrails are onboarding completion, spam reports and paused accounts, and revenue and the share still paying at day 30 and day 90. Digital products are out of scope, as an assumption. Imported posts and episodes don't count as published. Source: [metric](case/metric.md).

**The focus: migrators (Eugene, 2 December).** Migrators are 15% of signups and bring 70% of new monthly revenue, $29,500 of $42,358. One extra migrator publisher is worth about $26.90 a month, against $2.40 for a beginner. Beginners have more than four times as many stalled posts, so they would move the share metric most. That is why we size in dollars as well as points: on the headline metric of all 10,000 signups, experiments 1 and 2 add only about 0.28 and 0.36 points. We prioritise the segment first, then the problems inside it, then confidence (Eugene, 5 December). Podcast movers count as migrators and are worth the same $26.90 (Eugene's assumptions). Sources: [value per publisher](case/value-per-publisher.md), [segment trade-offs](case/segment-tradeoffs.md), [segment strategic value](case/segment-strategic-value.md).

**The migrator journey.** Twelve steps, 0 to 11. The step that stops the most migrators, the 2,500 import cap against a median list of 4,800, is a price: pay and it is solved. The steps writers fear are one-way switches followed by a blind wait: moving paid readers, the podcast redirect, the domain switch, the first send and closing the old account. Every platform except Substack needs redirects to keep old links, and the trial has none. Kit and Ghost move creators for free with a person. Source: [migrator journey](case/migrator-journey.md). For a big name like Lenny's Newsletter, moving saves Substack's 10%, about $360,000 to $600,000 a year by outside estimates, and costs Substack's network, which brought 72% of his new free subscribers in 2022 ([Lenny on beehiiv](case/lenny-on-beehiiv.md)).

**Two hypotheses, two opportunities (board frame "4. Hypotheses and the three experiments").** Hypothesis 1: the move is too hard, paid or not. About 50 migrators a week pay and never publish. Opportunity 1, fixing the whole podcast import flow, adds about 28 publishers, about $760 a month from each week's signups and 1.9 points of migrator publishing. It rests on Eugene's assumptions that 25% of the 900 podcast signups bring a show and 25% of them get stuck, and ours that the fix gets half through. Confidence: medium to high. Hypothesis 2: the price comes before they see the move work. 360 migrators a week start a post and never publish. Opportunity 2, letting migrators move before they pay, adds about 36 publishers, about $970 a month and 2.4 points, if 10% of the 360 are stopped by the walls (Eugene's assumption). Confidence: low to medium. The case itself weakens hypothesis 2: at least 95 migrators a week (about 145 on our model) send to lists over 2,500 without paying, and the median time from first post to paying is 19 days, after the 14-day trial. The two must not be added together. Sources: [core hypothesis](case/core-hypothesis.md), [opportunity 1](case/experiments/opportunity-1-podcast-import.md), [experiment 2](case/experiments/opportunity-2-experiments.html).

**The three experiments (Eugene, 3 December, current form 5 December).** Safe bet: experiment 1, the whole podcast import flow, for opportunity 1. Medium bet: experiment 2, a full reverse trial on Pro: migrators get the real Pro plan for 14 days with no card, then pay on day 15 or drop to Free and keep their list. A go or no-go count comes first, then an A/B on new migrators with a decision at week 13 ([experiment 2](case/experiments/opportunity-2-experiments.html), [live page](https://claude.ai/artifact/98hCaEbSVgkdhH4Vi8znxY)). Big swing: experiment 3, "beehiiv moves you", for hypothesis 1. It is a proof of concept with no sizing: an agent in the creator's own AI assistant does the podcast redirect, then the ad breaks, and the migrator approves each step ([experiment 3](case/experiments/experiment-3-beehiiv-moves-you.html), [live page](https://claude.ai/artifact/B22RvFxqPtT3XMtr4UEq24), background in [AI moves you over](case/ai-moves-you-over.md)). These replace the 2 December three, the two safe bets, the nine bets, runs A to F, "trust for movers" and the Substack trial run.

**Experiment 1, designed end to end.** The PRD is the source of truth: [podcast-import-flow.html](case/experiments/podcast-import-flow.html) ([live page](https://claude.ai/artifact/Md8V7iVGeshEjfXhqhH4xY)). It reads the host, episode count and format from the RSS instead of asking, asks only about premium episodes and ads, makes clear the import is a copy, and ends on the show page with one next step, the redirect, plus a "Check now" button and a check every minute. For shows with dynamic ads, beehiiv places the ad breaks by default within 24 hours, with an opt-out checkbox. Dynamic podcast ads work on the trial (Eugene checked, 5 December). Our call is to ship without an experiment. If beehiiv wants one, the MDE is +5 points (75% to 80%, Eugene's assumption that everyone who finishes the move publishes; this doesn't match the case's 95 podcast publishers), about 32 new-account import starters a day, and a Bayesian design answers in 6 to 10 weeks. +5 is the smallest lift worth catching, not the forecast: the board's 28 more publishers out of about 225 movers is about +12 points. Emails are placeholders. The polished prototype of 4 December was rejected. Ad break details: [ad breaks](case/experiments/podcast-ad-breaks-automation.md).

**Onboarding is multi-product.** The live screen lets one person pick newsletter, podcast, community and digital products at once, and asks list size for an existing newsletter. The case flattens this into one product and one intent per user. Source: [onboarding screens](archive/raw/product/onboarding-what-are-you-building-20261201/README.md).

## Bottom line

beehiiv's hiring case connects first publishing with paid conversion, but its illustrative data does not identify the causal mechanism. The metric is the share of new publication owners publishing a non-test post within 14 days, by segment, about 16% today. The focus is migrators, who bring 70% of new monthly revenue from 15% of signups, and one extra migrator publisher is worth about $26.90 a month. Opportunity 1, the whole podcast import flow, is worth about $760 a month and 1.9 points of migrator publishing, and its PRD recommends shipping without an experiment. Opportunity 2, letting migrators move before they pay through a reverse trial on Pro, is worth about $970 a month and 2.4 points, with lower confidence. On the headline metric both move only about 0.3 points, so we size in dollars as well. Experiment 3, the big swing, is an unsized proof of concept of an agent doing the move.
