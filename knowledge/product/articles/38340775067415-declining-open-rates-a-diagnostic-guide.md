# Declining open rates: A diagnostic guide
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/38340775067415-Declining-open-rates-A-diagnostic-guide
- Section: Newsletter > Email Deliverability
- Updated: 2026-11-19 | Images: 11 (11 read) | Video: no
- One-line summary: Diagnostic guide for falling open rates, splitting sudden single-send drops (Pattern A) from gradual declines (Pattern B), with beehiiv report locations, thresholds and industry context on Gmail, Yahoo, Microsoft and Apple.

## Key facts
- Banner: holiday season (Oct-Jan) can lower opens/engagement even with unchanged practices; expected to normalize after.
- Industry context: open-rate declines in 2025-2026; Gmail changed Promotions tab default sort to relevance in Sept 2025; Gmail open rates declining since early 2026 (hypothesis: less image prefetching, unconfirmed by Google); Apple MPP since Sept 2021 with prefetch changes from April 2024; Yahoo free storage cut from 1 TB to 20 GB in Aug 2025 (over-quota bounces); Microsoft rate-limiting event late Feb 2026; Gmail AI Inbox in beta (early April 2026, US only).
- Opens are noisy. The article overstates what CTOR proves: because its denominator is opens, stable CTOR with falling opens can accompany falling clicks. Compare absolute counts, verified clicks per delivered recipient and downstream outcomes; stable CTOR alone does not establish healthy engagement.
- Check trend: Newsletter > Posts report > date scope > "Email Performance by Date" chart; look at last 60-90 days. Pattern A = sudden/one send; Pattern B = gradual.
- Provider diagnosis: Newsletter > open a published post > Performance tab > "Mailbox Visibility" table (per provider). Single send is a concern if 10+ points below 90-day average.
- Pattern A causes (8): subject line/preview text; segment/list composition; spam placement; link reputation; authentication/domain setup; spike in bounces/complaints/unsubscribes; send timing; internal beehiiv infrastructure.
- Subject/preview: A/B test is on the Email page of the Post Builder; check preview text is explicitly set, not blank or auto-generated.
- Segment check: Newsletter > published post > Overview tab shows audience; imported, giveaway-sourced or long-inactive subscribers lower opens; double opt-in suggested.
- Spam placement: use a seed list (Gmail, Yahoo, Outlook, Apple Mail accounts as subscribers in a test segment), send test email, use Google Postmaster Tools (free).
- Authentication: Settings > Domains; verify SPF, DKIM, DMARC; Smart Warming status at Settings > Domains > Email domain for new domains/subdomains.
- Thresholds: bounce rate above ~2%, complaints approaching/exceeding ~0.1%, unsubscribes above 0.3% means address list quality; Postmaster: Domain Reputation High, spam rate below 0.10%.
- Timing: effect is typically a few percentage points; avoid exact hour/half-hour sends; time zone-based delivery option exists; status page and "Ask beehiiv" (left panel) / Help page for support tickets.
- Pattern B causes (5): audience aging; acquisition sources; content/frequency drift (daily sending speeds fatigue); inactive subscribers accumulating; per-subscriber inbox personalization.
- Subscribers report: Subscribers > Subscribers report > Performance tab (Opens by Acquisition Source) and Cohort Analysis tab. Co-registration/partner lists are "not allowed on beehiiv".
- Suppression qualification: the dedicated guide39295580451095 separates subscription Inactive status from send-time suppression. Unsubscribes become Inactive; suppression can retain an Active status. Spam complaints trigger both. Mere non-engagement does not automatically suppress an address.
- Recommended list health: Automations re-engagement flow for ~90 days inactivity (no opens or clicks), suppress/remove non-responders after 7-14 days.

## What the images add
- img01: "Email Performance by Date" chart plots Delivered, Open Rate, Click-Through Rate, Verified Click-Through Rate; example open rate about 34.8-39.2% and CTR about 0.6-1.3% over Mar 10 - Apr 7, 2026.
- img02 / img08: Mailbox Visibility table (shows 6 of 40 items) with columns Domain, Sent, Bounce Rate, Delivered, Delivery Rate, Opens, Open Rate, each with a delta badge, and an "Export CSV" button; example gmail.com 282,314 sent, open rate 35.28%; icloud.com open rate 13.18% and bounce 4.88%.
- img03: Post builder step bar Compose - Audience - Email - Web - Review; Email step "Sending details" with Subject line* (placeholder "This will be same as post title unless modified"), A/B test toggle (off by default), Preview text ("same as post subtitle unless modified"). Shows subject and preview auto-default from post title/subtitle.
- img04: Post page left menu (Newsletter: Posts, Template library, Guest authors, Content tags, Posts report, Clicks report); post Overview tab shows Subject, Preview Text, Web Audience and Email Audience ("All free subscribers"); status badges Published and "A/B Test Completed"; tabs Overview, Performance, Interactions, A/B test, Paid subscriptions data.
- img05 / img10: Performance tab Analytics cards (Recipients 383,333, Open Rate 39.1%, Click Through Rate 0.97%, Bounce Rate 1.19% with soft 4,482 / hard 92, Unsubscribe Rate 0.28%) with Email / Web / Email & Web toggle.
- img06: Subscribers report tabs (Overview, Performance, Performance by Source Table, Cohort Analysis, CTR Cohort Analysis), filters Channel/Source/Medium and UTM Campaign; Open Rate gauge and Opens by Acquisition Source donut.
- img07 / img09: Cohort Analysis heatmap "% Active Over Time" by monthly cohort (months 0-16); "Active" = at least one open or click without unsubscribing in the month; example cohorts peak at month 1 (about 54-60%) and decay to about 25-30% by month 12-16.
- img11: Automations "Quick start templates" gallery (e.g., Complete survey reminder 3 nodes, Lead magnet automation, Paid subscription reminder automation, Partner moneymaker, Re-engagement automation flow (90 day inactivity) 10+ nodes).

## Audit qualification (2026-11-30)
- Gmail prefetch-change explanation is expressly unconfirmed. Provider-domain reporting does not identify every Apple Mail client: an Apple Mail user can have a Gmail address. Holiday recovery, minute-offset sending advantages and threshold recommendations are advice without causal evidence here. Seed inboxes do not represent all recipients. Source: [full archived diagnostic](../../../archive/raw/product/articles/38340775067415/article.md).

## First-post relevance
- None directly; this is a post-send diagnostic for existing senders.
- Indirect: subject line defaults to post title and preview text to post subtitle unless modified (img03), so a first post can be sent with auto-filled values; article advises explicit preview text.
- Seed-list advice implies sending test emails to personal accounts before sending, a pre-publish step; spam placement guidance is relevant to new custom domains (Smart Warming, authentication).
- A/B test toggle sits on the Email step of the post builder, default off.

## Insight lines
- Subject line and preview text auto-fill from post title/subtitle unless edited; article tells senders to set preview text explicitly | publish | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/38340775067415-Declining-open-rates-A-diagnostic-guide | med
- New custom sending domains need authentication (SPF/DKIM/DMARC) and gradual Smart Warming volume ramp, which can affect early sends | publish | business | https://beehiivhelp.zendesk.com/hc/en-us/articles/38340775067415-Declining-open-rates-A-diagnostic-guide | low
- Article frames subscriber engagement as strongest in early weeks after joining and decaying; cohort heatmap peaks at month 1 | signup | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/38340775067415-Declining-open-rates-A-diagnostic-guide | low
