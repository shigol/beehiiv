# How to add your custom domain DNS records manually
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/44462073512471-How-to-add-your-custom-domain-DNS-records-manually
- Section: Getting Started > Custom Domains
- Updated: 2026-10-23 | Images: 3 (not read, text-only pass) | Video: yes (interactive walkthroughs for Cloudflare, GoDaddy, Namecheap)
- One-line summary: Step-by-step manual DNS record setup and verification for a beehiiv custom domain.

## Key facts
- Paid plans. Chosen via "I'll add the records myself" on "How do you want to set it up?" step.
- Each record needs Type, Name (Host), Value (Target/Content/Points to). Cloudflare records must be DNS only (not proxied).
- Before: second tab to provider; copy exactly; enter only part before domain if provider appends it; remove conflicting A/CNAME (e.g. www). beehiiv never asks to change nameservers.
- Step 1: copy TXT record, add at provider, click Verify ownership until Verified, Next. DNS can take an hour or more.
- Step 2 groups: Web domain (1 CNAME), Email domain, Branded link (2 CNAMEs). Verify record per group; shows Not detected until found; countdown "Verify again in..."; Done for now keeps checking up to 72 hours; track in Settings > Domains.
- Step 3: branded link may show Needs attention; Replace record on Email sending address card; edit one record to new value; Verify updated record.
- Step 4: verification usually a few hours, up to 72; website often Live before email sending address; wait for email Live before sending. DMARC record required: Create a DMARC record banner on Domains page.
- Entri supported provider list (about 48 providers) for automatic setup.
- Instructions menu next to Auto configure to share with whoever manages DNS (copy, email, AI prompt).

## First-post relevance
- Custom domain is optional setup; sending from a custom domain requires waiting for email sending address Live and a DMARC record, up to 72 hours - a potential delay before sending from that domain.

## Insight lines
- Custom domain email sending is not usable until verification (hours up to 72h) and DMARC are complete | onboarding | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/44462073512471-How-to-add-your-custom-domain-DNS-records-manually | med
