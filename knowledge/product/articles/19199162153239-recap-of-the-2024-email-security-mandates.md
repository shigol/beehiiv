# Recap of the 2024 email security mandates
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/19199162153239-Recap-of-the-2024-email-security-mandates
- Section: Security & Privacy > Privacy & Policies
- Updated: 2026-10-01 | Images: 1 (not read, text-only pass) | Video: no
- One-line summary: Summarizes Google/Yahoo bulk-sender mandates effective February 2024 (authentication, one-click unsubscribe, spam rate) and what they mean for beehiiv custom-domain users.

## Key facts
- Mandates in effect as of February 2024.
- Three requirements: email authentication, easy one-click unsubscribe (processed within 2 days), spam rate threshold of 0.1%.
- Affects: all beehiiv accounts using a custom domain; high-volume senders (5,000+ messages to Gmail addresses daily).
- Custom domains require DMARC authentication.
- beehiiv automatically injects a list-unsubscribe header into all published posts scheduled via the post editor; not present in test emails.
- Providers like Google and Yahoo decide whether to show the unsubscribe button, based on domain reputation and engagement; may show for some readers only.
- Custom-domain accounts must set up DMARC; non-custom-domain high-volume senders are recommended to adopt a custom domain plus DMARC.

## First-post relevance
- Test emails lack the list-unsubscribe header; only published posts have it (a difference between test and publish).
- Custom domain is optional for small senders; mandates matter at high volume.

## Insight lines
- Test emails differ from published posts (no list-unsubscribe header), a concrete test-vs-publish difference | test | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/19199162153239-Recap-of-the-2024-email-security-mandates | med
