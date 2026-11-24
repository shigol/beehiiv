# Newsletter > Email Deliverability

12 articles. Generated from the article notes; open a note for full facts.

## beehiiv Hex FAQs
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/44959370234519-beehiiv-Hex-FAQs) · [note](../articles/44959370234519-beehiiv-hex-faqs.md) · updated 2026-11-19 · 0 images, images read

beehiiv Hex is beehiiv's own email sending engine (MTA), being rolled out to publications in stages behind the scenes with no user action, setting, opt-in or visible change.

First-post relevance:
- None directly.

## The email journey: Key delivery events at beehiiv
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/13844467358231-The-email-journey-Key-delivery-events-at-beehiiv) · [note](../articles/13844467358231-the-email-journey-key-delivery-events-at-beehiiv.md) · updated 2026-11-19 · 0 images, images read

Defines the 10 delivery events an email passes through after Send (sent, dropped, processed, deferred, soft/hard bounce, delivered, opened, clicked, unsubscribed, reported spam).

First-post relevance:
- Post send triggers delivery events; delivered is not the same as inbox placement.
- Sent count reflects all targeted subscribers; new publications with few or no subscribers have little to measure.
- Authentication (SPF, DKIM, DMARC) failures are a named hard-bounce cause.

## Ways to manage email weight and avoid Gmail clipping
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/4413255394583-Ways-to-manage-email-weight-and-avoid-Gmail-clipping) · [note](../articles/4413255394583-ways-to-manage-email-weight-and-avoid-gmail-clipping.md) · updated 2026-11-19 · 3 images, images read

Explains Gmail's 102 KB HTML clipping limit, the in-editor size warning, clipping impacts, and ways to reduce email weight.

First-post relevance:
- Warning is non-blocking: modal states warnings will not keep you from publishing.
- Pasting content from elsewhere can add extra formatting code; Paste and Match Style is recommended.
- Size warning is a possible unexpected message in the editor for new users at first draft.

## Spam complaints 101: Causes, impacts, and solutions
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/13092270804631-Spam-complaints-101-Causes-impacts-and-solutions) · [note](../articles/13092270804631-spam-complaints-101-causes-impacts-and-solutions.md) · updated 2026-11-19 · 1 images, images read

Explains why subscribers mark email as spam, how FBL and direct abuse desk complaints differ, beehiiv's complaint rate thresholds, ways to reduce complaints, and where spam reports show in the post dashboard.

First-post relevance:
- None directly; spam reports are visible only after a post is published.
- Setting expectations at signup and welcome emails are listed as complaint-reduction practices, affecting early sends.

## My subscribers moved my emails to ‘Primary’ but they're still going to spam. What else can they do?
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/12313963921815-My-subscribers-moved-my-emails-to-Primary-but-they-re-still-going-to-spam-What-else-can-they-do) · [note](../articles/12313963921815-my-subscribers-moved-my-emails-to-primary-but-they-re-still-going.md) · updated 2026-11-19 · 0 images, images read

Lists four actions subscribers can take (safelist, filter, add to contacts, Not Spam) when emails still reach spam, with no guarantee.

First-post relevance:
- None directly. Relevant only after sending: deliverability affects whether a new publisher's first email is seen; creators are told to ask subscribers to take action.

## Gmail-specific best practices for email delivery
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/33800492064663-Gmail-specific-best-practices-for-email-delivery) · [note](../articles/33800492064663-gmail-specific-best-practices-for-email-delivery.md) · updated 2026-11-19 · 0 images, images read

Explains how Gmail filters and places newsletter email and lists Gmail-specific sending practices.

First-post relevance:
- Indirect: guidance on consistent sending identity and avoiding irregular sends or sudden spikes after long silence applies to a new publisher's first sends; much of the guide assumes an existing list.
- Gmail may place a new sender's first email in Promotions or Spam; reputation builds over time (7-14 days).

## Declining open rates: A diagnostic guide
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/38340775067415-Declining-open-rates-A-diagnostic-guide) · [note](../articles/38340775067415-declining-open-rates-a-diagnostic-guide.md) · updated 2026-11-19 · 11 images, images read

Diagnostic guide for falling open rates, splitting sudden single-send drops (Pattern A) from gradual declines (Pattern B), with beehiiv report locations, thresholds and industry context on Gmail, Yahoo, Microsoft and Apple.

First-post relevance:
- None directly; this is a post-send diagnostic for existing senders.
- Indirect: subject line defaults to post title and preview text to post subtitle unless modified (img03), so a first post can be sent with auto-filled values; article advises explicit preview text.
- Seed-list advice implies sending test emails to personal accounts before sending, a pre-publish step; spam placement guidance is relevant to new custom domains (Smart Warming, authentication).
- A/B test toggle sits on the Email step of the post builder, default off.

## Mastering the personalized inbox: The end of universal deliverability
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/35688897802519-Mastering-the-personalized-inbox-The-end-of-universal-deliverability) · [note](../articles/35688897802519-mastering-the-personalized-inbox-the-end-of-universal-deliverabil.md) · updated 2026-11-19 · 0 images, images read

Explains the "Deliverability Triad" (domain/IP reputation, content history and engagement, individual recipient behavior) that determines inbox placement.

First-post relevance:
- None directly; touches on consistency of format/cadence and sending patterns that apply once sending begins.

## Understanding open rate declines
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/13092198407063-Understanding-open-rate-declines) · [note](../articles/13092198407063-understanding-open-rate-declines.md) · updated 2026-11-19 · 0 images, images read

Explains how opens are measured via a tracking pixel, why opens are imprecise, common causes of open-rate decline, and tips to protect engagement.

First-post relevance:
- None directly; applies after first sends. Notes that a new domain/IP needs gradual warming ("smart warming").

## Understanding Verified Clicks for accurate email engagement metrics
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/28404633659159-Understanding-Verified-Clicks-for-accurate-email-engagement-metrics) · [note](../articles/28404633659159-understanding-verified-clicks-for-accurate-email-engagement-metri.md) · updated 2026-11-19 · 3 images, images read

Verified Clicks filters bot and security-scanner clicks using dozens of signals and is shown beside raw click metrics on post and subscriber dashboards.

First-post relevance:
- Post-publish analytics only; applies after a first post is sent, not needed to publish.
- A published post's analytics are the first place a new user sees engagement numbers.

## Apple Mail’s new tabs: What email senders need to know
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/28210694068759-Apple-Mail-s-new-tabs-What-email-senders-need-to-know) · [note](../articles/28210694068759-apple-mail-s-new-tabs-what-email-senders-need-to-know.md) · updated 2026-11-19 · 0 images, images read

Apple Mail on iOS now auto-sorts mail into tabs; beehiiv says newsletters landing in Updates/Promotions are still in the inbox and no immediate action is required.

First-post relevance:
- None directly; relevant only to post-publish engagement metrics.

## Reasons why emails may look different for some subscribers
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/13092274099735-Reasons-why-emails-may-look-different-for-some-subscribers) · [note](../articles/13092274099735-reasons-why-emails-may-look-different-for-some-subscribers.md) · updated 2026-11-19 · 1 images, images read

Explains why emails render differently across clients (image blocking, dark mode, fonts, clipping) and recommends sending test emails before publishing.

First-post relevance:
- Test email is recommended before publishing; adds a step/decision for a first post.
- Pre-publish checks exist: errors block publishing, warnings (e.g. size) do not.
- Many style choices (fonts, dark mode, alt text) with client-dependent results may create uncertainty for a new user.
- Alt text prompted at image upload.
