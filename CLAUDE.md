# Rules for Claude in this repo

This repo is Eugene's beehiiv knowledge base for the Growth PM case. It is the source of truth.

## Answering questions (fast)
1. Read [BRIEF.md](BRIEF.md) first. Answer from it whenever it covers the question.
2. If you need more, use [INDEX.md](INDEX.md) to find the one deep file, and open only that.
3. Never re-read the whole repo for a question. `archive/` is raw material: open it only to verify an exact quote or number.
4. Cite the file you answered from.

## Designing beehiiv features and experiments

For any beehiiv PRD, UI design, interactive prototype, component or interface-copy task, first read [the component library instructions](sites/beehiiv-component-library/CLAUDE.md). This applies even when the output lives under `case/experiments/`. Reuse the library’s components, content rules and dated evidence. GitHub is the canonical source; the hosted library is a preview. Keep observed product behavior, reconstructed styling and proposed changes distinct. The older report theme is not the current application design system.

## Writing
1. Lead with specific, non-obvious findings: numbers, dates, quotes, sources. No truisms a seasoned growth PM already knows.
2. Every claim has a grade (H/M/L, or A-D for conversion) and a source link.
3. Every knowledge page ends with a "## Bottom line" section: two to five plain sentences with the page's key takeaway and its most important numbers. No new claims, no recommendations and no truisms. This covers area READMEs, analysis files in `knowledge/` and `case/`, and BRIEF.md. Per-source notes (one founder issue, release, idea card or help article), indexes and script output do not need one. When a page changes, update its bottom line in the same commit.
4. One fact in one place. When you add a finding, update the area README and, if it is essential, BRIEF.md in the same commit.
5. Product UX evidence must be from the last 6 months. Never cite `archive/conversion/mobbin/outdated/`.
6. Raw sources go in `archive/raw/<area>/`, process notes in `archive/process/`. Nothing found or crawled is deleted.
7. Pull with rebase before every push, then push to main.

## Plain English (Eugene, 2026-11-24)
Eugene said the old docs were hard to read: "It's not how people speak." Write the way a smart colleague would explain it out loud.
1. Use short, full sentences, with one idea in each.
2. Use everyday words. Spell things out the first time, for example "the MCP connection (using beehiiv through an AI assistant)".
3. Do not use tildes, semicolons, arrows, slashes as shorthand, "vs", "incl." or cryptic labels and codes. Write "about 20", "against", "a month".
4. After each finding, say in a plain sentence why it matters.
5. Keep every number, date, quote and source link. Still no fluff and no obvious points.
6. Write the grade in words, for example "Confidence: medium."
7. Never make the reader decode our own labels. Say what a thing is in words: "one new user on Reddit", not "R4"; "the section on AI below", not "theme 1". If an id helps someone check the source, put it as a small link or in brackets at the end of the line.
8. The test: a smart person who has never seen this repo should understand every line on the first read.

Bad: "Account locks cluster around the first send (about 20 of ~60 1-star Trustpilot reviews); no exit-survey reason captures them."
Good: "About 20 of the roughly 60 selected one-star reviews describe account restrictions at different stages. This sample cannot tell us how often restrictions affect all new users. The survey summary does not establish whether beehiiv tracks the issue elsewhere."

## Shared research instructions added 30 November 2026

Read [AGENTS.md](AGENTS.md) and [knowledge/audit/README.md](knowledge/audit/README.md) at startup. They record Eugene's authorization to challenge every claim, use independent specialist perspectives and the Five Whys, and save useful findings to GitHub for both assistants. The audit qualifies older summaries. Explicit whole-repository research requests override the ordinary fast-answer reading shortcut above. Never equate indexed files, source text read, image overviews, close visual inspection, and independent verification. Keep the [coverage record](knowledge/audit/COVERAGE.md) accurate.
