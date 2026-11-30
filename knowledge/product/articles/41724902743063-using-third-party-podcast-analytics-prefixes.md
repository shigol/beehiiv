# Using third-party podcast analytics prefixes
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/41724902743063-Using-third-party-podcast-analytics-prefixes
- Section: Podcasts > Podcast Analytics
- Updated: 2026-10-01 | Images: 2 (not read, text-only pass) | Video: no
- One-line summary: Optional podcast prefixes (up to 5 per show, 12 providers) can be toggled in the show's Distribution tab to send listener data to external analytics providers.

## Key facts
- Paid plans. Prefixes optional; beehiiv provides analytics for every show and episode automatically. beehiiv is not a prefix provider.
- A prefix is added before episode audio URLs (example op3.dev/e/podcasts.beehiiv.com/...) and redirects to the beehiiv file. The source promises no listener-visible difference; latency and reliability have not been tested.
- Up to 5 prefixes per show, chained in sequence.
- 12 supported providers. Fixed (toggle only): Podtrac, Podscribe, Spotify Ad Analytics (formerly Podsights), Claritas, OP3, Podcorn. Custom (paste unique URL): AdsWizz, Magellan, Blubrry, Podroll, Swap.fm, Veritonic. beehiiv validates custom URLs against official domains.
- Enable: Podcasts > click show (Episodes tab) > Distribution tab > toggle provider on (custom: paste URL in field below toggle).
- Changes immediate for new downloads; up to 24 hours for data in provider dashboard because apps cache feeds. Toggle off to remove.
- beehiiv analytics follow IAB Tech Lab Podcast Measurement Guidelines v2.2: at least 1 minute transferred (or whole file if under 1 minute), bot/crawler filtering, duplicate filtering within 24 hours. Prefix providers see only the initial request so often report higher numbers.
- Importing a podcast from another host: prefixes must be re-enabled.

## Audit qualification (2026-11-30)
- IP/user-agent collection is not automatically anonymous. The source's blanket claim that prefix providers cannot identify duplicate listener requests needs provider-specific evidence. Request counts, qualifying audio transfer and actual listening differ; redirect-chain outages/latency are a testable risk, not an observed incident.

## First-post relevance
- None directly; post-publish analytics for podcasters.

## Insight lines
- Prefix setup is optional and lives in the show's Distribution tab | publish | podcast | https://beehiivhelp.zendesk.com/hc/en-us/articles/41724902743063 | low
