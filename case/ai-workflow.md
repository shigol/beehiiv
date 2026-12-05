# My AI workflow (draft v3, 5 December 2026)

The case asks for this in "One fully designed solution", point 4: "Show us how you used AI to do this work, or how you would use it once in seat. Concrete tools and examples, not theory." It is also judged under "Self-sufficiency: how much one person with the right tools can produce." Source: [case PDF](Growth_PM_Case_study.pdf).

Eugene told this part by part on 5 December 2026. Each step keeps his words. The proof column was checked against the repo the same day.

## What I did, step by step

| # | What I did | Tools | Concrete proof |
|---|---|---|---|
| 1 | Built a "brain" first, so Claude and Codex work from real evidence, not assumptions | GitHub repo [shigol/beehiiv](https://github.com/shigol/beehiiv), shared by Claude and Codex | All 400 beehiiv help articles. 50 issues of Tyler Denk's newsletter (November 2025 to November 2026), 24 founder talks and 12 CMO sources. All 35 release posts from 17 December 2025 to 20 November 2026. 50 news sources from June to November 2026. Rules for both assistants in [CLAUDE.md](../CLAUDE.md) and [AGENTS.md](../AGENTS.md), and a short [BRIEF.md](../BRIEF.md) so each new chat starts fast |
| 2 | Gave AI the case itself as context, and worked on it together | Claude Projects | The [case PDF](Growth_PM_Case_study.pdf) is in the repo |
| 3 | Asked AI to check whether my reading of the data was complete, and what gaps I missed | Google Sheets, Claude | [My spreadsheet](https://docs.google.com/spreadsheets/d/1O7uj_YCrlu0KzTm7x5SIJ-v-cX7nWGsya0jONHnh-Xo/edit?usp=sharing), with a step-to-step funnel tab |
| 4 | Challenged the 8.4x and put a dollar value on one more publisher in each segment, to choose where to focus | Google Sheets ("Eugene's Lab" tab), Claude, Miro | The 8.4x mostly reflects who publishes. Inside a segment, publishers pay about 4.7 times as often (our assumption: the same multiple in every segment). One more publisher is worth up to $26.90 a month for a migrator, against $2.40 for a beginner. So migrators became the focus. [value-per-publisher.md](value-per-publisher.md) |
| 5 | Explored the trial's limits and built the migrator journey | Claude driving the beehiiv app, beehiiv MCP | The trial caps a list at 2,500 subscribers and shows that only at the last import step. It allows one podcast show and no site redirects. [Trial limit](../knowledge/product/subscriber-limit-on-trial.md), [MCP test](../archive/raw/product/mcp-live-test-2026-12-02.md), [journey](migrator-journey.md) |
| 6 | Used a Miro board as the shared playground with AI, because I think visually | Miro, through the Miro MCP | The board is what I present |
| 7 | Wrote the PRD with high-level wireframes | Claude artifact | [Live PRD](https://claude.ai/artifact/Md8V7iVGeshEjfXhqhH4xY#ad-breaks) |
| 8 | Built a design system so wireframes look like the real product | Codex, saved to GitHub | 36 component groups, built from 12 live screens captured on 4 December 2026 and checked against support articles. [Library](https://beehiiv-component-library.evgeny-shigol.chatgpt.site/), [source](../sites/beehiiv-component-library/README.md) |
| 9 | Used the design system to build a live prototype that mimics the product | Codex | [Prototype](https://beehiiv-podcast-import.evgeny-shigol.chatgpt.site/) |
| 10 | Tested ideas cheaply on real data before building | Claude writing and running scripts | Downloaded 7 real shows several times to find their old ad breaks. Found them in 4 of 7. Failed where the host served the same ads in every copy. [Test](experiments/podcast-ad-breaks-test/README.md) |
| 11 | Listened to real users | Reddit through public archives, review sites | User quotes on the pain of moving. [Sentiment](../archive/raw/sentiment) |
| 12 | Designed the experiment with simulations | Claude writing and running scripts | A Bayesian stop rule ships a real +5 point lift 88% of the time by week 10. A flow with no lift ships about 1 time in 8. [Simulation](experiments/podcast-experiment-sim/README.md) |
| 13 | Used many heads to challenge the work | AI reviewers in different roles, Claude and Codex | AI reviewers took the CEO, engineer and designer views. Claude and Codex checked each other's work through the repo |

## Bottom line

Eugene first built a shared evidence base for Claude and Codex: 400 help articles, 35 release posts, 50 founder newsletter issues and 50 news sources. On top of it he checked the case data, cut the 8.4x down to about 4.7x inside a segment, and valued one more migrator publisher at up to $26.90 a month against $2.40 for a beginner. He then mapped the trial's limits, used Miro as the shared canvas, and went from a Claude PRD to a Codex design system and a live prototype. Along the way, a download test on 7 real shows and a simulation that ships a real lift 88% of the time by week 10 checked the ideas before building.
