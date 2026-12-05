# My AI workflow

The case asks: "Show us how you used AI to do this work. Concrete tools and examples, not theory." ([case PDF](Growth_PM_Case_study.pdf), point 4.)

Here is what I did, in four stages. Draft 4, 5 December 2026.

## Stage 1. Build a brain for the AI

**1. A shared knowledge base for Claude and Codex.**
- One GitHub repo holds everything about beehiiv: [shigol/beehiiv](https://github.com/shigol/beehiiv).
- 400 help articles. 35 release posts, December 2025 to November 2026.
- 50 issues of Tyler Denk's newsletter, 24 founder talks, 12 sources on the CMO.
- 50 news sources, June to November 2026.
- Why: the AI guides me with real evidence, not guesses.

**2. The case as context.**
- I gave the AI the full case and worked through it together, in Claude Projects.

## Stage 2. Understand the problem

**3. AI checked my reading of the data.**
- It looked for gaps and points I had missed. [My spreadsheet](https://docs.google.com/spreadsheets/d/1O7uj_YCrlu0KzTm7x5SIJ-v-cX7nWGsya0jONHnh-Xo/edit?usp=sharing)

**4. We challenged the 8.4x.**
- Inside one segment, publishers pay about 4.7 times as often, not 8.4.
- This assumes the same multiple in every segment.
- One more publisher is worth up to $26.90 a month for a migrator. For a beginner, $2.40.
- So I chose migrators as the focus. [Details](value-per-publisher.md)

**5. We mapped the trial's limits and the migrator journey.**
- AI drove the live beehiiv app and the beehiiv MCP on my trial account.
- The trial caps a list at 2,500 subscribers. It says so only at the last import step.
- [Trial limit](../knowledge/product/subscriber-limit-on-trial.md), [MCP test](../archive/raw/product/mcp-live-test-2026-12-02.md), [journey](migrator-journey.md)

**6. We listened to real users.**
- Reddit posts through public archives, plus review sites. [Sources](../archive/raw/sentiment)

## Stage 3. Shape the solution

**7. Miro was our shared playground.**
- I think in pictures, so the AI worked with me on the board through the Miro MCP.

**8. Cheap tests on real data before building.**
- We downloaded 7 real podcasts several times to find their old ad breaks.
- It worked on 4 of 7. [Test](experiments/podcast-ad-breaks-test/README.md)

**9. Many heads challenged the work.**
- AI reviewers argued as the CEO, the engineer and the designer.
- Claude and Codex checked each other's work.

**10. Simulations sized the experiment.**
- With our stop rule, a real lift of 5 points ships 88% of the time by week 10.
- A flow with no lift ships about 1 time in 8. [Simulation](experiments/podcast-experiment-sim/README.md)

## Stage 4. Build it

**11. A PRD with wireframes, in Claude.** [Live PRD](https://claude.ai/artifact/Md8V7iVGeshEjfXhqhH4xY#ad-breaks)

**12. A design system, in Codex.**
- Built from 12 live beehiiv screens and the help articles. 36 component groups.
- Saved in GitHub, so both AIs share it. [Library](https://beehiiv-component-library.evgeny-shigol.chatgpt.site/)

**13. A live prototype that looks like the real product.** [Prototype](https://beehiiv-podcast-import.evgeny-shigol.chatgpt.site/)

## Bottom line

I first built a shared brain for Claude and Codex: 400 help articles, 35 release posts, 50 founder newsletter issues and 50 news sources. With it, we cut the 8.4x to about 4.7x inside a segment and found one more migrator publisher is worth up to $26.90 a month. Real tests and simulations checked the ideas before building. Then I went from a Claude PRD to a Codex design system and a live prototype.
