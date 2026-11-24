# Troubleshooting external RSS feed errors
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/42878216886295-Troubleshooting-external-RSS-feed-errors
- Section: Getting Started > Account Setup
- Updated: 2026-09-22 | Images: 0 | Video: no
- One-line summary: Explains HTTP/DNS errors that stop beehiiv fetching an external RSS or podcast feed and how to resolve them, including allowlisting beehiiv's fetcher.

## Key facts
- Applies to external feeds via RSS Ingestion or externally hosted podcast via Podcast feed block / podcast import; not beehiiv-hosted podcasts or beehiiv-generated RSS.
- 403: site WAF/firewall blocking beehiiv; ask host to allowlist fetcher.
- 429: rate limiting; adjust rules for beehiiv's user agent.
- 401: feed requires login; beehiiv fetches only public feeds; private/subscriber feeds (e.g. Patreon-only) not compatible with Podcast feed block.
- 404/410: URL moved or removed; update in RSS settings (app.beehiiv.com/settings/publication/rss) or in Podcast feed block design panel in Website Builder.
- 5xx: server-side, usually temporary; act only if persistent across attempts.
- Timeout: slow server response; check hosting performance.
- DNS failure: domain does not resolve; check URL typos and domain/DNS.
- Allowlist as substring match on user agent "beehiiv-rss-fetcher" (version number in full UA changes); for podcasts add second exception "beehiiv-podcast-importer".
- After fixing, no manual step; beehiiv retries on next fetch.

## First-post relevance
- None directly; relevant only to migrating/importing users with external RSS or podcast feeds (requires site-owner/IT involvement).

## Insight lines
Fixing external feed fetch errors depends on a third party (WAF/hosting admin), outside beehiiv's UI | create | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/42878216886295-Troubleshooting-external-RSS-feed-errors | low
