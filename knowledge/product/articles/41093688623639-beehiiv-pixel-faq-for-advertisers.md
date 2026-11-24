# beehiiv pixel FAQ for advertisers
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/41093688623639-beehiiv-pixel-FAQ-for-advertisers
- Section: Monetization > Advertiser Resources
- Updated: 2026-09-21 | Images: 0 | Video: no
- One-line summary: FAQ for Ad Network advertisers on installing, verifying and troubleshooting the beehiiv tracking pixel and UTM requirements.

## Key facts
- Audience: advertisers on beehiiv Ad Network, not publishers. Publisher site tracking pixels are a different article.
- Install methods: Google Tag Manager (recommended) or manual JavaScript in site <head>. Pixel ID is a UUID given by beehiiv Ad Network contact (CSM or Network Performance rep) at campaign kickoff.
- Minimum events: PageView and one conversion event. Supported conversion event names: complete_registration, initiate_checkout, lead, purchase, start_trial, subscribe.
- Magic Link flow: opt-in form is hosted by beehiiv, so a Form Submission trigger will not fire; trigger on Page View with Page URL contains the post-subscription redirect path.
- GTM container must be published live; Preview Mode is not visible to beehiiv. Verification confirmed by email from CSM or Network Performance rep.
- No server-to-server tracking, no third-party pixels, no advertiser API integration.
- UTMs required: publisher ID merge tag {{publication_alphanumeric_id}} must be on all destination URLs before campaign goes live (e.g. in utm_content). Pixel heavily recommended but not strictly required; without it only click-level data.
- Creative/placement breakdown (Primary, Secondary, Text-Only) needs an extra custom UTM parameter.
- Troubleshooting checklist (5 items): container published, correct container ID on site, beehiiv pixel script (not Meta pixel), trigger correct, share implementation details.

## First-post relevance
- None directly (advertiser-side).

## Insight lines
(none)
