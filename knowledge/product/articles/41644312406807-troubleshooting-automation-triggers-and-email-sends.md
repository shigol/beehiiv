# Troubleshooting automation triggers and email sends
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/41644312406807-Troubleshooting-automation-triggers-and-email-sends
- Section: Automations > Automation Management
- Updated: 2026-10-01 | Images: 0 | Video: no
- One-line summary: Lists common reasons automations fail to trigger or reach all subscribers, with fixes.

## Key facts
- Paid plans. An automation needs at least one trigger and one action before publishing; statuses include Live, Draft, Inactive.
- Inactive trigger: Audience > Automations > open > trigger step > Properties panel > Activate trigger, then publish.
- Draft automations enroll no one; click Publish.
- Manual trigger: no automatic enrollment unless linked to a Website Builder subscribe form. Enroll individually (subscriber profile dropdown next to Unsubscribe > Add to Automations) or in bulk (Audience > Segments > segment Overview > Quick Export > Add to Automation).
- Imported subscribers are not captured by the Signed up trigger by default; use Manual trigger or enable add-to-automation during import.
- Unengaged trigger runs once daily; wait at least 24 hours after publishing.
- Segment Action trigger does not enroll existing segment members; segment entry/exit not real time; bulk enroll via Quick Export > Add to Automation.
- Trigger conditions (e.g., tag not yet applied at assessment) can exclude subscribers; add delay and conditions in next step.
- Emails to only some: completed subscribers do not receive newly added steps; incomplete Send email step (must be saved; also may show incomplete if subject line matches another email); Pending subscribers (double opt-in or referral) do not enter automations until Active; publishing changes asks whether to apply to in-progress subscribers or new entrants only.
- Resend options: segment plus bulk enroll (bypasses trigger, enters first step) or one-off broadcast post to the segment.
- Re-entry: pencil icon at top of canvas > Allow re-entry? > No re-entry, Unlimited, Conditional (requires max re-entries and cooldown).

## First-post relevance
- None directly; welcome automations depend on subscribers being Active and on correct trigger setup.

## Insight lines
- Welcome-style automations silently skip imported and Pending subscribers | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/41644312406807 | med
