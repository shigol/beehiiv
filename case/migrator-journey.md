# The migrator journey

Written 2 December 2026, after Eugene chose migrators as the focus. A migrator is someone who already runs a newsletter or a podcast on another platform (Mailchimp, Kit, Substack, Buzzsprout and others) and moves it to beehiiv. Newsletter and podcast movers are one segment, and the case's migrator numbers cover both (Eugene's assumption, 4 December; see [decisions](decisions.md)). The question: what are the steps, where does it hurt, how do they feel at each step, and does the case data agree?

How to read it:

- **Steps and rules** come from beehiiv's own help center and pages, each linked. Confidence: high for what the pages say, as of the dates shown.
- **Feelings** are our hypotheses, built from public stories by people who moved (blog posts, Reddit, Trustpilot). Nobody was interviewed. Confidence: low to medium.
- **The case numbers** are from the [case PDF](Growth_PM_Case_study.pdf), table 1 and page 3. The case calls them "directionally representative".
- This is the self-serve migrator in the case: a median list of 4,800 at first send. Big names like Lenny's Newsletter go through beehiiv's enterprise team instead. That example is in [what it would take Lenny to move](lenny-on-beehiiv.md).

The older, deeper map of a Substack creator with paid readers, a podcast and sponsors is in [the Substack migration journey](../knowledge/segments/SUBSTACK-MIGRATION-JOURNEY.md). This page is narrower: the path to the first post on beehiiv.

## The migrator's funnel in the case

| Step | Migrators | Share of the step before | Lost at this step |
|---|---:|---:|---:|
| Signed up | 1,500 | | |
| Finished onboarding | 1,200 | 80% | 300 |
| Started a post | 1,050 | 88% | 150 |
| Sent a test | 900 | 86% | 150 |
| Published a real post | 690 | 77% of test senders | 360 started a post and never published |
| Paid within 90 days | 250 | 17% of signups | |

A caution from our [case audit](../knowledge/audit/case-audit.md): the case gives totals, not an ordered funnel. 250 publishers across all segments never sent a test, so "77% of test senders" is a ratio of two totals, not a step rate. The median list of 4,800 describes migrators who sent, not all migrator signups.

Other case facts about them: median 3 days to the first post (the fastest group), median 4,800 subscribers at first send, and $118 a month per paying account.

What it says: migrators lose people in two places. 300 a week never finish onboarding, before any writing. Then 360 a week start a post and never publish it. Writing is not their problem: they start posts more often and faster than anyone. Why it matters: the pain sits before writing (setup) and at the send itself, not in the editor.

## What beehiiv promises

beehiiv's [migrate page](https://www.beehiiv.com/migrate) (read 27 November 2026, [our copy](../archive/raw/segments/pages/llms-full-2026-11-27.txt)) answers four fears in its questions section: "Will I lose subscribers?", "Will I lose SEO?", "What happens to my paid subscribers?" and "Can I keep my domain?". Its promises:

- Subscribers: "Import it into beehiiv, map your fields, and your audience is live."
- Paid subscribers: "Transfer via Stripe. Billing continues uninterrupted."
- Domain: "Connect via Entri. No manual DNS changes required."
- Help: "All plans include documentation, tutorials, and email support." The help center says otherwise: human tickets are for paid plans and the trial only, and a Free user after the trial gets the AI agent alone ([support channels](../knowledge/product/articles/18621437457303-ways-to-contact-beehiiv-support.md), [plan table](../archive/raw/revenue/pricing-compare-table.md): "Customer support: beehiiv Agent / Standard / Priority"). A paid [Experts Directory](https://www.beehiiv.com/experts) is offered for people who want it done for them.

Enterprise customers get a different journey: a migration team, a 4 to 8 week plan, staged imports and hands-on warming of the sending domain (same source).

So beehiiv itself names the pains as fear of loss: losing readers, search traffic, paid readers and the domain. Why it matters: the self-serve product does not always keep these promises during the trial, as the steps below show. Confidence: high for what the page says.

## The journey, step by step

Rewritten 2 December 2026 to cover the whole business a migrator moves, not just posts and readers. Reordered the same evening after Eugene asked to check the order: everything that can be prepared runs first, and the switch-over (now steps 5 to 9) runs last, together, once everything else is ready. Old posts move inside the switch-over, so the last old issue is imported too. Steps 3, 6, 7, 8 and 9 apply in full only to those with paid readers, a podcast, their own web address or a list over 2,500. The path shown is Substack's. Kit has no post importer, and Ghost has no bulk billing pause. "Felt" is our hypothesis from public stories, not interviews. Complexity is our judgement of work and risk for one person with no team. Sources for each step are in the next section, the linked help articles and [Substack's help notes](../archive/raw/substack/help-pause-billing-and-domain-2026-12-02.md).

The steps fall into five groups: decide (step 0), get set up (1 and 2: sign up, the look), build the infrastructure (3 and 4: paid tiers and sign-up forms, which work in the background before anything moves), switch over (5 to 9), and the first send and after (10 and 11). Domain warming is not a step: beehiiv runs it on its own for 6 to 8 weeks after step 9, and no email is held back. For beehiiv ads the writer needs a paid plan, an ID check and a separate payout account, and is paid on the 20th of the next month.

**Change on 3 December 2026.** Eugene removed "Send the last old issue" as a step. It was a moment, not work. The point still holds: export posts and readers only after the last old issue, or anything posted or anyone who joins later is missed. The steps after it moved up by one, so the journey now has 14 steps, 0 to 13. Later the same day he also removed "Bring sponsors": adding a sold ad is part of writing a post, and the Ad Network's one-time setup (paid plan, ID check, payout account) belongs with paying. The journey now has 13 steps, 0 to 12.

