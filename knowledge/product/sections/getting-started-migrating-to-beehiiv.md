# Getting Started > Migrating to beehiiv

15 articles. Generated from the article notes; open a note for full facts.

## How to migrate from Substack to beehiiv
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/14966988360215-How-to-migrate-from-Substack-to-beehiiv) · [note](../articles/14966988360215-how-to-migrate-from-substack-to-beehiiv.md) · updated 2026-09-22 · 50 images, images read

Multi-part guide to moving a Substack publication to beehiiv: free and paywalled post import, subscriber CSV import, Stripe paid-subscriber migration, comped/iOS subscribers, podcast RSS redirect, and known limitations.

First-post relevance:
- This is a migrating-user path: the first beehiiv content is imported, not authored. Imported posts are web-only ("won't be emailed to your subscribers"), so import does not equal a published email send.
- Multi-system prerequisites (beehiiv template, Stripe, paid tiers, Substack export, Safari setting) precede paid-post import; free-only import is a short 5-step flow with 5-10 minute wait.
- Imported posts land under Posts and on the web; whether they count as a first non-test post is not stated in the article.
- Subscriber import and Stripe migration are long (8 and 30 steps) and span two or three external tools; paid migration also requires waiting (5-15 min transfer, 2-10 min preview) and a Substack billing pause.
- Terms that may confuse: "Content Import" vs "Subscribers Import" vs "Import paid subscriptions from Stripe"; "Paywalled content (manual)" audio/video choices; Stripe key option label differs from text.

## Ways to migrate audio and video posts from Substack to beehiiv
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/35448935420951-Ways-to-migrate-audio-and-video-posts-from-Substack-to-beehiiv) · [note](../articles/35448935420951-ways-to-migrate-audio-and-video-posts-from-substack-to-beehiiv.md) · updated 2026-11-17 · 22 images, images read

Content Import does not bring over Substack audio/video posts, so users manually recreate them in the Post Builder via the Audio block, YouTube block, or an HTML Snippet iframe, then publish web-only and backdated.

First-post relevance:
- A migrating Substack user with audio/video posts cannot rely on import; each post is a manual multi-step rebuild across Compose, Audience, Web, Review (8-9 steps).
- Publishing web-only requires the user to actively uncheck the email audience; the Audience page labels this "Publish to Web Only", which is a decision forced on the user.
- Publish is a separate explicit step on the Review page (Publish now vs schedule), with a confirmation button.
- HTML Snippet sits under a "Premium" menu group; email-rendering limits for iframes add a further decision for senders.
- Thumbnail, authors, tags are not auto-carried and are optional-looking fields on Compose.

## How to migrate from Mailchimp to beehiiv
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/19592149829399-How-to-migrate-from-Mailchimp-to-beehiiv) · [note](../articles/19592149829399-how-to-migrate-from-mailchimp-to-beehiiv.md) · updated 2026-09-22 · 16 images, images read

Two-part guide to move a Mailchimp publisher to beehiiv: export/import subscribers via CSV, then import past campaigns as posts via a Mailchimp connection.

First-post relevance:
- Targets migrating users; content import creates posts on the website only and does not email subscribers, so imported posts are not a "first send".
- Many pre-publish steps and decisions for a migrator: CSV export, consent attestation, field mapping, optional segment exclusion, default template, OAuth connect, campaign selection.
- Import wait times (5-15 min content; minutes for large exports) and legacy-builder exclusions may force manual recreation of content.
- Subscription dates reset to import date unless Support is contacted; audience exclusion is set per post in the Post Builder Audience step.

## How to migrate from Kit to beehiiv
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/22435253930519-How-to-migrate-from-Kit-to-beehiiv) · [note](../articles/22435253930519-how-to-migrate-from-kit-to-beehiiv.md) · updated 2026-09-22 · 6 images, images read

Steps to export subscribers from Kit as CSV, import into beehiiv, handle paid subscribers, and import the newsletter archive.

First-post relevance:
- Migrating users must complete subscriber import, optionally content import and template set-up before publishing; this is a multi-part, multi-platform workflow.
- Setting a default post style before import is recommended to avoid later per-post restyling; the source does not establish it as a hard import prerequisite.
- Paid subscriber migration from Kit Stripe Express is not possible; requires manual re-subscription plan.
- Content import is a path by which a migrating user may have posts without writing a new one.

## How to migrate from Ghost to beehiiv
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/36458339256727-How-to-migrate-from-Ghost-to-beehiiv) · [note](../articles/36458339256727-how-to-migrate-from-ghost-to-beehiiv.md) · updated 2026-09-22 · 41 images, images read

