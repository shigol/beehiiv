# Integrating Stripe with your beehiiv publication to add new subscribers
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/28935138381335-Integrating-Stripe-with-your-beehiiv-publication-to-add-new-subscribers
- Section: Integrations & API > Native Integrations
- Updated: 2026-10-09 | Images: 11 (not read, text-only pass) | Video: no
- One-line summary: Zapier walkthrough that adds each new Stripe customer as a beehiiv subscriber.

## Key facts
- Uses Zapier; trigger Stripe "New Customer", action beehiiv "Create a Subscriber".
- Requirements: beehiiv account verified via Stripe, Zapier account, Stripe account, Admin or Owner access, API key created by Admin/Owner.
- Verification through beehiiv is required to access the API key even with an existing Stripe account.
- Support does not assist with third-party tools; "Ask beehiiv" in left panel or Help page for beehiiv issues.
- Subscribers must have given explicit consent (terms of use / privacy policy).
- Zap test: set "Use test mode data for the test sample" = True and "Allow test mode data to trigger Zap" = True; set the latter back to False after final test.
- beehiiv action config: Publication (if multiple), Email = Stripe Email, "Reactivate existing?" = False, "Send Welcome Email" True/False.
- Double Opt In can be set in Zapier and overrides beehiiv setting for Zap subscribers; if Zapier DOI on but beehiiv off, consider Smart Nudge.
- 14 steps, then Test Step and Publish the Zap.

## First-post relevance
- None directly. Audience-import path for existing Stripe customers; heavy third-party setup.

## Insight lines
- Subscriber import via Stripe needs Zapier + Stripe-verified beehiiv account + API key, a long path for migrating creators | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/28935138381335-Integrating-Stripe-with-your-beehiiv-publication-to-add-new-subscribers | med
