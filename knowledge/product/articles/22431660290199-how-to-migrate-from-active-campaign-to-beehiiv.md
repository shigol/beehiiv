# How to migrate from Active Campaign to beehiiv
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/22431660290199-How-to-migrate-from-Active-Campaign-to-beehiiv
- Section: Getting Started > Migrating to beehiiv
- Updated: 2026-09-22 | Images: 14 (14 read) | Video: no
- One-line summary: Migration from ActiveCampaign is two separate jobs: CSV export/import of subscribers (guided, 11 steps) and manual content migration (no import tool).

## Key facts
- Two things to migrate: subscribers and newsletter content.
- Export from ActiveCampaign: Contacts > Lists > click the list > Export (top right) > name export, choose fields > Export; then Contacts > Exports > download CSV.
- Import to beehiiv: Settings > Publication > Import Subscribers tab > Start New Import > "Upload a CSV file" > choose file.
- Best practice: clean CSV first; header names should match beehiiv custom field names; remove unused data.
- Import options: send welcome email to imported subscribers, add to automation(s), skip email validation (all optional).
- Confirmation modal requires attesting contacts knowingly opted in; then column-mapping step maps CSV columns to custom fields; then Import.
- Result: count of accepted subscribers shown; view in Audience; custom fields visible per subscriber under Custom Fields.
- Content migration: no direct integration or automated import tool for ActiveCampaign content; beehiiv says one is in development. Options: manual copy/paste into new posts, or hire a beehiiv Experts Directory partner.
- Banner: platform has evolved; interface may differ from screenshots.

## What the images add
- img01-02: ActiveCampaign Lists page (example lists "Master Contact List", "Newsletter Test"); selected list highlighted.
- img03: Export button top right next to Import and Add a contact; contacts table with filters (Tags, List, Status).
- img04: Export Options modal: optional name, checkboxes Default Fields, Other Fields (Tags, List, Custom Fields, Accounts, Scores); Default Fields unchecked in the shot.
- img06: Exports page shows Created/Expires (expires 7 days later), Number of Contacts, Status Finished, Download.
- img07-08: Sample CSV before/after cleanup: columns reduced from ~21 to 11 (List Name, Email, names, Phone, Status, dates, Title, Organization, Tags).
- img09: beehiiv Import Subscribers screen: "Upload Email List CSV" note "entire CSV will be scanned for emails"; welcome email checkbox disabled with "You need to first setup a welcome email to enable this option"; unchecked boxes: Skip email validation, Add to Automation(s); red warning that subscribers must have knowingly consented, and "You will not be billed if your list exceeds limit of your plan."
- img10: Confirm Import modal names target publication, Cancel/Import.
- img11: "Choose Columns to Import" modal: "Overwrite existing custom field data on import" checked by default; per-column checkbox, Custom Field dropdown, Data Type dropdown (Text); unmapped rows show "Select an Option"; note "If no columns are selected, emails will still be imported".
- img12: Historical Imports table (date, status completed, accepted count).
- img13: Subscribers list (Audience > Subscribers) with Acquisition Source "import: direct / (none)", status Active; "Import Subscribers" button top right.
- img14: Subscriber detail: Emails Received, Open Rate, Click Rate, Acquisition Source, Subscription Tier, tabs Events/Acquisition/Custom Fields/Referrals.
- img05: duplicates text.

## First-post relevance
- Migrating users must move content manually; no import of prior posts, so first beehiiv post is likely a hand-pasted legacy post or new one.
- Subscriber import is a multi-screen task (export, clean CSV, map fields, consent attestation) before the user reaches writing.
- Welcome email checkbox on import is disabled until a welcome email is set up.

## Insight lines
- No automated content import from ActiveCampaign; migrators must copy/paste posts manually | create | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/22431660290199-How-to-migrate-from-Active-Campaign-to-beehiiv | high
- Subscriber import needs CSV cleanup, column mapping to custom fields and a consent attestation before completion | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/22431660290199-How-to-migrate-from-Active-Campaign-to-beehiiv | med
