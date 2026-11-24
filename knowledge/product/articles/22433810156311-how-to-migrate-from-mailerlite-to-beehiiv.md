# How to migrate from MailerLite to beehiiv
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/22433810156311-How-to-migrate-from-MailerLite-to-beehiiv
- Section: Getting Started > Migrating to beehiiv
- Updated: 2026-09-22 | Images: 14 (14 read) | Video: no
- One-line summary: Two-part migration from MailerLite: export and import subscribers via CSV, while newsletter content has no import tool and must be copied manually or outsourced.

## Key facts
- Migration = two things: migrate subscribers, migrate newsletter content.
- Article carries a banner saying the beehiiv interface has evolved and parts may look different.
- MailerLite export: Subscribers page; can export all or by category (active, unsubscribed, bounced, unconfirmed, spam complaints). beehiiv "highly recommends" migrating only active subscribers.
- Select subscribers individually or via dropdown arrow beside Subscriber column (visible on page or all in list).
- Export only includes columns visible in the list overview; extra fields need Toggle columns. Actions > Export CSV (text says "Export CS"), then Download button when file ready.
- Before import: rename 'Subscriber' column header to 'EMAIL'; make header names match beehiiv custom fields; remove unused data.
- beehiiv import path: Settings > Publication > Import Subscribers tab; black Start Import button; choose Upload a CSV file.
- Import options: send welcome email (if set up), add to automation (if active), skip email validation; all optional.
- Confirmation popup requires attesting contacts knowingly opted in; click Import.
- Mapping step: map CSV fields to custom fields in beehiiv, then Import.
- After completion shows number of subscribers accepted; view under Audience; custom fields visible on subscriber profile > Custom Fields section.
- Content migration: no direct integration or automated tool for MailerLite content; beehiiv says an import tool is in development. Options: manual copy and paste into new beehiiv posts, or hire third-party via beehiiv Experts Directory (migration tag).

## What the images add
- img01: MailerLite Subscribers filter dropdown lists Active, Unsubscribed, Bounced, Spam complaints, Unconfirmed, All; sample list has 4 subscribers.
- img03: Toggle columns list includes Company, Country, City, Phone, State, Zip, Age, Occupation, Groups, all checked.
- img04: Actions menu has Add to group, Remove from group, Move to unsubscribed, Delete, Export CSV (highlighted), Export CSV for Excel.
- img05: "File is ready for download." banner with green Download button.
- img06/07/08: sample CSV in Google Sheets; first column 'Subscriber' renamed to 'EMAIL', 'Name' to 'First Name'.
- img09: beehiiv Import Subscribers form: Import method dropdown "Upload a CSV file"; note "The entire CSV will be scanned for emails. Please only include emails that should be subscribed"; checkboxes Send welcome email (disabled until a welcome email is set up), Skip email validation, Add to Automation(s), all unchecked by default; red Important note on consent, "You will not be billed if your list exceeds limit of your plan"; Cancel / Import Subscribers.
- img10: Confirm Import modal names the target publication list and asks if the contacts knowingly opted in.
- img11: Choose Columns to Import: checkbox "Overwrite existing custom field data on import" checked by default; table of Column / Custom Field / Data Type (e.g. First Name > First Name, Text); unmapped columns (Phone, State, Zip) unchecked with "Select an Option"; footnote "If no columns are selected, emails will still be imported"; "Raise your import limit" prompt visible behind modal.
- img12: Historical Imports table (Date, Status, Accepted); statuses "completed"; accepted counts shown (30, 0, 0, 1).
- img13: Audience > Subscribers list with columns Email, Subscribed On, Acquisition Source ("import: direct / (none)"), Status (Active), Premium?; Import Subscribers button top right; "Showing 10 of 32 results"; left nav shows Dashboard, Notifications, Write, Grow, Monetization, Audience (Subscribers, Segmentation, Polls, Custom Fields, Survey Forms, Subscribe Forms, Leaderboard), Analyze, Learn, Wallet.
- img14: subscriber profile shows Emails Received, Open Rate, Click Rate, Acquisition Source, Subscription Tier (Free), Stripe Customer; tabs Events, Acquisition, Custom Fields, Referrals; Edit button.
- img02: duplicates text (Select visible / Select all options shown).

## First-post relevance
- Migrating users face a multi-step CSV prep (rename headers, match custom fields) before any content work; subscribers and content are separate tracks.
- No automated content import: past posts must be re-created manually, so a migrating user's first beehiiv post is manual copy-paste or outsourced.
- Import involves consent attestation and optional welcome email/automation decisions.
- Imported subscribers appear with acquisition source "import: direct / (none)", i.e. an audience exists before any post is published.

## Insight lines
No content-import tool exists for MailerLite, so migrating users must manually recreate posts in beehiiv | create | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/22433810156311-How-to-migrate-from-MailerLite-to-beehiiv | high
Subscriber import takes about 12 steps including CSV header cleanup, consent attestation, and field mapping | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/22433810156311-How-to-migrate-from-MailerLite-to-beehiiv | med
