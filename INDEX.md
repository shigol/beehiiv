# INDEX: what is where

One line for each file or folder. Start with [BRIEF.md](BRIEF.md). Come here when you need to find the file with more detail.

## Top level
- [README.md](README.md): the start page, with the map and the sharpest findings.
- [BRIEF.md](BRIEF.md): all the essential facts, numbers and quotes in one file. Read this first.
- [CLAUDE.md](CLAUDE.md): rules for any Claude session that works in this repo.
- [CHANGES.md](CHANGES.md): what moved where when we reorganised the repo on 2026-11-24.

## case/ (the assignment)
- [Growth_PM_Case_study.pdf](case/Growth_PM_Case_study.pdf): the case itself.
- [decisions.md](case/decisions.md): every decision Eugene has made for the case, with the date and what it replaced. If another page disagrees, this page wins. 5 December 2026.

Current work, in the order of the case's "what to bring":
- [metric.md](case/metric.md): our point of view on the metric, settled 1 December 2026. The primary metric, secondaries, guardrails, scope and risks.
- [value-per-publisher.md](case/value-per-publisher.md): why one more migrator publishing is worth about $26.90 a month against $2.40 for a beginner, and why publishers are estimated to pay 4.68 times as often inside each segment.
- [segment-tradeoffs.md](case/segment-tradeoffs.md): where the money comes from by segment and product, and the top three trade-offs between each pair of segments.
- [segment-strategic-value.md](case/segment-strategic-value.md): which segment is worth most beyond plan revenue, and bets where one segment helps another.
- [playing-field.md](case/playing-field.md): segments by value at stake, each segment's own funnel and weakest step, then the levers that fit. Panel notes in [archive/process](archive/process/pm-panel-playing-field-20261201.md), outdated in parts.
- [migrator-journey.md](case/migrator-journey.md): the migrator journey in 12 steps, what beehiiv promises, what the trial blocks, where it hurts, and how it fits the case data.
- [core-hypothesis.md](case/core-hypothesis.md): the two hypotheses and their opportunities, as on the board frame "Hypotheses and opportunities". Script: [migrator_chain.py](case/data/migrator_chain.py).
- [experiments/opportunity-1-podcast-import.md](case/experiments/opportunity-1-podcast-import.md): opportunity 1 and experiment 1, the whole podcast import flow. Why podcasts matter, why movers get stuck, the host facts, every sizing step and the answers to likely challenges.
- [experiments/podcast-import-flow.html](case/experiments/podcast-import-flow.html): the PRD for experiment 1, "Podcast import, without the fear and friction". The flow, emails, ad breaks, metrics with kill rules, experiment options, scope and risks. Live page: https://claude.ai/artifact/Md8V7iVGeshEjfXhqhH4xY. Live screens in [archive](archive/raw/product/podcast-import-wizard-20261204/README.md). Updated 5 December 2026.
- [experiments/opportunity-2-experiments.html](case/experiments/opportunity-2-experiments.html): experiments 2 and 3 for opportunity 2, at a high level. A full reverse trial on Pro, with the problem, trade-offs and Lite or Pro, and beehiiv doing the move. Metrics with kill rules, design, scope, risks, open questions for engineering, which first. Live page: https://claude.ai/artifact/98hCaEbSVgkdhH4Vi8znxY. 5 December 2026.
- [experiments/experiment-3-beehiiv-moves-you.html](case/experiments/experiment-3-beehiiv-moves-you.html): experiment 3, the big swing for opportunity 1: beehiiv does the move from the creator's own AI assistant. Split out of the opportunity 2 page on 5 December. Live: https://claude.ai/artifact/B22RvFxqPtT3XMtr4UEq24
- [experiments/podcast-ad-breaks-automation.md](case/experiments/podcast-ad-breaks-automation.md): how other hosts move ad breaks, and the current design: beehiiv places them by default within 24 hours, with an opt-out. The download test is in [podcast-ad-breaks-test](case/experiments/podcast-ad-breaks-test/README.md).
- [experiments/podcast-experiment-sim/README.md](case/experiments/podcast-experiment-sim/README.md): the simulation behind the PRD's Bayesian option (6 weeks, up to 10).
- [trust-for-movers.md](case/trust-for-movers.md): opportunity 2 and the medium experiment. Why the trial has limits, and how migrators can earn trust with steps the move already needs.
- [ai-moves-you-over.md](case/ai-moves-you-over.md): the big swing. Can an AI agent do the whole move with the creator's account access? Yes for every step but iPhone-app payers.
- [lenny-on-beehiiv.md](case/lenny-on-beehiiv.md): what Lenny's Newsletter would keep and lose by moving to beehiiv.
- [ai-workflow.md](case/ai-workflow.md): how AI was used to do this case, by stage, with tools, examples and proof links, plus gaps to fill. Draft, 5 December 2026.

