# Gmail-specific best practices for email delivery
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/33800492064663-Gmail-specific-best-practices-for-email-delivery
- Section: Newsletter > Email Deliverability
- Updated: 2026-11-19 | Images: 0 (0 read) | Video: no
- One-line summary: Explains how Gmail filters and places newsletter email and lists Gmail-specific sending practices.

## Source claims and verification limits

**Audit (2026-11-30):** this is beehiiv's account of another company's filtering system, not Google documentation or an evaluation study. The numerical accuracy claims, TensorFlow adoption date, LLM/fingerprint mechanics, silent suppression, placement experiments, recovery window and off-hour advantage remain unverified here. Do not present them as established Gmail implementation details or causal diagnoses. Google's [sender requirements](https://support.google.com/a/answer/81126?hl=en) are the primary source for authentication and sending requirements; the [DMARC correction](13650078276375-setting-up-dmarc-for-a-custom-domain-how-to-create-a-record-and-a.md) distinguishes From alignment from Reply-To.
- Holiday-season banner: beehiiv anticipates a seasonal dip and recovery, without cohort evidence or a guarantee.
- Beehiiv attributes to Gmail (not independently verified here): blocking over 10 million spam emails per minute, 99.9% detection accuracy, misclassification below 0.05%; adopted TensorFlow in 2017; also uses LLMs, clustering, message fingerprints, header mismatch checks (From vs Reply-To), link/redirect inspection.
- Tabs (Primary, Promotions, Social, Updates) are all inboxes; newsletters landing in Promotions is described as normal; disguising a newsletter as personal mail can hurt deliverability.
- Placement is per recipient; same send may land in Primary, Promotions or Spam for different readers; reputation is shared.
- Fixes typically take 7-14 days to show at Gmail, dependent on cadence.
- Best practices: authenticate and align SPF, DKIM, DMARC (required for bulk senders as of 2024; From must match authenticated domain); prune Gmail recipients with no open/click in roughly 3-6 months (shorter for daily senders); avoid link shorteners (bit.ly, tinyurl) and redirect chains; monitor Google Postmaster Tools (domain reputation High to Low/Bad is a warning); keep a consistent sending identity (domain, From, Reply-To, sender name); avoid sudden volume spikes; use clear honest subject lines (e.g., avoid 'Quick question'); dead accounts silently suppress delivery.
- Gmail sometimes A/B tests placement; judge trends, not single sends.
- Large lists: split into multiple campaigns to avoid rate limits; avoid sending at top/bottom of hour (e.g., 7:23, 7:42).
- Links to "Declining open rates: A diagnostic guide" (mentions Promotions tab relevance sort change, early 2026 Gmail prefetching shift, Mailbox Visibility data).

## First-post relevance
- Indirect: guidance on consistent sending identity and avoiding irregular sends or sudden spikes after long silence applies to a new publisher's first sends; much of the guide assumes an existing list.
- The source does not establish a universal first-send outcome or a 7–14-day recovery guarantee. Open-rate changes require a measurement and delivery diagnosis before attributing them to reputation.

## Insight lines
- Gmail reputation is built through consistent identity and steady sending; sudden volume after silence can trigger deferrals or Promotions/Spam, relevant to a first send from a new sender | publish | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/33800492064663-Gmail-specific-best-practices-for-email-delivery | low
