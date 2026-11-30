# How to migrate from Campaign Monitor to beehiiv
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/22375195690519-How-to-migrate-from-Campaign-Monitor-to-beehiiv
- Section: Getting Started > Migrating to beehiiv
- Updated: 2026-09-22 | Images: 12 (12 read) | Video: no
- One-line summary: Steps to export a Campaign Monitor list as CSV and import it into beehiiv with custom field mapping, plus a note that content has no import tool and must be copied manually.

## Key facts
- Migration has two parts: subscribers and newsletter content.
- Article carries a banner saying the interface may differ from the screenshots because the platform has evolved.
- Export from Campaign Monitor: Lists & Subscribers tab > click list > 3-dot menu top right > Export List > choose subscribers and custom fields > CSV > Export subscribers > save file.
- Before import, review CSV header row; header names should match the beehiiv custom field names; remove unused data.
- Import in beehiiv: Settings > Publication > Import Subscribers tab > Start New Import > Upload a CSV file > choose file.
- Optional on import: send welcome email (needs a welcome email set up), skip email validation, add to automation(s).
- Click Import Subscribers, then confirm in a popup that contacts knowingly opted in; click Import.
- Next a field-mapping step: map CSV columns to custom fields, then click Import.
- On completion, the number of accepted subscribers is shown; view them in Audience (subscribers); custom fields appear on the subscriber page under Custom Fields.
- Content migration: no direct integration or automated tool for Campaign Monitor content; an import tool is said to be in development.
- Options for content: manually copy and paste posts into new beehiiv posts, or hire a specialist from the beehiiv Experts Directory.

## What the images add
- img01: Campaign Monitor account on a free trial banner ("can send campaigns to up to 5 people"); Lists and subscribers page shows 2 lists.
- img03: Export list is one item in the 3-dot menu alongside Bulk remove subscribers, Unsubscribe survey, Download unsubscribe survey, Delete list.
- img04: Export modal has a status selector (default Active subscribers), a field selector, and file type choice of CSV or Tab delimited text file.
- img07: beehiiv Import Subscribers form: "The entire CSV will be scanned for emails. Please only include emails that should be subscribed." Warning in red: subscribers must have knowingly consented, otherwise policy violation risk; "You will not be billed if your list exceeds limit of your plan." Welcome email checkbox is disabled until a welcome email is set up.
- img08: Confirm Import popup names the target list ("adding these subscribers to the ... list. Are you sure this is the correct list").
- img09: Choose Columns to Import modal: "Overwrite existing custom field data on import" checked by default; per-column checkbox, custom field dropdown, and data type dropdown (Text shown); new field can be created by typing a name; unchecked columns show "Select an Option"; note "If no columns are selected, emails will still be imported from the csv."
- img10: Historical Imports table with Date, Status (completed), Accepted count.
- img11: Left nav Audience > Subscribers; Import Subscribers button top right of the subscribers page; table columns include Subscribed On, Acquisition Source (import: direct / (none)), Status, Premium?.
- img12: Subscriber detail page with Custom Fields tab beside Events, Acquisition, Referrals; Edit button.
- img02, img05, img06: duplicate text (img05 and img06 show the same CSV sheet with a highlighted header row: Email, First Name, Last Name, Occupation, Pets, city, country, region).

## First-post relevance
- Targeted at migrating users, who must complete a multi-step subscriber import (export, clean CSV, upload, consent confirmation, field mapping) before any list exists in beehiiv.
- Content is not imported; migrating users must recreate prior posts manually, which is separate from publishing a new post.
- The illustrated import offers optional welcome email, validation and automation choices, plus field mapping. This legacy UI guide warns it may be outdated; use current import guide 4412705350679 before estimating required effort.
- Instructions cover two products and a CSV edited outside the app; screenshots may not match the current UI per the banner.

## Insight lines
- Campaign Monitor migrants can import subscribers by CSV but have no content import, so posts must be copied manually | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/22375195690519-How-to-migrate-from-Campaign-Monitor-to-beehiiv | high
- Subscriber import requires about 11 steps incl. consent confirmation and per-column field mapping | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/22375195690519-How-to-migrate-from-Campaign-Monitor-to-beehiiv | med
