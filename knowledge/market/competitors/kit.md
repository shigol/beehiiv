# Kit (ConvertKit): signup to first post
Researched 2026-11-24. Facts only. Raw extracts in raw/ (summarized by the fetch tool, not verbatim).

## Signup
- Not verified: signup form fields and screens (no signup page fetched).

## Onboarding checklist
- Help-center guide "How to create your first newsletter in Kit": pick topic, set frequency, create template, write/send in Broadcast editor, optionally add newsletter feed to a Landing Page. Source: https://help.kit.com/en/articles/5379931-how-to-create-your-first-newsletter-in-kit
- A "Getting started with Kit" collection exists (not read): https://intercom.help/convertkit/en/collections/2362611-getting-started-with-kit

## First-post flow
- Send > Broadcasts > + New Broadcast; subject line, preview text, editor autosaves; templates via "Browse templates"; preview desktop/mobile or as a subscriber; send test email; "Continue" to Publish page; "Send now" default or schedule; optional "Publish to web" (needs thumbnail and alt text). Recipients default to all confirmed subscribers. Source: https://help.kit.com/en/articles/2934648-creating-sending-and-publishing-broadcasts
- AI: subject line generator (sparkle icon) in editor; third-party App Store apps for drafting; Kit MCP for Claude/ChatGPT. Source: https://kit.com/ai
- Mobile app: not verified.

## Free tier / paywall
- Free plan: up to 10,000 subscribers, unlimited broadcasts, can sell digital products and subscriptions; Kit branding stays; 1 user. Creator $39/mo and Pro $79/mo (1,000-subscriber tier), 14-day trial no card. Source: https://kit.com/pricing
- Fees: page quotes 3.5% + 30c and also "0.6%" (inconsistent). Same source.

## Import / migration
- Free migration service only for paid plans; team rebuilds forms, templates, automations. Source: https://kit.com/pricing
- Subscriber import steps: not verified (partners.convertkit.com/import surfaced in search, not read).

## Nudges to publish
- Guide advises a frequency to "stick to." Source: first-newsletter article above. No emails, checklists or prompts verified.

## Why new users don't publish
- Nothing found in the pages read.

## Update 2 (gap fill, 2026-11-24)
- Direct fetch of help.kit.com, kit.com/pricing, kit.com/ai and kit.com/signup returned HTTP 403, so the Kit raw files remain WebFetch summaries (labelled so in their headers) and the Getting-started collection and signup form could not be read.
- Broadcast checklist-like flow already captured above; Kit's own page says "Version history is available only on paid plans" and Creator-plan broadcasts lock while a teammate edits (raw/kit-broadcasts.md).
- beehiiv's claims about Kit (not Kit's own): Kit takes 0.6% of paid sales; Sponsor Network needs 10,000+ subscribers, weekly sending, exclusivity and a 23.5% cut; migration to beehiiv "about 15 minutes". Source: https://www.beehiiv.com/comparisons/kit

## Not verified
- Signup, in-app onboarding, welcome emails, mobile app, whether free-plan accounts need a verified sender/domain before first send, pricing page promo ("Offer ends Dec. 1") is time-bound.

## Browser gap-fill (2026-11-24)
Source: built-in browser on Eugene's Mac. Raw: knowledge/market/competitors/raw/kit-*-browser.md

- **Signup page blocked.** https://kit.com/signup redirects to https://app.kit.com/users/signup and returns HTTP 403 "Just a moment... Are you a robot?" (seen twice). Signup fields NOT observed.
- **Getting-started structure.** Help center collection "Getting Started With Kit" (16 articles) splits into "First steps" (9) and "Build your first email campaign" (7). https://help.kit.com/en/collections/2362611-getting-started-with-kit ; first-steps list incl. "The Kit Free plan", "Understanding the Kit dashboard", "Kit's new navigation", "Getting Started: Lunch & Learn | Video Series", "The Kit Expert program" - https://help.kit.com/en/collections/11907485-first-steps . The 7 first-campaign articles: brand color palette, first Form, share form/landing page on social, first Visual Automation, first newsletter, sell first ebook, content upgrades - https://help.kit.com/en/collections/11907482-build-your-first-email-campaign
- **Pre-send setup checklist (hard gate).** Kit docs list 8 settings to configure before first send: physical mailing address ("You won't be able to send anything until this is set up"), From address on own domain, verify From address by confirmation email, brand colors (up to 12), default email template (only Classic and HTML can be default), newsletter site (publish at [your-domain].kit.com/profile), customize double opt-in confirmation email (on by default), default time zone ("Kit defaults to Eastern Time"). https://help.kit.com/en/articles/14005977-how-to-set-up-your-new-kit-account-a-complete-checklist (dated Aug 6, 2026)
- **First-broadcast flow.** Newsletters are sent as "Broadcasts". Two steps: (1) create a newsletter template (visual template editor, or custom HTML/CSS), (2) write in the Broadcast editor, then send now or schedule. Doc advises picking a topic and cadence first (weekly or monthly). Next steps: Sequences for evergreen, paid newsletter, newsletter feed on Landing Page. https://help.kit.com/en/articles/5379931-how-to-send-your-first-newsletter-in-kit (Aug 4, 2026)
- **Beehiiv migration doc exists.** Related-articles list includes "Migrating from Beehiiv to Kit" (and GetResponse, Flodesk). Same URL as above. Pricing page footer also has "Beehiiv vs Kit" comparison page. https://kit.com/pricing
- **Pricing (Nov 2026).** Free: $0, up to 10,000 subscribers, unlimited landing pages/forms/broadcasts, sell products and paid newsletters, 1 user, email support, no free migration. Creator: $39/mo for 1,000 subs (promo $20/mo first 3 months, ends Dec 1), 14-day trial no card, sequences, visual automations, remove branding, 24/7 chat, free migration. Pro: $79/mo for 1,000 subs. Transaction fee 3.5% + 30c on all plans. https://kit.com/pricing

## Bottom line

Kit's free plan goes up to 10,000 subscribers and can sell paid newsletters, for a 3.5% plus 30 cents fee. But Kit blocks every send until you add a physical mailing address and confirm your sender address, which beehiiv does for you. Kit also publishes a guide on moving from beehiiv to Kit. We could not see Kit's signup screens, because the site blocks automated visits.
