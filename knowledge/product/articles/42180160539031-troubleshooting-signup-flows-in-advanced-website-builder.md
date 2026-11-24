# Troubleshooting signup flows in Advanced Website Builder
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/42180160539031-Troubleshooting-signup-flows-in-Advanced-Website-Builder
- Section: Website Builder > Growth & Conversion Tools (Advanced Website Builder)
- Updated: 2026-11-23 | Images: 1 (not read, text-only pass) | Video: no
- One-line summary: Common causes and fixes when signup flows, redirects, surveys, or subscribe forms misbehave in the Advanced builder.

## Key facts
- Entry: Website > Overview > Edit website / Edit website in Advanced builder.
- Test subscribers: already-subscribed email creates no duplicate (form seems unresponsive); double opt-in shows status Pending until confirmation; Require subscriber approval shows Needs approval until manually approved. Find via Subscribers > "All subscribers" status dropdown and search bar.
- Redirect to URL step can only be the final step; Safari may block a lone external redirect as popup; fix: add an internal step (modal, survey, custom page) first. Example: Signed up trigger > Open Modal > Redirect to URL.
- Broken redirect: URL needs https://; use full post URL.
- Embedded (HTML) subscribe forms support only a single redirect, not multi-step flows; use native Subscribe form block (+ > Blocks > Subscribe form tab > Add block; assign under Signup Flow in right panel).
- Survey step: pick a survey in "Survey form" dropdown; surveys created at Subscribers > Surveys; Enable auto log in at Website > Builder > Settings > Site settings > Signup flows (on by default).
- Thank-you page missing: assign flow, publish page after assigning, conflict between double opt-in Opt-in Redirect URL and signup flow, "On finish, redirect back to starting page" toggle only works with internal final page.
- Stuck flow/"Subscribing..." freeze: extensions, incognito, cache, update/other browser, other network. iOS Safari and Chrome share an engine.
- Mobile: survey and subscription can be captured even if page appears to refresh.
- Form should reset after success; refresh/clear cache if not.

## First-post relevance
- None directly. Related to subscriber test signups, which can be confused by Pending/Needs approval states.

## Insight lines
