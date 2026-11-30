# Evidence audit and working knowledge

This audit began on 30 November 2026 to make the repository dependable for Eugene’s beehiiv Growth PM hiring project. It challenges earlier research, checks important claims against their sources, and records what remains unknown. GitHub is the shared source of truth. [AGENTS.md](../../AGENTS.md) and [CLAUDE.md](../../CLAUDE.md) make these corrections part of project startup for future work.

Start with [BRIEF.md](../../BRIEF.md). Use the audit below when a claim affects prioritization, a business case or the interview story. [COVERAGE.md](COVERAGE.md) is the authority on review depth: all 1,899 original Markdown files were read, all 3,419 saved images individually inspected, and the four-page case PDF read and visually checked. Structured-artifact, legibility and linked-media limits remain explicit. No claim is made that every file or image has been read several times.

## Findings that change decisions

| Finding | Why it matters | Detailed evidence |
|---|---|---|
| The case columns are not a sequential funnel | The supposed final-step bottleneck is not identified. Two valid overlap allocations reverse the segment ranking. | [Case audit](case-audit.md), [independent arithmetic](../../tools/audit/check_case.py) |
| The 8.44 paid-rate ratio is an association | The 2.16 and 4.68 models do not recover a causal effect or a measured percentage of confounding. | [Case audit](case-audit.md) |
| Audience medians describe eventual first senders | Twelve subscribers does not establish that most non-publishers have empty lists. | [Case audit](case-audit.md) |
| Device shares are unmatched margins | Zero individual device switchers fits the case. Investigate continuity because the role names it, without inventing a measured population. | [Case audit](case-audit.md), [role](../../case/role.md) |
| Five tabs are not five required visits | Current documentation permits direct Review navigation and hides irrelevant tabs. A shorter flow needs an observed problem. | [Product audit](product-audit.md) |
| Current writing controls and trial explanations already exist | A proposal must show the incremental improvement over the actual starting state. The November 30 account is not clean first signup. | [Live observation](../product/onboarding/live-account-observation-20261130.md) |
| Founder AI views depend on the task | Editing, curation, setup and replacing personal authorship are different proposals. A blanket prohibition is unsupported. | [Strategy audit](strategy-audit.md) |
| Revenue figures mix different measures and periods | Creator earnings, company revenue, recurring revenue, cash and marketplace volume cannot be silently combined. | [Revenue map](../revenue/README.md), [strategy audit](strategy-audit.md) |
| Comparison pages contain adversarial and stale claims | Verify capabilities with the competitor’s current documentation and actual task behavior. | [Market audit](market-methods-audit.md) |
| Experiment capacity includes outcome maturation | Enrollment alone overstates the number of serial experiments a team can complete. | [Methods](../methods/SIZING.md), [market audit](market-methods-audit.md) |
| Report charts can contradict their own labels | Use explicit values and populations; visual polish is not validation. | [Strategy audit](strategy-audit.md), [product audit](product-audit.md) |

The [decision model](DECISION-MODEL.md) connects these corrections to growth mechanisms, customer outcomes and questions for the hiring project.

The [visual findings](VISUAL-FINDINGS.md) add concrete interface evidence: immediate publication behind a Schedule action, imports that are completed but held, zero-dollar orders marked paid, conflicting rate labels, and existing inline setup controls. These are dated-source observations and questions for current testing, not measured usability failures.

## The working strategic model

Our interpretation, rather than a disclosed internal strategy: beehiiv can create value by helping a publisher build an owned audience, operate a publishing business and earn from that audience. Adjacent formats and AI can make those jobs easier and increase the value of a shared system. The same expansion can introduce choice, complexity and trust problems. [Leadership and product evidence](strategy-audit.md) supports investigating both sides.

Keep three economic actors distinct. beehiiv needs retained paying customers and sustainable marketplace economics. Publishers need a useful audience and a viable business. Advertisers need credible reach and outcomes. More of one proxy does not automatically benefit all three. A first-post experiment should connect to repeat customer value and preserve audience quality; it does not need to redesign the whole business.

The corresponding question for the hiring project is: **which intending customer cannot complete which meaningful job, what prevents completion, and what is the smallest change that would establish a better outcome?** This is a decision framework, not a selected solution.

## Evidence has two dimensions

| Provenance | What it establishes | What it does not establish alone |
|---|---|---|
| Actual hiring assignment | Required deliverables and supplied illustrative data | Current production cohort performance |
| Direct product observation | Behavior in the observed account, state and session | Universality, prevalence or conversion impact |
| Official documentation | Stated rules and supported capabilities | Perfect consistency or current behavior in every state |
| Founder or company statement | What the speaker reported at that date | Audited accounting, causal lift or every employee’s opinion |
| Customer report | A reported experience and useful language | Incidence across all customers or verified root cause |
| Independent arithmetic | Consequences of specified inputs and assumptions | Correctness of missing definitions or causal assumptions |
| Model or analogy | A possible mechanism or scenario | A measured beehiiv result |

Record confidence in the claim separately from confidence in the causal interpretation. “High confidence that the help article says this” can coexist with “unknown prevalence and unknown effect.” A website’s retrieval date is not the launch date of every feature or the capture date of its screenshots.

## Committee review

The user authorizes independent agents and PM, design, engineering, CEO and investor perspectives. The reviews here are simulated disciplinary challenges, not conversations with actual beehiiv employees or investors.

- **PM:** define the segment, job and incremental benefit. The strongest opposing case may be weak intent or acquisition fit rather than bad onboarding.
- **Designer:** test users’ understanding of saved, public, scheduled and emailed states. Fewer visible controls can also hide important choices.
- **Engineer:** trace the state machine, eligibility changes, permissions and retries. Some friction protects recipients, data and trust.
- **Data:** define the experimental unit, denominators, event order, exposure and maturity. Do not condition the main comparison on behavior caused by the treatment.
- **CEO:** explain why this change deserves scarce team capacity and how it fits work already underway.
- **Investor:** distinguish durable retained value from payment pull-forward, gross volume and a short-lived activation spike.

The [product](product-audit.md), [strategy](strategy-audit.md) and [market](market-methods-audit.md) audits record opposing hypotheses and minimum discriminating tests. Agreement among agents is not independent customer evidence.

## Five Whys without invented certainty

For each step, write the observation, at least one alternative explanation, and the next test. Stop when the evidence runs out. For example, an intending writer may fail because of an empty eligible audience, but that does not establish why the audience was empty or why the writer did not recover. “They lacked confidence” is not a discovered root cause merely because it is the fifth answer.

The method should change our action: inspect actual failures before redesigning the final button, observe successful users before removing defaults, and compare repeat outcomes before declaring a first-post lift valuable. Detailed examples are in all four audit notes.

## How to keep this useful

1. Save dated sources or concise sourced verification notes, with URL and retrieval limits.
2. Update the canonical area page when new evidence reverses a claim. Update BRIEF when the headline changes.
3. Keep hypotheses and forecasts explicitly separate from observed facts.
4. Add a review receipt only for material actually read or viewed. Preserve raw sources and historical snapshots.
5. Run relevant arithmetic and link checks, review the diff, then synchronize GitHub without overwriting other work.

The [next-work list](NEXT.md) prioritizes evidence that can change a decision. The [challenge questions](RECALL.md) test whether future answers preserve the distinctions found here.

## Bottom line

The captured text and image pass is complete, with explicit limits for machine payloads, unreadable details and linked media. This repository now has a shared audit layer so future work can build on the corrections instead of repeating the earlier overclaims.
