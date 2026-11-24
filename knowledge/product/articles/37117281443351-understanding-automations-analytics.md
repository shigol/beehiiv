# Understanding automations analytics
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/37117281443351-Understanding-automations-analytics
- Section: Automations > Automation Management
- Updated: 2026-10-01 | Images: 17 (not read, text-only pass) | Video: no
- One-line summary: Where to see automation performance (Overview, Journey, Performance tabs, step-level activity), how to remove subscribers, and the three automations stats API endpoints.

## Key facts
- Plan badge: "paid plans".
- Automation opens on Workflow page (build); after publishing, Overview page shows performance.
- Overview summary: Open rate, Completed subscribers, In-progress subscribers.
- Journey tab: Subscriber journey chart (entered, in progress, completed, exited early, removed), timeframe filter (e.g. last 24 hours); subscriber list with email, entry timestamp, Status (Completed, In Progress, Exited, Removed), Trigger, Step reached, Exit reason, Open rate, Click-to-open rate.
- Performance tab: Email performance chart (Recipients, Delivered, Unique opens, CTOR, Spam reports); per-email list with subject/date, recipients, delivered, open rate, click-through rate, spam rate.
- Workflow step cards (live) show waiting, completed, and conditions count (not on time delay steps); differing completion counts may indicate edit while live.
- Email analytics icon on email steps: tabs Performance (recipients, open rate, CTR, unsubscribe rate), Interactions, Paid subscriptions; A/B test results shown.
- Step panel: Properties and Activity tabs; Activity sub-tabs Completed subscribers (Completed, Inactive, Conditions unmet) and Waiting subscribers. Branch steps (True/false, Multi-split, Random cohort) show counts per path.
- Remove subscriber: Overview subscriber list 3-dots > Remove from automation, or step Activity tab trashcan; removes from entire automation, status Removed.
- API: GET /v2/publications/:publicationId/automations, .../automations/:automationId, .../automations/:automationId/emails; OAuth scope automations:read.

## First-post relevance
- None directly.

## Insight lines
(none)
