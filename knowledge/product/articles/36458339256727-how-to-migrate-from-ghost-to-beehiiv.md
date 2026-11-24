# How to migrate from Ghost to beehiiv
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/36458339256727-How-to-migrate-from-Ghost-to-beehiiv
- Section: Getting Started > Migrating to beehiiv
- Updated: 2026-09-22 | Images: 41 (41 read) | Video: no
- One-line summary: Two-part migration (content via API-key import, subscribers via CSV, optional Stripe paid-subscriber copy) from Ghost to beehiiv, with listed limitations.

## Key facts
- Two jobs: migrate newsletter content and migrate subscribers; instructions are in collapsible sections.
- Before content import: create a template in beehiiv and tick "Set as default post style" so it applies to all imported posts. After migration styling can only be changed post by post. beehiiv offers several pre-built templates.
- Content import path: Settings > Content Import > Start Import > choose Ghost > Next (top right).
- Needs Ghost Content API key and API URL: Ghost Settings > Integrations > Add custom integration > name it (e.g. "Migration") > Add; copy Content API key and API URL into beehiiv; click Save on the Ghost popup.
- Ghost Starter plans do not allow custom integrations. Workaround: open a published post on the web, Inspect, search "data-key" in Elements/HTML; its value is the Content API Key; API URL is the Ghost homepage URL.
- Ghost's Content API exposes only public content. Paywalled posts must be temporarily set to Public (bulk: Shift/CMD select, right-click > Change access > Public > Save). Afterwards set back to Paid-members only, or use Ghost "Make site private".
- Toggles to import authors and/or tags (on by default is not stated; text says toggle off to exclude). Then Next.
- Import takes typically 5-15 minutes; status Pending/Processing then Complete with number of posts created, shown in the Historical Imports table (refresh the browser to check). Imported posts appear under Posts.
- Paid Ghost posts import as free posts, visible to any website visitor until a Paywall block is added manually and "Update web" is clicked. Article strongly recommends enabling Private Publication (Settings > General Info) until paywalls are restored. Imported paywalls show no tier benefits and default copy ("Subscribe to Default").
- Subscriber export from Ghost: Members tab > Filter > Newsletter subscription is Subscribed > Apply filters > gear icon > Export selected members.
- Subscriber import in beehiiv: Settings > Subscribers Import > New Subscribers Import > Upload a CSV file > Next > optional Advanced Configuration (apply tags to all) > Confirm subscribers import > opt-in consent confirmation > Import > map columns (create new custom fields via "Create new custom field"; Ghost labels map to Subscriber Tags) > Import.
- Results show count imported; rejected subscribers refer to FAQ in another article. View under Audience > Subscribers; custom fields in subscriber profile.
- By default import date becomes the subscription date; original Ghost signup dates only restored by contacting Support after import.
- Optional deliverability step: exclude unengaged subscribers (signed up >90 days ago, open rate <10%) from first sends for first 2-4 weeks; ideally remove them. Export from Ghost, create a manual segment in beehiiv, select it under Excluded segments on the Audience step of the post editor.
- Paid subscribers (Stripe): Settings > Subscribers Import > "Import paid subscriptions from Stripe" > Start a New Migration (twice). Steps: Stripe Customers > Copy all customers to beehiiv Stripe account ID; accept in beehiiv-connected Stripe; copy takes up to 3 days per Stripe, usually 5-15 minutes. Then in beehiiv click "I've completed these steps", paste Ghost Stripe account ID, create a restricted API key (Developers > API keys > Create restricted key > "Providing this key to another website", name "beehiiv", URL "beehiiv.com", Stripe verification required), paste key in beehiiv; key shown once only.
- Then map Ghost price points to beehiiv tiers (select checkbox; map to existing tier or Create new tier; legacy prices retained), review preview, Download CSV, Start import, progress bar, confirmation page; View audience filter "All tiers".
- Billing: must pause Ghost subscriptions in Ghost-connected Stripe to avoid double billing (Settings > Billing > Subscriptions and Emails > Pause payment collection for all existing subscriptions > Set up > Indefinite + Void invoices > Pause). Ghost has no bulk pause.
- Limitations: previous paywall placements not migrated; comments not migrated; internal post links may break; blockquotes migrate with different styling; code blocks do not carry over (must be re-added manually in Post Builder).
- Custom domain: beehiiv post URLs include /p/, so backlinks break unless bulk 301 redirects are set up. Entri used for DNS setup (no manual DNS changes). Suggests Top 4 Recommendations to replace Ghost Recommendations, and Google Search Console verification.
- Optional paid help: beehiiv Experts Directory (migration tag).

