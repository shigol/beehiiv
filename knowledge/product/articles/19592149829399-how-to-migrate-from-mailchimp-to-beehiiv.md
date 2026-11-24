# How to migrate from Mailchimp to beehiiv
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/19592149829399-How-to-migrate-from-Mailchimp-to-beehiiv
- Section: Getting Started > Migrating to beehiiv
- Updated: 2026-09-22 | Images: 16 (16 read) | Video: no
- One-line summary: Two-part guide to move a Mailchimp publisher to beehiiv: export/import subscribers via CSV, then import past campaigns as posts via a Mailchimp connection.

## Key facts
- Migration = two jobs: migrate subscribers and migrate newsletter content.
- Mailchimp export: Audience > Export audience > Export CSV; in-progress notice; then Audience exports page > Download. Large lists can take several minutes.
- beehiiv subscriber import: Settings > Subscribers Import > New Subscribers Import > choose "Upload a CSV file" > Next.
- Optional "Advanced Configuration" step can apply tags to all imported subscribers; then "Confirm subscribers import".
- A confirmation requires the user to verify all contacts knowingly opted in; click Import.
- Next: field-mapping screen (CSV columns to beehiiv fields); new fields via "Create new custom field"; CSV tags map via "Subscriber Tags". Then Import, review count of imported vs rejected (rejections point to FAQ).
- View results at Audience > Subscribers; custom fields visible in subscriber profile (click email, Custom Fields section on left).
- Optional deliverability step: exclude unengaged subscribers from first sends (first 2-4 weeks), ideally remove them; suggested segment = Mailchimp Contact/Member Rating of 1 or 2.
- Exclude segment when publishing: Post Builder > Audience page > Excluded segments.
- Import sets subscription date to import date by default; original signup dates only via Support request after import.
- Content prep: create a default template first (select "Set as default post style"); after migration styling can only be adjusted post by post.
- Content import: Settings > Content Import > Start Import > select Mailchimp > Next > Connect (authenticate Mailchimp) > optionally pick campaign folders > "All campaigns" or "Customized by campaign folders" > Next.
- Import takes typically 5-15 minutes; status Pending/Processing then Completed with number of posts created (refresh browser to check).
- Imported posts appear under Posts and on the beehiiv website; backdating covered in a separate manual-migration article.
- Limitation: only campaigns from Mailchimp's New Email Builder (launched 2022) are imported; Legacy Email Builder campaigns are not (must be manually recreated).
- Post-migration extras: custom domain via Entri (no manual DNS changes), recreate embedded subscribe forms, recreate automations (build from scratch or pre-made templates), optional hire from beehiiv Experts Directory.

## What the images add
- img05: Settings sidebar lists General Info, Emails, Content Import, Subscribers Import, Export Data, Domains, Webhooks, Payment Accounts, RSS; a separate "Import paid subscriptions from Stripe" card with "Start a New Migration" button.
- img06: Import Method screen shows consent notice (ToS/Privacy Policy, "can lead to immediate termination of service"); import method dropdown defaults to "Upload a CSV file"; note "The entire CSV will be scanned for emails. Please only include emails that should be subscribed"; Advanced Configuration (Optional) is a collapsed section below.
- img07: Mapping table has columns Column / Field Type / Custom Field; Mailchimp CSV has about 19 columns (First Name, Last Name, Address, Phone Number, Birthday, Company, MEMBER_RATING, OPTIN_TIME, OPTIN_IP, CONFIRM_TIME, CONFIRM_IP, GMTOFF, DSTOFF, TIMEZONE, CC, LAST_CHANGED, LEID, EUID, NOTES, TAGS); First Name, Last Name, MEMBER_RATING (to custom field "Mailchimp Member Rating", Text) and TAGS (Subscriber Tags) are pre-checked; rest unselected; footnote "If no columns are selected, emails will still be imported".
- img08: Audience > Subscribers list shows Status Active, Tier Free, Subscribed On = import date, Acquisition Source "import: direct / (none)"; tabs Subscribers/Custom fields/Tags/Preferences; "Import subscribers" button top right; sidebar has Dashboard, "Start writing" button, Posts, Audience (Subscribers, Segments, Automations, Polls, Surveys, Subscribe forms), Grow, Monetize, Website, Analyze; promo banner about Top 4 Recommendations.
- img09: Segment builder with "At least one (OR)" of Custom field > Mailchimp Member Rating is 1, OR is 2; warning "3 or more characters recommended" on the value field.
- img10: Post Builder step bar Compose - Audience - Email - Web - Review; Audience step says "Publish to Email and Web", default audience "All Free Subscribers" checked; "Include and exclude segments" is a toggle (off by default implied; shown on) with Included/Excluded segments pickers.
- img11: Content Import page with Start Import button and a "Historical Imports" table (Import From, Uploaded By, Status, Date Uploaded, Posts Created).
- img12: Import source choices: Substack, Ghost, WordPress, Mailchimp, plus "Not using one of these platforms? Follow our simple guide to manually bring your posts into beehiiv"; wizard steps Choose import location - Connect to Mailchimp - Confirmation; text "Imported posts will only appear on your site, they won't be emailed to your subscribers"; ownership/ToS consent notice.
- img13: Connect step shows notice that importer supports New Email Builder (2022) and Legacy posts won't import; Connect button.
- img14: Mailchimp "Log in and authorize" OAuth page with Username field, Log In, Create An Account, Continue with Google.
- img15: After connect, button shows Disconnect; "Select campaigns to import*" radios "All campaigns" / "Customize campaign folders" (required field, label differs slightly from text); Campaign folders* search-select.
- img16: Historical Imports row shows Mailchimp, Status Completed, date Nov 17 2025, Posts Created "-" (dash in the example).
- img01-img04: Mailchimp-side screens (Audience nav, Export audience button, "Your export is in the works" modal with email notification and View Export History, Exports list with Download).

## First-post relevance
- Targets migrating users; content import creates posts on the website only and does not email subscribers, so imported posts are not a "first send".
- Many pre-publish steps and decisions for a migrator: CSV export, consent attestation, field mapping, optional segment exclusion, default template, OAuth connect, campaign selection.
- Import wait times (5-15 min content; minutes for large exports) and legacy-builder exclusions may force manual recreation of content.
- Subscription dates reset to import date unless Support is contacted; audience exclusion is set per post in the Post Builder Audience step.

## Insight lines
- Content import publishes posts to the web only and never emails subscribers, so migrators still need a separate first real send | publish | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/19592149829399-How-to-migrate-from-Mailchimp-to-beehiiv | med
- Migration needs a long sequence of steps across two tools (export, import, map fields, consent, template, OAuth, campaign pick) before content exists | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/19592149829399-How-to-migrate-from-Mailchimp-to-beehiiv | med
- Legacy Mailchimp Email Builder campaigns are not imported and must be recreated manually | create | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/19592149829399-How-to-migrate-from-Mailchimp-to-beehiiv | high
