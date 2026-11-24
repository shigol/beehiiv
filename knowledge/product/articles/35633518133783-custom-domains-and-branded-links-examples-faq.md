# Custom domains and branded links examples & FAQ
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/35633518133783-Custom-domains-and-branded-links-examples-FAQ
- Section: Getting Started > Custom Domains
- Updated: 2026-10-23 | Images: 1 (not read, text-only pass) | Video: no
- One-line summary: Examples of web, email, redirect and branded link domains plus FAQ and troubleshooting for custom domain setup.

## Key facts
- Paid plans label. Custom domain is optional; every publication has a built-in beehiiv subdomain.
- Three components: web domain (default yourpublication.beehiiv.com), email domain (default yourpublication@mail.beehiiv.com), branded link domain (default link.mail.beehiiv.com/ls/click?...). Click tracking passes through the link domain.
- Full setup example: web newsletter.yournewsletter.com; redirect yournewsletter.com; email yournewsletter.com (hello@); links link.yournewsletter.com. All four can share a root domain.
- Multiple domains verifiable per account, but only one active custom domain per publication. One domain across publications not recommended; use different subdomains.
- A domain can't point to two websites; use a subdomain if root is used elsewhere.
- Domains removed if SSL certificate renewal fails for more than 7 days (often due to removed DNS records); can be reconfigured.
- Email username and web URL are linked; changing one updates the other and may break existing links.
- "Overwrite" error: existing CNAME/A records; Entri Setup Finish Setup overwrites; Manual Setup requires removing old records.
- DNS propagation up to 72 hours; Cloudflare proxied records block verification (set to DNS Only).
- "Successfully set up 4 domains!" = web, redirect, email, branded link; email and branded link share a subdomain, branded link needs one extra CNAME.
- Branded links not verified: links may not work; option "Disable click tracking for this post" removes click data from Performance tab/Post Analytics; not retroactive.
- 404 on custom domain page: page must be enabled before publishing; 404 redirect can be set.

## First-post relevance
- Optional, DNS-heavy step; incomplete branded link setup can prompt a "disable click tracking" choice at send time.
- Custom domain not required to publish.

## Insight lines
Custom domain/branded link setup is optional but incomplete setup surfaces a send-time decision about click tracking | publish | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/35633518133783-Custom-domains-and-branded-links-examples-FAQ | med