## What the images add
- img02: import source picker offers Substack, Ghost, WordPress, Mailchimp plus "Not using one of these platforms?" manual guide; note that imported posts only appear on the site and are not emailed to subscribers; checkbox-style ownership/ToS agreement; stepper "Choose import location > Input API settings > Confirmation".
- img01: Settings left nav lists General Info, Emails, Content Import, Subscribers Import, Export Data, Domains, Webhooks, Payment Accounts; Historical Imports table columns Import From, Uploaded By, Status, Date Uploaded, Posts Created.
- img05: Ghost integration modal shows Content API key, Admin API key (not needed), API URL.
- img08: example Historical Imports row: Ghost, Completed, Nov 7, 2025, 2 posts created.
- img11: Stripe import card sits on same Subscribers Import page below CSV card.
- img12: CSV import consent box (subscribers knowingly opted in; violation can lead to termination); "The entire CSV will be scanned for emails. Please only include emails that should be subscribed"; Back/Next; Advanced Configuration collapsed until step done.
- img13: mapping screen with "Overwrite existing custom field data on import" checked by default; Ghost columns id, name, note, subscribed_to_emails, complimentary_plan, stripe_customer_id, created_at, deleted_at, labels, tiers; name pre-mapped to Custom Field "Name" (Text) and labels to Subscriber Tags, other columns unmapped by default.
- img14: Audience > Subscribers list; imported rows show Status Active, Tier Free, acquisition source "import: direct / (none)"; banner "publications that complete their Top 4 Recommendations grow 2.75x faster"; left nav shows Dashboard, Start writing, Posts, Audience (Subscribers, Segments, Automations, Polls, Surveys, Subscribe forms), Grow, Monetize, Website, Analyze.
- img15: Ghost filter example with three conditions (Newsletter subscription is Subscribed; Open rate (all time) less than 10%; Created before a date).
- img16: post editor stepper Compose > Audience > Email > Web > Review; "Publish to Email and Web"; default audiences All Free / All Paid with tiers Bronze, Silver, Gold, Platinum, Lifetime access; "Include and exclude segments" toggle must be switched on to reveal Included/Excluded segments.
- img17, img18: Stripe Migrations page warns subscriptions must be duplicated into beehiiv's Stripe because Stripe does not allow transferring ownership, and that cancelling at previous provider is the user's job; Historical Migrations table.
- img19, img20, img21, img22, img23, img24, img25, img26: Stripe-side screens; beehiiv's Step 1 panel shows five-step how-to with copy-able acct_ ID, notes copy may take up to 72 hours, no charges occur; Stripe shows "customer data is currently being copied" up to 3 days banner, and "customers have been added ... View mapping file".
- img27, img28: Step 2 beehiiv screen fields "Stripe Account ID (acct_...)" and "Restricted API Key (rk_...)"; Continue disabled until filled; states key needs read privileges for Customers, Products, Prices, Coupons, & Subscriptions; Account ID found at Settings > Personal details > Accounts.
- img32: Stripe sends a verification link to email; must open in another tab on same browser and device.
- img33: key starts rk_live_, "You won't be able to see it again".
- img35: Step 3 pricing note: migrated prices are not enabled for new subscribers and do not override active tier prices; multiple prices can map to one tier; example list of price points ($30/yr, $80/yr, $8/mo, $5/mo) with subscriber counts; Continue disabled until mapping done.
- img36: dropdown of existing tiers: Bronze, Premium Non-Tier, Silver, Gold, Platinum.
- img38: Step 4 preview: subscriptions not charged until current period ends; payments resume on beehiiv at next pay period; valid discounts/coupons copied; advises disabling Stripe successful-payment email receipts during migration; table columns Customer Email, Future Bill Date, Source Product, Beehiiv Product, Tier; migrated subs placed on a trial.
- img39: Step 5 counters Uploaded/Processed/Skipped; continues in background if user leaves.
- img40: results page: "Cancel billing on your previous platform", migrated subscribers on trial, existing prices preserved (new price applies to new signups only); counters Uploaded, New beehiiv subscriptions, New Stripe subscriptions; Old products > beehiiv tiers table; buttons View audience / Go to paid tiers.
- img41: Pause modal defaults are Indefinite and Void invoices (other options: custom date, keep as drafts, mark uncollectible); warning applies to all existing subscriptions and not to new ones.
- img03, img04, img06, img07, img09, img10: duplicate text (img06 shows Ghost version 6.7 in page source; img07 is Ghost Posts list used in the bulk access GIF).

## First-post relevance
- Migrating users are a segment with existing posts: imported posts are created on beehiiv but explicitly not emailed to subscribers, so imported history does not count as a newly sent post; a first send requires a separate post.
- Template step comes first and is recommended before import; user is asked to design a default post style before any content exists.
- Heavy effort and many cross-platform steps (Ghost API keys, CSV export/mapping, Stripe keys); time stated: import 5-15 minutes, Stripe copy 5-15 minutes up to 3 days.
- Paywall/private-publication handling and manual re-adding of code blocks and paywalls create work before the site is publicly clean.
- Post editor audience step has an exclude-segments toggle for first sends to protect deliverability (recommended for first 2-4 weeks).

## Insight lines
- Imported posts are only shown on the site and are not emailed, so a migrator still needs to create and send a fresh post | publish | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/36458339256727-How-to-migrate-from-Ghost-to-beehiiv | high
- Migrators are advised to exclude unengaged subscribers from first sends for 2-4 weeks, adding segment setup before first publish | publish | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/36458339256727-How-to-migrate-from-Ghost-to-beehiiv | med
- Ghost migration spans multiple external systems (Ghost API, CSV, Stripe) with many manual steps and credentials | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/36458339256727-How-to-migrate-from-Ghost-to-beehiiv | high
- Subscribers imported default to Free tier, import-date subscription date and "import: direct" source | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/36458339256727-How-to-migrate-from-Ghost-to-beehiiv | med
