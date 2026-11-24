# Creating and using segments in beehiiv
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/9366426644503-Creating-and-using-segments-in-beehiiv
- Section: Newsletter > Email List Management
- Updated: 2026-10-01 | Images: 19 (not read, text-only pass) | Video: no
- One-line summary: How to create and manage Static, Dynamic and Manual subscriber segments, plus API creation and FAQs.

## Key facts
- Segments available on every plan; number of conditions per segment depends on plan; publishing posts to a segment requires a paid plan. On Free, segments can still be used for analysis and list cleanup.
- Three types: Static (fixed at creation, does not update), Dynamic (refreshes daily), Manual (uploaded list, never updates).
- Create: Subscribers > Segments > Create Segment (upper right); form with Name (required), optional Description; choose type; for Static/Dynamic click Define Conditions, add conditions, Save segment. Dynamic shows data immediately; static aggregates after the segment runs.
- Manual: Add subscribers, import by CSV (Choose File) or paste emails; optional "Send welcome email" checkbox; Save segment; confirm consent message by clicking Import. All subscribers must have given explicit consent.
- Segment dashboard has Overview tab (Open Rate, Click-To-Open Rate, Unsubscribes, Quick Export) and Configure tab. Dropdown by Quick Export: Quick Export, Full Export, Unsubscribe, Delete (removes the segment's subscribers and data, keeps segment structure), Apply Tags to Subscribers, Add to Automation. Exports arrive by email or in Settings > Export Data > Historical Exports.
- Segments page 3-dots menu: Edit, Duplicate, Reactivate (dynamic), Recalculate (dynamic), Apply tags, Delete (keeps subscribers in list).
- Dynamic segment becomes inactive if in 30 days: not recalculated, conditions not updated, no post sent to it, no subscriber added via automation; status shown under STATUS.
- API: POST /v2/publications/:publication_id/segments creates dynamic (custom-field conditions only) and manual segments; requires Stripe identity verification for API access and an API key from Settings > API. API manual segments skip emails not matching existing subscriptions.

## First-post relevance
- None directly; segments matter once a list exists and for targeting sends (paid plan needed to publish to a segment).

## Insight lines
- Sending a post to a segment is gated to paid plans while segments themselves are free | publish | business | https://beehiivhelp.zendesk.com/hc/en-us/articles/9366426644503-Creating-and-using-segments-in-beehiiv | high
