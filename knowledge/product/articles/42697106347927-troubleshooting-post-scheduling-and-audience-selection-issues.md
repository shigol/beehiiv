# Troubleshooting post scheduling and audience selection issues
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/42697106347927-Troubleshooting-post-scheduling-and-audience-selection-issues
- Section: Newsletter > Writing & Publishing
- Updated: 2026-10-09 | Images: 0 | Video: no
- One-line summary: Checks for failing to schedule a post, segments showing zero recipients, and 404s on the email footer preferences link.

## Key facts
- Scheduling is done on the Review page: click Schedule at bottom, calendar icon for date/time, then Publish button; timezone shown must match intent; past times are rejected.
- Free plan sending limit: 2,500 active subscribers; exceeding plan tier capacity can delay sends. Toggle "Auto-upgrade my plan tier when I reach my subscriber limit" in Settings > Billing & Plan.
- Check subscriber count on Dashboard (left panel).
- Zero recipients blocks scheduling; recipient total shown next to Email Audience. On Audience page in Post Builder tick All Free Subscribers, All Paid Subscribers, or individual tiers.
- Browser checks: refresh, clear cache/cookies, disable extensions (ad blockers, privacy tools), try another browser/device.
- Static segment: fixed at creation; dynamic segment: auto-refreshes daily; dynamic segment goes inactive after 30 days with no users added/removed (Reactivate); Recalculate forces update (Subscribers > Segments > 3 dots).
- Send count is lower than total when list includes Inactive, Pending, or Suppressed subscribers; a segment of only ineligible subscribers shows zero.
- Up to 5 segments combined (include plus exclude); "Include and exclude segments" section on Audience page; exclusions can zero the pool.
- Segments can be deleted by teammates.
- Default email footer link "Update your email preferences or unsubscribe here" can 404 if branded links/custom domain unverified ("Your branded links verification is in progress") - check Settings > Domains; DNS can take up to 72 hours.
- Manual preferences link: /subscribe/{{subscriber_id}}/preferences?jwt_token={{jwt_token}}; unrendered merge tags cause 404; verify via test email.
- Website > Website settings > Redirects > 404 Redirect may intercept preferences links.
- Other checks: domain authentication (SPF, DKIM, DMARC) in another article; team-member role may restrict scheduling/audience selection; platform incidents; escalate via Ask beehiiv agent or Help page ticket.

## First-post relevance
- Publishing flow steps named: Compose, Audience, Review (Schedule/Publish); audience selection is a required decision and zero recipients blocks scheduling.
- New accounts with no subscribers may hit a zero-recipient state (inferred from stated rule that zero recipients blocks scheduling).
- Role permissions can restrict scheduling for invited team members.
- Domain verification (up to 72 hours) affects link function in sent emails.

## Insight lines
Scheduling is blocked when Email Audience recipient count is zero, so a user with no subscribers cannot schedule | publish | no-exp | https://beehiivhelp.zendesk.com/hc/en-us/articles/42697106347927-Troubleshooting-post-scheduling-and-audience-selection-issues | med
Audience step requires explicit ticking of audience groups before a post can go out | publish | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/42697106347927-Troubleshooting-post-scheduling-and-audience-selection-issues | med
