# Troubleshooting paid subscription issues
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/39165102555927-Troubleshooting-paid-subscription-issues
- Section: Monetization > Paid Subscriptions
- Updated: 2026-10-09 | Images: 8 (not read, text-only pass) | Video: no
- One-line summary: Troubleshooting guide for the most common paid-subscription problems (Stripe connection, missing revenue, migration double billing, upgrade button, failed payments, record sync, refunds, receipts, taxes).

## Key facts
- Paid subscriptions are processed through the creator's connected Stripe account.
- Two separate Stripe account types: standard personal Stripe account (required for paid subscriptions and digital products) and Stripe Express (used for Ad Network and paid recommendations). Setting up one does not connect the other.
- Connecting Stripe for paid subs creates a NEW account in Stripe; access it via account name top left in Stripe. Revenue "missing" is most often from looking in the wrong Stripe account.
- If no account connected in Subscriptions > Tiers tab, click Connect to Stripe.
- An existing Stripe account previously used outside beehiiv's Stripe setup cannot be connected; must create a new one via beehiiv and migrate existing paid subscribers with the paid subscription migration tool.
- Migration tool copies active subscriptions to the new Stripe account but does NOT cancel billing in the old platform/Stripe; creator must manually pause/cancel to avoid double charging. Migration keeps all existing price points.
- Upgrade button not working: (1) connecting Stripe and enabling paid subscriptions are two separate steps (Subscriptions > Tiers > Settings > Enable paid subscriptions toggle); (2) no active (non-archived) tier; (3) Stripe price/product deleted or archived directly in Stripe (checkout submit button disabled, "Stripe Setup Error"). All pricing changes must be made in beehiiv.
- Payment failures are higher after migration (new Stripe account lacks payment history; expired cards fail first attempt). Causes: card declines, expired cards, 3D Secure abandonment, Stripe risk blocks.
- Stripe Revenue recovery > Emails: toggles "Send emails when card payments fail" and "Send emails about expiring cards"; both off by default on new Stripe accounts.
- beehiiv links subscriber records to Stripe by email; mismatch, duplicate subscriber records, or manual refund/cancellation in Stripe can break the link. Investigate in Subscribers by email; contact via Ask beehiiv agent or Help page with beehiiv email and Stripe customer/subscription ID.
- Cancellations/refunds must be done in Stripe; turning off a tier or paid subscriptions in beehiiv does not stop billing. Subscriber profile shows a Stripe Link under the unique referral link (Copy button).
- Checkout text ("This product is handled by beehiiv", name, description) is set in Stripe Product Catalog > Edit product. Billing interval text, Stripe-hosted branding and logo link cannot be customized.
- Payment confirmation emails are sent by Stripe and cannot be disabled via settings; support can disable on the backend.
- beehiiv sends no renewal reminder emails; enable Stripe Settings > Billing > Subscriptions and emails > "Send emails about upcoming renewals".
- Tax IDs: Subscriptions > Tiers > Settings > Checkout and subscriber experience > Collect tax IDs; automatic tax needs Stripe Tax onboarding in Stripe.
- Article carries a "paid plans" label.

## First-post relevance
- None directly; monetization is downstream of first publish.
- Shows paid setup requires several separate steps across two systems (Stripe account, enable toggle, tier), a complexity absent from the first-post path.

## Insight lines
- Paid subscription setup spans beehiiv and a separately created Stripe account with multiple independent steps (connect, enable, create tier) and common silent failure modes | paid | business | https://beehiivhelp.zendesk.com/hc/en-us/articles/39165102555927-Troubleshooting-paid-subscription-issues | med
- Migrating creators must manually cancel billing in their old platform after migration or subscribers are double charged | paid | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/39165102555927-Troubleshooting-paid-subscription-issues | high
