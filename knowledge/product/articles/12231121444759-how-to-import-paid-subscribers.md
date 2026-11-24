# How to import paid subscribers
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/12231121444759-How-to-import-paid-subscribers
- Section: Getting Started > Migrating to beehiiv
- Updated: 2026-10-05 | Images: 9 (9 read) | Video: no
- One-line summary: Five-step Stripe-to-Stripe tool for migrating paid subscribers into beehiiv tiers while preserving their legacy prices.

## Key facts
- Tagged "paid plans" (callout at top of article).
- Prerequisites: active Stripe account connected to the beehiiv publication, plus existing/previous Stripe account being migrated from.
- Path: Settings icon (bottom-left) > Subscribers import > "Import paid subscriptions from Stripe" > Start a new migration (app.beehiiv.com/stripe_migrations). Multi-publication users pick publication from top-left dropdown.
- Step 1: copy customer and payment method (PAN) data from the source Stripe account into the beehiiv Stripe account (Stripe PAN copy); accept the transfer in beehiiv Stripe; may take up to 72 hours, generally faster; no charges occur; then click "I've completed these steps".
- Step 2: enter source Stripe Account ID (acct_..., Stripe Settings > Personal details > Accounts) and a Restricted API Key (Developers > API Keys > Create Restricted Key) with read access to customers, products, coupons, subscriptions.
- Step 3: select Stripe products/prices to migrate and map each to a beehiiv tier (existing dropdown or "Create new tier"); new tiers appear in paid tiers settings.
- All imported subscribers keep their current price (legacy rate) regardless of the mapped tier price.
- Step 4: review subscriptions and mapping; Download CSV; click Start Import.
- Step 5: progress counters Uploaded (queued), Processed (migrated), Skipped (Stripe errors); runs minutes to several hours; success message at end.
- After migration the user must cancel billing on the previous platform to avoid double billing.
- Billing: migrated subscribers are placed on a temporary trial until regular renewal date; pricing, access, billing schedule unchanged; example: $3/month product mapped to $5/month tier stays $3.
- Migrated paid subscribers appear in the main Subscribers list.
- Import process may vary by source platform.

## What the images add
- img01: Stripe Migrations landing page ("Bring your paid subscribers over from Stripe in a few minutes") with warning that subscriptions are duplicated into the beehiiv Stripe account because Stripe does not allow transferring subscription ownership; user must cancel old subscriptions afterward; button "Start a New Migration".
- img02: Step 1 screen shows beehiiv's Stripe acct ID to paste into the copy request, "Go to Stripe" link, "Contact our team" help link.
- img03: Step 2 form fields "Stripe Account ID (acct_...)" and "Restricted API Key (rk_...)"; Continue disabled until filled; privilege list includes Prices as well as Customers, Products, Coupons, Subscriptions; progress dots indicate 5 steps; GIF placeholder.
- img04: Step 3 lists price points with checkboxes pre-checked (e.g. $100/year, $30/year, $10/month, $5/month, each with subscriber count) and a pricing note: migrated prices are not enabled for new subscribers and do not override active tier prices; multiple prices can map to one tier.
- img05: tier dropdown showing "New tiers: Platinum".
- img06: per-price "Select existing tier" dropdown plus "+ Create new tier" button.
- img07: Step 4 text: no charge until current period ends, payments resume next pay period, valid discounts/coupons are copied; advises updating Stripe email settings to not send successful-payment receipts until migration is done; table columns Customer Email, Future Bill Date, Source Product, Beehiiv Product, Tier; pagination; blue note on trial billing; Back / Start Import.
- img08: Step 5 shows Importing... progress bar, Uploaded 10 / Processed 2 / Skipped 0; "This will continue in the background if you leave this page."
- img09: Success screen "Migration successful!" with What happens next (cancel billing, subscribers on trial, prices preserved) and buttons View Audience / Go to Paid Tiers.

## First-post relevance
- None directly; migrating-user onboarding path for paid audiences, a heavy multi-system task (two Stripe accounts, API key, up to 72h wait) that precedes or competes with publishing.
- Implies paid-tier setup and Stripe connection are prerequisites for migrating paid subscribers.

## Insight lines
- Paid subscriber migration requires two Stripe accounts, a restricted API key, and a data copy that can take up to 72 hours | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/12231121444759-How-to-import-paid-subscribers | high
- User must manually cancel billing on the old platform after migration to avoid double billing | paid | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/12231121444759-How-to-import-paid-subscribers | high
