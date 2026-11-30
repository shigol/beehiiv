# Releases: 12 months of product.beehiiv.com (2025-12-17 to 2026-11-20)

We read all 35 release posts and wrote one note for each in [notes/](notes/). We also described the 264 images inside them. Confidence is high when the release post says it. It is medium when it is our own count or reading.

## Findings that are not obvious

1. **Our tags explicitly label one of 35 posts FIRST-RUN, but that is not a measure of onboarding investment.** The October 19 roundup includes mobile editing, test-send visibility and AI setup guidance. Earlier releases also cover guided imports, domains, templates and website setup. The classification is the researcher’s, not beehiiv’s. Confidence: high for the release contents; low for any allocation-of-effort inference.

2. **Real posts were sometimes used for tests; impact on the case metric is unknown.** The October roundup reports this behavior. Whether those events entered the case’s explicitly non-test first-post metric, and whether later behavior improved, requires event definitions and data. Confidence: high for the reported behavior, unknown for metric contamination.

3. **The MCP connection went from read-only to publishing in 8 months.** MCP lets people use beehiiv from an AI assistant such as Claude. The first version was read-only, paid and behind a waitlist (2026-03-24). Version 2 was free for everyone (04-30). Write access came on 06-16 and later became paid only. A one-click connector in Claude and ChatGPT came on 09-29, and Grok on 10-15. The onboarding guide came on 10-19, scheduling sends on 11-06 and publishing websites on 11-19. MCP or AI appears in 18 of the 35 releases. _Confidence: high for the dates, medium for the count._

4. **The in-app Agent grew fast.** It launched as Copilot on 07-16 and was renamed beehiiv Agent on 08-20. It got memory and helper agents on 09-29 and file attachments on 11-13. beehiiv claims more than 6 million requests by 09-29 and more than 8 million tool calls by 10-19. _Confidence: high that beehiiv said it, but the numbers are their claims._

5. **The MCP demo can draft a newsletter, but it does not establish that blank-page friction is solved.** The generated sample’s heading says the blank page is mostly solved. That is demo content, not measured activation evidence. Tyler’s May 6 post supports some AI writing use cases; the August interview criticizes replacement of voice. Confidence: high for capability shown, low for beginner outcomes. See [audit](../audit/strategy-audit.md).

6. **The Agent already checks a draft before it is sent.** It reviews the draft and shows "Fix before sending" warnings, for example for placeholder links or leftover [IMAGE] text. We saw this in screenshots. _Confidence: medium._

7. **The November 20 roundup announces an MCP Created badge; the captured June demo already displays it.** The June release’s [preview](../../archive/raw/releases/image-previews/write-access-is-here/03_write-mcp.jpg) shows this label on drafts. The original rollout and data-backfill dates are unknown; November cannot be assumed the first possible instrumentation date. Confidence: high for the visible label, unknown for production availability.

8. **New features keep adding things to do before the first post.** These include an AI website (December 2025), a free digital product to collect emails (March 2026), recommendations that bring in subscribers before any send (July 2026), and Tip Jar (November 2026, which needs a paid plan and a website). Each one is another "first thing" for a new user. _Confidence: high for the features, medium that they compete with the post._

9. **AI can already draft from content a writer has.** It makes digital products from posts (August), and show notes and newsletter drafts from podcast transcripts (October). A brand-new writer has no content to start from, so these features do not help them. _Confidence: high._

10. **Editor changes give dates to investigate, not causal experiments by themselves.** The Visual Editor went into beta on 07-16 and became stable on 08-06, called "the best writing experience on the internet". The mobile editor came on 10-19. Safety checks on the Review page came on 10-19 and 11-13. Compare exposed cohorts and control for acquisition mix, seasonality and simultaneous releases. A simple before/after difference cannot isolate an editor effect. _Confidence: high for dates, unknown for causal effects._

11. **beehiiv's claims about recommendations.** It says 15 million, then nearly 20 million subscriptions came through recommendations. It also says "recommenders 32x more likely to be recommended back", meaning publications that recommend others get recommended back far more often. _Confidence: high that beehiiv said it, but these are their claims._

12. **The April 2026 menu change shows a shift in strategy.** The new menu is "Publish, Audience, Monetize, Grow". It marks the move from a newsletter tool to "the one platform you need to power your entire content business". _Confidence: high._

13. **Tyler writes every release post himself.** He says "I write each one of these updates myself". He tests features on his own newsletter first. For example, Tip Jar earned him $114. _Confidence: high._

## Open questions

How does the case metric count a podcast episode, a digital product, a community post or a website page? Did the first-post rate change after 2026-08-06 (the new editor) or after 2026-10-19 (the mobile editor and the Send test move)?

## Deep files

[TIMELINE.md](TIMELINE.md) lists releases newest first, with tags. Also see [THEMES.md](THEMES.md) and [notes/](notes/). The raw text, image descriptions and previews are in [archive/raw/releases/](../../archive/raw/releases/). The image descriptions are in [DESCRIPTIONS.md](../../archive/raw/releases/images/DESCRIPTIONS.md).

## Bottom line

The release archive shows broad platform expansion, substantial AI work and continued investment in core newsletter editing. Researcher tags cannot measure staff time or prove first-run work was neglected. The October test-send change raises an instrumentation question, and the June demo prevents dating the MCP badge solely to November. Release dates support investigation; causal conclusions require cohort and rollout data.
