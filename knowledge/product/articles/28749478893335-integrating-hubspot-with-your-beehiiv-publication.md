# Integrating HubSpot with your beehiiv publication
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/28749478893335-Integrating-HubSpot-with-your-beehiiv-publication
- Section: Integrations & API > Native Integrations
- Updated: 2026-10-09 | Images: 13 (not read, text-only pass) | Video: no
- One-line summary: Connects HubSpot to beehiiv via Zapier (New Contact trigger -> beehiiv Create a Subscriber action) to auto-add HubSpot contacts as subscribers.

## Key facts
- Integration runs through Zapier ("Zap" = automated workflow); beehiiv support does not assist with third-party tools; beehiiv help is via Ask beehiiv (left panel) agent or Help page ticket.
- Requirements: verified beehiiv account (via Stripe); Zapier account; HubSpot account; a HubSpot form with at least one submission; Admin or Owner access in beehiiv; API key created by Admin/Owner.
- All subscribers added must have given explicit consent to receive emails (terms of use / privacy policy).
- Part 1 (steps 1-8): Zap Editor > Create > New Zap > Trigger = HubSpot > event "New Contact" > connect HubSpot account > Configure "Properties to retrieve" (add more via Choose value) > Test trigger > Continue.
- Testing the trigger needs at least one real event (a form submission); you can submit a test form yourself.
- Extra HubSpot properties into beehiiv require matching custom fields created in beehiiv; beehiiv has predefined reserved custom fields to review first.
- Part 2 (steps 9-14): Action = beehiiv > event "Create a Subscriber" > connect beehiiv account > pick Publication (if multiple) > Email = HubSpot Email > Referring Site = the HubSpot account > "Reactivate existing?" must be False > Continue > Test Step > Publish to activate.
- Double Opt In can be set in Zapier; if enabled there it overrides beehiiv settings for Zap subscribers; if unset, beehiiv publication settings apply.
- If DOI ON in Zapier but OFF in beehiiv, article suggests turning on Smart Nudge in beehiiv so subscribers get a reminder to confirm.
- 14 numbered steps total across two parts.

## First-post relevance
- None directly; subscriber-import/migration path from HubSpot, not publishing.
- Requires verified account, API key and third-party accounts: heavy setup for a migrating/business user.

## Insight lines
- HubSpot sync requires a verified (Stripe) account, Zapier, API key and Admin/Owner role before any subscribers flow in | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/28749478893335-Integrating-HubSpot-with-your-beehiiv-publication | med
