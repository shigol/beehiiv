# How beehiiv measures podcast downloads (IAB v2.2 certified)
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/41525805853847-How-beehiiv-measures-podcast-downloads-IAB-v2-2-certified
- Section: Podcasts > Podcast Analytics
- Updated: 2026-10-09 | Images: 1 (not read, text-only pass) | Video: no
- One-line summary: Explains how podcast downloads and unique listeners are counted and filtered under IAB Tech Lab v2.2.

## Key facts
- A download counts when at least one minute of audio is transferred (whole file if episode under one minute); streaming counts too.
- Filtered: bots/crawlers (IAB/ABC list, OPAWG list), data center traffic (IPHub list), pre-loads (under 1 minute or metadata only), Apple Watch duplicate downloads, header-only requests.
- beehiiv website player is preload=none and does not auto-play.
- Unique listeners = IP + user agent; fixed 24-hour window by UTC day; play-pause-play counts as one download. IPv4 full address; IPv6 truncated to first 64 bits; may be hashed.
- Metrics: Downloads, Unique Listeners; Ad Delivered "coming soon". Available at Show and Episode level.
- Full filtering runs daily; current-day numbers are estimates and may shift.
- Self-audit at least twice yearly; IP exclusion list re-validated at least every 90 days; daily anomaly monitoring.
- Support: "Ask beehiiv" in left panel or Help page ticket.

## First-post relevance
- None directly (podcast analytics).

## Insight lines
(none)
