# How to migrate from HubSpot to beehiiv
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/22434188471831-How-to-migrate-from-HubSpot-to-beehiiv
- Section: Getting Started > Migrating to beehiiv
- Updated: 2026-09-22 | Images: 13 (13 read) | Video: no
- One-line summary: Two-part migration from HubSpot: export a list as CSV and import it into beehiiv with custom-field mapping, while newsletter content has no import tool and must be pasted manually or outsourced.

## Key facts
- Banner: the beehiiv platform has evolved since publication, so the interface may look different from the article.
- Migration has two parts: subscribers and newsletter content.
- HubSpot export: Contacts > Lists > choose list > More > Export; tick property checkboxes (or "Select all properties", remove with X); Next; File format = CSV; Export. The file is emailed to the HubSpot login address.
- Before import, review the CSV header row; rename headers to match the beehiiv custom field names to ease mapping, and delete unused data.
- beehiiv import path: Settings > Publication > Import Subscribers tab > black "Start Import" button > import method "Upload a CSV file" > choose file.
- Options at import: send welcome email (only if one is set up), add to automation(s), skip email validation (all optional, can be left blank).
- Click "Import Subscribers"; a confirmation pop-up requires confirming contacts knowingly opted in; click "Import".
- Next step maps CSV columns (tags) to beehiiv custom fields, then click "Import".
- After completion, the number of subscribers accepted is shown; view them under Audience (Subscribers); an individual subscriber's Custom Fields tab shows imported fields.
- Content migration: no direct integration or automated tool for HubSpot newsletter content; an import tool is said to be in development.
- Interim options: manually copy and paste HubSpot posts into new beehiiv posts, or hire third-party help from the beehiiv Experts Directory (migration tag).

## What the images add
- img01: HubSpot Contacts menu items (Contacts, Companies, Calls, Target Accounts, Activity Feed, Lists).
- img02: HubSpot Lists page with 30 lists, columns Name, List size, Type (Static/Active), Object, Last updated, Creator, Folder, Used in; Import and Create list buttons.
- img03: More menu offers Clone, Random Sample (lock icon), Split List (lock icon), Export, Move to folder, View performance, Delete; lock icons indicate gated HubSpot features.
- img04: Export dialog has a search box and "Select all properties"; the right panel "Selected columns (19)" with Name and Email present and Name not removable.
- img05: Export step also has a language dropdown for column headers (English), shows row count ("3 rows"), and says the file is emailed and posted in the Notifications Center / Export Audit.
- img06: Example exported sheet with columns Email, First Name, Last Name, HubSpot Team, Contact priority, Phone Number, Postal Code, State/Region, City, Company name, Country/Region.
- img07: Cleaned header row: Email, First Name, Last Name, Phone Number, Postal Code, State/Region, City, Company name, Country/Region (HubSpot-specific columns removed).
- img08: beehiiv Import Subscribers page; helper text "The entire CSV will be scanned for emails. Please only include emails that should be subscribed"; checkboxes (all unchecked): Send welcome email (disabled text "You need to first setup a welcome email"), Skip email validation, Add to Automation(s); red warning that imported subscribers must have knowingly consented and that you are not billed if the list exceeds your plan limit; Cancel and Import Subscribers buttons.
- img09: Confirm Import modal names the target publication list and asks to confirm opt-in; Cancel/Import. A "Raise your import limit" section sits below the page.
- img10: "Choose Columns to Import" modal with "Overwrite existing custom field data on import" checked by default; per column a checkbox, Custom Field dropdown and Data Type dropdown (Text); known columns (First Name, Last name, Company) pre-checked, others (Phone, State, Zip) unchecked with "Select an Option"; footnote: if no columns are selected, emails are still imported.
- img11: Historical Imports table (Date, Status "completed", Accepted counts e.g. 30, 0, 0, 1).
- img12: Audience > Subscribers list with sidebar (Dashboard, Notifications, Write, Grow, Monetization, Audience: Subscribers, Segmentation, Polls, Custom Fields, Survey Forms, Subscribe Forms, Leaderboard; Analyze, Learn, Wallet); columns Email, Subscribed on, Acquisition source ("import: direct / (none)"), Status (Active), Premium?; "Import Subscribers" button top right.
- img13: Subscriber detail page with Emails Received, Open Rate, Click Rate, Acquisition Source, Subscription Tier (Free), Stripe Customer; tabs Events, Acquisition, Custom Fields, Referrals; sidebar shows "Free trial ends in 10 months" and Upgrade.

## First-post relevance
- Targets migrating users; the subscriber import is a prerequisite-style setup path that does not itself create a post.
- Content (previous posts) cannot be imported from HubSpot; users must copy and paste manually, so migrating users face effort before a first beehiiv post.
- Import involves several decisions: field mapping, data types, welcome email, automation, validation, opt-in confirmation.
- Welcome email option is disabled until one is set up, linking setup order.

## Insight lines
- No automated content import from HubSpot; manual copy-paste or paid experts required, adding effort before a first beehiiv post | create | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/22434188471831-How-to-migrate-from-HubSpot-to-beehiiv | high
- Subscriber import forces a multi-step flow (CSV cleanup, opt-in confirmation, column mapping with data types) | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/22434188471831-How-to-migrate-from-HubSpot-to-beehiiv | med
