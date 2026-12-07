# Questions that could change the case

> **Superseded, 7 December 2026:** moved out of case/ because it is no longer current. It holds questions from before the experiments were chosen. The current list of assumptions to check and research questions is [research questions](../../case/research-questions.md). The current plan is in [decisions](../../case/decisions.md).

> **Status, 5 December 2026:** research questions from before the experiments were chosen. They still hold as questions for beehiiv's data. The current plan is in [decisions](../../case/decisions.md). The assumptions to check and the ten research questions to run first, as of 7 December 2026, are in [research questions](../../case/research-questions.md).

Updated 30 November 2026, with answered items marked on 2 December 2026. The sharpest current questions, from the segment work of 1 December, are in the [playing field](playing-field.md#questions-that-change-the-field). Ask the few questions that change eligibility, prioritization or experiment design; do not bring an exhaustive interrogation to the panel. Public research cannot answer internal telemetry questions.

## Highest priority: definitions before diagnosis

1. What exactly qualifies as a genuine first publication, including web-only posts, imported archives, podcasts, scheduled sends and tests published through the normal flow? What is the unit: person, account, organization or publication?
2. Which observation windows apply to each event and the 90-day paid outcomes? Are the columns the same signup cohort? Which product version and plan rules should the case assume?
3. What are the overlaps and ordered event paths between creation, testing and publishing, by intent? Aggregate ratios do not identify transitions.
4. Among people intending to publish, how many attempt and fail, encounter empty eligible audiences, enter trust review, abandon without attempting, or recover later? Distinguish user-facing error from missing analytics.
5. What prior experiments, current roadmap work and actual product behavior would overlap the proposal?

## Choose the next question to match the hypothesis

| Hypothesis | Needed evidence |
|---|---|
| Readiness or recovery | Attempt-level failures, destination, eligibility, queued/terminal status, recovery and user comprehension |
| Writing assistance | Survey instrument and segment mix; prepared material; exposure counts and baseline definitions for AI/templates; genuine and repeat publication |
| Trial continuity | Actual entitlements at exposure/outcome, expiry behavior, upgrade timing and retained workflow use |
| Mobile continuity | Account-level device sequences, resumable state and outcomes after equal follow-up |
| Migration | Import eligibility/errors, field preservation, safe sending, eventual versus accelerated conversion |
| Revenue impact | Segment-level payment and publication cross-tab; pay-before-publish; retained paid outcomes and marginal costs |

## Answered or narrowed since 30 November

- **Trial entitlements and the subscriber cap.** Answered on 1 December 2026: the 14-day trial runs on the Free plan with its 2,500 subscriber cap, and an import over the cap is held in full until the user pays ([trial cap check](../../knowledge/product/subscriber-limit-on-trial.md)). Still open: how many migrator imports are held today.
- **How segments are assigned.** Narrowed on 1 December 2026: live onboarding asks "What are you building?" and lets one person pick several products, then asks list size, downloads or revenue ([screens](../raw/product/onboarding-what-are-you-building-20261201/README.md)). Still open: how the case gave each user one product and one intent.
- **Podcast moves.** Answered from the help center: a mover's first new episode reaches existing listeners only after the redirect at the old host, and beehiiv keeps "New episode" locked until it detects the redirect ([opportunity 1](../../case/experiments/opportunity-1-podcast-import.md)). Still open: how many podcast signups are moving a show. We use Eugene's assumption of 25%.

## What we can investigate directly

- A [November 30 observation](../../knowledge/product/onboarding/live-account-observation-20261130.md) now covers a live dashboard, automation entitlement banner, post list and existing draft overview. It was an existing account with a prior publication and trial, not clean first signup. The loaded editor and publish error were not observed.
- The earlier [November 24 signup](../../knowledge/product/onboarding/desktop-walkthrough.md) encountered a phone gate. That does not prove all routes or countries have the same requirement.
- Still needed: a clean target-segment first-post flow, comprehension of the final action, empty-audience recovery, interruption and return, and relevant mobile behavior. Use a designated test publication and explicit live-action scope before creating sends or public content.
- Documentation already supplies current plan distinctions, but conflicting scheduling timezone and subscriber-status rules remain in the [product audit](../../knowledge/audit/product-audit.md). A controlled test needs to distinguish display timezone from the scheduled instant.
- Public complaints and reviews are covered as qualitative evidence. Interviews with intending non-publishers and successful peers would be stronger evidence of mechanisms; they have not been conducted.

## Bottom line

Define the population and outcome, establish the real failing task, and check what already exists. Then request the smallest additional data cut that could change the chosen experiment. Since 30 November, the trial cap and the multi-product onboarding have been checked live, so the open questions now centre on held imports, how the case assigned one segment per user, and how many podcast signups are moving a show.
