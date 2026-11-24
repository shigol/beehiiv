# How to migrate from Substack to beehiiv
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/14966988360215-How-to-migrate-from-Substack-to-beehiiv
- Section: Getting Started > Migrating to beehiiv
- Updated: 2026-09-22 | Images: 50 (50 read) | Video: no
- One-line summary: Multi-part guide to moving a Substack publication to beehiiv: free and paywalled post import, subscriber CSV import, Stripe paid-subscriber migration, comped/iOS subscribers, podcast RSS redirect, and known limitations.

## Key facts
- Three migration jobs: newsletter content, subscribers, podcast (if applicable). Instructions are in collapsible sections.
- Recommended before importing: create a beehiiv template and select "Set as default post style" so it applies to all imported posts. After migration, styling can only be changed post by post.
- Free content import: copy Substack URL (Substack Settings > Website, or browser address bar) > beehiiv Settings > Content Import > Start Import > choose Substack > Next > select Free content > Next > paste URL > Finish import. 5 steps.
- Import takes usually 5-10 minutes depending on post count. Status in the Historical Imports table: Pending / Processing / Complete (with posts created count). Requires a manual browser refresh.
- Free + paid content import: Substack Dashboard > Settings > Import/Export > New export > download zip when ready. Safari must have "Open safe files after downloading" unchecked (Safari > Settings > General) so the zip stays zipped.
- In beehiiv, check both Free content and Paywalled content; paste URL under Free content and Select File (zip) under Paywalled content, then Finish import.
- Stripe account connected to beehiiv and at least one paid tier must exist before importing paid posts; otherwise paywalled content is fully visible to non-paid subscribers.
- Imported paid posts: exact paywall placement not carried over; no portion visible to free readers by default. To show a preview, manually add a Paywall block and click "Update web". Imported paywalls show no tier benefits and default language ("Subscribe to Default") unless customized.
- Imported posts appear under Posts in dashboard and on the beehiiv website.
- Free subscriber import: Substack Subscribers > dropdown > Export CSV. beehiiv Settings > Subscribers Import > New Subscribers Import > Upload a CSV file > Next > optional Advanced Configuration (apply tags to all) > Confirm subscribers import > opt-in confirmation > Import > map columns (create new custom field via "Create new custom field") > review results > view under Audience > Subscribers. 8 steps.
- Recommended Substack fields: Email, Name, Start date, Subscriber country, Subscriber source (free), Activity. Rename: Start date > subscription_date; Subscriber country > subscriber_country; Subscription source (free) > utm_source; Activity > Substack Activity Rating. "Country" is a reserved beehiiv field and cannot be used in import.
- Names should be split into first/last in a spreadsheet (values, not formulas) to use merge tags like {{subscriber.first_name}}.
- Suggested segment: Free tier, Active, Substack Activity Rating 0, excluded from first 2-4 weeks of sends to protect deliverability. Excluded segments set on the Audience step of post editor.
- Subscription date defaults to the import date; original Substack dates only via Support request after import.
- Paid subscriber migration (Stripe): needs Stripe account connected (Stripe offers to pre-fill from Substack-connected account) and paid tiers mirroring Substack tiers. Path: Settings > Subscribers Import > "Import paid subscriptions from Stripe" > Start a New Migration (twice). 30 numbered steps total including: Stripe Customers > Copy > Copy all customers, paste beehiiv Stripe account ID (acct_...), Confirm request, Accept in beehiiv Stripe account; transfer shown as up to 3 days, usually 5-15 minutes; click "I've completed these steps"; copy Substack Stripe account ID (Settings > Business); create restricted API key (Developers > API keys > Create restricted key > "Providing this key to another website", Name "beehiiv", URL "beehiiv.com"); Stripe email verification; key can't be retrieved after closing; map price points to beehiiv tiers (existing tier or Create new tier; legacy prices retained); preview takes 2-10 minutes; Download CSV; Start import; progress bar; View audience filter "All tiers".
- After paid migration, must pause or cancel Substack paid subscriptions to avoid double billing. Pause path: Substack Dashboard > Settings > Payments > Pause subscription billing > Pause indefinitely. Full cancel needs Substack Support; confirm no refunds.
- Recommended in Stripe: Revenue recovery > Emails > toggle "Send emails when card payments fail" and "Send emails about expiring cards"; both off by default in a new Stripe account.
- Comped, gifted, and iOS Substack subscriptions are not in Stripe; must be granted Complimentary access in beehiiv (per subscriber or in bulk via Segments), using Expiration date column in the Substack export. iOS: export filtered Type > is > iOS Subscription; manual Segment in beehiiv; send Email-only post to that segment; discount link created under Monetize > Subscriptions > Paid Tiers; suggested 20%-33% discount (iOS takes extra 30% on top of Substack's 10%). Upgrading via discount link immediately ends comped access.
- Podcast: import archive via separate guide only after finished publishing on Substack; then redirect RSS: beehiiv Podcasts > show > copy RSS under "Redirect your previous host to beehiiv"; Substack Dashboard > Settings > Podcasts > "Danger Zone" > "Redirect RSS feed" > paste into "New RSS feed URL" > "Redirect to this URL". Do not redirect until all episodes imported.
- Known limitations: video posts, podcast posts, previous paywall placements, photo galleries, comments, category structures not migrated; code blocks migrate as plain text (recreate via HTML Snippet).
- Custom domain: beehiiv uses same "/p/" post URL structure as Substack so no manual redirects; Entri DNS partnership. Also suggests Top 4 Recommendations and Google Search Console verification. Paid help via beehiiv Experts Directory.

## What the images add
- img01: Substack Settings left nav (Website item highlighted) and publication URL chip as xxx.substack.com.
- img02: beehiiv Settings sidebar order (General Info, Emails, Content Import, Subscribers Import, Export Data, Domains, Webhooks, Payment Accounts); Content Import page copy "Import already-existing content from wherever your publication is currently hosted"; Historical Imports columns: Import From, Uploaded By, Status, Date Uploaded, Posts Created.
- img03: Import wizard is 3 stages (Choose import locations, Choose content types, Content setup). Header says "Imported posts will only appear on your site — they won't be emailed to your subscribers." Sources offered: Substack, Ghost, WordPress, Mailchimp, plus "Not using one of these platforms?" manual link. Ownership/ToS agreement box (verify rightful owner; false claim can lead to immediate termination).
- img04: Content types: Free content (public posts), Paywalled content (member-only posts), Audio content (manual), Video content (manual). Free content is pre-checked by default; audio/video marked manual.
- img05: Free content step shows a screenshot of where to find the URL, input prefixed "https://", and green "URL successfully validated" message.
- img06, img07: Historical Imports row example: Pending with "-" posts created, then Complete with 28 posts created.
- img08: Substack Import/Export page also offers "Import emails" and "Import posts" buttons, and a Danger Zone with "Turn off paid subscriptions" (disconnects Stripe, cancels all paid subs, refunds remaining time) - an alternative to pausing. Export row shows Done status and a download icon; "We'll send you an email when your export is ready."
- img09: Safari General preferences with "Open safe files after downloading" unchecked.
- img10, img11: duplicate text (same screens as img02, img03).
- img12: Free and Paywalled content both checked.
- img13: Paywalled content card states "We'll import these posts with a paywall at the full post level. You can always edit the placement of the paywall per post within the editor." File input labeled "Upload exported publication content (.zip)".
- img14: After upload shows "File uploaded successfully" and "2 paid posts detected"; Finish import button top right.
- img15, img16: duplicate img06, img07.
- img17: Example imported paid post on beehiiv site: title, "Subscribe to ... to read the rest.", Upgrade button, "A subscription gets you:" benefit list (research reports, Discord, 10% merch discount, in person events), Log In/Subscribe/Upgrade nav. Paywall gates whole body.
- img18: Substack Subscribers list with columns Type (Yearly Paid, Free, Author), Activity (star rating), Start date, Revenue; "..." menu offers Add subscribers, Export, Manage group subscriptions.
- img19: beehiiv Subscribers Import page has two cards: "Subscribers Import" (New Subscribers Import) and "Import paid subscriptions from Stripe" ("uninterrupted billing", Start a New Migration).
- img20: Import Method screen: consent box (subscribers knowingly opted in), method dropdown default "Upload a CSV file", drag-and-drop zone for .csv, "The entire CSV will be scanned for emails", Back/Next, collapsed "Advanced Configuration (Optional)".
- img21: Choose Columns to Import: "Overwrite existing custom field data on import" checked by default; per-column Field Type and Custom Field dropdowns; Substack columns listed (Name, Stripe plan, Cancel date, Start date, Paid upgrade date, Bestseller, Emails received (6mo), Emails dropped (6mo), num_emails_opened); Name maps to existing "Full Name" text field; existing field offered is "First Name"; unmapped columns unchecked.
- img22: Subscribers page after import: Audience submenu (Subscribers, Segments, Automations, Polls, Surveys, Subscribe forms), tabs Subscribers/Custom fields/Tags/Preferences, columns Email/Status/Tags/Tiers/Subscribed On/Acquisition Source; imported rows show "import: direct / (none)"; promo banner for Top 4 Recommendations ("grow 2.75x faster").
- img23: Segment builder with 3 conditions (Tier is Free tier; Status is Active; Custom field Substack Activity Rating is 0), All (AND), Save segment.
- img24: Post flow steps Compose, Audience, Email, Web, Review; Audience page "Publish to Email and Web", default audiences by tier (Free, Paid, Bronze/Silver/Gold/Platinum/Lifetime access), toggle "Include and exclude segments" with Excluded segments field.
- img25: highlights "Start a New Migration" under Import paid subscriptions from Stripe.
- img26: Stripe Migrations page with warning that subscriptions are duplicated to the beehiiv-connected Stripe account because Stripe cannot transfer subscription ownership, and that cancelling previous provider subscriptions is required to avoid double billing; Historical Migrations table (Started At, Finished At, Status, Total Subscriptions Created).
- img27: Stripe Customers page with Copy button (also Export, Analyze, Edit columns).
- img28: beehiiv Step 1: Migrate your customer data to your beehiiv Stripe account; 5-step instructions; "may take up to 72 hours, generally much faster. No charges occur"; acct_ ID with copy icon; "Contact our team" offer.
- img29: Stripe dialog "Enter recipient's account ID" with warning "You haven't sent customer data to this Stripe account before. We'll ask the recipient to authorize."
- img30: Stripe "Confirm your data copy request" with rights/consents statement.
- img31: Stripe in beehiiv account: banner "wants to send you a copy of customer data" with Decline / Accept.
- img32: Banner "Customer data is currently being copied to your account. This process can take up to 3 days."
- img33: Banner "customers have been added" with "View mapping file" link.
- img34: beehiiv Step 1 page with "Back" and "I've completed these steps" button; 4-dot step indicator.
- img35: Stripe account switcher listing beehiiv account and the Substack account (named "... (Substack)").
- img36: beehiiv Step 2: Give beehiiv access to your source Stripe account. Account ID at Settings > Personal details > Accounts; restricted key at Developers > API Keys > Create restricted key, "needs read privileges for Customers, Products, Prices, Coupons, & Subscriptions" (not stated in text). Fields "Stripe Account ID (acct_...)" and "Restricted API Key (rk_...)"; Continue disabled until filled.
- img37: Stripe Developers > API keys page with account switcher, Restricted keys empty, Standard keys.
- img38: Create restricted key button highlighted.
- img39: Stripe dialog "How will you be using this key?" three options (Powering an integration you built; Providing this key to a third-party application; Authorizing an AI agent). Note: label differs from text ("another website").
- img40: Stripe email verification prompt ("Send verification"; open link in another tab on same browser and device).
- img41: New API key dialog (rk_live_...), warning it cannot be seen again, Copy to clipboard, Add a note, Done.
- img42: beehiiv Step 2 filled with masked key and Continue.
- img43: Step 3 Select products and map to beehiiv tiers; Pricing note: migrated prices not enabled for new subscribers and don't override tier active price; multiple prices can map to one tier, legacy price kept. Example list of price points ($30/yr, $80/yr, $8/mo, $5/mo) with subscriber counts, most 0; Continue disabled until selection.
- img44: Tier dropdown lists Bronze, Premium Non-Tier, Silver, Gold, Platinum.
- img45: Mapping complete ($30 a year > Gold), Continue enabled.
- img46: Step 4 Review details & confirm migration: subscriptions will not be charged until current period ends; migrated subs placed on a trial in beehiiv Stripe until next renewal date; Stripe email receipts should be turned off until new period starts (link to Stripe email settings); table with Customer Email, Future Bill Date, Source Product, Beehiiv Product (e.g. "Beehiiv Annual Subscription"), Tier; Download CSV; Start Import.
- img47: Step 5 Processing migration counters Uploaded / Processed / Skipped; "This will continue in the background if you leave this page."
- img48: Success page "What happens next": cancel billing on previous platform, migrated subscribers are on trial, existing prices preserved (active tier price applies to new signups only); counters Uploaded, New beehiiv subscriptions, New Stripe subscriptions; Old products > beehiiv tiers table; buttons View audience and Go to paid tiers.
- img49: Substack Payments: "Pause subscription billing" Pause button; dialog recommends pausing no more than 3 months and no less than 4 weeks, has pause end date with "Pause until <date>" button and "Pause indefinitely".
- img50: Stripe Revenue recovery > Emails tab; shown toggles on; also "Send emails when bank debit payments fail" off; expiring cards email notifies 1 month before expiry.

## First-post relevance
- This is a migrating-user path: the first beehiiv content is imported, not authored. Imported posts are web-only ("won't be emailed to your subscribers"), so import does not equal a published email send.
- Multi-system prerequisites (beehiiv template, Stripe, paid tiers, Substack export, Safari setting) precede paid-post import; free-only import is a short 5-step flow with 5-10 minute wait.
- Imported posts land under Posts and on the web; whether they count as a first non-test post is not stated in the article.
- Subscriber import and Stripe migration are long (8 and 30 steps) and span two or three external tools; paid migration also requires waiting (5-15 min transfer, 2-10 min preview) and a Substack billing pause.
- Terms that may confuse: "Content Import" vs "Subscribers Import" vs "Import paid subscriptions from Stripe"; "Paywalled content (manual)" audio/video choices; Stripe key option label differs from text.

## Insight lines
- Imported posts are website-only and not emailed, so content import creates posts without a send | publish | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/14966988360215-How-to-migrate-from-Substack-to-beehiiv | high
- Free-content import is 5 steps and 5-10 minutes, but paid migration is about 30 steps across beehiiv, Substack and Stripe | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/14966988360215-How-to-migrate-from-Substack-to-beehiiv | high
- Paid-post import needs Stripe and a paid tier set up first, otherwise paywalled content is fully visible to non-paid readers | create | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/14966988360215-How-to-migrate-from-Substack-to-beehiiv | high
- Default template should be set before import and styling afterward is per-post only | create | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/14966988360215-How-to-migrate-from-Substack-to-beehiiv | med
