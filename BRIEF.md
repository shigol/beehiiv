# beehiiv knowledge brief

Last substantively audited: 30 November 2026. Case work from 1 and 2 December 2026 is summed up in the section on solving the case below. This is the starting point for Eugene's Growth PM hiring project. GitHub is the shared source of truth for Claude and Codex. Read the [audit](knowledge/audit/README.md) alongside this brief. The [coverage record](knowledge/audit/COVERAGE.md) distinguishes indexed sources from material actually read or visually inspected. The previous brief is preserved [here](archive/old-summaries/BRIEF-20261127-pre-audit.md).

The captured-content pass covers all 1,899 original Markdown files, all 3,419 saved images and the four-page case PDF. Targeted repeat reviews challenged contradictions and decision implications. This does not mean three complete rereads, independent verification of every assertion or review of every linked video. Machine-payload and legibility limits are recorded in coverage. Confidence: high from the per-file review receipts.

## The assignment

The actual [case PDF](case/Growth_PM_Case_study.pdf) asks how to raise the share of new users publishing a genuine first post. Bring a view on the metric, three experiments spanning a safe bet to a big swing, prioritization, and one functional prototype. The chosen design needs first-time, empty, success, and error states, experiment eligibility and allocation, a success measure, guardrails, a kill condition, a first-release scope, and concrete AI use. The intended preparation time is three to four hours. The panel session is one hour, and the designed solution should be shared the previous day. Confidence: high. Source: all four PDF pages, visually checked.

The public Senior Product Manager, Growth role spans signup through payment, including device continuity, trials, activation, checkout, lifecycle recovery, and onboarding through AI assistants. It values fast prototypes and sound analysis. The case is the direct instruction for this stage; the public application's prior-work video is separate context. Confidence: high for the posting. Sources: [role](case/role.md), [current employer check](archive/raw/audit/role-competition-check-20261130.md).

The PDF identifies Tyler as CEO, Darren as CMO, Jake and Shreya as Product, and Sisi as Design. Jake's surname is not in the assignment. Both Jake Hurd and Head of Product Jake MccGwire appear in research; do not confidently identify the interviewer from a first name. Other panel profiles are useful context, not evidence of the questions they will ask. Source: [panel](knowledge/panel/README.md).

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

## Solving the case: where we stand (1 and 2 December 2026)

**The metric.** The share of new publication owners who publish a non-test post within 14 days of signup, read by segment, about 16% today. Secondaries are days to first post and a second post within 30 days. Guardrails are onboarding completion, spam reports and paused accounts, and revenue and paid share at day 30 and day 90. Digital products are out of scope, as an assumption. Source: [metric](case/metric.md).

**Segments, chosen by value at stake.** Migrators hold about $9,700 a month per weekly cohort, from 360 people who started a post and stopped. Beginners hold about $3,700 and experienced writers about $3,500. Newsletter is the focus. Podcast stays on the field only through creators moving an existing show. An earlier lean toward podcast as a focus was wrong. Sources: [playing field](case/playing-field.md), [value per publisher](case/value-per-publisher.md).

**Money against the metric.** Migrators are 15% of signups and bring 70% of new monthly revenue, $29,500 of $42,358. Beginners have more than four times as many stalled posts, so they move the share metric most. Source: [segment trade-offs](case/segment-tradeoffs.md).

**Strategic value beyond plan money.** Migrators also lead on readers brought in (about 4,800 each, who see the footer. Only new subscribers they attract later see recommendations), likely retention and taking share from rivals. Experienced writers have the longest expansion runway, starting at 250 readers under the 2,500 cap. These are hypotheses, not case data. Source: [segment strategic value](case/segment-strategic-value.md).

**The migrator journey.** The worst moments are the held import (the trial runs on the Free plan, capped at 2,500, against a median list of 4,800), a trial that withholds paid subscriptions, the custom domain and test sends to others, and the first big send, when automated reviews can pause sending. beehiiv's migrate page promises "your audience is live" after import, which the trial cannot deliver above 2,500. Migrators lose 300 a week before finishing onboarding and 360 who start a post. A whole-repository sweep on 2 December added a website step: every platform except Substack needs redirects to keep old links, and redirects are absent in the trial and on Free and capped at 10 on Lite. The marketing promises a move in under an hour, while the help center lists waits of up to 72 hours each for the paid data copy and the domain. Kit and Ghost move creators for free with a person. Rethought the same day by work against risk: the import cap stops the most migrators but takes little work and loses nothing; the paid move is the most work and fails on timing (readers "charged twice"); the first send takes the least work and risks the most, since about 5 visible spam reports on a 4,800 list cross beehiiv's 0.30% problem line. Sorted by how writers feel it (Eugene's Riverside frame): the cap is a price, pay and it is solved, while the fear steps are one-way switches with a blind wait: the paid move, the podcast redirect, the domain switch, the first send and closing the old account. beehiiv's migrate FAQ asks only loss questions. Open question: whether imported archives count as published posts. Source: [migrator journey](case/migrator-journey.md). For a big name like Lenny's Newsletter, moving saves Substack's 10%, about $360,000 to $600,000 a year by outside estimates, and costs Substack's network, which brought 72% of his new free subscribers in 2022 ([Lenny on beehiiv](case/lenny-on-beehiiv.md)).

**The three experiments (Eugene's decision, 2 December 2026).** Safe bet: help with the podcast redirect, about $1,000 a month per weekly cohort ([safe-bet sizing](case/safe-bets-sizing.md)). Medium: copy the look from the old site's address before the import; no newsletter platform rebuilds a site from a URL today. Big swing: an AI agent that does the whole move, with the creator only touching the platform they leave ([AI moves you over](case/ai-moves-you-over.md)). Confidence: medium for feasibility, low for sizing of the medium and big bets, which are not sized yet.

**The two safe bets.** One free first send to a migrator's full list, and help with the podcast redirect. The redirect at the old host blocks a mover's first new episode from reaching existing listeners; an earlier claim that it does not block publishing was wrong. With 25% of exposed people blocked, together they lift the overall publish rate from 19.0% to about 20.1% and add about $2,800 a month per weekly cohort. Confidence: low, one guessed input. Source: [safe-bet sizing](case/safe-bets-sizing.md).

**Onboarding is multi-product.** The live screen lets one person pick newsletter, podcast, community and digital products at once, and asks list size for an existing newsletter. The case flattens this into one product and one intent per user. Source: [onboarding screens](archive/raw/product/onboarding-what-are-you-building-20261201/README.md).

## Bottom line

beehiiv's hiring case connects first publishing with paid conversion, but its illustrative data does not identify the causal mechanism. The completed captured-content pass strengthens the evidence base while preserving its limits, and the creator calculator makes documented plan and fee rules testable.

The case work now has a settled metric: the share of new publication owners publishing a non-test post within 14 days, by segment, about 16% today. Migrators bring 70% of new monthly revenue from 15% of signups, while beginners move the share metric most, and newsletter is the focus. The two safe bets, one free first send to a migrator's full list and help with the podcast redirect, lift the overall rate from 19.0% to about 20.1% and add about $2,800 a month per weekly cohort on one guessed input. Migrators were chosen as the focus on 2 December 2026. Their worst moments are the held import and a trial that withholds what a move needs, including redirects for old website links.
