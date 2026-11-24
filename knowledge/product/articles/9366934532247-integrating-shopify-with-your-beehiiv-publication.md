# Integrating Shopify with your beehiiv publication
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/9366934532247-Integrating-Shopify-with-your-beehiiv-publication
- Section: Integrations & API > Native Integrations
- Updated: 2026-10-09 | Images: 10 (not read, text-only pass) | Video: no
- One-line summary: Step-by-step Make scenario that adds Shopify customers as beehiiv subscribers, requiring a Stripe-verified beehiiv account, Make account and Shopify Plus.

## Key facts
- Integration runs through Make; trigger fires when a customer picks "Email me with news and offers" at checkout or a new contact is created in Shopify.
- Requirements: beehiiv account verified via Stripe; active Make account; active Shopify Plus account.
- Subscribers added must have given explicit consent (terms of use and privacy policy).
- Steps: in Make go to Scenarios > Create a new scenario; add trigger module Watch Customers (Shopify), set Connection and Limit; add action Create a Subscriber (beehiiv); map Email variable to Email address; set Source to Shopify, optionally Medium and Campaign (can be blank), Referring Site = company website; Save; Run once to test; toggle scenario On.
- Limit = max customers retrieved per execution cycle; example limit 5 fetches up to 5 new customers from the last 15 minutes.
- Support does not assist with third-party tools; beehiiv issues via Ask beehiiv agent or Help page.

## First-post relevance
- None directly; targets existing Shopify merchants importing contacts; requires Stripe identity verification first.

## Insight lines
- Shopify list import path needs Shopify Plus, Make, and Stripe-verified beehiiv account (three prerequisites) | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/9366934532247 | med
