# Newsletter lists: Sending multiple newsletters from one publication
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/41827440725783-Newsletter-lists-Sending-multiple-newsletters-from-one-publication
- Section: Getting Started > Setting Up Your Publication
- Updated: 2026-10-01 | Images: 8 (8 read) | Video: no
- One-line summary: Newsletter lists let one publication run several subscriber-controlled newsletters, each post going to Everyone or a single list, available on paid plans (Pro/Enterprise, select publishers).

## Key facts
- Header tag "paid plans"; FAQ: rolling out to Pro and Enterprise, currently available to select publishers (contact account team/support for access).
- A list lives in one publication: shared subscriber base, sender reputation, billing; a subscriber on several lists counts once.
- List name and description are shown to readers (recommendation network, eventually preference center).
- Each post is either Global (everyone) or scoped to a single list; segments can narrow further. Cannot send one post to multiple lists directly (use Global plus a segment; segment sends are publication-level, so unsubscribe removes from whole publication).
- Create: Subscribers > Newsletter lists > + New newsletter list. Step 1 details: Logo (optional, replaces publication logo), Name (required), Description, "Auto-subscribe new signups to this newsletter" toggle (applies only to whole-publication signups).
- Step 2 choose subscribers: All subscribers, Some subscribers (by custom field, tag, or CSV upload), None (add manually).
- Step 3 (Some subscribers only): choose Custom field (True/False types only, True values added), Subscriber tag, or Upload manually; optional "Sync subscriptions ... during transition" with sync window 7 to 90 days.
- Step 4 review connected entry points: subscribe forms, automations, subscriber preferences, segments can be auto-updated; external integrations (API, Zapier, CMS plugin) must be updated manually (confirmation checkbox required). Click Finish import.
- Sending: Audience page of post flow > dropdown under Email audience; recipient count and segment filters scope to the list. One post belongs to only one list; footer preference link and one-click unsubscribe set to the list.
- Posts page shows list badge and can filter by newsletter.
- One-click unsubscribe on list-specific send removes only that list; last remaining list equals unsubscribing from the publication. Preference center has "Unsubscribe from all communications".
- Integrates with subscribe forms (multiple lists show checkboxes; single list no choice), automations (triggers, conditions, actions), segments, post templates, subscriber profiles, Recommendations, API.
- Managing: Subscribers > Newsletter lists shows lists with subscriber and post counts; tabs: Subscribers, Posts, Automations, Segments, Email preferences, Subscribe forms; creating/editing/archiving requires admin-level workspace access.
- Reports filterable by list; exports include list memberships.
- Tip: create a baseline catch-all list with auto-subscribe; API-added subscribers with no list and no auto-subscribe list get only publication-wide sends.
- Paid subscriber pause pauses list memberships; downgrade keeps them; full unsubscribe removes all.

## What the images add
- img01: Newsletter lists page with "New" badge in nav, list cards showing Live and Auto-subscribe badges, post counts and subscriber counts (e.g., 722, 708, 724), Status filter, Date added sort, search. Nav also shows Suppressions.
- img02: Wizard has 3 labeled steps (Newsletter list details, Choose subscribers, Confirmation); logo has Upload and "Use from library", recommended 1:1.
- img03: Screen titled "Migrate your subscribers to your newsletter list"; "All subscribers" preselected.
- img04: Stepper expands to 4 steps (adds Subscriber list import, Review connected entry points); Custom field preselected; sync toggle off by default.
- img05: Sync default window "30 days" with note "Syncing is temporary".
- img06: Empty states per entry-point type ("No subscribe forms use this custom field" etc.); checkbox for external integrations unchecked by default.
- img08: Newsletter list field is "(optional)" defaulting to "Everyone (no list selected)"; example 726 recipients.
- img07: duplicates text.

## Audit qualification (2026-11-30)
- The FAQ distinguishes preference-center toggles from one-click unsubscribe: turning off every list in preferences preserves the publication subscription and web/gated access; one-click unsubscribe from the last list unsubscribes the publication. Do not collapse these into a single churn event. [Full source](../../../archive/raw/product/articles/41827440725783/article.md).

## First-post relevance
- Optional layer; default post audience is "Everyone (no list selected)", so a new user does not need lists to send a first post.
- Adds a possible extra decision on the Audience page if lists exist; gated to Pro/Enterprise select publishers, so most new users will not see it.
- Admin-level access needed to manage lists.

## Insight lines
- Newsletter list selector on the post Audience page is optional and defaults to Everyone, adding no required step to publish | publish | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/41827440725783-Newsletter-lists-Sending-multiple-newsletters-from-one-publication | med
- Newsletter lists are limited to Pro/Enterprise select publishers, so new users are unlikely to meet this concept | create | no-exp | https://beehiivhelp.zendesk.com/hc/en-us/articles/41827440725783-Newsletter-lists-Sending-multiple-newsletters-from-one-publication | med
