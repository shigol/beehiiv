# How to migrate from Kit to beehiiv
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/22435253930519-How-to-migrate-from-Kit-to-beehiiv
- Section: Getting Started > Migrating to beehiiv
- Updated: 2026-09-22 | Images: 6 (6 read) | Video: no
- One-line summary: Steps to export subscribers from Kit as CSV, import into beehiiv, handle paid subscribers, and import the newsletter archive.

## Key facts
- Free subscribers: CSV export from Kit, CSV import into beehiiv. Paid subscribers and archives need more planning.
- Kit export: Subscribers > Status > Confirmed > select all (checkbox = current page only; "Select all" for whole account) > Bulk Actions > Export > Done. Export is processed async; download link emailed to account owner (may take several minutes) or via Notifications tab (bottom left) > Download.
- Kit export includes tags, UTM parameters, subscriber locations (city, state, country) as extra columns by default.
- beehiiv import: Settings > Subscribers Import > Import Subscribers > Upload a CSV file > choose file > Next.
- Advanced Configuration (Optional): apply tags to all subscribers in CSV; then "Confirm subscribers import".
- Consent confirmation modal: must verify all contacts knowingly opted in; click Import.
- Field mapping step: match CSV columns to beehiiv fields; create new custom field via "Create new custom field"; tags go to "Subscriber Tags"; click Import. Results show count imported; rejected ones point to a separate FAQ article.
- Imported subscribers appear under Subscribers (left panel); custom fields in the subscriber profile (left side).
- By default beehiiv sets import date as subscription date. To keep Kit signup dates: map "created_at" to a date/time custom field, then contact Support to have dates added manually.
- Paid subs on Kit + Stripe Express: cannot be migrated (Kit does not expose customer/payment data). Options: (1) cancel/refund in Kit and ask them to re-subscribe via Upgrade page or discount link; (2) grant complimentary access for remainder of billing period, then ask to re-subscribe.
- Cancel Kit subs by deleting the subscription product; Kit emails subscribers at end of billing cycle. Kit has no pro-rated or bulk refunds.
- Kit with external Standard Stripe account (full details in Customers tab): paid subs can be migrated via the separate "How to import paid subscribers" guide.
- Content: first create a default template in beehiiv and select "Set as default post style" so it applies to imported posts; after migration styling is adjustable only post by post.
- Archive import: Settings > Content Import > select Kit; requires newsletter site URL from Kit.
- Paywalled Kit content must be temporarily set public before import; paywalls re-added manually per post in beehiiv.
- Migration specialists available via beehiiv Experts Directory.

## What the images add
- img01: Kit "Export Subscribers" modal text: "We're exporting your list of subscribers. You will receive an email when the export is available." with a single Done button.
- img02: Kit left nav with Notifications item highlighted above Settings, plus a "14 / 14 days" trial/plan badge.
- img03: Notifications panel: "Your Subscribers export is ready", with Download button highlighted.
- img04: beehiiv Settings sidebar items (General info, Emails, Content import, Subscribers import, Export data, Domains, Webhooks, Payment accounts, RSS, Send API). The Subscribers import page also has a second card "Import paid subscriptions from Stripe" with a "Start a new migration" button.
- img05: Import Method page: consent notice (agree subscribers opted in; false claim can lead to immediate termination of service), dropdown "Import method" defaulting to "Upload a CSV file", drop zone for .csv, note "entire CSV will be scanned for emails", Back/Next buttons, collapsed "Advanced Configuration (Optional)".
- img06: "Choose Columns to Import" mapping table: "Overwrite existing custom field data on import" checkbox checked by default; columns first_name (Custom Field > First Name, Text, checked), created_at, status, state (unchecked, "Select an Option"), tags (Subscriber Tags, checked). Unmapped columns are unchecked by default.

## First-post relevance
- Migrating users must complete subscriber import, optionally content import and template set-up before publishing; this is a multi-part, multi-platform workflow.
- Setting a default post style before import is recommended to avoid later per-post restyling; the source does not establish it as a hard import prerequisite.
- Paid subscriber migration from Kit Stripe Express is not possible; requires manual re-subscription plan.
- Content import is a path by which a migrating user may have posts without writing a new one.

## Insight lines
- Migrating users must set up a default template before importing archive because styling is post-by-post afterward | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/22435253930519-How-to-migrate-from-Kit-to-beehiiv | med
- Kit Stripe Express paid subscribers cannot be transferred, forcing manual re-subscribe or comp access | paid | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/22435253930519-How-to-migrate-from-Kit-to-beehiiv | high
