# How to use a branded link for your publication
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/29885524124183-How-to-use-a-branded-link-for-your-publication
- Section: Getting Started > Custom Domains
- Updated: 2026-10-23 | Images: 13 (not read, text-only pass) | Video: no
- One-line summary: Steps to set up a branded email tracking link on a custom email domain via Entri or manual DNS.

## Key facts
- Plan note: "paid plans" banner; beehiiv notes the custom domain setup experience is being improved.
- Default email links route through shared domains (bhclick.com, link.mail.beehiiv.com); branded link uses tracking domain on your custom domain, e.g. elink3gd.mail.yourbrand.com. Prefix is system-generated, not customizable.
- Test emails do not show branded links (no click tracking); send a live post to see them.
- Available to anyone with a custom email domain. Two steps: set up/verify via Entri or Manual, then update a record at domain provider.
- Entri: Settings (bottom left) > Domains > under Verified email domain, badge "Branded Link Setup Available" > Continue (agrees to Entri ToS/Privacy) > log in to provider, "Authorize with [provider]" > Done. Then badge "Entri Verification in Progress" > "Action Required" with banner > "Verify with Entri" > Continue > Done; status becomes Live.
- Manual: same Domains path; copy two branded link records (Type, Name, Value) to DNS provider, click Verify; badge "Configuring Email" then "Action Required"; then copy Value of the final CNAME, update only its Value, Verify; badge "Configuring DNS" then Branded Links "Live".
- Screenshots use a Cloudflare domain.

## First-post relevance
- None directly. Optional deliverability/branding step after a custom email domain exists; test sends cannot preview it.

## Insight lines
- Branded links require a prior custom email domain plus two-part DNS verification, and cannot be previewed via test emails | test | experienced | https://beehiivhelp.zendesk.com/hc/en-us/articles/29885524124183 | med
