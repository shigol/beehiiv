# How to set up a custom domain automatically
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/44453212205207-How-to-set-up-a-custom-domain-automatically
- Section: Getting Started > Custom Domains
- Updated: 2026-10-23 | Images: 0 (not read, text-only pass) | Video: yes (interactive walkthrough, Cloudflare example)
- One-line summary: Automatic custom domain setup via Entri by signing in to your DNS provider and approving records.

## Key facts
- Paid plans. Option "Automatically set it up for me" then Next; partner Entri.
- Need provider login ready; beehiiv detects provider; if unsupported use manual path. No separate ownership record step.
- Click Continue with [provider], sign in, review records, approve (Cloudflare: Authorize); "Your domain is now connected to beehiiv" > Back to beehiiv. Window can be reopened via Auto configure.
- Cloudflare records must be DNS only, not Proxied, or verification stalls.
- Status: Settings > Domains > Your custom domain; Verifying... (usually a few hours, checks up to 72 hours), Live. Website often Live before email sending address.
- Branded link may show Needs attention: Replace record, update one record to new value, Verify updated record; end state "Branded link live".
- DMARC record required (Create a DMARC record banner).
- If automatic setup fails, can continue manually; progress kept.

## First-post relevance
- Optional custom domain setup; email Live and DMARC required before sending from it; multi-hour wait.

## Insight lines
- Automatic custom-domain setup reduces DNS work but still requires hours of verification, a branded-link replacement step, and DMARC | onboarding | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/44453212205207-How-to-set-up-a-custom-domain-automatically | med
