# Recap of the 2024 email security mandates
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/19199162153239-Recap-of-the-2024-email-security-mandates
- Section: Security & Privacy > Privacy & Policies
- Updated: 2026-10-01 | Images: 1 (not read, text-only pass) | Video: no
- One-line summary: Summarizes Google/Yahoo bulk-sender mandates effective February 2024 (authentication, one-click unsubscribe, spam rate) and what they mean for beehiiv custom-domain users.

## Key facts
- Mandates in effect as of February 2024.
- Authentication, one-click unsubscribe and spam-rate requirements apply, with different rules for bulk senders. Correction (2026-11-30): Google requires Postmaster spam rates below 0.3% and recommends staying below 0.1%; the source incorrectly calls 0.1% the enforced threshold. [Google sender guidelines](https://support.google.com/mail/answer/81126?hl=en).
- Separate scopes: beehiiv requires DMARC for every custom sending domain; Gmail applies baseline rules to all senders and additional bulk rules around 5,000 daily messages to personal Gmail accounts. A beehiiv product rule is not the same as Google requiring every sender to buy a custom domain.
- Custom domains require DMARC authentication.
- beehiiv automatically injects a list-unsubscribe header into all published posts scheduled via the post editor; not present in test emails.
- Providers like Google and Yahoo decide whether to show the unsubscribe button, based on domain reputation and engagement; may show for some readers only.
- Custom-domain accounts must set up DMARC; non-custom-domain high-volume senders are recommended to adopt a custom domain plus DMARC.

## First-post relevance
- Test emails lack the list-unsubscribe header; only published posts have it (a difference between test and publish).
- Custom domain is optional for small senders; mandates matter at high volume.

## Insight lines
- Test emails differ from published posts (no list-unsubscribe header), a concrete test-vs-publish difference | test | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/19199162153239-Recap-of-the-2024-email-security-mandates | med
