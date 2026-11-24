# Exporting post content or subscriber data from beehiiv
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/12258595483543-Exporting-post-content-or-subscriber-data-from-beehiiv
- Section: Getting Started > Setting Up Your Publication
- Updated: 2026-10-28 | Images: 12 (12 read) | Video: no
- One-line summary: How to export posts or subscribers (Quick or Full) as .csv from Settings > Export Data, plus a paid-plan API export endpoint.

## Key facts
- Export format is .csv; subscriber exports come in Quick (basic) or Full variants.
- Both list subscribers by email, status, tier, sorted by most recent subscription; Full adds custom fields and stats and takes longer.
- Path: left panel Dashboard > scroll to Settings > opens on General Info (dropdown to pick publication if multiple) > Export Data.
- Posts: Export Posts > Export All Posts. Subscribers: Export All Basic Subscribers (Quick) or Export All Subscribers (Full).
- Post export includes all posts: published, archived, and draft.
- After click, success message says an email will arrive when ready; request shows in Historical Exports as Processing.
- Completion: email with direct download link, or a Download link appears in Historical Exports after refresh.
- Download links valid 24 hours; after expiry the export must be re-requested.
- API: POST https://api.beehiiv.com/v2/publications/{publication_id}/exports/subscriptions, Bearer token; body: variant (required, full or basic), segment_id (optional).
- API export is gated to paid plans; async (status e.g. "pending", download_url populates later); identical in-progress request returns the existing export.
- API supports subscriber data only, not post content.

## What the images add
- img01/img07: Settings sidebar shows items General Info, Emails, Content Import, Subscribers Import, Export Data (highlighted); publication name "Daily Knowledge" in switcher.
- img02: shows the three export cards on one page with descriptions: "Export Subscribers (Quick Version)" (email, status, tier), "(Full Version)" (adds custom fields, stats; "takes longer"), "Export Posts" ("content broken out with metadata"); buttons are dark with cloud icon.
- img04/img10: Historical Exports table columns: Export Date, Type, Status, Export Link; Processing badge.
- img05/img11: export-ready emails from buzz@tx.beehiiv.com, subjects "Posts export ready for download" / "Subscribers export ready for download"; link text "Download posts/subscribers export"; states expiry 24 hours.
- img06/img12: Completed green badge and Download link in Export Link column.
- img03/img09: duplicates text (toast "You'll get an email when your export is ready.").
- img08: duplicates text (Quick vs Full cards, with arrows).

## First-post relevance
- None directly; this is a post-launch data/migration-out task, not part of publishing a first post.
- Indicates posts including drafts are exportable, implying drafts persist as a distinct state from published.

## Insight lines
