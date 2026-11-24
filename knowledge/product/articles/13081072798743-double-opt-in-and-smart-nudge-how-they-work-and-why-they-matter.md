# Double opt-in and Smart Nudge: How they work and why they matter
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/13081072798743-Double-opt-in-and-Smart-Nudge-How-they-work-and-why-they-matter
- Section: Getting Started > Setting Up Your Publication
- Updated: 2026-10-09 | Images: 9 (9 read) | Video: no
- One-line summary: Explains the optional double opt-in confirmation email and Smart Nudge reminder, how to enable and customize them, and how they affect welcome emails, forms, API and troubleshooting.

## Key facts
- Location for both: Settings > Emails > Preset Emails (https://app.beehiiv.com/settings/publication/emails).
- Double opt-in: new subscribers get a confirmation email immediately; status Pending until they click; Pending subscribers receive no emails (posts, welcome email, automations).
- Smart Nudge: one reminder email to pending subscribers 48 hours after the initial confirmation email.
- Enable: Settings > Emails > Preset Emails > toggle Double Opt-in Email; optional Opt-in Redirect URL (default: publication home page); toggle Smart Nudge.
- Applies only to new subscribers after enabling; existing actives unaffected; recommendation/referral signups also go Pending.
- With double opt-in, welcome email sends only after confirmation (sign up > confirmation email > confirm > welcome email); allow 15-30 minutes. Without it, welcome email sends immediately.
- Customize: Preset Emails > View Opt in Email / view Welcome Email > Edit Email (upper right) > Details tab (Subject Line, Preview Text, Author), Write, Style tabs, Preview, Save. Confirm Subscription button cannot be removed; text and position editable.
- Email page has Analytics tab; Welcome Email also has Polls and Paid Subscriptions data tabs.
- Embedded subscribe forms have a "Require double opt-in" setting, form-level; does not override publication-level setting.
- API: same confirmation flow; no way to move Pending to Active programmatically; double_opt_override values on / off / not_set (default).
- Double opt-in email is distinct from digital product purchase confirmation email ("Redeem Purchase").
- Troubleshooting: check spam/promotions folders, safelist sending domain, verify address; welcome email must be enabled; API needs send_welcome_email true; stuck subscribe button: Website Builder v2 subscribe page must be published with a signup flow assigned.
- Some subscribers stay Pending indefinitely; normal; Pending are excluded from sends so do not hurt deliverability.
- Rationale given: fewer bounces and spam complaints, better engagement signals.

## What the images add
- img01: Settings sub-nav (General Info, Emails, Content Import, Subscribers Import, Export Data, Domains, Webhooks, Payment Accounts, RSS); Preset Emails card lists Welcome Email, Double Opt in Email, Opt in Redirect URL, Smart Nudge, all three toggles shown ON; helper text: double opt-in "will not impact your existing subscribers or subscriber imports"; Smart Nudge "after 48 hours".
- img03: Welcome Email toggle sits above the Double Opt in toggle in the same card.
- img07: Welcome Email page breadcrumb Publication Settings > Emails > Welcome Email; description "sent out to new readers right after they signup"; tabs Overview, Analytics, Polls, Paid Subscriptions data; Subject and Preview Text fields; example "Welcome to the Crew!".
- img08: Details tab fields Subject line * and Preview text * are marked required; Author dropdown.
- img09: Analytics tab: Recipients, Delivered, Delivery Rate, Open Rate, Click Through Rate, Unsubscribe Rate, Spam Reports.
- img02, img04, img05, img06: duplicate text.

## First-post relevance
- Welcome email and double opt-in are optional settings, not prerequisites to publishing; shown as toggles in a single Preset Emails card.
- Double opt-in can leave a new publisher's first subscribers Pending, so a first post would not reach them until they confirm.
- Terms confusion: "Preset Emails", "Pending", "Smart Nudge", confirmation vs welcome vs purchase confirmation emails.

## Insight lines
- With double opt-in on, early subscribers stay Pending and receive no posts until they confirm, which can affect a first send's audience | publish | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/13081072798743-Double-opt-in-and-Smart-Nudge-How-they-work-and-why-they-matter | med
- Welcome email, double opt-in and Smart Nudge are optional toggles in one Settings > Emails card | onboarding | no-exp | https://beehiivhelp.zendesk.com/hc/en-us/articles/13081072798743-Double-opt-in-and-Smart-Nudge-How-they-work-and-why-they-matter | med
