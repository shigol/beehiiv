# Using webhooks with your beehiiv account
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/18034325358743-Using-webhooks-with-your-beehiiv-account
- Section: Getting Started > Setting Up Your Publication
- Updated: 2026-10-09 | Images: 16 (16 read) | Video: yes
- One-line summary: Explains beehiiv webhook events, plan limits on endpoints, and a Make.com + Slack walkthrough for creating, activating and testing a webhook.

## Key facts
- Tagged "paid plans". Webhook endpoint limits by plan: Lite 3, Pro unlimited, Enterprise unlimited. "Send webhook" steps in automations follow the same limits.
- Webhooks can also be used inside automation workflows (e.g., send subscriber data to another platform).
- Support does not assist with third-party tools; use "Ask beehiiv" in the left panel (beehiiv Agent can help submit a ticket) or the Help page.
- Event groups: Newsletter list subscription (Subscribed, Unsubscribed, Paused, Resumed; needs Newsletter lists, Pro/Enterprise), Post (Post Sent, Post Updated, Post Scheduled), Subscription (Created, Confirmed, Deleted, Upgraded, Downgraded, Paused, Resumed, Tier Added, Tier Paused, Tier Resumed, Tier Deleted), Survey (Response Submitted).
- Post Sent fires whenever a post is published as an email; Post Scheduled fires when scheduled for a future time.
- Path: Settings > (confirm correct publication at top) > Webhooks > Create Webhook Endpoint > Endpoint URL + description > select event types > review Summary > Create Webhook.
- Created webhooks are listed on the Webhooks page, where they can be deactivated or edited.
- Example flow (3 parts, 17 steps): Part 1 create webhook (Make trigger "Watch for Subscribers", copy URL, create endpoint in beehiiv with Subscription Created); Part 2 add Slack "Create a Message" module; Part 3 test via Make Run once, subscribe a test email, expect "1" counters, toggle scenario On and Save.
- A video example of setup is listed in the article overview (not extracted).

## What the images add
- img06: publication switcher dropdown lists multiple publications; Webhooks sits in the Settings sub-nav above "Payment Accounts".
- img07: empty state copy: "Get events in realtime with webhooks..." with a "Learn more about webhooks" link and Create Webhook Endpoint button.
- img08: form is a two-step wizard (Continue button); Endpoint URL is required (*), Description optional, Webhook Status toggle defaults On/Active; right-side Summary panel shows URL, description, status, event types.
- img09: event types appear as chips in dot notation (subscription.created, .confirmed, .deleted, .upgraded, .downgraded, subscription.tier.created, subscription.tier.deleted, post.sent, survey.response_submitted); at least one event required (*); buttons Back and Create Webhook. Chip list shown has fewer events than the text lists (no post.updated/scheduled, paused/resumed shown).
- img10: endpoint card shows name, Active badge, "1 Event type", "Errors 0%" badge, three-dot menu.
- img13: sample payload fields: Subscribed At, Email, Subscriber ID, Referral Code, Referring Site, Status, Tier, UTM Campaign/Channel/Medium/Source, Event Timestamp, Event Type, Event ID.
- img15: shows a basic publication subscribe form (email field + Subscribe button).
- img03: Make module list shows beehiiv triggers (Watch for Subscribers, Subscription Confirmations, Upgrades, Downgrades, Unsubscribes, Post Sends) tagged INSTANT.
- img01, img02, img04, img05, img11, img12, img14, img16: duplicate text (Make UI).

## First-post relevance
- None directly; webhooks are an optional integration setup, paid-plan gated, and not part of the path to first publish.
- Post Sent event definition ("published as an email") shows publishing is observable externally.

## Insight lines
- Webhooks are plan-gated (Lite 3 endpoints) and rely on third-party tools, an advanced setup unlikely for new users | publish | experienced | https://beehiivhelp.zendesk.com/hc/en-us/articles/18034325358743-Using-webhooks-with-your-beehiiv-account | low
