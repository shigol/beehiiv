# Recall test: conversion knowledge base

15 questions, answered only from files in this repo (checked 2026-11-24, CP1). Paths are relative to `knowledge/conversion/` unless they start with `case/` or `knowledge/`. A reader passes if they can find each answer from the cited file.

| # | Question | Answer | Where |
|---|---|---|---|
| 1 | How many idea cards are there, and how many pool rows after merging? | 85 cards (A01-A20, C01-C25, P01-P27, M01-M13) merged into 55 rows | `../../../knowledge/conversion/ideas/POOL.md` |
| 2 | How is the pool score computed? | Evidence (A4 B3 C2 D1) × transfer (H3 M2 L1), +1 if any source company is AI-native or creator; effort shown, not divided in | `../../../knowledge/conversion/ideas/POOL.md`; `PLAN.md` §5 |
| 3 | Which rows score highest? | Four rows at 10: I01 AI first result (A05, A15), I02 high free cap and charge for breadth (C05, C09), I03 try before signup (P22), I04 signup survey that fills a gap (C07) | `../../../knowledge/conversion/ideas/POOL.md` |
| 4 | How many cards were regraded at CP1, and in which direction? | 21: 18 from B to C, 3 from A to B (C04, C05, C06) | `../../../knowledge/conversion/critique.md` §e; `../../../knowledge/conversion/ideas/POOL.md` |
| 5 | Which cards are still grade A, and what are they about? | P15 (a pricier hardback raised paperback revenue 8.9%, National Academies Press field test) and P16 (a free version raised demand for paid iOS games, diff-in-diff); neither is software | `../../../knowledge/conversion/ideas/P15.md`, `../../../knowledge/conversion/ideas/P16.md` |
| 6 | Hard paywall vs freemium in RevenueCat's 2026 data? | 10.7% vs 2.1% median download-to-paid by day 35; year-one retention nearly the same | `../../../knowledge/conversion/ideas/P06.md` |
| 7 | What did the Kit signup survey find? | Of 8,000 monthly trials, 5,000 were new with no website, so Kit built a free landing page product | `../../../knowledge/conversion/ideas/C07.md` |
| 8 | How did Kit's free subscriber cap change over time? | 100 (invite unlock), then 500, 1,000 (2020), 10,000 (Oct 2024) | `../../../knowledge/conversion/ideas/C05.md` |
| 9 | What happened to Gamma's signups after its onboarding rebuild? | From 5,000 to 50,000 a day (company-stated), after 60,000 signups in the first 8 months | `../../conversion/companies/gamma.md` |
| 10 | Does beehiiv already put a badge on free output, and who can remove it? | Yes, "Powered by beehiiv" in the email footer; private branding is for Pro and Enterprise | `../../../knowledge/conversion/critique.md` §b; `knowledge/product/articles/6049111808279-how-to-customize-your-newsletter-footer.md` |
| 11 | What trial does a new beehiiv account get? | A 14-day Pro trial with no card, started at signup; 1 post a day, tests to yourself only | `knowledge/product/articles/23874462928663-plan-types-and-subscriber-plan-tier-pricing.md`, `knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md` |
| 12 | Name two sources that contradict each other on locking content. | Headspace locked more (even 100%) and gained paid subscribers without engagement loss (P04 counter); Duolingo says friction monetisation "is at odds with user growth" (C25) | `../../../knowledge/conversion/critique.md` §f item 3 |
| 13 | What share of reverse-trial use did Poyar find, and why does it matter? | 7% of 200 products; so there is little public before/after data on reverse trials | `../../../knowledge/conversion/ideas/P01.md` |
| 14 | What does the gaps file recommend? | Skip Tier B (saturated); the only fill likely to add ideas is a dated walkthrough of first-creation flows in about 5 products | `../../../knowledge/conversion/GAPS.md` |
| 15 | Which Tier B companies were not read? | Beacons, Loom, Grammarly, Dropbox, Slack, CapCut (8 of 14 covered) | `../../../knowledge/conversion/README.md`; `../../../knowledge/conversion/GAPS.md` gap 4 |
