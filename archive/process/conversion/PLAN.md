# Plan: free-to-paid conversion knowledge base

Status: **first pass complete 2026-11-24 18:01 Tbilisi** (started 17:35). Outputs: SUMMARY.md (v2), ideas/POOL.md (62 rows), pricing-matrix.md, patterns.md, critique.md, GAPS.md, recall-test.md. Eugene, 17:32: "Investigate articles, videos, and anything on the topic of converting free to paid from the best companies" and use the Mobbin connector to look at the actual experience. Recommended defaults taken: full plan, company list as below, +1 tie-break kept.
Thread: "Plan free-to-paid conversion research". Eugene, 2026-11-24: "I'm not a big fan of just copy-pasting tactics. I just want us to have a pool of ideas... hopefully those that score more are AI-native companies, creator economy companies."

## 1. Goal and limits
- **Goal:** a pool of conversion ideas, each with the reason it worked, the conditions it needs, and how strong the evidence is. Weighted toward AI-native and creator-economy companies.
- **Covers the whole path from free to paid:** activation and the aha moment, PLG, pricing and packaging, paywalls, trials vs freemium vs reverse trials, lifecycle and upgrade triggers, sales-assist, retention of new payers.
- **Not in scope:** solving the beehiiv case or picking experiments (knowledge phase rule, Eugene 2026-11-24). Ideas get a transferability tag so we can connect dots later, nothing more.
- **Output:** `knowledge/conversion/` in this repo, raw extracts included (repo rule).

## 2. Folder layout
| Path | Holds |
|---|---|
| `PLAN.md` | This plan |
| `../../../knowledge/conversion/README.md` | What matters most, 1 page, written last |
| `sources/INDEX.md` | Every source: tier, link, date, read or skipped with reason |
| `../../raw/conversion/raw/` | Verbatim text via `archive/tools/fetch_raw.py` |
| `companies/<name>.md` | One file per company: model, numbers, moves, sources |
| `../../../knowledge/conversion/ideas/POOL.md` | The idea pool table (one row per idea, with scores) |
| `ideas/<id>.md` | Idea cards (format in section 5) |
| `../../../knowledge/conversion/patterns.md` | Cross-company patterns ("this works when...") and counter-cases |
| `../../conversion/mobbin/` | Screen and flow notes per company, with image previews |
| `../../../knowledge/conversion/critique.md` | Checkpoint notes |

## 3. Sources, in tiers
Evidence strength follows the tier. Text only, no images (images made S1 cost 5x more per article).

