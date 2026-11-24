# How to set up subscriber sign-up tracking for IG and FB for a legacy website
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/14493016863127-How-to-set-up-subscriber-sign-up-tracking-for-IG-and-FB-for-a-legacy-website
- Section: Website Builder > Legacy Website Builder
- Updated: 2026-11-17 | Images: 4 (not read, text-only pass) | Video: yes (a quick video tutorial is referenced)
- One-line summary: Eight-step guide to track Meta Ads sign-ups using Google Tag Manager and a Meta Pixel connected to a legacy beehiiv site.

## Key facts
- Legacy Website Builder only; migrating is recommended.
- Steps: (1) create GTM account/container (target Web), copy GTM code, paste in Website > Settings > Pixels > Google Tag Manager Pixel ID; (2) custom event trigger named exactly signedUp (case-sensitive; trigger name suggested "Subscriber Sign-Up"); (3) Data Layer Variable DLV-EMAIL = eventProps.email; (4) create Meta Pixel in Events Manager (needs Meta Business Account; Web > Do it yourself > Meta Pixel Only > Install code manually); (5) paste Meta Pixel ID in Website > Settings > Pixels > Meta Pixel ID, Save; (6) GTM Constant variable ID-META; (7) GTM tag from Facebook Pixel community template, event Subscribe, enable Event Matching, Email parameter {{dlv-email}}, trigger on sign-up; (8) Meta ad: Leads goal, Website conversion location, Maximize number of conversions, pick pixel, Conversion Event Subscribe.
- If Cookie Consent banner is enabled, pixel does not load unless users click Accept.
- Meta may show a no-data warning for up to 24 hours after setup.

## First-post relevance
- None directly.

## Insight lines
(none)
