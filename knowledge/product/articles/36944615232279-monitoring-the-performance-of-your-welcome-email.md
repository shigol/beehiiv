# Monitoring the performance of your welcome email
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/36944615232279-Monitoring-the-performance-of-your-welcome-email
- Section: Newsletter > Welcome Emails
- Updated: 2026-09-22 | Images: 5 (5 read) | Video: no
- One-line summary: Describes the tabs (Overview, Analytics, Polls, Paid Subscriptions data) for tracking a live welcome email's performance.

## Key facts
- Applies once the welcome email is live.
- Overview tab: subject line, preview text, email content.
- Analytics tab: Recipients (emails delivered, delivery rate %), Open Rate (unique and total opens), Click Rate (unique and total clicks), Unsubscribe Rate (unsubscribes and spam reports).
- Link-level data: URL, total clicks, unique clicks and CTR. The source formula divides a click count by an open **rate** and is dimensionally invalid; the denominator needs verification.
- Polls tab: results and engagement if the welcome email contains polls.
- Paid Subscriptions data tab: only if paid subscriptions are enabled; shows Upgrades, Downgrades, and a Paid Subscriber Growth graph with a time-frame dropdown.

## What the images add
- img01: page titled "Welcome Email" with description "The email that is sent out to new readers right after they signup for your newsletter"; example subject and preview text ("Here's your free gift!").
- img02: Analytics tab uses card labels "Click Through Rate" (not "Click Rate"); an "Edit email" button sits top right; Clicks table with "Showing 3 of 3 results"; sample shows Recipients 2 with Delivered 0 / 0.00%, which looks inconsistent with 100% open rate (sample data).
- img03: Polls tab empty state: "Your welcome email does not currently include any polls."
- img04: tabs bar order is Overview, Analytics, Polls, Paid Subscriptions data; cards Upgrades 0 and Downgrades 0; Paid Subscriber Growth default range "Last 24 hours".
- img05: time-frame dropdown includes "All time" and "Last 24 hours" (checked), other options cut off.

## Audit qualification (2026-11-30)
- Parent individually viewed img02: recipients2, delivered0, unique opens2, total opens0, unique clicks1 and CTR50%. Recipients and opens are both2, so this sample cannot distinguish denominators; internally inconsistent sample values do not establish a production defect. See [image](../../../archive/raw/product/articles/36944615232279/img02.png) and the parent visual receipt.

## First-post relevance
- None directly; welcome email is a post-signup email, separate from a first post.
- The welcome email page describes it as sent to new readers right after signup, so it is a reader-side, not writer-side, item.

## Insight lines
- Welcome email has its own analytics page (Overview/Analytics/Polls/Paid tabs) with an Edit email button, separate from post analytics | publish | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/36944615232279-Monitoring-the-performance-of-your-welcome-email | low
