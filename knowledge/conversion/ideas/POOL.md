# Idea pool (merged)

Built 2026-11-24 (CP1, synthesis agent) from 85 idea cards: A01-A20 (AI companies), C01-C25 (creator companies), P01-P27 (practitioners, benchmarks, academic), M01-M13 (product screens). Duplicates across prefixes are merged into one row. **85 cards became 55 rows; 7 pricing cards (X01-X07) added after CP1 as I56-I62, 62 rows in all.** No card was deleted; each card now ends with a "CP1" line naming its row.

**This is a sorting aid, not a pick list.** Knowledge phase only (Eugene, 2026-11-24): the transfer tag says which `case/insights.md` cluster an idea touches, nothing more.

## How to read a row
- **Stage** and **mechanism** use the taxonomy in [PLAN.md](../../../archive/process/conversion/PLAN.md) §5.
- **Ev** = evidence grade after the CP1 audit. A = randomized experiment or clearly identified quasi-experiment (state which); before/after alone is B at best; B = company-stated result with a number and a base; C = practitioner or company claim with a mechanism but no number or no base; D = our inference or a screen with no outcome. A merged row takes the grade of its strongest card.
- **Transfer** = how directly the idea touches beehiiv's first post (H/M/L), with the [case/insights.md](../../../archive/superseded/insights.md) cluster numbers it touches: 1 AI help gated on free · 2 gates and trust checks · 3 five-tab journey · 4 breadth pulls away · 5 too few subscribers · 6 mobile signup, desktop publish · 7 tests and what the metric counts · 8 human help · 9 migrators · 10 leadership lens (incl. "Powered by beehiiv" loop) · 11 don't know what to write. "none" = touches no cluster.
- **Score** = evidence (A4 B3 C2 D1) × transfer (H3 M2 L1), +1 if any source company is AI-native or creator (Eugene's tie-break). Effort is shown, not divided in.
- **Sort:** score, then evidence, then number of merged cards. One manual tie-break: I03 (P22, backed by a 200-product survey) above I04 (C07, one company).

## Evidence regrades at CP1 (21 cards)
Rule: a result with no number, or a number with no base (no denominator, sample or period), is C, not B; company-stated before/after numbers with no control are B, not A.
- **B → C (18):** A01, A02, A03, A04, A08, A09, A15, A17, A20, C01, C02, C03, C08, C09, C11, P01, P05, P10.
- **A → B (3):** C04 (Duolingo A/B tests "good for revenue", no figures), C05 (Kit 4.5-5% vs a 3% internal plan, founder-stated, no control), C06 (the $480,000 counterfactual is Barry's estimate).
- After the audit only **2 cards are A**, one randomized bookseller field experiment (P15) and one observational iOS-game difference-in-differences study (P16). Games are software. Neither is a published SaaS randomized experiment in this 92-card pool. Reasons per card: [critique.md](../critique.md) §e.

## Pool
| Id | Cards | Idea | Stage | Mechanism | Ev | Transfer (clusters) | Effort | Company type | Score |
|---|---|---|---|---|---|---|---|---|---|
| I01 | A05, A15 | AI makes the first result; the agent is the onboarding path | first value | reduce effort | B | H (1, 11, 3) | M | AI-native | 10 |
| I02 | C05, C09 | High free cap; charge for features and setup breadth, not core volume | setup → upgrade moment | limits and packaging | B | H (5, 1) | M | creator | 10 |
| I03 | P22 | Try before signup (ungated product) | signup → first value | reduce effort | B | H (2, 6) | M | AI-native | 10 |
| I04 | C07 | Signup survey that finds and fills a missing prerequisite | signup → setup | reduce effort | B | H (9, 11, 4) | M | creator | 10 |
| I05 | P27, A09 | Define activation as the milestone that predicts paying, then cut steps to it | setup → first value | reduce effort; timing and triggers | B | H (7, 3, 4) | M | classic | 9 |
| I06 | C04 | Fold an AI feature into the base paid tier once its cost falls | upgrade moment | limits and packaging | B | H (1) | M | classic | 9 |
| I07 | P07 | Day zero decides: the aha and the offer in the first session | first value → payment | reduce effort; timing and triggers | B | H (3, 4, 7) | M | classic | 9 |
| I08 | P09 | Trial length should match time to value | first value → payment | show premium value | B | H (1, 7) | S | classic | 9 |
| I09 | A11, A01, P04 | Generous free tier valued as marketing and distribution | repeat value → upgrade moment | limits and packaging; network effects | B | M (10, 5) | M | AI-native, classic | 7 |
| I10 | C16 | Free membership as a landing spot for followers | signup | network effects | B | M (5) | M | creator | 7 |
| I11 | C12 | The free post is the pitch (creator-to-reader conversion) | first value → upgrade moment | raise motivation | C | H (5, 11) | S | creator | 7 |
| I12 | C19 | Network priority as an upgrade carrot | upgrade moment | network effects | C | H (5, 10) | L | creator | 7 |
| I13 | A14, C08, M07 | Free recipients and viewers; the paid unit is the creator | first value → upgrade moment | network effects | B | M (10) | M | classic | 6 |
| I14 | P11, M01, C02 | Honest trial terms: $0 due today, a dated timeline, a reminder before charging | payment | remove risk | B | M (2) | S | classic | 6 |
| I15 | C11, P23 | Human help on top of self-serve, routed by intent and product signals | upgrade moment | human help | B | M (8, 9) | L | classic | 6 |
| I16 | P02, M02 | Card up front vs card-free trial | signup → payment | remove risk; raise motivation | B | M (2) | S | classic | 6 |
| I17 | P08 | Paywall exposure rate: make sure users see the offer at all | upgrade moment | timing and triggers | B | M (1) | S | classic | 6 |
| I18 | P17 | Referral with a tuned incentive, sometimes none | repeat value → upgrade moment | network effects | B | M (10) | M | classic | 6 |
| I19 | P26 | Benchmarks: ranges by model on a cohort, not one 'good' number | payment | (yardstick) | B | M (7) | S | classic | 6 |
| I20 | P05, P14 | Calibrate the free line: the aha stays free; charge for moat, sticky and sophistication features | upgrade moment | limits and packaging | C | H (1, 4) | M | classic | 6 |
| I21 | A03, A16 | Charge for output with credits, not seats | payment | limits and packaging | C | M (1) | L | AI-native | 5 |
| I22 | C03, P24 | Never take from free: protect free value from experiment erosion | upgrade moment | limits and packaging | C | M (1, 10) | S | creator, classic | 5 |
| I23 | P18, A17 | AI makes free costly: cap, meter, or close free use | signup → upgrade moment | limits and packaging | C | M (1) | M | AI-native | 5 |
| I24 | A02 | Time-limited free cohorts through partners and communities | signup → payment | show premium value | C | M (9, 10) | M | AI-native, creator | 5 |
| I25 | C13 | One-tap subscribe from stored payment plus a network feed | payment | reduce effort | C | M (5) | L | creator | 5 |
| I26 | C14 | Instant trial and targeted offers to high-potential readers | upgrade moment | timing and triggers | C | M (5) | S | creator | 5 |
| I27 | C20 | Pay the creator so the bill is small against income | payment → retention | network effects | C | M (5) | L | creator | 5 |
| I28 | P15 | A pricier top tier makes the middle tier sell (compromise effect) | payment | limits and packaging | A | L (none) | S | classic | 4 |
| I29 | P16 | A free version can raise demand for the paid one (sampling) | signup → first value | show premium value | A | L (none) | M | classic | 4 |
| I30 | C17, M12, M13 | Make cancel a downsize: free landing spot, cheaper plan, show the delta | first-paid-month retention | remove risk | B | L (none) | S | creator | 4 |
| I31 | A12, C24 | A small one-off payment before any subscription | setup → payment | limits and packaging; remove risk | B | L (5) | M | creator, classic | 4 |
| I32 | A18, A20 | Change pricing often, but announce it and protect trust | payment | limits and packaging | B | L (none) | M | AI-native | 4 |
| I33 | C21, M08 | Take a cut of creator revenue; lower fees as the upgrade | payment | limits and packaging | B | L (5, 10) | L | creator | 4 |
| I34 | C06 | Stage a free-plan rollout to protect existing revenue | upgrade moment | limits and packaging | B | L (none) | S | creator | 4 |
| I35 | C22 | Free software, paid hassle removed (managed hosting) | upgrade moment | limits and packaging | B | L (none) | L | creator | 4 |
| I36 | C01, P12 | Offer, and later re-offer, a paid trial to existing free users | upgrade moment | show premium value; timing and triggers | C | M (1) | M | classic | 4 |
| I37 | P01, P20 | Reverse trial: paid features first, then drop to free | first value → upgrade moment | show premium value | C | M (1) | M | classic | 4 |
| I38 | P03, C10 | Pick freemium, trial or reverse trial by goal, time to aha and cost per free user | signup → repeat value | limits and packaging; timing and triggers | C | M (1) | S | classic | 4 |
| I39 | P19, C25 | Monetise after the magic moment; gate a superpower or pacing limit, not content | upgrade moment | timing and triggers; limits and packaging | C | M (7) | M | classic | 4 |
| I40 | A10 | Paid activation by adoption state: two paths for new payers | first-paid-month retention | timing and triggers | C | M (7) | M | classic | 4 |
| I41 | A13 | Bundle AI into a higher tier to force whole-team upgrades | upgrade moment | limits and packaging | C | M (1) | S | classic | 4 |
| I42 | C23 | Model-chosen house ads for the paid plan at natural pauses | upgrade moment | timing and triggers | C | M (1) | M | classic | 4 |
| I43 | P21 | Friction can filter for commitment | signup → setup | raise motivation | C | M (2) | M | classic | 4 |
| I44 | A07 | Brand badge on free output; removing it is a paid feature | upgrade moment | network effects | D | H (10, 5) | S | AI-native | 4 |
| I45 | C18 | Show the locked feature so the upgrade is visible | upgrade moment | show premium value | D | H (1) | S | creator | 4 |
| I46 | P06 | Hard paywall vs freemium: 5x conversion, same year-one retention | payment | timing and triggers | B | L (none) | M | classic | 3 |
| I47 | P13 | Default to annual; anchor on the monthly equivalent | payment | reduce effort | B | L (none) | S | classic | 3 |
| I48 | A19, M09 | Cheap middle tier; ads on free and cheap tiers | upgrade moment | limits and packaging | C | L (none) | L | AI-native | 3 |
| I49 | P10, M03 | Discounted or paid first period instead of a free trial | payment | remove risk; timing and triggers | C | L (none) | M | AI-native, classic | 3 |
| I50 | A04 | Top-ups beside subscriptions | payment | limits and packaging | C | L (none) | S | AI-native | 3 |
| I51 | A08 | Have checkout and packaging ready before the viral moment (counter-case) | payment | remove risk | C | L (none) | S | AI-native | 3 |
| I52 | A06, M06, M10 | Shape of the free AI allowance: daily refresh, lifetime pool, or expiring bonus | upgrade moment | limits and packaging | D | M (1) | S | AI-native | 3 |
| I53 | M04, M11, M05 | Visible usage meters; the limit-hit prompt names the next tier | upgrade moment | limits and packaging | D | M (1) | S | AI-native | 3 |
| I54 | C15 | A concrete first paid deliverable, launched early | payment | raise motivation | D | M (11) | S | creator | 3 |
| I55 | P25 | Goal-gradient: show progress toward a goal | repeat value | raise motivation | D | L (none) | S | classic | 1 |

## Merges (why these cards are one idea)
- **I01** A05 + A15: the same move (AI produces the first result so the beginner skips learning the tool) seen at Gamma and Descript.
- **I02** C05 + C09: Kit's high subscriber cap and Calendly's event-type gate are both "don't meter the core use, charge for breadth and features".
- **I05** P27 + A09: Airtable/ProductLed beginner milestone and Notion's paid-predicting leading indicators are one activation definition move.
- **I09** A11 + A01 + P04: Canva, Lovable and Verna's indirect-value argument all treat free as distribution.
- Single-card rows stay single because no other card shares the mechanism.
- **I10 vs I23:** C16 (followers become free members) stays apart from C17/M12/M13 (cancel becomes a downsize) because the stage differs.
- Opposite moves on the same lever are **not** merged, so the contradiction stays visible: C04 (AI down to the core tier) vs A13 (AI up to a higher tier); P08 (paywall early) vs P19 (paywall after the magic moment); P21 (friction filters) vs P22 (ungated).

## Added after CP1: pricing matrix cards (2026-11-24)
From [pricing-matrix.md](../pricing-matrix.md) (22 tools, live pages 2026-11-24). Not merged into rows above because each is a distinct packaging fence. Scored with the same formula.

| Id | Cards | Idea | Stage | Mechanism | Ev | Transfer (clusters) | Effort | Company type | Score |
|---|---|---|---|---|---|---|---|---|---|
| I56 | X06 | Monetization free with a fee (Kit 3.5%+30c, Substack 10%) vs gated behind a paid plan (beehiiv Lite $49, Ghost Publisher $29) | upgrade moment | limits and packaging | D | H (5, 1) | M | creator | 4 |
| I57 | X01 | Watermark or branding removal as the first paid unlock (6 of 8 video tools) | upgrade moment | limits and packaging | D | M (10) | S | AI-native, creator | 3 |
| I58 | X02 | Free credits granted once, never renewed (Runway 125, Gamma 400, Async 10, Descript AI since 2025-09) | first value → upgrade | show premium value | D | M (1) | S | AI-native | 3 |
| I59 | X03 | Renewing free allowance sized as a share of the first paid plan (Suno 60%, Opus 40%, ElevenLabs 33%, Lovable 23%) | habit → upgrade | limits and packaging | D | M (1) | S | AI-native | 3 |
| I60 | X04 | Rights fence: free for personal use, paid for commercial (Suno, ElevenLabs) | upgrade moment | limits and packaging | D | M (5) | S | AI-native | 3 |
| I61 | X07 | Price in the user's unit, not credits (ElevenReader listening time) | payment | reduce effort | C | L (none) | S | AI-native | 3 |
| I62 | X05 | Same credits, features priced at the next tier (Lovable Business $50 = Pro's 100 credits) | expansion | limits and packaging | D | L (none) | S | AI-native | 2 |

## Bottom line

The original 85 idea cards merged into 55 rows; 7 added pricing cards brought the total to 92 cards and 62 distinct ideas, ranked by how strong the evidence is and how directly each touches beehiiv's first post. The top-scored ideas are AI that makes the first result, a high free limit that charges for breadth, and letting people try before signing up. One card reports a randomized bookseller experiment and one an observational iOS-game quasi-experiment. The ranking sorts candidate ideas; it does not establish their effects on beehiiv.
