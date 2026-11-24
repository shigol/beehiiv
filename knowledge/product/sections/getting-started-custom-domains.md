# Getting Started > Custom Domains

12 articles. Generated from the article notes; open a note for full facts.

## How to add your custom domain DNS records manually
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/44462073512471-How-to-add-your-custom-domain-DNS-records-manually) · [note](../articles/44462073512471-how-to-add-your-custom-domain-dns-records-manually.md) · updated 2026-10-23 · 3 images, text only

Step-by-step manual DNS record setup and verification for a beehiiv custom domain.

First-post relevance:
- Custom domain is optional setup; sending from a custom domain requires waiting for email sending address Live and a DMARC record, up to 72 hours - a potential delay before sending from that domain.

## How to set up a custom domain automatically
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/44453212205207-How-to-set-up-a-custom-domain-automatically) · [note](../articles/44453212205207-how-to-set-up-a-custom-domain-automatically.md) · updated 2026-10-23 · 0 images, text only

Automatic custom domain setup via Entri by signing in to your DNS provider and approving records.

First-post relevance:
- Optional custom domain setup; email Live and DMARC required before sending from it; multi-hour wait.

## Understanding domains in beehiiv
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/12999491162391-Understanding-domains-in-beehiiv) · [note](../articles/12999491162391-understanding-domains-in-beehiiv.md) · updated 2026-10-23 · 1 images, text only

Explains URL parts, the built-in beehiiv subdomain, and the optional single custom domain per publication with its four uses and Smart Warming.

First-post relevance:
- Custom domain is explicitly optional; default subdomain works immediately.
- Custom domain implies a warming period of 4-8 weeks with gradually increased send volume (relevant to sending to large lists).
- Jargon (subdomain, TLD, web vs email domain) adds concepts for non-technical new users.

## How to use a custom domain for your publication
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/14492990172823-How-to-use-a-custom-domain-for-your-publication) · [note](../articles/14492990172823-how-to-use-a-custom-domain-for-your-publication.md) · updated 2026-10-23 · 6 images, text only

Overview and starting steps for connecting a custom domain (web, redirect, email, branded link), with DNS setup options and post-setup requirements.

First-post relevance:
- Custom domain is optional and paid-gated; a beehiiv subdomain works from day one, so it need not block a first post.
- Setup involves DNS, up to 72 hours verification, and required DMARC: a heavy side-task if a new user starts it.
- Sending from custom domain should wait until all records show Live.

## How to use a branded link for your publication
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/29885524124183-How-to-use-a-branded-link-for-your-publication) · [note](../articles/29885524124183-how-to-use-a-branded-link-for-your-publication.md) · updated 2026-10-23 · 13 images, text only

Steps to set up a branded email tracking link on a custom email domain via Entri or manual DNS.

First-post relevance:
- None directly. Optional deliverability/branding step after a custom email domain exists; test sends cannot preview it.

## Setting up DMARC for a custom domain: How to create a record and authenticate
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/13650078276375-Setting-up-DMARC-for-a-custom-domain-How-to-create-a-record-and-authenticate) · [note](../articles/13650078276375-setting-up-dmarc-for-a-custom-domain-how-to-create-a-record-and-a.md) · updated 2026-10-23 · 0 images, text only

How to create and publish a DMARC TXT record (with a wizard) for a custom sending domain, with policy guidance and FAQs.

First-post relevance:
- Custom domain sending adds DNS steps, a required DMARC record and 24-72 hour waits before reliable sending; not required if using beehiiv subdomain.
- DKIM verification requires sending actual emails first.
- Many DNS-specific terms (TXT, pct, rua, alignment) are exposed to the user.

## How to update the email username for a custom domain
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/35625000354583-How-to-update-the-email-username-for-a-custom-domain) · [note](../articles/35625000354583-how-to-update-the-email-username-for-a-custom-domain.md) · updated 2026-10-23 · 2 images, text only

Paid-plan publications with a verified custom domain can change the sending address username (the part before @) in Settings > Domains.

First-post relevance:
- None directly; sender identity is a pre-send setup item only for custom-domain users on paid plans.

## How to view and save your custom domain DNS records
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/35628786038679-How-to-view-and-save-your-custom-domain-DNS-records) · [note](../articles/35628786038679-how-to-view-and-save-your-custom-domain-dns-records.md) · updated 2026-10-23 · 2 images, text only

Shows how to view and copy DNS records for a configured custom domain from publication settings.

First-post relevance:
- None directly.

## Custom domains and branded links examples & FAQ
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/35633518133783-Custom-domains-and-branded-links-examples-FAQ) · [note](../articles/35633518133783-custom-domains-and-branded-links-examples-faq.md) · updated 2026-10-23 · 1 images, text only

Examples of web, email, redirect and branded link domains plus FAQ and troubleshooting for custom domain setup.

First-post relevance:
- Optional, DNS-heavy step; incomplete branded link setup can prompt a "disable click tracking" choice at send time.
- Custom domain not required to publish.

## How to remove a custom domain
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/28253481111703-How-to-remove-a-custom-domain) · [note](../articles/28253481111703-how-to-remove-a-custom-domain.md) · updated 2026-10-23 · 3 images, text only

Steps and consequences for permanently disconnecting a custom domain, plus troubleshooting a grayed-out button.

First-post relevance:
- None directly. Custom domain setup is optional; subdomain is the default.

## Smart Warming and how it applies to you
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/14976017431319-Smart-Warming-and-how-it-applies-to-you) · [note](../articles/14976017431319-smart-warming-and-how-it-applies-to-you.md) · updated 2026-10-23 · 1 images, text only

Smart Warming is an automatic, default-on process that gradually shifts sending from the beehiiv shared domain to a custom domain, typically taking 6-8 weeks.

First-post relevance:
- Only relevant for custom-domain senders above 100/200 subscribers; not a gate for a first post.
- Sending to a full list consistently is advised for completing warming.

## When a dedicated IP address is needed for beehiiv
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/13092212986647-When-a-dedicated-IP-address-is-needed-for-beehiiv) · [note](../articles/13092212986647-when-a-dedicated-ip-address-is-needed-for-beehiiv.md) · updated 2026-10-23 · 0 images, text only

Dedicated IPs are offered to Enterprise custom-domain senders and are required above 700K emails/day per publication.

First-post relevance:
- None directly.