| Tier | What | Examples | Why read it |
|---|---|---|---|
| T1 Disclosed numbers | S-1s, 10-Ks, shareholder letters, open dashboards | Figma S-1 (2025), Duolingo shareholder letters, Dropbox, Slack, Zoom S-1s, Kit/ConvertKit open metrics, Ghost, Gumroad (Sahil's public notes), Substack published stats | Real free-to-paid rates, paid share, what management credits |
| T2 Benchmarks | Survey and dataset reports | OpenView PLG benchmarks (archive), Kyle Poyar's Growth Unhinged surveys, RevenueCat State of Subscription Apps, Superwall paywall data, ProfitWell/Paddle pricing studies, ChartMogul, Amplitude/Mixpanel product benchmarks | Ranges for "normal", trial vs freemium splits |
| T3 Practitioner writing | Named operators explaining what they did | Lenny's Newsletter (and podcast transcripts), Elena Verna, Reforge (Casey Winters, Brian Balfour), Kyle Poyar, Wes Bush/ProductLed, Andrew Chen, a16z, Patrick Campbell | The "why it worked" and the conditions |
| T4 Company voices | Growth/eng blogs, founder interviews, conference talks | Canva, Notion, Figma Config, Descript, Gamma (Grant Lee), Lovable (Anton Osika), Cursor, Midjourney, OpenAI pricing changes, Calendly | First-hand mechanism, often without numbers |
| T5 Academic | Peer-reviewed freemium and pricing work | Gu, Kannan & Ma (2018) on selling premium in freemium; Kumar, HBR "Making Freemium Work" (2014); work on reverse trials, default effects, endowment, goal-gradient | Causal evidence and boundary conditions |
| T4b Videos and podcasts | Transcripts of talks and interviews (YouTube auto-captions, Lenny's Podcast transcripts) | Canva, Notion, Figma, Gamma, Lovable, Descript founders and growth leads; Elena Verna, Kyle Poyar talks | Mechanisms told first-hand. Transcripts saved to `../../raw/conversion/raw/` |
| T7 Product experience (Mobbin) | Real screens and flows: onboarding to first value, paywalls, upgrade prompts, pricing modals, trial ends, cancel flows | Every Tier A company that Mobbin has, plus Tier B where useful | What users actually see. **Only flows captured in the last 6 months, on or after 2026-05-24** (Eugene, 2026-11-24 17:39, widened from 3 months at 17:39); older ones are listed in `../../conversion/mobbin/outdated/INDEX.md` and never cited. Where none is recent, the live logged-out pages are read in the browser instead |
| T6 Community | Indie Hackers, X, Hacker News | Founders sharing paywall tests and pricing changes | Counter-cases and failures. Reddit is blocked from cloud and Eugene's Mac (S4 finding), so skipped |

Discovery: web search per company and per topic, then a source list in `sources/INDEX.md` before any deep reading.

## 4. Companies: how picked and weighted
Each candidate gets points: creator economy (+2), AI-native (+2), solves a blank-page or first-creation problem (+2, the closest analogue to beehiiv's first post), publishes numbers (+1), freemium or reverse trial model (+1), link to beehiiv's leaders (+1, e.g. Calendly is CMO Darren Chait's former company).

**Tier A, deep (about 4 sources each), 10 companies:** Canva, Gamma, Notion, Substack, Kit, Descript, Lovable, Figma, Calendly, Duolingo (not creator or AI-first, but the best-documented freemium conversion story; kept as the control).
**Tier B, light (1 to 2 sources each), up to 14:** Cursor, ChatGPT, Midjourney, Patreon, Gumroad, Ghost, Linktree, Beacons, Medium, Loom, Grammarly, Dropbox, Slack, CapCut.
**Tier C, only for one mechanism:** anyone a Tier A/B source points to as the best example of a specific move.

Tier B runs only if Tier A is still adding new ideas (saturation rule, section 8).

## 5. Taxonomy and idea cards
**Axis 1, funnel stage:** signup → setup → first value (aha) → repeat value (habit) → upgrade moment → payment → first-paid-month retention.
**Axis 2, mechanism:** reduce effort (defaults, templates, AI first draft) · raise motivation (goals, commitment, social proof) · timing and triggers (lifecycle, in-product prompts) · show premium value (reverse trial, previews, credits) · limits and packaging (what's free, value metric, usage meters) · human help (concierge, community, sales-assist) · network effects (audience, referrals, discovery) · remove risk (guarantees, test sends, undo).
**Tags:** model (freemium, trial, reverse trial, usage or credit based), segment (beginner, switcher, team), company type (AI-native, creator, classic SaaS).

**Idea card fields:** name; the move in one line; why it works (the behavioural or economic reason); conditions it needs, and when it fails; where seen (companies, links); evidence grade; counter-evidence; transfer to beehiiv's first post (H/M/L, with the `case/insights.md` cluster it touches); effort (S/M/L); "copy trap" (what breaks if copied without the conditions).

**Evidence grade:** A = controlled test or disclosed before/after numbers; B = company-stated result; C = practitioner claim with a mechanism; D = our inference.
**Pool score** (for sorting only, not for picking experiments): evidence (A=4 to D=1) × transfer (H=3, M=2, L=1), with effort shown beside it, not divided in. A +1 tie-break for AI-native or creator sources, as Eugene asked.

## 6. How it runs
| Phase | What | Who does the reading |
|---|---|---|
| 0. Source list | Searches per company and topic; `sources/INDEX.md` with about 120 candidates, tiered | Sonnet agent, search only |
| 1. Pilot | Gamma + Substack + 5 practitioner pieces + 1 S-1 section; cards written | Sonnet extracts; Opus checks cards |
| CP0 | Cost per useful idea, card quality; re-estimate the rest | Opus |
| 2. Tier A + core practitioner + T1/T5 | Raw fetch by script, extraction to company files and cards | 4 Sonnet agents in parallel; Haiku for raw cleanup |
| CP1 | Critique (section 7); decide on Tier B by saturation | Opus |
| 3. Tier B (if it passes) | Light reads | Sonnet/Haiku |
| 4. Synthesis | `POOL.md`, `../../../knowledge/conversion/patterns.md`, `../../../knowledge/conversion/README.md` | Opus |
| CP2 | Final critique and recall test | Opus |

Raw pages are fetched by `archive/tools/fetch_raw.py`, which costs no model tokens. Long filings are read for the relevant sections only (business model, key metrics, risk factors on conversion).

## 7. Self-critique checkpoints
- **CP0 (after pilot):** are cards giving reasons and conditions, or just tactics? Cost per useful idea against the estimate.
- **CP1 (after Tier A):**
  1. Survivorship bias: for each top pattern, find at least one company where it failed or backfired.
  2. "Already exists" check: does beehiiv already do this? Checked against `knowledge/product/` and `knowledge/releases/`.
  3. Four hats: CEO (does it build a moat or just copy?), PM (which metric moves, which segment), engineer (what it takes to build), designer (what the user sees).
  4. Five whys on the three highest-scored ideas: is the claimed reason the real reason?
- **CP2 (final):** contradictions between sources listed, not hidden; every number has source and date; 15-question recall test; coverage reported as N of M sources and companies, with gaps and reasons.

## 8. Cost and time (estimates, not measured)
Basis: S1 measured about 14K tokens per text-only article (2026-11-24), and S1 overall came in 3x over its first estimate, so the pilot re-measures before the bulk run.

| Phase | Items | Tokens (estimate) |
|---|---|---|
| 0. Source list | about 40 searches | 0.3M |
| 1. Pilot | 8 sources | 0.15M |
| 2. Tier A + core | about 70 sources (10 filings at about 40K) | 1.3M |
| 3. Tier B | about 25 sources | 0.35M |
| 4. Synthesis + checkpoints | Opus | 0.5M |
| **Total** | about 105 sources | **about 2.6M, range 2 to 4M** |

- Wall time: about 4 hours with 4 agents in parallel (pilot 30 min, Tier A 2 hours, synthesis and critique 1 to 1.5 hours).
- Share of the weekly plan: unknown, I can't read plan usage from here; this is roughly a sixth of S1's 16.5M estimate.
- **Saturation rule (main cost control):** stop a tier when 3 sources in a row add no new idea or condition; list the rest as skipped with the reason.
- **Lean option** if cost matters more: Tier A only plus 25 core practitioner pieces, no Tier B, about 1.5M tokens and 2.5 hours.

## 9. Questions for Eugene's review
1. Company list: anything to add or drop? (Calendly is in Tier A for Darren's language.)
2. Full plan (about 2.6M tokens) or the lean option (about 1.5M)? Recommendation: full, with the saturation rule cutting it short if sources repeat.
3. Should the pool score include the +1 for AI-native and creator sources, or keep them as a filter only?
