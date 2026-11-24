# How to control which AI crawlers access your content
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/41416948596119-How-to-control-which-AI-crawlers-access-your-content
- Section: Security & Privacy > Privacy & Policies
- Updated: 2026-10-01 | Images: 10 (not read, text-only pass) | Video: no
- One-line summary: AI Crawl Control lets Pro/Enterprise publications with a custom domain block individual AI/search crawlers at the network (Cloudflare) level and view crawler activity.

## Key facts
- Plan gating: Pro and Enterprise plans, using the Website Builder, with a custom web domain. Default subdomain (yourpublication.beehiiv.com) is not eligible.
- Path: Website > Builder > Settings icon > Site settings > AI Crawl Control.
- Separate global switch "Discoverable on the web": Website > Builder > Settings icon > Site settings > SEO & sharing. Off updates robots.txt asking all search engines and AI crawlers not to index; relies on convention, not enforced.
- Page-level "Search engine indexing" toggle also exists; site and page settings are additive (either off = page excluded; a page cannot opt in if global is off).
- AI Crawl Control enforces at network level via Cloudflare; blocked requests never reach the site.
- Catalog: 22 crawlers in 4 categories: AI model training (10: GPTBot, ClaudeBot, CCBot, Bytespider, Meta-ExternalAgent, Amazonbot, Diffbot, Cohere AI, AI2Bot, PanguBot), AI search (3), AI assistants (5), Search engines (4: Googlebot, Bingbot, Applebot, DuckDuckBot).
- Per-crawler toggle: ON = blocked; default = allowed. Block triggers a confirmation modal ("Block crawler"); search-engine crawlers show a visibility warning. Settings save automatically; take effect as Cloudflare processes, typically shortly.
- Applies only to the custom web domain, not email sending domain or branded link domain.
- Dashboard default view: all crawlers, last 4 weeks; filter bar by crawler and time range.
- Four summary cards: Crawler requests, Blocked requests, AI crawler share (% of traffic), Unique crawlers.
- Line chart of served (purple fill) vs blocked (red line) requests; Top crawled pages list; Response status codes (200, 204, 301, 404, 422, 429).
- Table sorted by request volume: name, operator, category, requests, block toggle.
- Blocking is forward-looking only; does not remove already-collected data. No block-all button; use Discoverable toggle for that.
- No effect on email deliverability. Platform-level protections against malicious bots remain regardless.
- Blocking search engine crawlers reduces SEO and over time removes site from results.
- Related: auto-generated LLMs.txt; structured data (JSON-LD) in AEO settings.

## First-post relevance
- None directly. Website/privacy feature for established publications on paid plans with custom domain.

## Insight lines
- Website crawler controls are gated to Pro/Enterprise plus custom domain, so irrelevant to a new free user's first post | publish | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/41416948596119 | med
