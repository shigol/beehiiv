# Market: summary (competitors and public sentiment)

Stream S4, compiled 2026-11-24. Facts with sources live in `competitors/` and `sentiment/`; raw page text in each `raw/` folder (fetched verbatim with `tools/fetch_raw.py` unless a file header says otherwise). Interpretations are in `case/insights-inbox/S4.md`. Nothing here is a recommendation.

## What matters most
- **beehiiv sells on money and control, not on time to first post.** All four of its comparison pages open "the dynamic and modern alternative to X, focused on newsletter growth and monetization", lead with fees (0% vs Substack's 10%), features and migration time. The only first-post promise is "send your first newsletter within minutes". Source: `competitors/beehiiv-comparisons.md`, https://www.beehiiv.com/comparisons/substack
- **beehiiv concedes discovery to Substack.** Its own page says "Substack works if you have not started monetizing and want its built-in network to send you readers." Reviewers say the same: organic growth is weaker than Substack Notes and growth tools feel payment-gated. Sources: https://www.beehiiv.com/comparisons/substack, `sentiment/THEMES.md`
- **Free tiers differ a lot.** beehiiv free to 2,500 subscribers; Substack free (fee only on paid); Kit free to 10,000; Ghost has no free plan ($18/mo Starter); Mailchimp free to 250 contacts. Source: `competitors/COMPARISON.md`
- **beehiiv has the most steps to a first send.** Five tabs (Compose, Audience, Email, Web, Review) against Substack's draft then Publish page, Ghost's editor then Publish, and Mailchimp's single 5-item checklist. Source: `competitors/COMPARISON.md`, https://www.beehiiv.com/support/article/26311866535575
- **Switching dominates public talk.** Most public posts are about moving from Substack (or Kit) to beehiiv, and the reasons are fees, customization and design. Few posts come from brand-new writers. Source: `sentiment/THEMES.md`
- **The editor is the most praised step.** "Writing on Beehiiv is a beautiful experience." Complaints are a busy UI and no live preview while composing. Source: `sentiment/threads.md` (T1, T7, T8)

## What matters for first-post activation
- No competitor publicly says why new users don't publish. That is an absence across all five platforms. Source: `competitors/COMPARISON.md`
- Substack's setup asks for only name, publication name, URL and a one-line description before the editor, but its 6-step checklist puts connecting Stripe before the launch post, while its copy advises posting free first. Source: `competitors/substack.md`
- Mailchimp shows an in-flow checklist with checkmarks per required field (To, From, Subject, Send time, Content). Source: https://mailchimp.com/help/create-a-regular-email-campaign/
- beehiiv's free plan allows 4 test emails, to yourself only; paid gets unlimited, up to 10 recipients. Source: https://www.beehiiv.com/support/article/4413249011607
- beehiiv's first-post article (updated Oct 28, 2026) says new workspaces default to the Visual Editor from Aug 3, 2026. Source: https://www.beehiiv.com/support/article/26311866535575
- The one first-hand onboarding teardown found says the checklist steps (customize website, get first subscriber) feel premature to a brand-new writer: "Who's going to subscribe to an empty newsletter?" It also says the signup self-segmentation screen "puzzled me". Source: https://alexdebecker.substack.com/p/product-teardown-beehiiv
- Migrators who got human help (a call or an engineer) report publishing within the hour. Source: `sentiment/threads.md` (T3, T4)
- Substack and Ghost both ship importers for beehiiv content, so switching costs run both ways. Source: `competitors/substack.md`, `competitors/ghost.md`

### Trustpilot and Kit, read in the browser (added 2026-11-24)
- Trustpilot: 418 reviews, 3.9 stars (65% 5-star, 24% 1-star). Beginners often praise how easy it is to start ("Brand new to all of it--beehiiv has made the learning curve enjoyable"). Source: `sentiment/trustpilot.md`, https://www.trustpilot.com/review/www.beehiiv.com
- **Account locks before or right after the first send are a recurring 1-star theme.** New accounts are restricted and asked for ID, LinkedIn or X profiles, or a business explanation, sometimes with "zero subscribers imported, zero emails sent", and one review says "they lock account after publishing first post". Source: https://www.trustpilot.com/review/www.beehiiv.com?stars=1
- **Mobile writing.** "Beehiiv's mobile (iPad and phone) capabilities are so poor..." beehiiv replied that "our editor does currently prioritize a desktop experience." Source: https://www.trustpilot.com/review/www.beehiiv.com?stars=1
- **Free and trial users report no support channel and hit paywalls** after building templates or a website ("cannot publish them without upgrading to Pro ... I decided to forego launching my newsletter"). Source: https://www.trustpilot.com/review/www.beehiiv.com?stars=2
- **List upload friction at the start.** Users report CSV upload errors and having to upload a few contacts at a time. Source: `sentiment/trustpilot.md`
- **Kit makes a mailing address and a verified From address a hard gate before the first send.** Source: `competitors/kit.md` (Browser gap-fill section)

## Coverage (N of M)
- Competitors: 15 of 16 planned items. Kit Getting started was read in the browser. Kit signup fields are still missing because of a bot check.
- Raw extracts: 39 competitor pages. Five are model summaries, not verbatim, because direct fetch returned 403 (substack-import-posts, kit-first-newsletter, kit-broadcasts, kit-pricing, kit-ai). Their headers say so.
- Sentiment: 14 sources (the 12 threads and blogs, plus Trustpilot and Capterra), against a target of 20 to 30. Trustpilot was read across 8 of 10 targeted pages (about 110 reviews read, about 60 quoted), and Capterra in full (16 reviews). Trustpilot's 5-star pages are under-sampled. Two Product Hunt threads are marked UNVERIFIED, since they are summaries with no verbatim quotes.
- **Reddit: 0.** Reddit is blocked both from the cloud (403) and in the built-in browser on Eugene's Mac (the browser refuses reddit.com).
- **Other blocked sources:** Product Hunt and G2 run a bot check, even in the Mac browser. Kit's signup page (app.kit.com) does the same. support.substack.com and TrustRadius return 403 to direct fetch.
- **Not observed:** first-hand signup and onboarding screens for any platform, and competitors' welcome emails.

## Open questions
- What do never-published users say? Public reviews come from active customers, so this needs Reddit, exit surveys or interviews.
- How do Substack's and Kit's mobile apps handle a first post? Not verified.
- What do competitors send by email in the first 14 days? This needs real signups.
- Does Substack's weekly publishing-goal reminder exist as a product feature? So far it is seen only in a reader comment.
