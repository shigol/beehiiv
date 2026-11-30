# Troubleshooting post publishing, scheduling, and delivery issues
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/41483954973207-Troubleshooting-post-publishing-scheduling-and-delivery-issues
- Section: Newsletter > Writing & Publishing
- Updated: 2026-10-09 | Images: 4 (4 read) | Video: no
- One-line summary: Checklist of causes when posts do not auto-publish, return 404 on web, show odd analytics, or fail to deliver by email.

## Key facts
- Scheduling happens on the Review page of the post flow; click Schedule at the bottom and choose a date/time or Publish now. Drafts not scheduled are never published automatically.
- Verify: Newsletter > Posts shows 'Scheduled' vs 'Draft'; the Calendar (top nav calendar icon) shows scheduled posts.
- Schedule for later uses the browser/computer timezone (shown at bottom of the scheduling modal); the Default Timezone in Settings > General Info only affects date display in sent emails, not send time.
- A post needs valid audience, email and web settings; errors appear on publish/schedule if missing. Blank subject line in the Email tab and removing all subscriber groups from both Email and Web audiences are common issues.
- If a future-scheduled post's audience has no active subscribers at send time, the post moves back to draft without notification.
- Post Builder tabs named: Audience, Email, Web, Review (and Compose). Review has a "Review and Publish" section with an expandable audience section and an Edit link.
- Publishing may take a few minutes, especially at high volume.
- 404 on web: confirm post is Published (green tag, "Published on [date]"); if all subscriber groups were removed from the Web audience the post is email-only; fix via Audience tab > add a group > Update web (top right); also check Website > Builder > Pages > Dynamic pages > Post is enabled (greyed = disabled; 3 dots > Enable) and published; if missing, + Add page. Pages included depend on Website Builder onboarding choices.
- If all groups removed from Email audience, post is web-only and no email is sent.
- Analytics populate over hours to days; Total Clicks exceed Verified Clicks because ISP/anti-phishing scans create automated clicks.
- Send filtering: inactive, suppressed (can still show Active in count; dropped at send), spam complaints (suppressed and set Inactive), pending double opt-in subscribers do not receive emails. Suppressions at Subscribers > Suppressions.
- Delivery view: Newsletter > Posts > post > Performance tab, Analytics and Delivery sections: send attempts, suppressed, delivered, still retrying (retries up to 72 hours), bounced (soft/hard).
- New custom domain starts Smart Warming; some emails may land in promotions/spam initially; persistent issues point to SPF, DKIM, DMARC.
- Support route: left panel "Ask beehiiv" (agent helps submit ticket) or Help page.

## What the images add
- img01: Posts list (Newsletter > Posts) with "Scheduled" (yellow tag, "Scheduled for Wed, Jun 24, 2026 5:00 PM EDT") and "Draft" (grey, "Last edited on...") tags; page has a "Start writing" button with dropdown, tabs All posts / Recurring series, Filter, Newest first sort, "Need help getting started?" link, and left menu Posts, Template library, Guest authors, Content tags, Media library, Posts report, Clicks report. Shows 10 of 61 posts.
- img02: Published tag (green) with "Published on Tue, Jun 23, 2026 4:39 PM EDT".
- img03: Audience tab of the post flow with steps Compose - Audience - Email - Web - Review, "Web audience" with Tiers checkboxes (All free subscribers 23, All paid subscribers 2 with sub-tiers), "Paywall displayed to free subscribers" dropdown, "Manage tiers and plans" link; top-right button reads "Update web" (the post is already published) and there is a Preview button. Free subscribers box is unchecked in the example.
- img04: Performance tab (other tabs: Overview, Interactions, A/B test, Paid subscriptions data) with Email / Web / Email & Web toggle; example Delivered 128,818, delivery rate 99.20%, open rate 34.08%, click-to-open 1.36%, bounce 0.79%, unsubscribe 0.18%, plus Delivery bar chart with legend.

## First-post relevance
- Publish requires explicit Schedule or Publish now on the Review page; saving a draft does not publish.
- Audience selection on the Audience tab decides email, web, or both; clearing groups silently yields web-only or email-only.
- Scheduling uses the browser timezone, not the publication timezone.
- A new publication with no active subscribers can cause a scheduled post to revert to draft without notification.
- Web visibility depends on the Post dynamic page being enabled and published in the Website Builder (separate surface).
- Post flow offers five named tabs (Compose, Audience, Email, Web, Review); direct tab navigation allows jumping to Review without visiting each tab.

## Insight lines
- Scheduled post reverts to draft silently if audience has no active subscribers at send time | publish | no-exp | https://beehiivhelp.zendesk.com/hc/en-us/articles/41483954973207-Troubleshooting-post-publishing-scheduling-and-delivery-issues | high
- Scheduled times follow browser timezone, not the publication Default Timezone, a likely confusion point | publish | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/41483954973207-Troubleshooting-post-publishing-scheduling-and-delivery-issues | high
- Emptying Email or Web audience groups makes a post web-only or email-only, and a post can be Published yet 404 if the Post page is disabled | publish | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/41483954973207-Troubleshooting-post-publishing-scheduling-and-delivery-issues | high
