# How to set up and use paid subscription tiers
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/23080261008279-How-to-set-up-and-use-paid-subscription-tiers
- Section: Monetization > Paid Subscriptions
- Updated: 2026-11-17 | Images: 27 (not read, text-only pass) | Video: no
- One-line summary: Step-by-step creation, management and troubleshooting of paid subscription tiers, requiring a connected Stripe account.

## Key facts
- Paid Subscriptions area was redesigned; existing tiers/offers/settings unchanged. Article tagged "paid plans"; number of tiers depends on beehiiv plan.
- Prerequisite: connected Stripe account. Enable: left panel > Subscriptions > "Create your first paid tier" > prompted to "Enable paid subscriptions" > Enable > Stripe setup.
- Tier creation is a 3-step guided flow (article also labels a 4th "Save" step): Subscriptions > Tiers tab > "+ New Tier".
- Step 1: Name (required); Preview Text (optional; shown on paywalls and upgrade page).
- Step 2: pick currency (USD, AUD, BRL, CAD, EUR, GBP, INR, MXN, NZD); three toggles: Recurring subscription (Monthly, Quarterly = every 3 months, Annual), One-time payment, Pay-what-you-want (starts at $1.00, lifetime access, cannot combine with other cadences; unavailable via Stripe in Australia, Hong Kong, India, Indonesia, Japan, Thailand).
- Each option needs Price, Button Text, Benefits ("+ Add another", drag to reorder, X to remove). Live preview on right with "Edit in website builder".
- Group subscriptions: Pro and Enterprise only, annual cadence only.
- Step 3 advanced: Gift subscriptions, Group subscriptions, Redirect URL (per tier), Discord integration. Click Create to save.
- New tiers are hidden by default on the upgrade page/pricing block; must click eye icon in the website builder and publish the website.
- Manage: 3-dots menu > Edit / Archive tier / Delete tier (delete is permanent). Archived tiers keep existing subscribers; can Unarchive. Price change applies only to new subscribers.
- Tiers tab shows subscriber count per tier, Gift purchases, Group subscriptions.
- Legacy Website Builder is no longer updated; migration recommended.
- Tier audiences usable in Post Builder (Audience page: Email Audience, Web Audience; section Visibility via 6-dots icon), Segments, Automations (Upgraded trigger), subscriber profile.
- Troubleshooting: tiers hidden by default, website onboarding must be complete, "Enable paid subscriptions" toggle in Tiers > Settings, "Placeholder data" toggle must be off.
- FAQ: toggling off paid subscriptions does not stop Stripe charges for active subscribers; multiple simultaneous subscriptions off by default ("Allow Multiple Recurring Subscriptions").

## First-post relevance
- None directly; paid setup is optional and downstream of first post. Shows several gates (Stripe, website onboarding, visibility eye icon, website publish) before tiers are visible.
- Post Builder Audience step exposes tier-based email/web audience choices, an extra decision surface when publishing.

## Insight lines
- A created paid tier is invisible until toggled via eye icon and website published, a multi-step hidden gate | paid | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/23080261008279-How-to-set-up-and-use-paid-subscription-tiers | high
- Paid setup depends on Stripe and website onboarding being complete | paid | no-exp | https://beehiivhelp.zendesk.com/hc/en-us/articles/23080261008279-How-to-set-up-and-use-paid-subscription-tiers | med
