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

## Coverage (N of M)
- Competitors: 14 of 16 planned items. Missing: Kit signup fields and Kit's Getting-started collection (help.kit.com and kit.com/signup return 403).
- Raw extracts: 39 competitor pages. Five are model summaries, not verbatim, because direct fetch returned 403 (substack-import-posts, kit-first-newsletter, kit-broadcasts, kit-pricing, kit-ai). Their headers say so.
- Sentiment: 12 of the 20 to 30 targeted sources read, with 28 candidates listed. Two Product Hunt threads are marked UNVERIFIED, since they are summaries with no verbatim quotes.
- **Reddit: 0.** Reddit returns a block page and 403 from the cloud, so it needs a browser on Eugene's Mac.
- **Other blocked sources:** Product Hunt, G2, Trustpilot, TrustRadius and support.substack.com return 403 to direct fetch.
- **Not observed:** first-hand signup and onboarding screens for any platform, and competitors' welcome emails.

## Open questions
- What do never-published users say? Public reviews come from active customers, so this needs Reddit, exit surveys or interviews.
- How do Substack's and Kit's mobile apps handle a first post? Not verified.
- What do competitors send by email in the first 14 days? This needs real signups.
- Does Substack's weekly publishing-goal reminder exist as a product feature? So far it is seen only in a reader comment.
