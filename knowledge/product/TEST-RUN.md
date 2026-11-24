# S1 10-article test run (2026-11-24, 15:21 to 15:24 Tbilisi)

Method: each article was pulled from the Zendesk API, converted to Markdown, and its images downloaded (resized to at most 1200 px). Sonnet subagents read the text and every image and wrote one note each, following a fixed template. Image articles: one agent per article. Text-only articles: one agent for all five.

## Cost (measured: subagent token counts reported by the Agent tool)

| Article | Images | Tokens |
|---|---|---|
| How to create and publish a post | 10 | 73,788 |
| Previewing and sending test emails | 13 | 66,312 |
| Creating and using newsletter templates | 25 | 75,558 |
| Options on the Review page of the post flow | 21 | 75,844 |
| Account dashboard overview | 9 | 65,692 |
| 5 text-only articles (plans, account blocks, referral FAQ, Spotify, podcast billing), one agent | 0 | 67,831 (13.6K each) |
| **Total** | **78** | **425,025** |

Most of these tokens are context re-sent on each tool call (cache reads), not new text. The % of the weekly plan was not measured here: only Settings > Usage shows it.

## Estimate for the full run (estimated, from the numbers above)
- First-publish set (12 sections): 119 articles, 938 images, about 5M tokens.
- Remaining 281 articles, 2,041 images: about 11.5M tokens.
- Total about 16.5M Sonnet tokens, about 39 times this test.

## Quality check (5 questions)
1. Facts accurate? Yes. 6 claims spot-checked against the source text, all correct, for example the empty-audience publish block and the $1.25 per 1,000 podcast overage.
2. Do images add facts the text lacks? Yes. Examples: the test email limit of "up to 10 emails" appears only in a screenshot, and so do the default Audience choice (Email and web, All free subscribers checked) and the greyed Schedule button.
3. Numbers kept? Yes (allotments, prices, character limits).
4. Is the first-post angle useful? Yes. It surfaced that a post to an email audience with no active subscribers is blocked or falls back to web only.
5. No solutions invented? Yes. The notes stay factual, and insight lines are tagged with a confidence level.

Weak spot: some articles still show legacy-editor screenshots (Write/Style tabs), while new workspaces get the Visual Editor since 2026-08-03. The notes record what the images show, so editor version needs care when combining notes.

## Actual full run (2026-11-24, 15:25 to 15:41 Tbilisi, measured)
| Part | Articles | Images read | Sonnet subagent tokens |
|---|---|---|---|
| Test (above) | 10 | 78 | 425,025 |
| First-publish set with images, 38 agents | 114 | 860 | 3,256,023 |
| Text-only set, 23 agents of 12 articles | 276 | 0 | 2,272,379 |
| **Total** | **400** | **938** | **5,953,427** |

The estimate was about 5M tokens for the first-publish set. The actual was 3.26M plus about 0.36M from the test, because batching 2 to 4 articles per agent and opening images in parallel cut the cost per image from about 4.6K to about 3.3K tokens. The text-only pass (Eugene's choice at 15:30) replaced an estimated 11.5M with 2.27M.
