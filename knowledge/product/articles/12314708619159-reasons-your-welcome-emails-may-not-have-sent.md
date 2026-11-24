# Reasons your welcome emails may not have sent
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/12314708619159-Reasons-your-welcome-emails-may-not-have-sent
- Section: Newsletter > Welcome Emails
- Updated: 2026-09-22 | Images: 2 (2 read) | Video: no
- One-line summary: Troubleshooting list of why new subscribers may not receive a welcome email (toggle off, unverified account, pending double opt-in, spam, API flag, resubscribers, delay).

## Key facts
- Most common cause: welcome email toggle not enabled. Path: Settings > Emails > Preset Emails > Welcome Email, toggle "Enable a welcome email that is sent to new subscribers". Until on, nothing sends even if fully configured.
- New beehiiv accounts must be verified (instructions emailed at signup); no emails are sent until verification is complete.
- With double opt-in enabled, subscribers with "pending" status get no welcome email until they confirm; status then becomes "active".
- Smart Nudge: reminder to confirm if not confirmed within two days (image says 48 hours). Both Double Opt in Email and Smart Nudge are toggled under Settings > Emails > Preset Emails (select publication from dropdown if multiple).
- New custom domain may land in promotions/spam while reputation "warms up".
- API: "send_welcome_email" must be true; if false, no welcome email.
- Welcome email generally not resent to resubscribers, existing free subscribers upgrading to paid, subscribers present before the welcome email was created/enabled, or those resubscribing via native subscribe form.
- Alternatives for existing subscribers: automation with Manual trigger enrolling a segment, or a one-time broadcast to a segment.
- Import: optional "Send Welcome Email" toggle in Advanced Configurations of the import flow.
- Allow 15-30 minutes for sending; longer in high volume.

## What the images add
- img01: Preset Emails card lists four settings: Welcome Email (toggle ON, "View Welcome Email" button), Double Opt in Email (ON, "View Opt In Email"), Opt in Redirect URL (placeholder johnsnewsletter.beehiiv.com; default redirect is beehiiv homepage if unset), Smart Nudge (ON, 48 hours).
- img02: shows the same card with Welcome Email, Double Opt in and Smart Nudge toggles all OFF (grey); the Welcome Email row shows a "Configure Welcome Email" button (rather than "View") when not set up. Double Opt in text: does not impact existing subscribers or imports.

## First-post relevance
- Mostly subscriber-side; none directly for publishing. Shows a new account has an email verification gate before any email is sent.
- Welcome email requires both configuring and a separate enable toggle (two-step), a possible silent failure.
- img02 shows double opt-in and Smart Nudge toggles in the off state; the article does not state defaults.

## Insight lines
- No emails send until account email is verified, a gate for new accounts | signup | no-exp | https://beehiivhelp.zendesk.com/hc/en-us/articles/12314708619159-Reasons-your-welcome-emails-may-not-have-sent | med
- Welcome email needs configuring plus a separate enable toggle or nothing sends | onboarding | no-exp | https://beehiivhelp.zendesk.com/hc/en-us/articles/12314708619159-Reasons-your-welcome-emails-may-not-have-sent | med
