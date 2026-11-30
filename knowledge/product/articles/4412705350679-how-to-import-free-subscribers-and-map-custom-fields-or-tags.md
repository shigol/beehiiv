# How to import free subscribers and map custom fields or tags
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/4412705350679-How-to-import-free-subscribers-and-map-custom-fields-or-tags
- Section: Getting Started > Migrating to beehiiv
- Updated: 2026-10-01 | Images: 16 (16 read) | Video: no
- One-line summary: A four-step wizard (Upload, Map fields, Onboard, Review & confirm) imports free subscribers from CSV or pasted emails, with custom field/tag mapping, optional automation/tag/list enrollment, and plan-limit handling.

## Key facts
- Import can start from Subscribers > Import subscribers, or from Settings > Subscribers import.
- Four steps: Upload subscriber list, Map fields, Onboard subscribers (optional), Review & confirm; Back/Next at top right.
- Methods: Upload a CSV (Choose File; shows rows/columns found and a preview; "Download template" under "Not sure how to format your file?") or Paste emails (comma-separated, each shown as a removable chip). Pasted emails skip Map fields.
- Prep advice: make CSV headers match existing subscriber tag / custom field names; delete unneeded columns.
- Email column header must be "email", "email address" or "emailaddress"; one email column is required to continue.
- Map step: per column, "Import?" checkbox and Field type: Email address, Custom field, Subscriber tag. Custom fields chosen from a dropdown or created inline (Name, Data type, Save custom field; Quick fields Full name, Company).
- Preview panel on the right shows one subscriber's imported data.
- "Overwrite existing custom field data" toggle appears only when a column is mapped to a custom field; ON by default. On: file values replace existing, and a blank cell deletes the current value. Off: existing values kept, only empty fields filled.
- Subscriber tags cannot be overwritten; new tags are added to existing ones. Multiple tags in a cell need no unescaped commas.
- Reserved field names cannot be custom fields (e.g., rename city to imported_city). Custom fields are case-sensitive. beehiiv may prefill mapping from the last import.
- Onboard step: enroll in live automations (multiple allowed), tag whole batch, subscribe to newsletter lists (Pro and Enterprise only).
- First import shows a pre-built "Welcome email automation" in Draft; it does not send until published. Drafts do not enroll subscribers (warning shown). Automations are paid-plan only; publishing on free plan prompts an upgrade.
- Review & confirm shows subscriber count, plan-limit status, room left, and selections (Field mapping, Automation, Subscriber tag, Newsletter list) each editable.
- Start import opens a consent confirmation (everyone opted in; false claim violates ToS/Privacy Policy, can lead to termination); click I agree.
- Plan limit: partial imports not supported. Over-limit import goes On hold until upgrade (whole import held). Workaround: delete on-hold import (trashcan under Settings > Subscribers import > Historical imports), trim CSV, re-import.
- Optional Settings > Billing & Plan: "Auto-upgrade my plan tier when I reach my subscriber limit".
- Historical imports columns: Date imported, File name, Import status (Queued, Processing, Completed, Failed, On hold), Uploaded, Accepted, Rejected. Counts update live while processing; large imports can take a while.
- Rejected = duplicate, invalid, inactive emails filtered automatically.
- Subscriber on several lists counts once toward plan limit.

## What the images add
- img01: Subscribers left nav includes All subscribers, Newsletter lists (badge "New"), Segments, Surveys, Polls, Subscribers report, Subscribe forms, Magic links, Custom fields, Subscriber tags, Preference center; "Import subscribers" button top right of list. A banner reads "publications that setup their recommendations grow 2.75x faster"; example account shows 1 subscriber.
- img02: Stepper at top shows 4 steps with "Next" button highlighted; example "50 rows detected, 2 columns found, 1.2 KB"; Download template button.
- img04: Map page copy: "A tag is a filterable label where a custom field is a stored value per subscriber."
- img05: Field type dropdown options are exactly Email address, Custom field, Subscriber tag.
- img06: Custom field dropdown lists existing fields with data-type badges (e.g., First Name Text, Last Name Text) plus "Create new custom field".
- img07: New custom field panel: Name*, Data type* (default Text), Quick fields Full name / Company.
- img09: Toggle text: "Turn this off to keep their current values and only update empty fields"; toggle shown ON.
- img11: Automation list shows a user-built "New Automation" Draft and "Welcome Email (with re-entry)" Draft, both "Drafts don't run"; unchecked by default; Create new automation button. Screen title "Onboard your existing subscribers".
- img12: Tag the whole batch (optional) with "Search or create a tag" dropdown; example tag creator.
- img13: Newsletter lists dropdown "Select newsletter lists" (optional) plus "Create a newsletter list".
- img14: Review shows "50 subscribers ready to import", "Within your 1,000 limit" badge, progress bar "55 of 1,000 after import", "945 left"; Field mapping row "2 columns mapped, 1 custom field, existing data overwritten"; Automation "No automations selected"; Start import button top right.
- img15: Historical imports shows a Completed status stacked with an "On hold" badge (info icon) on one row, 2552 uploaded/2552 accepted/0 rejected, trashcan icon.
- img16: Settings left nav (General info, Emails, Content import, Subscribers import, Export data, Domains, Webhooks, Payment accounts, RSS, Send API); Subscribers import page also offers "Import paid subscriptions from Stripe" (Start a new migration); processing row shows spinners on Accepted/Rejected.
- img03: duplicates text.

## First-post relevance
- None directly; import is a migration/audience step, not required to publish a first post.
- CSV import requires valid email mapping and consent; custom-field mapping exposes overwrite ON by default. Onboarding choices are optional, and pasted emails skip mapping. Delay to editing is a hypothesis to measure, not established by the control count.
- Imported subscribers' onboarding automation (Welcome email) ships as Draft and paid-gated, so it will not send by default.
- Subscriber limit on the plan (example 1,000) can place an import On hold, blocking audience for a first send.

## Insight lines
- Pre-built Welcome email automation is Draft and publishing requires a paid plan, so imported subscribers get no welcome by default | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/4412705350679-How-to-import-free-subscribers-and-map-custom-fields-or-tags | med
- Over-limit imports are held whole (no partial import) until upgrade or trimming the CSV | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/4412705350679-How-to-import-free-subscribers-and-map-custom-fields-or-tags | high
- Overwrite-existing-data toggle defaults ON and blank cells delete values, a risk in a 4-step flow with consent agreement | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/4412705350679-How-to-import-free-subscribers-and-map-custom-fields-or-tags | med
