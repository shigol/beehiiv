# CHANGES: 2026-12-07 clean-up to the latest decisions

Goal: case/ holds only current pages, and every number matches Eugene's latest decisions in the chats. Nothing was deleted.

- Moved out of case/ to [archive/superseded](archive/superseded/README.md), each with a status line: `insights.md`, `counter-arguments.md`, `open-questions.md` and `playing-field.md` (research phase, before migrators and the three experiments were chosen), and `data/migrator_chain.py` (the 3 December "60% asked to pay" model). Links across the repo point to the new places.
- `case/test-data/` (a test subscriber list for trying the import) moved to [archive/process/test-data](archive/process/test-data/README.md). It is a working tool, not part of the case.
- [core-hypothesis.md](case/core-hypothesis.md): the podcast chain now reads 25%, 52%, 80%, 40% stuck, everyone who finishes publishes (was "25% of them get stuck"). The 95 who send past 2,500 without paying are a mismatch in the case, not evidence against hypothesis 2.
- [decisions.md](case/decisions.md): new rows for the 7 December podcast chain (with every number it replaced), the share of new paid revenue (1.2%, 2.3%, about 3.5% together as an upper bound), the case row's "Migrating newsletter" label, and working rules from 5 and 7 December.
- [BRIEF.md](BRIEF.md): the 95 reframed as a mismatch, the revenue shares added, links moved to [research questions](case/research-questions.md).
- [Bayesian simulation](case/experiments/podcast-experiment-sim/README.md) re-run for the current setup: 87% ships a real +5 points, median week 9, 1 in 5 false ships, stop at week 24. It matches the PRD.
- README and INDEX brought in line.

# CHANGES: 2026-12-05 consistency pass

Goal: one current version of every decision, nothing outdated presented as current. Nothing was deleted.

- New [case/decisions.md](case/decisions.md): every decision with its date and what it replaced.
- Moved to [archive/superseded](archive/superseded/README.md), each with a status line: the two safe bets and their sizing, the safe-bet candidates, nine bets, runs A to F and their recommendation, the redirect-only write-up of experiment 1, the rejected polished prototype, and the scripts behind them.
- `case/experiments/opportunity-2-podcast-redirect.md` became [opportunity-1-podcast-import.md](case/experiments/opportunity-1-podcast-import.md), matching the board's numbering, and took in the host facts from the old experiment write-up.
- [core-hypothesis.md](case/core-hypothesis.md) rewritten to the board's two hypotheses. The old sizing rounds are in the archive.
- Ad breaks page, migrator journey (step numbers, dynamic podcast ads on the trial), playing field, segment trade-offs, metric, trust for movers, AI moves you over, open questions, BRIEF, README and INDEX brought in line.

# CHANGES: 2026-11-24 refactor

Goal: a small readable layer on top, everything else kept intact in `archive/`. **Nothing was deleted.** All links were rewritten to the new paths and checked.

## New files
- `README.md` (start here), `BRIEF.md` (first stop, all essentials), `INDEX.md` (file map), `CLAUDE.md` (rules for sessions), this file.
- One `README.md` per area replaces each `SUMMARY.md`: product, founder, cmo, panel, releases, market, market/sentiment (new), conversion. Process notes (coverage counts, token costs, stream names) were cut from them; the originals are in `archive/old-summaries/`.

## Edited
- `case/insights.md`: dropped the merge log and "[NEW, ...]" tags, added a source-tag key, trimmed the gaps list to what is still open. All 11 clusters and their evidence kept.
- `case/open-questions.md`: Reddit question updated (now covered). `case/role.md`, `case/funnel.md`: links to archived files.

## Moved
| From | To |
|---|---|
| `case/critique.md` | `archive/process/critique-insight-bank.md` |
| `case/insights-inbox` | `archive/process/insights-inbox` |
| `case/recall-test.md` | `archive/process/recall-test-case.md` |
| `knowledge/cmo/CANDIDATES.md` | `archive/process/cmo-candidates.md` |
| `knowledge/cmo/SUMMARY.md` | `archive/old-summaries/cmo-SUMMARY.md` |
| `knowledge/cmo/raw` | `archive/raw/cmo` |
| `knowledge/conversion/AGENT-BRIEF.md` | `archive/process/conversion/AGENT-BRIEF.md` |
| `knowledge/conversion/PLAN.md` | `archive/process/conversion/PLAN.md` |
| `knowledge/conversion/SUMMARY.md` | `archive/old-summaries/conversion-SUMMARY.md` |
| `knowledge/conversion/companies` | `archive/conversion/companies` |
| `knowledge/conversion/ideas/inbox-A.md` | `archive/process/conversion/inbox/inbox-A.md` |
| `knowledge/conversion/ideas/inbox-C.md` | `archive/process/conversion/inbox/inbox-C.md` |
| `knowledge/conversion/ideas/inbox-M.md` | `archive/process/conversion/inbox/inbox-M.md` |
| `knowledge/conversion/ideas/inbox-P.md` | `archive/process/conversion/inbox/inbox-P.md` |
| `knowledge/conversion/ideas/inbox-X.md` | `archive/process/conversion/inbox/inbox-X.md` |
| `knowledge/conversion/mobbin` | `archive/conversion/mobbin` |
| `knowledge/conversion/recall-test.md` | `archive/process/conversion/recall-test.md` |
| `knowledge/conversion/sources` | `archive/raw/conversion` |
| `knowledge/founder/INDEX.md` | `knowledge/founder/issue-index.md` |
| `knowledge/founder/SUMMARY.md` | `archive/old-summaries/founder-SUMMARY.md` |
| `knowledge/founder/raw` | `archive/raw/founder` |
| `knowledge/founder/scripts` | `archive/tools/founder` |
| `knowledge/founder/talks/raw` | `archive/raw/founder-talks` |
| `knowledge/market/SUMMARY.md` | `archive/old-summaries/market-SUMMARY.md` |
| `knowledge/market/competitors/raw` | `archive/raw/competitors` |
| `knowledge/market/raw-metrics` | `archive/raw/market-metrics` |
| `knowledge/market/sentiment/CANDIDATES.md` | `archive/process/sentiment-candidates.md` |
| `knowledge/market/sentiment/raw` | `archive/raw/sentiment` |
| `knowledge/panel/SUMMARY.md` | moved out of the repo on 5 December 2026 |
| `knowledge/panel/raw` | moved out of the repo on 5 December 2026 |
| `knowledge/product/INDEX.md` | `knowledge/product/article-notes.md` |
| `knowledge/product/SUMMARY.md` | `archive/old-summaries/product-SUMMARY.md` |
| `knowledge/product/TEST-RUN.md` | `archive/process/product-test-run.md` |
| `knowledge/product/raw` | `archive/raw/product` |
| `knowledge/releases/POSTS.md` | `archive/process/releases-posts-log.md` |
| `knowledge/releases/SUMMARY.md` | `archive/old-summaries/releases-SUMMARY.md` |
| `knowledge/releases/raw` | `archive/raw/releases` |
| `plan` | `archive/process/plan` |
| `tools` | `archive/tools (fetch_raw.py, reddit/)` |