Background on the case numbers and research:
- [funnel.md](case/funnel.md): every number in the case, split by user group, with what-if sums.
- [data/README.md](case/data/README.md): a deep read of the case numbers. Event counts, the 8.44 paid-rate association, explicit models, data limits, and seven corrected charts. The math is in [data/CALCULATIONS.md](case/data/CALCULATIONS.md).
- [insights.md](case/insights.md): the insight bank from the research phase, ten evidence-qualified themes.
- [role.md](case/role.md): beehiiv's public job post for Senior PM, Growth.
- [counter-arguments.md](case/counter-arguments.md): the strongest case against each likely idea from the research phase.
- [open-questions.md](case/open-questions.md): questions about definitions, current behavior, eligibility and experiments.

Replaced work (the two safe bets, nine bets, runs A to F, the redirect-only write-up of experiment 1, the rejected polished prototype and the sizing history) is in [archive/superseded](archive/superseded/README.md).

## knowledge/ (each area's README is the main file, and the rest is detail)
- [product/README.md](knowledge/product/README.md): what the help center says about the steps to a first post.
  - [article-notes.md](knowledge/product/article-notes.md) has one row for each of the 400 articles. [articles/](knowledge/product/articles/) has 400 notes. [sections/](knowledge/product/sections/) has 57 notes, one per help-center section. [help-center-dates.md](knowledge/product/help-center-dates.md) records article creation and edit dates; those dates do not establish feature launches or screenshot freshness. [onboarding/](knowledge/product/onboarding/) has our live signup walkthrough. The November 24 signup visit covers four screens through phone verification; a separate November 30 visit records an existing account.
- [founder/README.md](knowledge/founder/README.md): Tyler Denk.
  - [BELIEFS.md](knowledge/founder/BELIEFS.md), [VIEWS.md](knowledge/founder/VIEWS.md), [PHRASES.md](knowledge/founder/PHRASES.md) and [THEMES.md](knowledge/founder/THEMES.md). [FACTS.md](knowledge/founder/FACTS.md) has his numbers and where they conflict.
  - [issue-index.md](knowledge/founder/issue-index.md) and [issues/](knowledge/founder/issues/) have notes on 51 issues of his newsletter, Big Desk Energy. [x/TOP-POSTS.md](knowledge/founder/x/TOP-POSTS.md) has his top posts on X, next to a table of all 372. [talks/](knowledge/founder/talks/) has 4 talks in full plus show notes, summed up in [talks/SUMMARY.md](knowledge/founder/talks/SUMMARY.md). [external/](knowledge/founder/external/) has 5 press interviews.
