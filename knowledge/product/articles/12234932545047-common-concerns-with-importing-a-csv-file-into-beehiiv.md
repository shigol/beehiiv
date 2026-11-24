# Common concerns with importing a CSV file into beehiiv
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/12234932545047-Common-concerns-with-importing-a-CSV-file-into-beehiiv
- Section: Getting Started > Migrating to beehiiv
- Updated: 2026-10-29 | Images: 2 (2 read) | Video: no
- One-line summary: Troubleshooting guide for CSV subscriber imports: count mismatches, rejected emails, stuck imports, missing custom fields, and file formatting rules.

## Key facts
- Fewer subscribers than the CSV is common: beehiiv automatically removes inactive and duplicate emails.
- Existing emails are updated, not duplicated. "Overwrite existing custom field data" toggle in Map fields step: On (default) replaces values and a blank cell deletes the current value; Off keeps existing values and fills only empty fields.
- Rejection reasons: typos/invalid syntax, duplicates, blocked/invalid domains (spam, disposable), mailbox full/disabled/nonexistent, mail server unreachable.
- No list of rejected addresses or per-email reasons; compare an export of current subscribers to the original CSV.
- Suppressed addresses are accepted at import but skipped at send time (including welcome emails and automations). Check Subscribers > Suppressions.
- Import results: Settings > Subscribers Import > Historical Imports: date/time, file name, status (Queued, Processing, Completed, Failed, On hold), Uploaded, Accepted, Rejected counts.
- Stuck on Processing: under 100 rows typically finish in a few minutes; larger typically within an hour, sometimes longer. Causes: platform queue backlog; stalled external email validation (subscribers may be added although status not Completed).
- Support route: "Ask beehiiv" in left panel (beehiiv Agent helps submit a ticket) or the Help page.
- Reserved fields (e.g., city) can't become custom fields and are not imported; workaround: rename column, e.g., "import_city".
- CSV best practices: first column header must be "email", "email address" or "emailaddress" (case-insensitive); no blank email cells; column titles matching custom fields/tags; one value per cell; delete blank/unwanted columns; save as true CSV (Excel sometimes yields an incompatible type causing a "not valid" error; try Google Sheets).

## What the images add
- img01: Map your fields screen: columns Import? (checkbox), Column, Field Type (dropdown e.g., Custom field, Email address), Custom Field (e.g., "testing" with Text type badge); explains a tag is a filterable label while a custom field is a stored value per subscriber; toggle shown on by default with helper text.
- img02: Settings sub-nav includes Send API; page has "Import subscribers" button and a separate "Import paid subscriptions from Stripe" card ("Start a new migration"); Historical imports table with delete (trash) icon per row; example rows show Uploaded 1 / Accepted 0 / Rejected 1, and Uploaded 0 / Accepted 1 / Rejected N/A (uploaded and accepted counts do not always reconcile).

## First-post relevance
- Import is optional and mainly for migrating users; it can delay having an audience to send to.
- Silent filtering and suppression mean migrating users may see fewer recipients than expected, and no per-address reject list.
- Imports can sit in Processing (minutes to over an hour).

## Insight lines
- Import results show only counts, no list of rejected addresses, so migrating users cannot see who was dropped | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/12234932545047-Common-concerns-with-importing-a-CSV-file-into-beehiiv | med
- Imported but suppressed addresses are skipped at send time, including welcome emails | publish | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/12234932545047-Common-concerns-with-importing-a-CSV-file-into-beehiiv | med
