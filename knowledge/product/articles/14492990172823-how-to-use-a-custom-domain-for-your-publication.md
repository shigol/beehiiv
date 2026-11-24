# How to use a custom domain for your publication
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/14492990172823-How-to-use-a-custom-domain-for-your-publication
- Section: Getting Started > Custom Domains
- Updated: 2026-10-23 | Images: 6 (not read, text-only pass) | Video: no
- One-line summary: Overview and starting steps for connecting a custom domain (web, redirect, email, branded link), with DNS setup options and post-setup requirements.

## Key facts
- Paid plans. Every publication has a built-in beehiiv subdomain from day one; custom domain is optional.
- One custom domain can do up to 4 jobs: web domain, website redirect, email domain, branded link.
- Recommendations: use a subdomain where possible; send email from a subdomain; moving an existing site connects replaces current site and old URLs need redirects; migrating from another platform keep same email domain (still goes through Smart Warming).
- Cloudflare: set Proxy status to DNS only; proxied records cannot be detected.
- Start: Settings (bottom left) > Domains > Set up custom domain. Choose Host my website, Send my newsletters, or Set up both (recommended for most).
- Website: enter Web domain or subdomain; optional Website redirect toggle (leave off if root domain serves another site). Email: Email domain or subdomain plus Sending address (part before the @). Sender name is set elsewhere (Settings > Email > Email sending details).
- DNS: Option 1 "Automatically set it up for me" (Entri; skips domain ownership step; ~55 supported providers listed, e.g. Cloudflare, GoDaddy, Namecheap, Squarespace, Wix). Option 2 "I'll add the records myself" (verification record first; walkthroughs for Cloudflare, GoDaddy, Namecheap). beehiiv never asks to change nameservers.
- Verification usually a few hours, up to 72 hours. Website often goes Live before email and branded link; wait until all show Live before sending.
- Branded link may show "Needs attention" mid-setup (expected; replace value of one record).
- DMARC record required for every publication sending from a custom domain (banner "Create a DMARC record" on Domains page).
- Once web domain is live, beehiiv subdomain redirects to it with full path kept. Site must be published for /subscribe, /upgrade pages to display.

## First-post relevance
- Custom domain is optional and paid-gated; a beehiiv subdomain works from day one, so it need not block a first post.
- Setup involves DNS, up to 72 hours verification, and required DMARC: a heavy side-task if a new user starts it.
- Sending from custom domain should wait until all records show Live.

## Insight lines
- Custom domain setup (DNS, DMARC, up to 72h verification) is a heavy optional detour that can delay sending if started before first post | publish | business | https://beehiivhelp.zendesk.com/hc/en-us/articles/14492990172823-How-to-use-a-custom-domain-for-your-publication | med
- Migrating users are told to keep their existing email domain and website domain, adding DNS tasks to the migration path | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/14492990172823-How-to-use-a-custom-domain-for-your-publication | med
