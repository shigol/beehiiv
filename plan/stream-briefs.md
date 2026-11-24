# Beehiiv knowledge build: stream briefs (Plan C)

Plan doc: https://claude.ai/artifact/RdhjhBJ1SnVSiT6GUX3JWK. Eugene said go on 2026-11-24 at 15:20 Tbilisi: "Let's start executing the plan - do not lock on the answer yet".

## Rules for every stream
1. Build knowledge, not answers. Do not pick experiments or solutions. The case (raising the % of new users who publish a first non-test post within 14 days) is only a lens for tagging what you find.
2. Facts go in `knowledge/<area>/`, with a source URL on every claim. Interpretations go in `case/insights-inbox/<stream>.md`, one line each: `insight | funnel step (signup/onboarding/create/test/publish/paid) | segment (no-exp/experienced/migrating/business/exploring; newsletter/podcast/digital; mobile/desktop) | source URL | confidence (high/med/low)`.
3. Coverage is reported as N of M, with every gap listed and its reason. Never say "done" while anything is left.
4. Repo `shigol/beehiiv`, branch `main`. Make small commits straight to main, and run `git pull --rebase` right before each push. Stay inside your own folder.
5. For bulk reading, use cheaper-model subagents (Sonnet or Haiku), and keep the top model for summaries. Eugene approved this lever.
6. Give times in Tbilisi time (UTC+4). Every number says where it came from and whether it was measured or estimated.
7. Each area gets a `SUMMARY.md`: what matters most, then what matters for first-post activation, then open questions.

## S1. Support center -> knowledge/product/
- Source: the Zendesk public API, `https://beehiivhelp.zendesk.com/api/v2/help_center/en-us/articles.json?per_page=100` (plus `sections.json` and `categories.json`). 400 articles, 57 sections, 2,979 images, measured 2026-11-24.
- **First, the 10-article test** (it runs alone, before the other streams start): 5 first-publish articles with their images and 5 text-only articles from other areas. Eugene reads Settings > Usage before and after. Report the measured % per article and the quality on 5 questions.
- Then: `INDEX.md` with all 400 articles (title, URL, section, one-line summary, image count). Notes per section. Deep reads with images first for the first-publish set: Getting Started, Account Setup, Setting Up Your Publication, Writing & Publishing, Adding Content to Posts, Design & Formatting, Welcome Emails, Migrating to beehiiv, beehiiv Agent, MCP, Website Builder (getting started), Email Deliverability basics, API. Then all the remaining articles in depth, images included. Images: describe whatever they show that the text doesn't.

## S2. Founder (Tyler Denk) -> knowledge/founder/
- Big Desk Energy: the 50 issues from 2025-11-25 to 2026-11-17, from `https://mail.bigdeskenergy.com/sitemap.xml`, with `"datePublished"` in each post's HTML. Write one note per issue in `issues/` (date, title, URL, key points, quotes).
- Then `THEMES.md`, `BELIEFS.md` (with quotes), `PHRASES.md` (his own words and framings), and his views on creators, onboarding and activation, AI and MCP, competitors (Substack, Kit, Ghost), growth and pricing.
- Tyler on X: his most-engaged posts from the last 90 days, if reachable. If X can't be read, note the gap and use the web search for his quotes and interviews instead.

## S3. Product releases -> knowledge/releases/
- Source: the 35 posts from 2025-12-17 to 2026-11-20, listed in `https://product.beehiiv.com/sitemap.xml`. The pages are behind a Cloudflare challenge from the cloud, so use the built-in browser on Eugene's Mac if needed.
- Write `TIMELINE.md` (date, what shipped, the bet behind it, newest first), one note per release, and the themes. Mark every release that touches first-run, onboarding, the editor, templates, AI, the agent, MCP or mobile.

## S4. CMO and market -> knowledge/cmo/ and knowledge/market/
- Darren Chait (CMO, ex-Calendly): his 5 to 10 most substantive talks, podcasts and posts. Capture his views on growth, brand, activation and lifecycle.
- Competitors: how Substack, Kit, Ghost (and Mailchimp briefly) get a new user to a first post, from their public help docs and signup pages. Also beehiiv's own comparison pages.
- Reddit, X and Product Hunt: 20 to 30 threads on beehiiv onboarding, the editor, a first newsletter, and switching platforms. Quote them with links.

## Owned by this planning thread
Onboarding walkthrough (desktop and mobile, `knowledge/product/onboarding/`), lifecycle emails, `case/funnel.md`, the merged `case/insights.md`, one critique pass from the four views, and the 20-question recall test.