**Second change on 3 December 2026: paying is a marker, not a step.** Eugene asked whether "Pay for a plan" really came third. It did not: nothing forces payment there. Each kind of migrator pays at their first trial wall, so the board now marks those points in the trial row instead of showing a step. A writer with paying readers pays at step 3 (paid tiers can't be made on the trial). A writer with more than 2,500 readers pays at step 6 (the whole import is held). A writer with their own web address pays at step 9 (no custom domain on the trial). A small free newsletter on a platform address may never pay. The trial itself is the Free plan plus some Pro features, with no paid subscriptions, no custom domain, no site redirects and no test sends to anyone else. The pain of paying is being asked "before I've even seen it work". The journey now has 12 steps, 0 to 11. All tables below use these numbers (renumbered on 5 December 2026).

| # | Stage | What they have to do | Likely felt | Complexity | Blocks the first post? |
|---|---|---|---|---|---|
| 0 | Decide to leave | Compare prices and features. Usually pushed by a price rise (Mailchimp) or a fee (Substack's 10%). beehiiv's comparison pages promise a Substack move in "less than an hour" and a first send "the same day" | Fed up with the old tool, hopeful | Low | |
| 1 | Sign up and onboarding | Phone code, then confirm the account email: "no emails are sent until verification is complete". Say "I have one" and pick a list size. Some are asked for identity details before large imports. The trial is one seat, the owner only, so an assistant or co-editor cannot help yet | "Why are you checking me before I've done anything?" | Low, unless asked for ID | Sometimes. 300 of 1,500 a week do not finish onboarding |
| 2 | Set up the publication | Name, logo, default template before importing posts, and the website. There is no way to paste the old address and copy its look: the importer brings words and images, not styling, and the website builder's "Generate with AI" makes colors and fonts from a typed description, not from a URL (searched beehiiv's help center and product updates to 20 November 2026, on 2 December). Replace the website template's placeholder text, which "goes live if not edited" | "So many decisions before I start" | Medium | |
| 3 | Set up paid tiers | Connect Stripe and create tiers that match the old prices. Nothing is in beehiiv yet, so the tiers sit empty: they exist so that later steps have somewhere to land. Paid posts imported in step 6 need a tier, or paywalled content is "fully visible to non-paid subscribers". Paying readers copied in step 8 are mapped onto these tiers. Choosing what else is for payers only, such as a podcast episode or a web page, happens on that item after it arrives. Lite allows 1 tier | "How do I rebuild my prices?" | Medium | Only for paid newsletters |
| 4 | Rebuild sign-up forms and emails | Build new signup forms, website pixels, integrations, welcome emails and automations. API keys need a Stripe identity check. Lite caps 10 automations and 3 webhooks. The WordPress plugin needs Pro. Old forms keep feeding the old tool until replaced. New forms can go live straight away: anyone they catch lands in beehiiv, where the list is heading anyway | Overwhelmed by small tasks | Medium | No |
| 5 | Bring old posts | Paste the old address into the importer. On Substack with paid posts, upload Substack's export file instead. Posts go to the website only. Paywall positions, comments, audio and video do not come. Only Substack, WordPress, Ghost and Mailchimp have an importer. Kit, MailerLite, ActiveCampaign, Klaviyo, HubSpot and Campaign Monitor posts are copied by hand | "Is this still my publication?" | Medium, high for a big media archive or an unsupported platform | No |
| 6 | Bring readers | Download the reader list as a CSV from the old tool, upload it, map fields, confirm consent. The importer quietly drops inactive and duplicate addresses, and "Overwrite" is on by default. Imported readers get no welcome email unless a box is ticked. Still on the trial, a list over 2,500 is held whole until they pay. Importing before the domain switch in step 10 also keeps warming short: imports of 200 or more that grow the list by over 50% after the domain is connected extend it ([Smart Warming](../knowledge/product/articles/14976017431319-smart-warming-and-how-it-applies-to-you.md)) | "Where are my readers?" | Medium in work, high in stakes on the trial | **Yes** |
| 7 | Bring paying readers | A Stripe move of about 30 steps into a new Stripe account made through beehiiv. The data copy "may take up to 72 hours". Map each price to a tier. Then pause the old billing straight away, or readers are charged twice once their renewal comes. On Substack, paused readers keep access to paywalled posts, but iPhone-app subscriptions cannot be paused and keep billing. Comped and gifted readers are not in Stripe and get free access in beehiiv by hand. Kit Stripe Express readers must subscribe again | "Will I charge someone twice, or lose them?" | **Very high** | **Yes, for paid newsletters** |
| 8 | Bring the podcast | After the last episode on the old host, import the feed, wait until it completes, then set the redirect at the old host. beehiiv: "Do not redirect until all episodes imported." Apps update "within a few days". Paid listeners on a private feed get a new private feed address from beehiiv by automated email and must add it to their app ([premium podcast](../knowledge/product/articles/42678894045079-creating-a-gated-premium-podcast-on-beehiiv.md)). Rebuild ad campaigns and tracking prefixes. Download history is lost. Free stops new episodes past 5,000 downloads a month | "Will listeners get the next episode?" | High | **Yes, for the first new episode** |
| 9 | Switch the web address | Writers with their own domain point it at beehiiv: records for the website, and records for sending email, including a required DMARC record. "Up to 72 hours" to verify, then 6 to 8 weeks of warming. Substack uses the same "/p/" post addresses as beehiiv, so its old links keep working. Every other platform needs 301 redirects (permanent forwards), built in the same session, or loses old links and search rankings: 10 on Lite, unlimited on Pro. Then verify Google Search Console again. Writers on a platform address, such as name.substack.com, skip this step | "Will readers recognise me? Will I lose my Google traffic?" | High without technical help | **Yes, for established creators.** Eugene (2 December): an established creator will not send to their audience from a different domain. Our judgement, not measured |
| 10 | Write and send the first post | Usually "we've moved". beehiiv suggests leaving inactive readers out for the first 2 to 4 weeks. The audience must have active readers. If not, a scheduled email post quietly goes back to draft. A new sender right after a bulk import is when reviews can pause sending. Lite and Free emails carry "Powered by beehiiv" | Peak anxiety: "Please let this work" | Low in work, high in stakes | **This is the metric.** 360 a week start a post and never publish |
| 11 | Close the old account | Compare with the old platform, with no past statistics (Free keeps 30 days). Ask Substack to stop its 10% on moved subscriptions. Disable the custom domain on the old platform. Then close it: anything not moved is gone | Relief, or doubt | Medium | |

Sources for the new details, all help articles updated between September and November 2026 unless marked: [account email](../knowledge/product/articles/12314708619159-reasons-your-welcome-emails-may-not-have-sent.md), [trial seats](../knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md), [placeholder text](../knowledge/product/articles/34055524289687-replacing-placeholder-content-in-advanced-website-builder.md), [manual post moves](../knowledge/product/articles/22433810156311-how-to-migrate-from-mailerlite-to-beehiiv.md), [CSV clean-up](../knowledge/product/articles/12234932545047-common-concerns-with-importing-a-csv-file-into-beehiiv.md), [paid import](../knowledge/product/articles/12231121444759-how-to-import-paid-subscribers.md), [new Stripe account](../knowledge/product/articles/39165102555927-troubleshooting-paid-subscription-issues.md), [Apple payers](../knowledge/product/articles/14966988360215-how-to-migrate-from-substack-to-beehiiv.md), [podcast import](../knowledge/product/articles/39460221594647-importing-your-podcast-to-beehiiv.md), [download caps](../knowledge/product/articles/44993555085719-understanding-usage-based-billing-for-podcast-downloads.md), [DNS and DMARC](../knowledge/product/articles/44462073512471-how-to-add-your-custom-domain-dns-records-manually.md), [the "/p/" rule](../knowledge/product/articles/35440331244823-manually-migrating-post-content-to-beehiiv.md), [redirect limits](../knowledge/product/articles/35125612289303-website-redirect-options.md), [Search Console](../knowledge/product/articles/14493016904983-google-search-console-ownership-verification-and-indexing-setup-f.md), [API keys](../knowledge/product/articles/44358444460695-how-to-create-publication-specific-api-keys.md), [plan table](../archive/raw/revenue/pricing-compare-table.md), [scheduled posts](../knowledge/product/articles/31813557023255-options-on-the-review-page-of-the-post-flow.md), [refunds](../knowledge/product/articles/13092084756631-am-i-eligible-for-a-refund.md), Substack's 10% on moved subscriptions from [Ghost's Substack guide](../archive/raw/competitors/ghost-import-substack.md) (applies to beehiiv by our inference), comparison-page promises from [beehiiv's pages](../archive/raw/segments/pages/llms-full-2026-11-27.txt) (27 November 2026).

**Feelings on the board (revised 2 December 2026 after a challenge).** These scores were set on 2 December, before the last old issue, sponsors and paying were taken out as steps on 3 December. The board holds the current scores. The board scored each step from 1 to 5: 5 relief, it worked. 4 hopeful, or easy. 3 pay and it's solved. 2 annoying, takes time. 1 scary: could lose readers or income, and can't see it worked for days. Paying now sits above grinding, following Eugene's point that paying is the lighter pain. Scores: decide 4, sign up 4, the look 2, paying 3, tiers 2, forms 2, the last old issue 4 (it is writing), posts 2, readers 2, paying readers 1, podcast 1, web address 1, sponsors 2, first send 1, closing the old account 5 (by then the first send has landed). The podcast redirect and the domain can be pointed back, so they are scary for the blind wait, not because they cannot be undone. The board shows the hardest case: a free writer with no podcast, domain or sponsors skips steps 8 to 11, and their only scary moment is the first send. These are hypotheses from public stories and help articles, not interviews.

**The story in one line.** Hope at the start, a long middle of setup that feels like rebuilding a business, a shock at the import, money anxiety for paid newsletters, then the easiest part, writing, and finally the scariest part, sending. Writing is the only step they are good at, and it sits between the two hardest ones.

**Where it peaks.** Work peaks at step 7, paying readers. The loss if something fails peaks at step 10, the first send, which is also the step with the least work. The number of migrators stopped peaks at the 2,500 import cap (step 6), which is a price wall rather than hard work. See the section on hard work against real risk below. Feeling also peaks at step 10. Three of the blockers are set by the trial: the 2,500 cap, no paid subscriptions and no custom domain.

## Everything a migrator moves

Added 2 December 2026 after Eugene pointed out that the steps above miss podcasts, ads, tracking and paid readers. A migrator moves a working business, not just posts and a list. This table covers each part, from beehiiv's help center. The last column is the one that matters for the case: does it stand between them and the first post?

| What they move | What comes over | What does not | Plan needed | Blocks the first post? |
|---|---|---|---|---|
| **Readers** | Email, custom fields and tags, by CSV ([import](../knowledge/product/articles/4412705350679-how-to-import-free-subscribers-and-map-custom-fields-or-tags.md)) | Original signup dates, unless support adds them. Rejected addresses, with no list of who. Engagement history: the Mailchimp guide says to bring the member rating as a field and leave unengaged readers out for 2 to 4 weeks ([Mailchimp](../knowledge/product/articles/19592149829399-how-to-migrate-from-mailchimp-to-beehiiv.md), [Kit](../knowledge/product/articles/22435253930519-how-to-migrate-from-kit-to-beehiiv.md)) | Over 2,500 needs a paid plan, and the trial counts as Free | **Yes.** A held import leaves an empty audience |
| **Paid readers** | From Stripe: customers, prices and renewal dates. Readers keep their price on a trial until renewal ([paid import](../knowledge/product/articles/12231121444759-how-to-import-paid-subscribers.md)) | Gifted, free-access and app-store payers. Kit Stripe Express readers cannot move at all. Old billing must be stopped by hand | Paid plan. **Paid subscriptions are off during the trial** ([trial](../knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md)) | **Yes, for a paid newsletter.** Without tiers, paid posts cannot go out as paid, and imported paid posts become public |
| **Old posts** | Posts from Substack, Mailchimp, Ghost and WordPress, to the website only ([content import](../knowledge/product/articles/14492963813143-how-to-import-previous-content-into-beehiiv.md)) | Paywall positions, comments, audio and video posts, Mailchimp campaigns from the old builder. From Substack also photo galleries and categories, and code blocks arrive as plain text ([Substack guide](https://www.beehiiv.com/support/article/14966988360215-how-to-migrate-from-substack-to-beehiiv), updated 30 November 2026). Styling can only be changed post by post after import, so the default template must be set first | Any | No. But it may count as "published" in the case, which is an open question |
| **Podcast** | Episodes with the same IDs, so listening apps do not see duplicates ([podcast import](../knowledge/product/articles/39460221594647-importing-your-podcast-to-beehiiv.md)) | Download history. Old ad campaigns, advertisers and creative: only the ad-break timestamps can come ([podcasts with ads](../knowledge/product/articles/44479745846295-moving-your-podcast-to-beehiiv-with-existing-ads.md)). Paid-only feeds are not covered by the import guide | Any for hosting, within download limits. Ads need a paid plan | **Yes, for the first new episode.** It does not reach existing listeners until the redirect at the old host is live |
| **Newsletter sponsors and ads** | Nothing transfers. Own sponsors can keep running, since the Ad Network is not exclusive ([Ad Network FAQ](../knowledge/product/articles/17507491038231-ad-network-faq.md)) | Existing sponsor bookings and tracking. The Ad Network needs a paid plan, identity verification and a separate payout account. A publication with no posts sees mostly general offers | Paid plan. The sponsor storefront needs Pro ([storefront](../knowledge/product/articles/30651400536727-how-to-create-a-direct-sponsorship-storefront.md)) | No. But a sold sponsor slot can delay the first send until ads are set up |
| **Tracking** | Link tracking (UTM tags) is automatic on new posts ([UTM](../knowledge/product/articles/14492992521367-using-utm-parameter-tracking-with-beehiiv.md)) | All past open, click and download statistics. Website pixels (Meta, Google, TikTok) must be re-entered, and work on the website only, not in emails ([pixels](../knowledge/product/articles/35675931703575-setting-up-tracking-pixels-for-your-website.md)). Readers' acquisition source becomes "import" | Any. Extra scripts on pages need Pro | No. But there is no baseline to compare the first send against |
| **Signup forms and integrations** | New forms can be embedded on the migrator's own site ([forms](../knowledge/product/articles/12977090590487-creating-an-embedded-subscribe-form.md)) | Old forms keep feeding the old platform until replaced. Zaps and connections must be rebuilt ([integrations](../knowledge/product/articles/30302043994903-where-to-find-integrations.md)) | Any | No. But new readers can leak to the old tool during the switch |
| **Welcome emails and automations** | Templates exist. The first import shows a ready welcome automation in draft | Old sequences must be rebuilt by hand ([migrate page](https://www.beehiiv.com/migrate)) | Automations run in the trial but stop after it without a paid plan | No |
| **Domain and sender** | The domain connects through Entri. Substack post addresses carry over | The sending reputation: a new domain on beehiiv warms up over 6 to 8 weeks ([Smart Warming](../knowledge/product/articles/14976017431319-smart-warming-and-how-it-applies-to-you.md)) | **Custom domains are off during the trial** | Not strictly. But the first send goes out from beehiiv's shared domain, under a sender name readers may not recognise |
| **Website and old links** | Substack post addresses, which use the same "/p/" pattern. The sitemap is made automatically ([SEO settings](../knowledge/product/articles/37100791400727-seo-settings-for-your-website.md)) | Every other platform's old addresses, unless redirected. Redirects stop if the account drops to Free. The old site at that domain is replaced. Search Console must be verified again, and recrawling takes "days to weeks" | Redirects: none in the trial or on Free, 10 on Lite, unlimited on Pro ([redirects](../knowledge/product/articles/35125612289303-website-redirect-options.md)) | No. It costs search traffic later |
| **Recommendations network** | Nothing. beehiiv suggests setting up its own "Top 4 Recommendations" instead ([Substack guide](https://www.beehiiv.com/support/article/14966988360215-how-to-migrate-from-substack-to-beehiiv)) | Substack recommendations pointing to the writer, and the growth they brought | Any | No. It costs free growth later |
| **Community** | Members, by invite, and their paid access ([community migration](../knowledge/product/articles/42005010539671-migrating-your-paid-community-to-beehiiv.md)) | Posts, discussions, channels and comments | Paid tiers for paid access | No |

What the table says:

1. **Four things can block the first post: readers, paid readers, the podcast redirect, and, softly, the sender.** Three of them are tied to the trial: the 2,500 cap, no paid subscriptions and no custom domain. Why it matters: for a migrator, the trial is not a free taste of the product. It blocks the parts they need to send. Confidence: high for the rules.
2. **Everything else is lost history, not a blocker.** Past statistics, sign-up dates, comments, podcast downloads and sponsor tracking do not come over. A migrator cannot tell whether the first send on beehiiv did better or worse than before. Why it matters: this is a reason to doubt the move after the first send, which hits retention more than publishing. Confidence: high for what is lost, low for its effect.
3. **Money comes last.** Ads, the sponsor storefront and payouts all need a paid plan, identity verification and a separate payout account. Why it matters: the tools that pull a migrator to beehiiv, money above all, sit behind the same payment the trial asks for. Confidence: high.

## How long the move really takes

beehiiv's comparison pages promise a Substack move in "less than an hour! Upload subscribers (~2 min), import content (~10 min), transfer paid subscriptions (~30 min)", and say many writers "send their first newsletter from beehiiv the same day" ([beehiiv's pages](../archive/raw/segments/pages/llms-full-2026-11-27.txt), 27 November 2026). The help center lists waits that do not fit in an hour:

| Wait | How long | Source |
|---|---|---|
| Account email confirmation | Until clicked. No email goes out before it | [welcome email issues](../knowledge/product/articles/12314708619159-reasons-your-welcome-emails-may-not-have-sent.md) |
| Reader import processing | Minutes, up to about an hour or more for a big file | [CSV concerns](../knowledge/product/articles/12234932545047-common-concerns-with-importing-a-csv-file-into-beehiiv.md) |
| Stripe data copy for paid readers | "may take up to 72 hours, generally much faster" | [paid import](../knowledge/product/articles/12231121444759-how-to-import-paid-subscribers.md) |
| Domain records, including DMARC | "up to 72 hours" | [manual DNS](../knowledge/product/articles/44462073512471-how-to-add-your-custom-domain-dns-records-manually.md) |
| Podcast apps follow the redirect | "within a few days" | [podcast import](../knowledge/product/articles/39460221594647-importing-your-podcast-to-beehiiv.md) |
| Domain warming | 6 to 8 weeks. A big import after connecting the domain makes it longer | [Smart Warming](../knowledge/product/articles/14976017431319-smart-warming-and-how-it-applies-to-you.md) |
| Search engines pick up the new site | "days to weeks" | [SEO settings](../knowledge/product/articles/37100791400727-seo-settings-for-your-website.md) |
| A support ticket answer | 12 to 36 hours, paid plans and the trial only | [support channels](../knowledge/product/articles/18621437457303-ways-to-contact-beehiiv-support.md) |

Real stories match the waits, not the promise. With a beehiiv engineer, one Substack move took about 90 minutes ([Fingers, December 2024](../archive/raw/sentiment/blog-fingers.md)). With beehiiv's solutions team, a move of 1,200 paying readers took one week ([Stark Raving Dad](../archive/raw/segments/case-studies/stark-raving-dad.md)). One writer needed about six months to settle problems with readers exported from Substack ([Out of Your League](../archive/raw/segments/case-studies/out-of-your-league.md)). Why it matters: the paid copy and the domain each take up to 3 days, and both sit inside a 14-day trial. Confidence: high for the documented waits, low for how often they stack up.

## What the trial blocks, step by step (board row added 3 December 2026)

Checked against the live [trial article](https://beehiivhelp.zendesk.com/hc/en-us/articles/22101553752471) (updated 19 October 2026), the [Substack guide](https://beehiivhelp.zendesk.com/hc/en-us/articles/14966988360215) (updated 30 November 2026), the [Ad Network FAQ](https://beehiivhelp.zendesk.com/hc/en-us/articles/17507491038231), [podcast ads](https://beehiivhelp.zendesk.com/hc/en-us/articles/44479745846295) and [podcast downloads](https://beehiivhelp.zendesk.com/hc/en-us/articles/44993555085719), on 3 December 2026. Paying at step 3 unlocks every blocked item.

| Step | Blocked by the trial? | How |
|---|---|---|
| 3 Set up paid tiers | Fully | Paid subscriptions are off in the trial, so no tiers can be made. Our live test got "included from the Lite plan" |
| 4 Sign-up forms and emails | Partly | Forms, welcome emails and up to 10 live automations work. Newsletter lists and RSS to Send are blocked |
| 5 Bring old posts | Partly, paid newsletters only | Free posts import. Paid posts need a paid tier first, or paywalled content arrives fully visible |
| 6 Bring readers | Partly | Up to 2,500 readers import. Over 2,500, the whole import is held until they pay |
| 7 Bring paying readers | Fully | Paid subscriptions are off, so payers have nowhere to land |
| 8 Bring the podcast | Partly | One show, the import and the redirect work. Dynamic podcast ads work too: Eugene checked his trial account on 5 December 2026, although the help article lists them from Lite. Paid private feeds are blocked. The trial counts as Free, so likely 5,000 downloads a month before new episodes pause (our inference) |
| 9 Switch the web address | Fully | Custom domains and site redirects are off. Only writers staying on a platform address skip this step |
| 10 Send the first post | Partly | Only to imported readers, up to 2,500, from beehiiv's address rather than their own domain. Test emails go only to the writer. One post a day |
| 11 Close the old account | No | It happens on the old platform |

Why it matters: of the nine steps after setup, three are fully blocked and five partly. Confidence: high for the documented rules, except the podcast download limit during the trial.

## Plan limits a migrator meets beyond the 2,500 cap

From beehiiv's [plan table](../archive/raw/revenue/pricing-compare-table.md) and [trial article](../knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md), November 2026.

| Limit | Trial or Free | Lite | Pro | Who it hits |
|---|---|---|---|---|
| Site redirects | None | 10 | Unlimited | Anyone not on Substack with an old website |
| Team seats | 1, the owner | 2 | 10 | Anyone with an editor or assistant |
| Paid subscription tiers | None | 1 | Unlimited | Paid writers with a founding or second tier |
| Publish to a segment | Trial yes (up to 3 segments). Free no | Yes | Yes | Anyone following beehiiv's advice to hold back unengaged readers for 2 to 4 weeks |
| Live automations, webhooks | Trial 10 automations. Free none | 10 and 3 | Unlimited | Kit and Mailchimp movers with many sequences |
| Podcast downloads a month | 5,000, then new episodes stop | 15,000, then $1.25 per 1,000 | 50,000, then $1.25 per 1,000 | Podcasters |
| Private paid podcast feeds | None | 1 | 2 | Paid podcasts |
| Remove "Powered by beehiiv" | No | No | Yes | Anyone who sent unbranded email before |
| Newsletter lists, WordPress plugin, RSS to Send | No | No | Yes | Multi-list and WordPress movers |
| Human support | Trial only, then the AI agent | Standard | Priority | Everyone who gets stuck |
| Analytics history | 30 days | 12 months | Unlimited | Everyone comparing before and after |

Why it matters: the case treats paying as one step. For many migrators it is two. The trial blocks the move, and then Lite blocks a part of the business, so they need Pro. Confidence: high for the table.

## Where beehiiv's own pages disagree

| What the marketing says | What the help center or another page says |
|---|---|
| "Billing continues uninterrupted" and Kit paid readers move "seamlessly" | Kit Stripe Express readers cannot move. Substack's Apple payers must pay again through a discount link ([Substack guide](../knowledge/product/articles/14966988360215-how-to-migrate-from-substack-to-beehiiv.md)) |
| Lists moved "without losing a single contact" | The importer quietly removes inactive and duplicate addresses ([CSV concerns](../knowledge/product/articles/12234932545047-common-concerns-with-importing-a-csv-file-into-beehiiv.md)) |
| "Larger lists may go through a brief warm-up period" | Warming lasts 6 to 8 weeks ([Smart Warming](../knowledge/product/articles/14976017431319-smart-warming-and-how-it-applies-to-you.md)) |
| "No manual DNS changes required" | A DMARC record is required, and Cloudflare records must be changed by hand ([manual DNS](../knowledge/product/articles/44462073512471-how-to-add-your-custom-domain-dns-records-manually.md)) |
| "All plans include ... email support" | Free gets the AI agent only after the trial |
| Drop your current URL into the content importer (Kit page) | The importer covers only Substack, WordPress, Ghost and Mailchimp ([migrate help](../archive/raw/competitors/beehiiv-help-migrate.md)) |
| Sending is never limited, says the pricing FAQ ([trial cap note](../knowledge/product/subscriber-limit-on-trial.md)) | One help article lists a "Free plan sending limit: 2,500 active subscribers" that "can delay sends" ([scheduling issues](../knowledge/product/articles/42697106347927-troubleshooting-post-scheduling-and-audience-selection-issues.md)). Unresolved: ask beehiiv |

Sources for the marketing quotes: [beehiiv's pages](../archive/raw/segments/pages/llms-full-2026-11-27.txt), 27 November 2026. Why it matters: a migrator plans the move on the marketing and meets the help center during it. The gap between the two is where trust breaks. Confidence: high for what each page says.

## What rivals offer at the move

- **Kit** moves Beehiiv users for free on its Creator and Creator Pro plans. "Our team handles the technical work: importing subscribers, rebuilding landing pages, and transferring your content" ([Kit's page](../archive/raw/comparison/kit-vs-beehiiv.md)).
- **Ghost** does the migration for free "when you make an annual payment" on its paid plans, and its Substack guide warns that "Substack will continue to take 10% fees on your existing paid subscriptions" until Substack support removes them ([Ghost](../archive/raw/comparison/ghost-vs-beehiiv.md), [Ghost's Substack guide](../archive/raw/competitors/ghost-import-substack.md)).
- **beehiiv** is self-serve below Enterprise, with a paid [Experts Directory](https://www.beehiiv.com/experts). Enterprise gets a migration team, staged imports, and imports of unsubscribed and bounced status ([beehiiv's pages](../archive/raw/segments/pages/llms-full-2026-11-27.txt)).

Why it matters: the three smooth beehiiv moves we found each had a person helping, a selected sample, not a rate. Two rivals give that person away to win movers. Confidence: high for what the pages say.

## What movers report after the move

These are selected public stories, not rates.

- **Established movers lose accounts on send day.** A Substack mover with over 10,000 members: "my account was deactivated for no reason whatsoever... on the day" of the weekly send (Reddit, 22 June 2026, [r/beehiiv sample](../archive/raw/sentiment/first-posts-2026-11-25/)).
- **Paid readers fail silently.** On the Stripe account beehiiv creates, emails about failed and expiring cards start switched off, so "the paid subscription quietly ends" (Reddit, 25 October 2026, same sample, matching the [troubleshooting article](../knowledge/product/articles/39165102555927-troubleshooting-paid-subscription-issues.md)).
- **Paid tiers can be impossible.** Stripe does not support some countries. A South African writer: "South Africa is not supported, therefore I cannot activate the tiers" (Reddit, 3 August 2026, same sample).
- **Movers cut their lists before importing.** One cut more than 2,000 of about 6,500 free readers who came "via Substack's recommendation engine" and had not opened in six months ([Fingers](../archive/raw/sentiment/blog-fingers.md)). Inference: cutting may bring some lists under the 2,500 cap, so the cap may push list cleaning as much as payment.

## Hard work against real risk, rethought on 2 December

Eugene asked to rethink what is really hard and what costs the most if it fails. The journey table above mixes three different things: how much work a step is, whether it blocks the first post, and what is lost if it goes wrong. Pulled apart, they point at different steps.

| Step | How much work | What goes wrong | What is lost | Can it be undone? | Does the writer notice? |
|---|---|---|---|---|---|
| 6. Bring readers | Low: upload a file and map fields | Over 2,500 the whole import waits for payment. Inactive and duplicate addresses are dropped quietly | Time, and a forced decision to pay. No reader is lost | Yes. Paying releases the import | Yes, at once |
| 7. Bring paying readers | The most: about 30 steps, a new Stripe account, a copy of up to 72 hours | If old billing is not paused, "subscribers will be charged twice — once by Substack and once by beehiiv". Ghost "has no bulk pause". Apple payers and Kit Stripe Express readers must pay again. Emails about failed cards start switched off | Money, and the trust of the readers who pay | Partly. Double charges can be refunded. A payer who leaves rarely comes back (our inference) | Double charges, loudly, through angry readers. Lost payers, silently |
| 10. Write and send the first post | The least: press send | The trial sends from beehiiv's address, not the one readers know. beehiiv's problem line for spam reports is 0.30%, and only about 30% of a list can report through mailbox feedback. Complaints through beehiiv's abuse form are invisible to the writer and "lead to quicker enforcement". A scheduled post with no active readers quietly goes back to draft | The sender's reputation, and sometimes the account | Slowly. Warming takes 6 to 8 weeks | A pause, loudly. The spam folder, not at all: mail there "cannot be reported" |
| 9. Website and old links | High off Substack | Pointing the domain at beehiiv without redirects breaks every old link off Substack. The trial and Free allow no redirects | Search traffic | Partly. Search engines take "days to weeks" to recrawl | Weeks later, in traffic |
| 8. Podcast | High | The redirect is set before the import completes, or a Free show passes 5,000 downloads and new episodes stop | Listeners. Download history is never moved | Hard | Slowly |
| 11. Close the old account | Medium | Something is left behind. Apple and comped payers are not in Stripe and need separate handling. Substack keeps its 10% on moved subscriptions until asked to stop | Readers and history, for good once the old account closes | No | No |
| 4. Rebuild forms and automations | Medium | Old signup forms keep feeding the old tool | New signups, for as long as nobody checks | Only going forward | No |

Sources: [Substack guide](../knowledge/product/articles/14966988360215-how-to-migrate-from-substack-to-beehiiv.md) and [Ghost guide](../knowledge/product/articles/36458339256727-how-to-migrate-from-ghost-to-beehiiv.md) for double billing and the missing bulk pause, [paid troubleshooting](../knowledge/product/articles/39165102555927-troubleshooting-paid-subscription-issues.md), [spam complaints 101](../knowledge/product/articles/13092270804631-spam-complaints-101-causes-impacts-and-solutions.md) (updated 19 November 2026), plus the step sources above.

What changes when the three are pulled apart:

1. **The step that stops the most migrators is not hard.** The import cap is a price wall. It takes little work, loses nothing and is undone by paying. It costs the metric, not the writer. Why it matters: it is the cheapest pain to fix, and fixing it removes no real risk. Confidence: high for the rules.
2. **The hardest step fails on timing, not on skill.** The paid move is about 30 steps, but its worst failure is pausing old billing at the wrong moment. Too late, and readers are charged twice. The Stripe copy can take up to 72 hours, so the right moment is uncertain. On Ghost there is no bulk pause at all. Why it matters: a person or a guided checklist that sets the order would prevent the worst outcome. Confidence: high for the documented warnings, low for how often it happens.
3. **The riskiest step takes the least work.** The first send is the only step where a failure is both loud and slow to undo, and it is the metric itself. The trial makes it riskier: the first send to thousands of imported readers comes from an address they do not know, and test sends cannot go to anyone else first. For a median list of 4,800, about 1,440 readers sit with providers that report complaints, so about 5 visible spam reports cross beehiiv's 0.30% problem line. Gmail complaints never show. Why it matters: the moment with the most to lose gets the least help. Confidence: high for the thresholds, medium for the arithmetic, and the link from an unknown sender to more complaints is our inference.
4. **The most expensive failures are silent.** Lost payers, dropped addresses, mail in the spam folder, old forms still collecting signups, lost search traffic and Substack's continuing 10% all happen without an alert. None of them shows in the metric. Why it matters: a migrator can count as "published" and still have lost part of the business, so the publish rate alone can rise while migrator value falls.
5. **Fixing the wall raises the risk at the send.** Letting a 4,800-reader import through in the trial puts a bigger first send on an unknown address and a new account. Why it matters: any experiment on the import cap needs a guardrail on spam reports and paused accounts in the first 14 days, for migrators alone. Confidence: medium, it is reasoning from the rules above.

Ranked three ways:

| Measure | Top steps |
|---|---|
| Most work | 7 paid readers, 9 domain and redirects off Substack, 8 podcast |
| Most lost if it fails | 10 first send, 7 paid readers, 11 closing the old account too early, 9 old links |
| Stops the most migrators | 6 the import cap (the median list is 4,800), 1 onboarding (300 a week), 10 first send (360 a week start a post and never publish) |

Only the first send appears in both of the last two rows. The paid move is in the first two but only for paid newsletters.

### Fear of losing it, against pay and it's solved

Eugene's frame, from his time at Riverside (2 December): podcasters moving their show from another host are scared they will "basically lose their podcast". A cap on import is painful, but they pay and it is solved. So the real question for each step is: can the writer lose the thing itself, or is it a price?

| Kind | What it feels like | Steps |
|---|---|---|
| **Scary: fear of losing it** | The newsletter, the show or the income itself is at stake. The step cannot be undone, and the writer cannot see that it worked until it is too late | 7 paid readers (charged twice, or payers lost). 8 podcast redirect. 9 the domain switch, which replaces the old site and breaks old links off Substack without redirects. 10 the first send (will readers get it, will it land in spam, will the account be paused). 11 closing the old account, which makes anything left behind gone for good |
| **Pay and it's solved** | Annoying, but the price is known and one upgrade fixes it | Paying for a plan, which lifts the 2,500 import cap (a marker in step 6, not a step). Redirects (10 on Lite, unlimited on Pro). Team seats. Paid tiers. "Powered by beehiiv". Automations and webhooks. Podcast downloads past the cap. Analytics history. Human support after the trial |
| **Annoying, takes time** | Solved with time. Nothing is at risk | 1 onboarding, 2 publication setup, 3 paid tiers, 4 forms and automations, 5 importing old posts, 6 exporting and importing readers |

What this shows:

1. **beehiiv's own marketing already speaks in fear.** The questions on its [migrate page](https://www.beehiiv.com/migrate) are "Will I lose subscribers?", "Will I lose SEO?", "What happens to my paid subscribers?" and "Can I keep my domain?". None asks about cost ([our copy](../archive/raw/segments/pages/llms-full-2026-11-27.txt)). Why it matters: beehiiv knows the fear, but answers it with a promise on a web page, not with help inside the product.
2. **Every fear step has the same shape: a one-way switch on another platform, then a blind wait.** The writer pauses billing at Substack or Ghost, then waits up to 72 hours for the Stripe copy. They set the 301 redirect at the old podcast host, then apps follow "within a few days". They change records at the domain registrar, then wait up to 72 hours. They press send, then wait for opens or a pause. beehiiv's own podcast guide says to "confirm full import before setting 301 redirect", so the order matters and a wrong order is hard to undo ([podcast import](../knowledge/product/articles/39460221594647-importing-your-podcast-to-beehiiv.md)). Why it matters: the scary click happens outside beehiiv, where beehiiv cannot see it or help.
3. **The trial withholds the tools that calm fear and sells the ones that remove a price.** In the trial, test emails go only to the writer, with no custom domain and no redirects ([trial article](../knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md)). Sending to a segment, which lets a writer try their most engaged readers first, is in the trial (up to 3 segments) but not on Free ([plan table](../archive/raw/revenue/pricing-compare-table.md)). Why it matters: apart from segments, the writer has to pay before they can rehearse the scary parts.
4. **The podcast move is scary because it spans several platforms.** Eugene, from Riverside: it is not only moving the hosting, it is also reconnecting Spotify and Apple, and it is very complex. beehiiv's guide says the redirect is enough and there is "no need to resubmit to Spotify/Apple" ([podcast import](../knowledge/product/articles/39460221594647-importing-your-podcast-to-beehiiv.md)). Why it matters: a writer who expects to redo Spotify and Apple is scared whatever the guide says, and the guide gives no way to check that the apps followed. Confidence: medium, it rests on one expert's experience against beehiiv's own claim.
5. **Some fears cannot be paid away.** Paying does not fix an account review on send day, a country Stripe does not support, Kit Stripe Express readers who must subscribe again, or Apple payers who must pay again. Why it matters: these are where the move fails even for writers willing to pay.
6. **This changes how bad the import cap is.** For the writer, the cap is a price, not a fear: they pay and it is solved. Its cost is to the metric, as a delay or a decision before they see value. Confidence: medium. It rests on Eugene's experience at Riverside and on beehiiv's FAQ wording, not on beehiiv data.

## The three most painful moments

1. **The import is held.** For a migrator above 2,500, the trial cannot deliver beehiiv's own promise that "your audience is live" after import. The cap appears only at the last import step, and nothing gets in until they pay or cut the list. A migrator with a held import sees an empty audience, which also blocks an email post. Confidence: high for the rules, unknown for how often it happens. Why it matters: for the median migrator, paying comes before the first send, not after it.
2. **The trial switches off exactly what a migrator needs to test.** The trial is Free plus some Pro features. It withholds the subscriber room, paid subscriptions, the custom domain and test sends to anyone else. Those are the four things that keep a newsletter running unchanged. Confidence: high, from the [trial article](../knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md). Why it matters: the trial seems built for someone starting from zero. A migrator cannot try the real move without paying.
3. **The first big send carries the most risk.** It goes to thousands of readers, from a new sender, on new infrastructure, right after a bulk import. Bulk imports and bounces are named review triggers. On Reddit, a writer suspended after a bulk import asked: "Why have an import function at all if they're just scrutinizing their customers?" ([Reddit notes](../knowledge/market/sentiment/reddit.md)). In the selected public complaints, 7 of 32 Reddit threads are about suspensions or weak support, and about 20 of roughly 60 one-star Trustpilot reviews describe account restrictions, some around the first send. These are selected complaints, not a rate. Why it matters: a paused send looks like "never published" in the metric.

Below these come the paid-reader move (very painful, but only for paid newsletters) and the rebuild of automations and forms (tedious, rarely blocking).

What the good stories have in common: a person helped. A Kit mover got an onboarding call and published right after migrating. A Substack mover with about 7,000 readers moved with a beehiiv engineer. About 12 positive Trustpilot reviews name the setup webinars ([threads](../knowledge/market/sentiment/threads.md), [Trustpilot notes](../knowledge/market/sentiment/trustpilot.md)). Confidence: medium, these are selected stories. Why it matters: the smooth path today runs through a human, which does not scale to 1,500 migrators a week.

## How it fits the case data, and where it does not

1. **Does an imported archive count as a published post?** For our metric, no: Eugene decided on 4 December 2026 that imports don't count, only the first new post or episode. Whether the case's own 46% includes imports is still a question for beehiiv. Imported posts go live on the website on day one. In our crawl of 259 new publications, about 1 in 4 put 3 or more posts live on the same first day, most likely imports ([crawl sample](../knowledge/market/sentiment/crawl-sample.md)). If the case counts these, part of the migrators' 46% is imports, not new sends. If it does not, the 46% is real sends. Ask Jake. Why it matters: it decides whether migrators are really as healthy as the table says.
2. **The cap story strains against the numbers.** At least half of the 690 migrator publishers, so at least 345, sent to 4,800 subscribers or more. Only 250 migrators paid within 90 days. So at least 95 sent above the 2,500 cap without converting. Possible reasons: some start on a paid plan from day one and so never "convert", some come through sales, or the illustrative numbers are loose. Why it matters: the cap may block fewer people than the rules suggest. It must be explained before we build on it.
3. **Some migrators pay and still never publish.** Our model ([value per publisher](value-per-publisher.md)) puts about 50 of the 250 paying migrators among those who never published. That is a model, not case data. One Reddit user (19 July 2026) paid $95 a month for 2 months, set up the domain and sent tests, but never moved a 14,000 list. He blamed family and a vacation, not the product, and he had paid at the 1,000 level, so his import was never held ([raw thread](../archive/raw/sentiment/reddit/2025-05-20-beehiiv-1kr7z9j.md)). So that story shows paying and stalling, not a held import. Why it matters: stalled payers may come from several causes, not only the cap. They are likely the first to cancel.
4. **The 300 lost in onboarding have no explanation in the case.** Phone codes, identity checks before large imports, and the plain fact that some people only wanted to look are all possible. The case cannot tell them apart.
5. **The exit survey hides the migrators.** It is not split by segment. "Too few subscribers to bother" (24%) sounds like a beginner, but it is also literally true for a migrator whose import is held. Why it matters: ask for the survey by segment.
6. **The 14-day trial and the 14-day publishing window overlap.** 85% of first posts happen by day 14, and the trial lasts 14 days. A migrator whose import is held has to decide about paying inside that window.

## Challenged from four sides

- **A CEO lens.** The cap is also why migrators pay: they bring 250 of the 447 paying accounts. Removing the pain at the import cap for free could remove the reason to pay. So the fix should move the payment later, not remove it. This is why experiment 2 moves payment to day 15 with a full reverse trial on Pro, rather than removing it ([experiment 2](experiments/opportunity-2-experiments.html)).
- **A deliverability lens.** The friction at onboarding, the reader import and the first send protects every sender's reputation from bought or stale lists. Some of it is the product working as intended, not a bug.
- **A data lens.** Most "felt" columns rest on fewer than 50 public stories, chosen by the people who wrote them. The ranking of pains is a judgement, not a measurement.
- **A designer's lens.** beehiiv already asks list size at signup. Anyone answering 5-25k or more will certainly hit the cap, so for them the shock at the import is predictable on day one. But the smallest answer, 1-5k, straddles 2,500, and the median migrator at 4,800 sits inside it. So onboarding cannot see the cap coming for the most common migrator ([playing field](../archive/superseded/playing-field.md)). A finer size question, or one more question, would fix that.

## Which migrators beehiiv fits best

Eugene's hypothesis, 2 December 2026: beehiiv fits smaller migrators better than big names like Lenny ([Lenny on beehiiv](lenny-on-beehiiv.md)). Smaller ones get little growth from the old platform, they have no team to do the move, and beehiiv's tools help them more. Our read: mostly right, with one split by where they come from.

| Where they come from | What they lose | What they gain | Fit |
|---|---|---|---|
| Mailchimp or another email tool | No reader network to lose | Usually a lower bill. Tyler's early pitch was $99 on beehiiv against $800 or more on Mailchimp ([founder views](../knowledge/founder/VIEWS.md)). Plus growth tools, the Ad Network and AI | **Strong.** This was the "massive influx" Tyler saw in February 2026 |
| Kit, above 10,000 subscribers | No reader network to lose | A lower bill at scale: $399 against $679 at 100,000 by beehiiv's table ([comparison](../knowledge/market/competitors/DIFFERENTIATION.md)) | **Good** |
| Kit, under 10,000 subscribers | Kit's free plan | Tools, but a new bill: about $95 a month at 5,000 on Lite, billed yearly | **Weak.** Price turns against beehiiv |
| Substack, with paid readers | Some of Substack's network | The 10% fee. At 5,000 subscribers, Lite costs about $95 a month billed yearly, so beehiiv pays off once paid revenue passes about $950 a month | **Good above that line** |
| Substack, free newsletter | Substack's network, which Substack says brings more than half of new subscribers on the platform | Tools, but a new bill where Substack was free | **Weak** |

Two cautions:

- **Ads help, but only a little at this size.** The pricing page shows "Avg. $39/mo" from ads next to Lite. A 4,800 list earns tens of dollars a month, enough to cover part of the plan, not to change a life ([Ad Network notes](segment-strategic-value.md)).
- **beehiiv's own trial works against its best match.** The migrators it fits best are exactly the ones above 2,500 subscribers whose import is held during the trial (see the most painful moments above).

Why it matters: the best fit is the self-serve migrator from an email tool, or a paid Substack writer past the break-even line. Their problem is the move, not the decision. That is where a product change can help. Confidence: medium. The case does not say which platforms its migrators come from, so ask beehiiv.

## Migrator personas and how they score

Drafted 2 December 2026 for Eugene's story: not every migrator is an equal fit, so score the main types and pick one to focus on. Scores are our judgement from the table above, not case data. Personas carry no made-up list sizes. The only lines that matter are real ones: the 2,500 trial cap, Kit's free 10,000, and the point where Substack's 10% passes the beehiiv plan price.

| Criterion | Mailchimp mover, free list | Paid Substack writer | Free Substack writer | Kit creator | Big name, like Lenny |
|---|---|---|---|---|---|
| 1. What they lose by leaving (reader network) | Nothing | Some | A lot | Nothing | A lot |
| 2. Money gained by moving | Lower bill | The 10% fee, once it is bigger than the beehiiv plan | A new bill | A new bill while Kit is free (under 10,000) | The fee, hundreds of thousands a year |
| 3. Will the trial hold their import? (cap 2,500) | If over 2,500, and onboarding already knows from the size answer | If over 2,500 | If over 2,500 | If over 2,500 | Handled by sales |
| 4. Paid readers to move | No | Yes, a 30-step Stripe move | No | Sometimes, and Kit Stripe Express readers cannot move | Yes |
| 5. Who does the move | Alone | Alone | Alone | Alone | beehiiv's team |
| 6. What beehiiv's tools add | A lot: growth tools, ads, AI | A lot | Some | Some | Little, he has a team |
| **Fit** | **High** | **High** | Low | Medium | Low |

Suggested focus: the Mailchimp mover. They lose nothing by leaving, gain a lower bill and new tools, and every one of them above 2,500 meets the held import alone. Onboarding already asks their list size, so beehiiv can see them coming. The paid Substack writer is the second choice: higher value, but a harder move. Confidence: medium. The case does not say which platforms its migrators come from.

## A simpler cut for the case, revised the same day

Eugene asked whether the persona scorecard above is overdoing it. On a second pass, yes, for the main story. Three reasons:

1. **Most of its criteria are about the decision to move, not the move.** Network loss, money gained and what the tools add decide whether someone signs up. Everyone in the case's funnel has already signed up. The metric is about what blocks them after that.
2. **It rests on data the case does not have.** The case does not say which platform each migrator comes from, so every score is a guess.
3. **It does not lead to experiments.** Knowing that a Kit creator is a medium fit does not tell us what to change in the product.

The cut that does lead to experiments uses two things beehiiv can see on day one:

| | Free newsletter | Paid newsletter |
|---|---|---|
| **List under 2,500** | The easy case. Nothing in the trial blocks them | The trial has no paid subscriptions, so they cannot set up paid tiers or move paid readers without paying |
| **List over 2,500** | The import is held whole until they pay. The median migrator, at 4,800, is here | Both blocks at once |

beehiiv already asks list size in onboarding. Whether someone has paid readers is not asked today, but could be. Both rows meet the third pain, the first big send, whatever their cell.

Suggested story for the next stage:

1. **Why migrators.** Already made: the most value at stake.
2. **One line on fit.** beehiiv wins easily with movers from email tools and with paid Substack writers. Big names like Lenny decide on growth, not on the move. Lenny can be a 30-second example or a backup slide.
3. **Their journey and the three worst moments,** tied to the case funnel: 300 lost before finishing onboarding, 360 who start a post and never publish it.
4. **The two-by-two above,** to show who meets which block.
5. **Experiments.** Eugene set his own three on 3 December 2026 ([decisions](decisions.md)).

The persona scorecard stays above as backup, in case the panel asks who beehiiv should go after.

## What to ask beehiiv

1. Does an imported archive count as a first non-test post in the case?
2. How many migrator imports are held each week, and what happens to those accounts?
3. How do 95 or more migrators send above the cap without paying?
4. The exit survey split by segment.
5. How many new migrators hit an account review before or at the first send?
6. Which platform each migrator comes from, and whether they charge readers.
7. Does the Free plan limit sending to 2,500 active readers, as one help article says, or only imports, as the pricing FAQ says?
8. How many migrators need a second upgrade, from Lite to Pro, for redirects, tiers, seats or podcast downloads?
9. How long does a large archive take to import, for example 1,000 Substack posts, and is there a limit? The [Substack guide](../knowledge/product/articles/14966988360215-how-to-migrate-from-substack-to-beehiiv.md) only says "usually 5-10 minutes depending on post count".
10. Do imported posts count against the trial's limit of 1 post a day ([trial article](../knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md))?

## Bottom line

Migrators lose 300 a week before finishing onboarding and 360 a week who start a post but never publish it, while they write faster than anyone, with a median of 3 days to the first post. The journey has 12 steps in five groups, and the switch-over (steps 5 to 9) comes last, together, once everything else is ready. The step that stops the most migrators, the 2,500 import cap against a median list of 4,800, takes little work and loses nothing: the writer pays and it is solved. The steps writers fear are different: moving paid readers, the podcast redirect, the domain switch, the first send and closing the old account. Each is a one-way switch, often made on another platform, followed by a wait of up to 72 hours or a few days before the writer can see it worked. The hardest step is the paid move, about 30 steps, and its worst failure is timing: readers "charged twice" if old billing is not paused, and Substack cannot pause iPhone-app subscriptions at all. The riskiest step is the first send, which takes the least work: from beehiiv's address in the trial, about 5 visible spam reports on a 4,800 list cross beehiiv's 0.30% problem line, and warming takes 6 to 8 weeks. Most costly failures, such as lost payers, dropped addresses, the spam folder and broken old links, are silent and do not show in the metric. Every platform except Substack needs redirects to keep old links, and redirects are not in the trial or Free and capped at 10 on Lite. The marketing promises a move in under an hour, while the help center lists waits of up to 72 hours each for the paid copy and the domain. Kit and Ghost move creators for free with a person. The case gives totals, not an ordered funnel. Of the nine steps after paying, the trial fully blocks three (paid tiers, paying readers, the web address) and partly blocks five.
