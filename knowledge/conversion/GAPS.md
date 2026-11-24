# Gaps and saturation (CP1)

Written 2026-11-24 by the synthesis agent. **This is a recommendation to the coordinator, not action taken.** For each gap: what is weak or missing, and whether filling it would likely add *new ideas* (not just more detail), judged by saturation.

## How saturated is the pool?
Measured from [ideas/POOL.md](ideas/POOL.md) (85 cards, 55 rows):

| Source stream | Cards | Rows only this stream found | Cards that landed in a row shared with another stream |
|---|---|---|---|
| Practitioners, benchmarks, academic (P) | 27 | 14 | 13 |
| Creator companies (C) | 25 | 14 | 11 |
| AI companies (A) | 20 | 9 | 11 |
| Product screens, Mobbin and live pages (M) | 13 | 1 | 12 |

- 30 of 85 cards (35%) repeat an idea another card already had. The Mobbin probe (M10-M13) added 4 cards and 0 new rows: every one merged into an existing idea.
- The agents' own saturation notes agree: the trial vs freemium vs reverse-trial topic stopped adding conditions after about 8 sources (`../../archive/raw/conversion/INDEX-practitioners.md`); Lovable and Gamma stopped after about 4 sources each (`../../archive/raw/conversion/INDEX-companies-ai.md`); of the 5 light-pass creator companies, Linktree and Medium only added to existing ideas (C03, C21, C20), while Patreon (C16) and Ghost (C22) gave one new idea each.
- **Reading:** pricing, packaging, trials and paywalls are saturated. The one area still thin is the first-creation moment (how products help a beginner make their first thing), which is the closest analogue to beehiiv's first post and has only 2 cards (A05, A15) plus C07.

## Gaps, with a recommendation each
| # | Gap | Why it matters | Would filling it add new ideas? | Recommendation |
|---|---|---|---|---|
| 1 | **First-creation help screens** (empty states, starter templates, first-project guidance, first publish or share). The Mobbin template empty-state search returned only undated screens; first-publish moments were never searched (`../../archive/conversion/mobbin/PATTERNS.md`). | Closest analogue to the first post; only A05, A15, C07 touch it. | **Likely yes.** This is the one unsaturated topic. | Fill it, but not through Mobbin (about 94% of its screens are undated and fail the freshness rule). Use live, logged-out or free-account walkthroughs dated today of 4-5 products: Gamma, Canva, Substack, Kit, Beacons. Text notes plus screenshots. |
| 2 | **Video and podcast transcripts blocked.** YouTube transcripts failed (IP block, and the install was denied); Lenny's Podcast transcripts are paywalled; a public GitHub mirror of 8 transcripts (Gamma, Lovable, Figma, Canva, Notion, Cursor, OpenAI) was refused by the permission classifier (`../../archive/raw/conversion/INDEX-companies-ai.md`, `../../archive/raw/conversion/INDEX-practitioners.md`). | First-hand reasons from founders and growth leads. | **Mostly more detail, few new ideas.** Company mechanisms saturated after about 4 sources each. The Gamma and Lovable transcripts could add numbers on free-tier and pricing changes. | Only if Eugene approves the mirror; otherwise skip. |
| 3 | **Paywalled practitioner text:** Lenny's activation and "how to raise free-to-paid" sections, Verna's trial configurations, the second half of Growth Unhinged on Calendly, Sacra Q&A pages. | The "how" behind several C-grade cards. | **Low.** The practitioner topic is saturated. | Skip unless a subscription is already available. |
| 4 | **Tier B companies not read:** Beacons, Loom, Grammarly, Dropbox, Slack, CapCut (`../../archive/process/conversion/PLAN.md` §4: 8 of 14 Tier B covered). | Company weighting asked for creator and AI-native. | **Low for Loom, Grammarly, Dropbox, Slack**: they already appear through practitioners (P02 Grammarly card-up-front, P05 Slack free line, P17 Dropbox-style referral). **Possible for Beacons and CapCut** (creator plus AI, first-creation products), but light passes of 5 creator companies yielded only 2 new ideas. | Skip the four classic ones. Fold Beacons and CapCut into gap 1 (first-creation walkthrough) instead of a separate Tier B pass. |
| 5 | **No controlled software evidence.** After the audit only 2 cards are grade A, both outside software (P15 bookseller, P16 iOS games). Duolingo shareholder letters and IR pages returned 403; Dropbox, Slack and Zoom S-1s were not read; the Kit pricing letter was 403. | Every software idea rests on company statements. | **No new ideas; better grades.** S-1s give paid share and net retention, rarely free-to-paid tests. | Low priority. If done, the Duolingo letters (via another mirror) are the best single target for numbers on trials and AI tier moves (C01, C04). |
| 6 | **Product screens are thin and mostly undated.** 7 apps have qualifying dated screens (Canva, Descript, Perplexity, Sprig, VEED, Buffer, Base44); 15 apps were outdated or undated (44 flow rows in `../../archive/conversion/mobbin/outdated/INDEX.md`). All M cards are grade D (screens, no outcomes). | "What users actually see" for the in-app upgrade moment. | **Low.** 12 of 13 M cards merged into existing ideas. | Stop Mobbin for conversion screens. Gap 1 covers what is missing. |
| 7 | **Failures and counter-cases from communities.** Reddit was blocked for this stream (a later public-archive route exists in the repo, `knowledge/market/sentiment/reddit.md`, used for beehiiv only); Indie Hackers bodies were paywalled. | Survivorship bias: most sources are success stories. | **Some new counter-conditions, few new ideas.** | Optional: one pass on the public Reddit archive for "freemium regret", "removed free plan", "reverse trial" threads, using the route already working in the repo. |
| 8 | **Two different conversions are mixed in the pool.** Substack, Patreon and some Kit cards (C12, C14, C15, C13, C16) are about a creator's readers paying the creator, not a creator paying the platform. | A reader paywall and beehiiv's own free-to-paid are different funnels. | No new ideas; a labelling fix. | Keep in the pool, but read their transfer as about the creator's monetisation, not beehiiv's plan upgrade. Flagged here rather than re-scored. |

## Bottom line for the coordinator
- Do **not** run Tier B as planned: saturation is reached for pricing, packaging, trials and paywalls.
- The one fill likely to add new ideas is **gap 1, a dated first-creation walkthrough** of about 5 products (Gamma, Canva, Substack, Kit, plus Beacons or CapCut). Rough size: 5 products, text notes and screenshots, similar to one company pass.
- Gap 2 needs Eugene's word on the transcript mirror; everything else can be skipped without losing ideas.
