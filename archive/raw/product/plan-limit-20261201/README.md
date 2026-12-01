# Raw capture: subscriber limit on a trial account, 1 December 2026

Captured about 12:55 to 13:10 UTC on 1 December 2026. Read-only. Nothing was imported, upgraded, sent or published.

## 1. beehiiv connection (MCP), `get_workspace` and `list_publications`

```
{"id":"work_54542a6a-abb0-4d7f-9651-3c87ac7d4a67","name":"Eugene's Hiiv","plan":"Free",
 "default_address":null,"max_subscriptions":2500,"created_at":"2026-11-29T10:52:10Z"}
```

One publication: "Eugene's Newsletter", created 2026-11-29T10:52:10Z.

## 2. App, Settings, Billing & plan (Chrome, signed in)

URL: https://app.beehiiv.com/settings/workspace/billing_and_plan. Screenshot: [01-billing-free-plan-2500.jpg](01-billing-free-plan-2500.jpg).

Page text, as shown:

```
Your current plan
*You are currently on a free trial of Pro features
Change
Free Plan
2,500 subs @ $0/month
2 out of 2,500 subscribers
The most powerful and generous free plan in the industry.
Newsletter, podcast, products, website and community
1 team seat
1 publication
Unlimited email sends
30 days of analytics
```

Top banner: "Surprise Extension: 20% off annual ends in 3d 16:05:17. Claim 20% off". No "Auto-upgrade my plan tier" toggle was visible on this page.

## 3. App, Settings, Subscribers import

URL: https://app.beehiiv.com/settings/publication/subscribers_import. Screenshot: [02-subscribers-import-page.jpg](02-subscribers-import-page.jpg). One historical import: Nov 29, 2026 3:55 PM, Completed, 1 uploaded, 1 accepted, 0 rejected.

Import wizard, step 1 (opened, nothing uploaded): https://app.beehiiv.com/settings/publication/subscribers_import/new. Screenshot: [03-import-wizard-step1.jpg](03-import-wizard-step1.jpg). Steps: Upload subscriber list, Map fields, Onboard subscribers (optional), Review & confirm. Text on step 1: "The entire CSV will be scanned for emails. Please only include emails that are already subscribed to your newsletter." No subscriber limit is shown on step 1.

## 4. App, Subscribers

URL: https://app.beehiiv.com/subscribers. "Showing 2 of 2 subscribers". No limit banner or counter on this page.

## 5. Help center (read in the browser, 1 December 2026)

[What's included in a beehiiv free trial](https://www.beehiiv.com/support/article/22101553752471-whats-included-in-a-beehiiv-free-trial), updated Oct 19, 2026:
- "While in trial, your account is on the Free plan with temporary access to Pro features (with some exceptions). Some features also follow Free or Lite plan limits during your trial."
- The table "What has limits during your trial" lists posts per day (1), podcast shows (1), live automations (10), referral milestones (3), community notification emails (25,000 a month), community feed history (12 months), AI in the post editor (Lite credit limits), live digital products (1), guest authors (1), community custom profile fields (5). It does not list a subscriber limit.

[Plan types and subscriber plan tier pricing](https://www.beehiiv.com/support/article/23874462928663-plan-types-and-subscriber-plan-tier-pricing), updated Oct 1, 2026:
- "Subscriber limit: The most active subscribers a plan type allows."
- "When your subscriber count reaches your plan type's limit, you'll need to upgrade to the next plan type to keep growing."
- Limits count active subscribers across all publications in the workspace.

[How to import free subscribers](https://www.beehiiv.com/support/article/4412705350679-how-to-import-free-subscribers-and-map-custom-fields-or-tags), updated Oct 1, 2026:
- Review & confirm shows "How many subscribers are ready to import, whether you're within your plan limit, and how much room you'll have left after the import."
- "Partial imports aren't supported, so beehiiv won't import part of a list to fill your remaining space."
- "An import shows On hold when it would go over your plan's subscriber limit and you chose to import without upgrading. Subscribers from that import aren't added to your list until you upgrade your plan."
- "The whole import stays on hold until you upgrade your plan, including subscribers who would fit within your current limit."
- Workaround: delete the on-hold import, trim the CSV, import the smaller file. Or turn on "Auto-upgrade my plan tier when I reach my subscriber limit" under Settings, Billing & Plan.

## 6. Pricing page (https://www.beehiiv.com/pricing, 1 December 2026)

Compare table, Subscribers row: Free "Up to 2,500", Lite "Up to 100,000", Pro "Up to 250,000", Enterprise "Custom". Lite $49 a month and Pro $95 a month on yearly billing at the default 1,000-subscriber slider.

FAQ text (from the page's structured data):
- "We count unique email addresses subscribed to your publication. Free includes up to 2,500 subscribers, Lite up to 100,000, Pro up to 250,000, and Enterprise is custom."
- "No. Every plan includes unlimited email sends. You're never penalized for sending more often or for emailing your full list."
- "Lite and Pro include a free trial so you can use paid features before you subscribe. No credit card is needed to get started, and the trial ends when you upgrade."

## Not done, and why

The over-limit path was not triggered. It would need a list of more than 2,498 addresses, and importing fake addresses can get the account flagged. The exact on-hold screen and Review & confirm wording are therefore from the help article, not observed live.