- [cmo/README.md](knowledge/cmo/README.md): Darren Chait. [VIEWS.md](knowledge/cmo/VIEWS.md) has his quotes by theme. Also [PHRASES.md](knowledge/cmo/PHRASES.md) and [sources/](knowledge/cmo/sources/), which has 6 source notes.
- [methods/README.md](knowledge/methods/README.md): how good growth teams choose and test an activation metric, what tests can prove at beehiiv's size, and side effects to guard. Tables in [SIZING.md](knowledge/methods/SIZING.md), script in [power.py](knowledge/methods/power.py).
- [panel/README.md](knowledge/panel/README.md): who is on the panel. One file each: [jake.md](knowledge/panel/jake.md), [shreya.md](knowledge/panel/shreya.md) and [sisi.md](knowledge/panel/sisi.md).
- [releases/README.md](knowledge/releases/README.md): 35 releases in 12 months. Also [TIMELINE.md](knowledge/releases/TIMELINE.md), [THEMES.md](knowledge/releases/THEMES.md) and [notes/](knowledge/releases/notes/), which has one note per release.
- [revenue/README.md](knowledge/revenue/README.md): documented revenue streams, commercial terms, accounting limits and explicitly unverified scenarios. [SOURCES-CHECK.md](knowledge/revenue/SOURCES-CHECK.md) records selected source-phrase matches, not verification of every number or interpretation; generated by [tools/revenue/verify_sources.py](tools/revenue/verify_sources.py). Raw pages, the live price ladder and the full plan table are in [archive/raw/revenue/](archive/raw/revenue/README.md).
- [Substack creator migration journey](knowledge/segments/SUBSTACK-MIGRATION-JOURNEY.md): documented dependencies, proposed human journey, payment and podcast exceptions, and unanswered questions. Reviewed 1 December 2026.
- [segments/README.md](knowledge/segments/README.md): the customer groups beehiiv targets, read from its menus, footer, segment pages, logo wall and all 78 case studies, with an estimate of each group's size and share of plan revenue, tested from six points of view (2026-11-27). The math is in [segments/model.py](knowledge/segments/model.py). Raw pages are in [archive/raw/segments/](archive/raw/segments/README.md).
- [reports/README.md](knowledge/reports/README.md): beehiiv's own 2026 reports, read in full on 2026-11-27. [paid-newsletters-2026.md](knowledge/reports/paid-newsletters-2026.md) covers readers paying writers (45 days to a paid tier, 0.62% median conversion, prices, churn and lifetime value by industry). [enterprise-2026.md](knowledge/reports/enterprise-2026.md) covers a selected 799-account enterprise population (104 days to the first dollar, growth milestones with imports, open rates by age and size, bought subscribers). [ai-in-content-2026.md](knowledge/reports/ai-in-content-2026.md) covers AI use on beehiiv (MCP calls by month and by feature, organizations per AI surface, AI bots and referrals). Raw text, images and chart numbers are in [archive/raw/reports/](archive/raw/reports/README.md).
- [market/README.md](knowledge/market/README.md): competitors and public numbers.
  - [metrics.md](knowledge/market/metrics.md): about 110 public numbers, each with a date and source. It also lists where numbers conflict and what is not public.
  - [competitors/BUSINESS-MODELS.md](knowledge/market/competitors/BUSINESS-MODELS.md): why beehiiv charges a flat fee, why Substack takes 10%, and the tradeoffs that may discourage switching models (2026-11-27). Raw pages in [archive/raw/comparison/business-models/](archive/raw/comparison/business-models/).
  - [competitors/positioning-map.html](knowledge/market/competitors/positioning-map.html): drawn positioning map in Eugene's layout, Eugene's final 2 by 2: destination or infrastructure, text first or video and audio first, rows newsletter first and video first (2026-11-27). Live page: https://claude.ai/artifact/VLSZRr2i9KHRtgsUtdo8so
  - [competitors/CONSOLIDATION.md](knowledge/market/competitors/CONSOLIDATION.md): what still sets beehiiv apart as the industry consolidates. Covers the Mailchimp sale, funding drying up, ad buyers getting bigger, how the market values networks against tools, what is hard to copy, and seven points of view (2026-11-27). Raw pages in [archive/raw/comparison/consolidation/](archive/raw/comparison/consolidation/).
  - [competitors/DIFFERENTIATION.md](knowledge/market/competitors/DIFFERENTIATION.md): why creators pick beehiiv over Kit, Substack and Ghost, where each rival wins, what each shipped from June to November 2026, out-of-date claims on the comparison pages, and where a new user meets each of beehiiv's strengths (2026-11-27). Raw pages in [archive/raw/comparison/](archive/raw/comparison/README.md).
  - [competitors/COMPARISON.md](knowledge/market/competitors/COMPARISON.md) compares the path from signup to first post on 5 platforms. One file each: [substack](knowledge/market/competitors/substack.md), [kit](knowledge/market/competitors/kit.md), [ghost](knowledge/market/competitors/ghost.md), [mailchimp](knowledge/market/competitors/mailchimp.md), and [beehiiv's own comparison pages](knowledge/market/competitors/beehiiv-comparisons.md).
- [market/media/README.md](knowledge/market/media/README.md): what the press, interviews and rivals' comparison pages said about beehiiv from June to November 2026. 11 findings. Raw pages are in [archive/raw/media/](archive/raw/media/INDEX.md).
- [market/sentiment/README.md](knowledge/market/sentiment/README.md): what users say. [reddit.md](knowledge/market/sentiment/reddit.md) quotes 32 threads. [first-posts.md](knowledge/market/sentiment/first-posts.md) follows 42 newsletters from Reddit posts since May 2026 to see who kept posting. [crawl-sample.md](knowledge/market/sentiment/crawl-sample.md) examines 259 crawl candidates and the limitations of blocked responses and sitemap dates (2026-11-27). Also [trustpilot.md](knowledge/market/sentiment/trustpilot.md) and [threads.md](knowledge/market/sentiment/threads.md). [THEMES.md](knowledge/market/sentiment/THEMES.md) is an early pass over 12 sources.
- [conversion/README.md](knowledge/conversion/README.md): how 22 tools turn free users into paying ones.
  - [pricing-matrix.md](knowledge/conversion/pricing-matrix.md) shows what each tool gives free and what it charges for. [ideas/POOL.md](knowledge/conversion/ideas/POOL.md) has 62 ideas drawn from 92 evidence cards, which live in [ideas/](knowledge/conversion/ideas/). [patterns.md](knowledge/conversion/patterns.md) has 9 patterns. [critique.md](knowledge/conversion/critique.md) checks the evidence and lists contradictions. [GAPS.md](knowledge/conversion/GAPS.md) lists what is missing.

## archive/ (kept as it was, out of the way)
- [archive/raw/](archive/raw/): the original source text and images, by area. Product has 400 articles and 2,979 images (278 MB). There are also beehiiv's own reports (archive/raw/reports), releases, founder newsletters and interviews, founder talk transcripts, CMO transcripts, market numbers, competitors, sentiment (Reddit threads and Trustpilot pages), panel, and conversion (about 160 sources with their indexes).
- [archive/conversion/](archive/conversion/): deep dives on companies and screens saved from Mobbin. The screens in `mobbin/outdated/` are older than 6 months. Never cite them.
- [archive/old-summaries/](archive/old-summaries/): each area's summary from before the reorganisation, with notes on coverage and cost.
- [archive/process/](archive/process/): the plan, the briefs for each research stream, each stream's insight inbox, the critique of the insight bank, recall tests, candidate lists and the costs of test runs.
- [archive/tools/](archive/tools/): scripts for fetching pages and Reddit threads, and scripts that check quotes.

## Shared audit and continuation

- [AGENTS.md](AGENTS.md): shared Claude and Codex startup, evidence, delegation, and publishing instructions.
- [knowledge/audit/README.md](knowledge/audit/README.md): current audit conclusions and source hierarchy.
- [knowledge/audit/case-audit.md](knowledge/audit/case-audit.md): independent arithmetic and counterexamples to unsupported case interpretations.
- [knowledge/audit/strategy-audit.md](knowledge/audit/strategy-audit.md): leadership, strategy, revenue, reports, and segment corrections.
- [knowledge/audit/market-methods-audit.md](knowledge/audit/market-methods-audit.md): competitors, sentiment, external patterns, and experiment-design corrections.
- [knowledge/audit/product-audit.md](knowledge/audit/product-audit.md): product documentation, UI evidence, and entitlement corrections.
- [knowledge/audit/DECISION-MODEL.md](knowledge/audit/DECISION-MODEL.md): strategic mechanisms, limits of integration, disciplinary challenges and Five Whys.
- [knowledge/audit/COVERAGE.md](knowledge/audit/COVERAGE.md): exact review depth and remaining coverage.
- [knowledge/audit/NEXT.md](knowledge/audit/NEXT.md): prioritized evidence gaps and continuation work.
- [knowledge/product/onboarding/live-account-observation-20261130.md](knowledge/product/onboarding/live-account-observation-20261130.md): direct read-only observations of the current authenticated account.
- [knowledge/product/subscriber-limit-on-trial.md](knowledge/product/subscriber-limit-on-trial.md): the 2,500 subscriber cap still applies during the trial, and where it bites (import, not send). Checked live on 1 December 2026.
- [knowledge/product/migration-through-mcp.md](knowledge/product/migration-through-mcp.md): which of the migrator steps beehiiv's MCP can do, on the 2 December list of 15 steps. It has no tool for the imports or the domain. Checked 2 December 2026.
- [archive/raw/audit](archive/raw/audit/): dated primary-source rechecks.
- [archive/process/audit-inventory.json](archive/process/audit-inventory.json): complete file inventory of the starting commit.
- [tools/audit](tools/audit/): reproducible inventory and independent case checks.

## Component library

- [Claude entry point](sites/beehiiv-component-library/CLAUDE.md): when to use the GitHub library and how to turn a PRD into a beehiiv-style prototype.

- [Live component library](https://beehiiv-component-library.evgeny-shigol.chatgpt.site): owner-private web guide with 36 component families, 61 states, design and content guidance, source captures, a PRD template, and three interactive examples. Published 4 December 2026.
- [Source and handoff](sites/beehiiv-component-library/README.md): implementation, validation, deployment location, fidelity limits, and next work.
- [Visual review](archive/process/design-system-visual-review-20261204.md) and [support review](archive/process/design-system-support-review-20261204.md): dated evidence behind this first release. Exact product tokens and the original font family remain unverified.

- [Newsletter live review](archive/process/design-system-newsletter-live-20261204.md) and [newsletter support image review](archive/process/design-system-newsletter-support-20261204.md): five live authoring stage surfaces and thirteen additional individually inspected support images for library version 2.

## Podcast import prototype

- [Working experience and developer handoff](case/experiments/podcast-import-prototype/README.md): the podcast PRD implemented with the shared library, including 25 local scenarios, error recovery, redirect verification, and Claude instructions.
- [Live prototype](https://beehiiv-podcast-import.evgeny-shigol.chatgpt.site) and [implementation overview](https://beehiiv-podcast-import.evgeny-shigol.chatgpt.site/handoff.html): owner-private previews. GitHub remains the canonical source.
- [Review and QA records](case/experiments/podcast-import-prototype/qa/): independent AI design and product reviews, repair cycles, model checks, and browser evidence. These are prototype checks, not beehiiv endorsements or proof of exact production tokens.
