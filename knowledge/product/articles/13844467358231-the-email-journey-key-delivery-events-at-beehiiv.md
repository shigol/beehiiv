# The email journey: Key delivery events at beehiiv
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/13844467358231-The-email-journey-Key-delivery-events-at-beehiiv
- Section: Newsletter > Email Deliverability
- Updated: 2026-11-19 | Images: 0 (0 read) | Video: no
- One-line summary: Defines the 10 delivery events an email passes through after Send (sent, dropped, processed, deferred, soft/hard bounce, delivered, opened, clicked, unsubscribed, reported spam).

## Key facts
- Banner: holiday season may lower open rates/engagement even with unchanged practices; expected to return to normal after holidays.
- Sent: recorded on Send, total subscribers targeted; each address checked against database for prior permanent issues.
- Dropped: addresses that hard bounced, flagged invalid, or on suppression lists (unsubscribed, previously spam-marked) are not sent to.
- Processed: email prepared for sending after filtering.
- Deferred: temporary delay by mailbox provider; beehiiv retries up to 72 hours, then counted as a block.
- Blocked (soft bounce): temporary issue (mailbox full, deferred message not accepted in 72 hours, mailbox unavailable). Recognized in the app as more than one "block" event.
- Blocked (hard bounce): permanent rejection (invalid address, domain not accepting mail, spam filtering from content or reputation, SPF/DKIM/DMARC failures). Recognized as a "drop" after a "block".
- Delivered: accepted at mailbox provider gateway; does not guarantee inbox (may be spam/bulk or another tab).
- Opened: invisible tracking pixel loaded; Apple Mail Privacy Protection and security apps can inflate opens.
- Clicked: link click; security apps can produce non-human clicks.
- Unsubscribed: via the unsubscribe link in the email.
- Reported Spam: via feedback loop (FBL) from some providers; many providers such as Gmail offer no FBL, so visible complaint rate may undercount.
- Links to related guides: declining open rates diagnostic, click metrics variations.

## First-post relevance
- Post send triggers delivery events; delivered is not the same as inbox placement.
- Sent count reflects all targeted subscribers; new publications with few or no subscribers have little to measure.
- Authentication (SPF, DKIM, DMARC) failures are a named hard-bounce cause.

## Insight lines
- Hard bounces include SPF/DKIM/DMARC authentication failures, a setup concern for custom-domain senders | publish | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/13844467358231-The-email-journey-Key-delivery-events-at-beehiiv | med
