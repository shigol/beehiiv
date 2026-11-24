# Understanding your Suppression list
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/39295580451095-Understanding-your-Suppression-list
- Section: Newsletter > Email List Management
- Updated: 2026-10-09 | Images: 1 (not read, text-only pass) | Video: no
- One-line summary: Explains the Suppression list (addresses excluded from sends due to delivery problems), its types, reasons, and how it differs from unsubscribed status.

## Key facts
- Location: Subscribers > Suppression list tab. Columns: Recipient email, Type (Permanent/Temporary), Date added, Reason, Last bounce response; sortable by Email or Date Added.
- Separate from subscriber status: unsubscribed = Inactive; suppressed addresses keep status (often Active) and are dropped at send time. Spam complaints trigger both.
- Permanent: undeliverable (mistyped like gmal.com, nonexistent domain, repeated soft bounces). Temporary: retried automatically; resolves or becomes Permanent.
- Reasons: Bad address (hard bounce, always Permanent); Not deliverable (Temporary or Permanent); Manual (set by beehiiv, uncommon: legal/compliance, spam trap).
- Suppressed addresses get no posts, welcome emails or automations; only system transactional emails (password reset, verification) are exempt.
- Segment: Subscriber data > Attribute > Suppression > exists/does not exist; bulk delete is permanent.
- Reduce: double opt-in (Settings > Emails > Preset Emails > Double Opt-in Email), re-engagement automation (Unengaged trigger, Update Subscription action), monitor delivery events, audit imports.
- CSV import accepts suppressed addresses (counted Accepted); check occurs at send time.
- Permanent suppressions not removable; contact support via Ask beehiiv or Help page.
- Send count may be lower than subscriber count: Inactive, Pending, Suppressed, Paused subscribers excluded.

## First-post relevance
- Send count can be lower than total subscribers; mistyped signup addresses silently drop at send. Relevant for migrating users importing lists.

## Insight lines
Imported or mistyped addresses can still show Active but never receive sends, so send count differs from subscriber count | publish | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/39295580451095-Understanding-your-Suppression-list | med
