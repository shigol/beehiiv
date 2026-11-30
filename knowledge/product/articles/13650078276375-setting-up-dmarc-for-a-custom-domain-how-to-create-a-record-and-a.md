# Setting up DMARC for a custom domain: How to create a record and authenticate
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/13650078276375-Setting-up-DMARC-for-a-custom-domain-How-to-create-a-record-and-authenticate
- Section: Getting Started > Custom Domains
- Updated: 2026-10-23 | Images: 0 (not read, text-only pass) | Video: no
- One-line summary: How to create and publish a DMARC TXT record (with a wizard) for a custom sending domain, with policy guidance and FAQs.

## Key facts
- Plan gating: paid plans.
- During custom domain setup beehiiv handles SPF and DKIM via three CNAME records (one SPF, two DKIM) the user adds to DNS; after verification beehiiv manages them.
- DMARC required for custom domains since February 2024; beehiiv-provided subdomains get SPF/DKIM/DMARC automatically and are rejected by the wizard.
- Needs DNS access (GoDaddy, Namecheap, Cloudflare examples). A DMARC wizard generates the record; steps: create TXT record, Host _dmarc, value like v=DMARC1; p=none; rua=mailto:...; save.
- Reporting address is publicly visible in DNS; dedicated address recommended.
- Propagation 24-72 hours (record publishes immediately; full propagation seconds to 72 hours).
- Source recommends starting with monitoring, then enforcement. Its percentage-based rollout instructions are legacy guidance; see the standards correction below.
- DKIM can show Not Found until emails are sent from the domain.
- Choose Relaxed alignment. One DMARC record at root covers subdomains; sp= tag for different subdomain policy.
- The source recommends matching sender/reply-to domains, but its claim that this is required for DMARC alignment is technically incorrect; see below.
- Free DMARC report analyzer tool; external help suggested (Dmarcian, Agari).

## First-post relevance
- Custom domain sending adds DNS steps, a required DMARC record and DNS propagation that can take up to 72 hours, not a mandatory fixed wait; not required if using beehiiv subdomain.
- The source discusses traffic-based DKIM observations; DNS selector lookup and validating an actual message signature are distinct checks.
- Many DNS-specific terms (TXT, pct, rua, alignment) are exposed to the user.

## Insight lines
- Choosing a custom domain adds DNS records, mandatory DMARC and up to 72h propagation before sending is verified | publish | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/13650078276375-Setting-up-DMARC-for-a-custom-domain-How-to-create-a-record-and-authenticate | high
- Beehiiv subdomain users skip all email authentication work | onboarding | no-exp | https://beehiivhelp.zendesk.com/hc/en-us/articles/13650078276375-Setting-up-DMARC-for-a-custom-domain-How-to-create-a-record-and-authenticate | high

## Independent standards correction — November 30, 2026

[RFC 9989](https://www.rfc-editor.org/rfc/rfc9989.html#section-4.4), published May 2026, aligns the RFC5322.From domain with authenticated SPF MAIL FROM or DKIM signing domains. Reply-To equality is not that test. Its Appendix A.6 removes the legacy pct tag; do not treat pct=50 as guaranteed half enforcement. Receiver adoption and beehiiv wizard behavior remain untested.