Two-part migration (content via API-key import, subscribers via CSV, optional Stripe paid-subscriber copy) from Ghost to beehiiv, with listed limitations.

First-post relevance:
- Migrating users are a segment with existing posts: imported posts are created on beehiiv but explicitly not emailed to subscribers, so imported history does not count as a newly sent post; a first send requires a separate post.
- Template step comes first and is recommended before import; user is asked to design a default post style before any content exists.
- Heavy effort and many cross-platform steps (Ghost API keys, CSV export/mapping, Stripe keys); time stated: import 5-15 minutes, Stripe copy 5-15 minutes up to 3 days.
- Paywall/private-publication handling and manual re-adding of code blocks and paywalls create work before the site is publicly clean.
- Post editor audience step has an exclude-segments toggle for first sends to protect deliverability (recommended for first 2-4 weeks).

## How to migrate from HubSpot to beehiiv
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/22434188471831-How-to-migrate-from-HubSpot-to-beehiiv) · [note](../articles/22434188471831-how-to-migrate-from-hubspot-to-beehiiv.md) · updated 2026-09-22 · 13 images, images read

Two-part migration from HubSpot: export a list as CSV and import it into beehiiv with custom-field mapping, while newsletter content has no import tool and must be pasted manually or outsourced.

First-post relevance:
- Targets migrating users; the subscriber import is a prerequisite-style setup path that does not itself create a post.
- Content (previous posts) cannot be imported from HubSpot; users must copy and paste manually, so migrating users face effort before a first beehiiv post.
- Import involves several decisions: field mapping, data types, welcome email, automation, validation, opt-in confirmation.
- Welcome email option is disabled until one is set up, linking setup order.

## How to migrate from Klaviyo to beehiiv
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/22432257759255-How-to-migrate-from-Klaviyo-to-beehiiv) · [note](../articles/22432257759255-how-to-migrate-from-klaviyo-to-beehiiv.md) · updated 2026-09-22 · 15 images, images read

Two-part migration from Klaviyo (export list CSV, import CSV into beehiiv with custom field mapping); newsletter content has no import tool and must be copied manually or outsourced.

First-post relevance:
- Targets migrating users: a first beehiiv post requires manual copy/paste of old content; no import tool exists.
- Migrating user must complete an external export, CSV cleanup, field mapping and opt-in confirmation before audience exists; multi-step effort across two products.
- Page itself says UI differs from screenshots (possible confusion).
- Import page offers decisions (welcome email, automation, validation skip) with defaults off.

## How to migrate from MailerLite to beehiiv
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/22433810156311-How-to-migrate-from-MailerLite-to-beehiiv) · [note](../articles/22433810156311-how-to-migrate-from-mailerlite-to-beehiiv.md) · updated 2026-09-22 · 14 images, images read

Two-part migration from MailerLite: export and import subscribers via CSV, while newsletter content has no import tool and must be copied manually or outsourced.

First-post relevance:
- Migrating users face a multi-step CSV prep (rename headers, match custom fields) before any content work; subscribers and content are separate tracks.
- No automated content import: past posts must be re-created manually, so a migrating user's first beehiiv post is manual copy-paste or outsourced.
- Import involves consent attestation and optional welcome email/automation decisions.
- Imported subscribers appear with acquisition source "import: direct / (none)", i.e. an audience exists before any post is published.

## How to migrate from Active Campaign to beehiiv
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/22431660290199-How-to-migrate-from-Active-Campaign-to-beehiiv) · [note](../articles/22431660290199-how-to-migrate-from-active-campaign-to-beehiiv.md) · updated 2026-09-22 · 14 images, images read

Migration from ActiveCampaign is two separate jobs: CSV export/import of subscribers (guided, 11 steps) and manual content migration (no import tool).

First-post relevance:
- Migrating users must move content manually; no import of prior posts, so first beehiiv post is likely a hand-pasted legacy post or new one.
- Subscriber import is a multi-screen task (export, clean CSV, map fields, consent attestation) before the user reaches writing.
- Welcome email checkbox on import is disabled until a welcome email is set up.

## How to migrate from Campaign Monitor to beehiiv
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/22375195690519-How-to-migrate-from-Campaign-Monitor-to-beehiiv) · [note](../articles/22375195690519-how-to-migrate-from-campaign-monitor-to-beehiiv.md) · updated 2026-09-22 · 12 images, images read

