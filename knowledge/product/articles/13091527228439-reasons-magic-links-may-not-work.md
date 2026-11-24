# Reasons magic links may not work
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/13091527228439-Reasons-magic-links-may-not-work
- Section: Newsletter > Email List Management
- Updated: 2026-09-22 | Images: 2 (not read, text-only pass) | Video: no
- One-line summary: Magic links fail in test emails without a simulated subscriber, on web pages, or when the wrong email platform was selected.

## Key facts
- Three failure scenarios: test email, online use, wrong platform.
- Test email: use the Simulated Subscriber option in the Send test email module under Preview; magic links use the {{email}} merge tag, which a test email lacks unless simulated.
- Also fails if the clicker is already subscribed, or the link was copied/pasted incorrectly (compare with Magic Links section in account).
- Magic links do not work on websites/browsers; designed only within emails to pull reader's email address.
- Each email platform has a unique tag and URL structure; a link made for one platform won't work on another.

## First-post relevance
- Test email behavior: Send test email under Preview needs Simulated Subscriber to test merge-tag features; relevant to the test step before publishing.

## Insight lines
- Magic links appear broken in test emails unless Simulated Subscriber is chosen | test | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/13091527228439 | med
