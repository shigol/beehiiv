# How to use webhooks in automations
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/25322203243415-How-to-use-webhooks-in-automations
- Section: Automations > Actions & Triggers
- Updated: 2026-10-01 | Images: 7 (not read, text-only pass) | Video: no
- One-line summary: Add a "Send webhook" step in an automation to push subscriber/event data to external tools, with example use cases.

## Key facts
- Plan tag: paid plans. Webhook endpoint limits: Lite up to 3, Pro and Enterprise unlimited.
- Path: Audience > Automations > new or existing automation > + icon below a step > "Send webhook".
- Properties panel (right): Destination URL (required), Request method (required: GET, POST, PUT, PATCH, DELETE), Content type (required: JSON, XML, FORM), Headers (optional), Webhook payload preview, Conditions (optional, "Add Conditions"), Test Webhook (simulated subscriber).
- Use cases: link click (segment condition Email Data > Post <post> was Clicked, then Segment action trigger); custom field value change (segment + Segment Action trigger); referral milestone (Referral action trigger); poll submitted (Poll submitted trigger); Slack notification at end of automation; add subscribers to community platforms.
- beehiiv supports only beehiiv-side functionality, not third-party configuration.

## First-post relevance
- None directly.

## Insight lines
- Webhook endpoints limited to 3 on Lite vs unlimited on Pro/Enterprise | paid | business | https://beehiivhelp.zendesk.com/hc/en-us/articles/25322203243415-How-to-use-webhooks-in-automations | high
