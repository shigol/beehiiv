# My AI workflow (draft v1, 5 December 2026)

The case asks for this in "One fully designed solution", point 4: "Show us how you used AI to do this work, or how you would use it once in seat. Concrete tools and examples, not theory." It is also judged under "Self-sufficiency: how much one person with the right tools can produce." Source: [case PDF](Growth_PM_Case_study.pdf).

This is a first skeleton built from what the repo already shows. Eugene is telling it part by part, and each part replaces the matching row.

## What I did, by stage

| Stage | Tool | Concrete example | Proof |
|---|---|---|---|
| Set up | Claude Projects: one coordinator chat plus parallel threads, one per task | Separate threads for support docs, case data, panel, podcast import, this write-up | Project chat |
| Shared memory | GitHub repo as the single source of truth for Claude and Codex | Rules in [CLAUDE.md](../CLAUDE.md) and [AGENTS.md](../AGENTS.md). A 4.5K-token [BRIEF.md](../BRIEF.md) so a new thread answers fast | About 5,770 files in the repo |
| Learn the product | Crawl of beehiiv support docs | 400 help articles saved | [archive/raw/product/articles](../archive/raw/product/articles) |
| Learn the product | beehiiv MCP (beehiiv inside Claude), tried live on my trial account | Found plan walls: the trial allows zero site redirects and one podcast show | [MCP live test, 2 Dec](../archive/raw/product/mcp-live-test-2026-12-02.md) |
| Learn the product | Claude driving Chrome on my Mac | Walked the live podcast import wizard, step by step, with screenshots | [import wizard, 4 Dec](../archive/raw/product/podcast-import-wizard-20261204) |
| Test an idea cheaply | Claude writing and running scripts | Downloaded 7 real shows several times to find the old ad breaks. Found them in 4 of 7. Failed where the host served the same ads in every copy, and blurred breaks where some copies shared an ad | [ad-break test](experiments/podcast-ad-breaks-test/README.md) |
| Size the market | Listen Notes data, pulled by script | beehiiv's 20 listed hosts cover about 87% of podcasts on the top 100 hosts | [host data](../archive/raw/product/listennotes-hosts-20261205/README.md) |
| Hear users | Reddit through public archives | User quotes for the migrator pain | [sentiment](../archive/raw/sentiment) |
| Design the test | Simulation scripts | Bayesian stop rule: a real +5 point lift ships 88% of the time by week 10 | [simulation](experiments/podcast-experiment-sim/README.md) |
| Present | Miro board through the Miro MCP | The board is what I present | Miro board |
| Prototype | Codex for the design, Claude artifacts for the live PRD | Podcast import PRD | [live PRD](https://claude.ai/artifact/Md8V7iVGeshEjfXhqhH4xY) |
| Check quality | Several AI reviewers with different roles (CEO, engineer, designer) | Review rounds on the experiments and sizing | [audit](../knowledge/audit/README.md) |

## Things you may have missed

1. **Where AI failed, and how you caught it.** The panel grades rigour. Two real cases: a polished prototype passed 3 AI review rounds and about 160 checks, and you still rejected it as bad design. An early write-up described a product step nobody had checked. This shows that your judgment is the last check, not the AI's.
2. **The MCP link to their own data.** The case says MCP users are 3x more likely to publish. You used the beehiiv MCP yourself and found where it stops on the trial. That is a first-hand point no other candidate is likely to have.
3. **"Once in seat".** The case allows this half too. Two or three concrete jobs would land well. For example, a weekly agent that groups exit-survey answers, or one that reads support tickets for a flow you just shipped.
4. **How you keep AI honest.** Rules files, coverage records that separate "file exists" from "file was read", and the "Eugene's assumption" label on every guess.
5. **Scale in numbers.** Days spent, number of threads, files, commits. This answers "self-sufficiency" directly.

## Bottom line

The case asks for concrete tools and examples of how AI did this work. The repo already shows about a dozen: a 400-article support crawl, a live MCP test on the trial account, a 7-show ad-break download test, Listen Notes host data covering about 87% of podcasts, and a Bayesian simulation that ships a real lift 88% of the time by week 10. The missing pieces are where AI failed, the "once in seat" half, and the scale in numbers.