Steps to export a Campaign Monitor list as CSV and import it into beehiiv with custom field mapping, plus a note that content has no import tool and must be copied manually.

First-post relevance:
- Targeted at migrating users, who must complete a multi-step subscriber import (export, clean CSV, upload, consent confirmation, field mapping) before any list exists in beehiiv.
- Content is not imported; migrating users must recreate prior posts manually, which is separate from publishing a new post.
- The illustrated import offers optional welcome email, validation and automation choices, plus field mapping. This legacy UI guide warns it may be outdated; use current import guide 4412705350679 before estimating required effort.
- Instructions cover two products and a CSV edited outside the app; screenshots may not match the current UI per the banner.

## How to import free subscribers and map custom fields or tags
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/4412705350679-How-to-import-free-subscribers-and-map-custom-fields-or-tags) · [note](../articles/4412705350679-how-to-import-free-subscribers-and-map-custom-fields-or-tags.md) · updated 2026-10-01 · 16 images, images read

A four-step wizard (Upload, Map fields, Onboard, Review & confirm) imports free subscribers from CSV or pasted emails, with custom field/tag mapping, optional automation/tag/list enrollment, and plan-limit handling.

First-post relevance:
- None directly; import is a migration/audience step, not required to publish a first post.
- CSV import requires valid email mapping and consent; custom-field mapping exposes overwrite ON by default. Onboarding choices are optional, and pasted emails skip mapping. Delay to editing is a hypothesis to measure, not established by the control count.
- Imported subscribers' onboarding automation (Welcome email) ships as Draft and paid-gated, so it will not send by default.
- Subscriber limit on the plan (example 1,000) can place an import On hold, blocking audience for a first send.

## How to import paid subscribers
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/12231121444759-How-to-import-paid-subscribers) · [note](../articles/12231121444759-how-to-import-paid-subscribers.md) · updated 2026-10-05 · 9 images, images read

Five-step Stripe-to-Stripe tool for migrating paid subscribers into beehiiv tiers while preserving their legacy prices.

First-post relevance:
- None directly; migrating-user onboarding path for paid audiences, a heavy multi-system task (two Stripe accounts, API key, up to 72h wait) that precedes or competes with publishing.
- Implies paid-tier setup and Stripe connection are prerequisites for migrating paid subscribers.

## How to import previous content into beehiiv
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/14492963813143-How-to-import-previous-content-into-beehiiv) · [note](../articles/14492963813143-how-to-import-previous-content-into-beehiiv.md) · updated 2026-10-09 · 4 images, images read

Explains how to use the content import tool (Substack, WordPress, Ghost, Mailchimp, Other) during onboarding or from Settings, with WordPress feed caveats and FAQs.

First-post relevance:
- The import-guide example shows four setup rows and Skip onboarding, with no dedicated first-post row. The article says options vary by onboarding answers; the screenshot text points toward writing. It cannot establish a universal absence of writing direction.
- Import is optional and aimed at migrating users; imported posts are website-only and not emailed, so they do not equal a sent first post.
- Import wizard forces a platform decision and a rightful-ownership consent; a "Skip" option exists.
- Whether import appears depends on onboarding answers.

## Common concerns with importing a CSV file into beehiiv
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/12234932545047-Common-concerns-with-importing-a-CSV-file-into-beehiiv) · [note](../articles/12234932545047-common-concerns-with-importing-a-csv-file-into-beehiiv.md) · updated 2026-10-29 · 2 images, images read

Troubleshooting guide for CSV subscriber imports: count mismatches, rejected emails, stuck imports, missing custom fields, and file formatting rules.

First-post relevance:
- Import is optional and mainly for migrating users; it can delay having an audience to send to.
- Silent filtering and suppression mean migrating users may see fewer recipients than expected, and no per-address reject list.
- Imports can sit in Processing (minutes to over an hour).

## Manually migrating post content to beehiiv
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/35440331244823-Manually-migrating-post-content-to-beehiiv) · [note](../articles/35440331244823-manually-migrating-post-content-to-beehiiv.md) · updated 2026-09-22 · 6 images, images read

Walks a migrating user through recreating an old post by copy-paste in the Post Builder, web-only, backdated, and published.

First-post relevance:
- The manual-migration example changes the destination to web-only and illustrates Compose, Audience, Web and Review. Direct Review navigation exists; the example is not a universal minimum path.
- Web-only publish is available by unchecking all email options; default audience state is not stated in article text.
- Article is aimed at migrating users, whose first post may be a backdated copy rather than new content.
- Several manual items (authors, tags, thumbnail) are not carried by paste.
