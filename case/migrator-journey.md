# The migrator journey

Written 2 December 2026, after Eugene chose migrators as the focus. A migrator is someone who already runs a newsletter on another platform (Mailchimp, Kit, Substack and others) and moves it to beehiiv. The question: what are the steps, where does it hurt, how do they feel at each step, and does the case data agree?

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

Other case facts about them: median 3 days to the first post (the fastest group), median 4,800 subscribers at first send, and $118 a month per paying account.

What it says: migrators lose people in two places. 300 a week never finish onboarding, before any writing. Then 360 a week start a post and never publish it. Writing is not their problem: they start posts more often and faster than anyone. Why it matters: the pain sits before writing (setup) and at the send itself, not in the editor.

## What beehiiv promises

beehiiv's [migrate page](https://www.beehiiv.com/migrate) (read 27 November 2026, [our copy](../archive/raw/segments/pages/llms-full-2026-11-27.txt)) answers four fears in its questions section: "Will I lose subscribers?", "Will I lose SEO?", "What happens to my paid subscribers?" and "Can I keep my domain?". Its promises:

- Subscribers: "Import it into beehiiv, map your fields, and your audience is live."
- Paid subscribers: "Transfer via Stripe. Billing continues uninterrupted."
- Domain: "Connect via Entri. No manual DNS changes required."
- Help: "All plans include documentation, tutorials, and email support." A paid [Experts Directory](https://www.beehiiv.com/experts) is offered for people who want it done for them.

Enterprise customers get a different journey: a migration team, a 4 to 8 week plan, staged imports and hands-on warming of the sending domain (same source).

So beehiiv itself names the pains as fear of loss: losing readers, search traffic, paid readers and the domain. Why it matters: the self-serve product does not always keep these promises during the trial, as the steps below show. Confidence: high for what the page says.

## The journey, step by step

"Felt" is our hypothesis. "Data" says what the case can and cannot confirm.

| # | Step | What happens, from beehiiv's own pages | Likely felt | Pain | Data |
|---|---|---|---|---|---|
| 1 | Decide to leave the old platform | Usually pushed by a price rise or a fee. Tyler saw a "massive influx" from Mailchimp in February 2026 and called 20 of them ([Big Desk Energy](https://mail.bigdeskenergy.com/p/zone-of-genius)). Substack takes 10% of paid revenue | Fed up with the old tool, hopeful | Low | 15% of signups, 1,500 a week |
| 2 | Sign up | Phone code at signup in Eugene's walkthrough ([walkthrough](../knowledge/product/onboarding/desktop-walkthrough.md)). beehiiv's own reply on Trustpilot: "Occasionally, our Compliance team will ask for some identifying details before large imports are enabled" ([Trustpilot notes](../knowledge/market/sentiment/trustpilot.md)) | "Why are you checking me before I've done anything?" Suspicion | Medium, only for those asked | 300 of 1,500 do not finish onboarding. The case does not say why |
| 3 | Onboarding questions | "What are you building?" Newsletter, "I have one", then list size: 1-5k, 5-25k and up ([screens](../archive/raw/product/onboarding-what-are-you-building-20261201/README.md)) | Recognised: "they know I'm moving" | Low | beehiiv knows a migrator's size on day one |
| 4 | Import the archive of old posts | Importers for Substack, WordPress, Ghost and Mailchimp. Imported posts appear on the website only and are never emailed. Set a default template first, or restyle post by post afterwards. Mailchimp campaigns from the old builder, and Substack audio, video, comments and paywall positions, do not come over ([content import](../knowledge/product/articles/14492963813143-how-to-import-previous-content-into-beehiiv.md), [Mailchimp guide](../knowledge/product/articles/19592149829399-how-to-migrate-from-mailchimp-to-beehiiv.md), [Substack guide](../knowledge/product/articles/14966988360215-how-to-migrate-from-substack-to-beehiiv.md)) | "Is this still my publication?" Attachment, small losses | Medium | Migrators start a post 88% of the time, the highest rate. See the first question below |
| 5 | Import the subscriber list | A four-step wizard: upload, map fields, onboard, review and confirm. Then a consent box: a false claim "can lead to termination". The trial runs on the Free plan, so the cap is 2,500. The cap shows only at the last step. An import over the cap is held whole, none of it gets in, until the user pays or cuts the file. Rejected addresses are dropped with no list of who. The signup date becomes the import date ([import guide](../knowledge/product/articles/4412705350679-how-to-import-free-subscribers-and-map-custom-fields-or-tags.md), [CSV concerns](../knowledge/product/articles/12234932545047-common-concerns-with-importing-a-csv-file-into-beehiiv.md), [trial cap check](../knowledge/product/subscriber-limit-on-trial.md)) | Shock: "Where are my readers?" Then a forced decision: pay now or cut the list | **Highest for the median migrator** | The median migrator who published had 4,800 subscribers, almost twice the cap. See the second question below |
| 6 | Move paid readers, if any | From Substack: a Stripe migration of 30 numbered steps. Gifted, free-access and iPhone app readers are outside Stripe and need manual handling. From Kit on Stripe Express: cannot be moved, readers must subscribe again ([Substack guide](../knowledge/product/articles/14966988360215-how-to-migrate-from-substack-to-beehiiv.md), [Kit guide](../knowledge/product/articles/22435253930519-how-to-migrate-from-kit-to-beehiiv.md)). **Paid subscriptions are not available during the trial at all** ([trial article](../knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md)) | "Will I charge someone twice, or lose them?" Money anxiety | Very high for paid newsletters | The case does not say how many migrators have paid readers |
| 7 | Sender name and domain | Custom domains are not available during the trial, so the first send comes from beehiiv's shared domain. Once paid, a custom domain goes through Smart Warming for 6 to 8 weeks, and a big import extends it. Mailchimp movers are advised to leave out unengaged readers for the first 2 to 4 weeks ([trial article](../knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md), [Smart Warming](../knowledge/product/articles/14976017431319-smart-warming-and-how-it-applies-to-you.md), [Mailchimp guide](../knowledge/product/articles/19592149829399-how-to-migrate-from-mailchimp-to-beehiiv.md)) | "Will my readers recognise this email? Will it land in spam?" | High | No case data |
| 8 | Rebuild what the old tool did | Welcome emails and automations, signup forms on their own site, integrations. beehiiv's own FAQ says these "may need to be rebuilt". Automations run in the trial but stop after it without a paid plan ([migrate page](https://www.beehiiv.com/migrate), [live account](../knowledge/product/onboarding/live-account-observation-20261130.md)) | Overwhelmed by small decisions | Medium | Exit survey: "still setting up website or branding" 12%, not split by segment |
| 9 | Write the first post, often "we've moved" | Writing is the easy part. In the trial, test emails can go only to the owner, not to a partner or editor | Confident: they know how to write | Low | Median 3 days to the first post. 86% of those who start a post send a test |
| 10 | Send it to the whole list | The email audience must have active subscribers, or the post is blocked or goes web-only ([Review page](../knowledge/product/articles/31813557023255-options-on-the-review-page-of-the-post-flow.md)). The first big send to an imported list is when automated reviews can pause sending: high bounces and spam complaints are named triggers ([reviews and blocks](../knowledge/product/articles/43764493955991-understanding-account-reviews-and-blocks.md)) | Peak anxiety: "Please let this work" | **High** | 900 test, 690 publish. 360 started a post and never published |
| 11 | After the first send | Compare opens with the old platform, watch unsubscribes and spam, stop the old billing, decide whether to stay and pay | Relief, or regret if something broke | Medium | 250 pay within 90 days. Median 19 days from first post to payment, for all segments |

## Everything a migrator moves

Added 2 December 2026 after Eugene pointed out that the steps above miss podcasts, ads, tracking and paid readers. A migrator moves a working business, not just posts and a list. This table covers each part, from beehiiv's help center. The last column is the one that matters for the case: does it stand between them and the first post?

| What they move | What comes over | What does not | Plan needed | Blocks the first post? |
|---|---|---|---|---|
| **Readers** | Email, custom fields and tags, by CSV ([import](../knowledge/product/articles/4412705350679-how-to-import-free-subscribers-and-map-custom-fields-or-tags.md)) | Original signup dates, unless support adds them. Rejected addresses, with no list of who. Engagement history: the Mailchimp guide says to bring the member rating as a field and leave unengaged readers out for 2 to 4 weeks ([Mailchimp](../knowledge/product/articles/19592149829399-how-to-migrate-from-mailchimp-to-beehiiv.md), [Kit](../knowledge/product/articles/22435253930519-how-to-migrate-from-kit-to-beehiiv.md)) | Over 2,500 needs a paid plan, and the trial counts as Free | **Yes.** A held import leaves an empty audience |
| **Paid readers** | From Stripe: customers, prices and renewal dates. Readers keep their price on a trial until renewal ([paid import](../knowledge/product/articles/12231121444759-how-to-import-paid-subscribers.md)) | Gifted, free-access and app-store payers. Kit Stripe Express readers cannot move at all. Old billing must be stopped by hand | Paid plan. **Paid subscriptions are off during the trial** ([trial](../knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md)) | **Yes, for a paid newsletter.** Without tiers, paid posts cannot go out as paid, and imported paid posts become public |
| **Old posts** | Posts from Substack, Mailchimp, Ghost and WordPress, to the website only ([content import](../knowledge/product/articles/14492963813143-how-to-import-previous-content-into-beehiiv.md)) | Paywall positions, comments, audio and video posts, Mailchimp campaigns from the old builder | Any | No. But it may count as "published" in the case, which is an open question |
| **Podcast** | Episodes with the same IDs, so listening apps do not see duplicates ([podcast import](../knowledge/product/articles/39460221594647-importing-your-podcast-to-beehiiv.md)) | Download history. Old ad campaigns, advertisers and creative: only the ad-break timestamps can come ([podcasts with ads](../knowledge/product/articles/44479745846295-moving-your-podcast-to-beehiiv-with-existing-ads.md)). Paid-only feeds are not covered by the import guide | Any for hosting, within download limits. Ads need a paid plan | **Yes, for the first new episode.** It does not reach existing listeners until the redirect at the old host is live |
| **Newsletter sponsors and ads** | Nothing transfers. Own sponsors can keep running, since the Ad Network is not exclusive ([Ad Network FAQ](../knowledge/product/articles/17507491038231-ad-network-faq.md)) | Existing sponsor bookings and tracking. The Ad Network needs a paid plan, identity verification and a separate payout account. A publication with no posts sees mostly general offers | Paid plan. The sponsor storefront needs Pro ([storefront](../knowledge/product/articles/30651400536727-how-to-create-a-direct-sponsorship-storefront.md)) | No. But a sold sponsor slot can delay the first send until ads are set up |
| **Tracking** | Link tracking (UTM tags) is automatic on new posts ([UTM](../knowledge/product/articles/14492992521367-using-utm-parameter-tracking-with-beehiiv.md)) | All past open, click and download statistics. Website pixels (Meta, Google, TikTok) must be re-entered, and work on the website only, not in emails ([pixels](../knowledge/product/articles/35675931703575-setting-up-tracking-pixels-for-your-website.md)). Readers' acquisition source becomes "import" | Any. Extra scripts on pages need Pro | No. But there is no baseline to compare the first send against |
| **Signup forms and integrations** | New forms can be embedded on the migrator's own site ([forms](../knowledge/product/articles/12977090590487-creating-an-embedded-subscribe-form.md)) | Old forms keep feeding the old platform until replaced. Zaps and connections must be rebuilt ([integrations](../knowledge/product/articles/30302043994903-where-to-find-integrations.md)) | Any | No. But new readers can leak to the old tool during the switch |
| **Welcome emails and automations** | Templates exist. The first import shows a ready welcome automation in draft | Old sequences must be rebuilt by hand ([migrate page](https://www.beehiiv.com/migrate)) | Automations run in the trial but stop after it without a paid plan | No |
| **Domain and sender** | The domain connects through Entri. Substack post addresses carry over | The sending reputation: a new domain on beehiiv warms up over 6 to 8 weeks ([Smart Warming](../knowledge/product/articles/14976017431319-smart-warming-and-how-it-applies-to-you.md)) | **Custom domains are off during the trial** | Not strictly. But the first send goes out from beehiiv's shared domain, under a sender name readers may not recognise |
| **Community** | Members, by invite, and their paid access ([community migration](../knowledge/product/articles/42005010539671-migrating-your-paid-community-to-beehiiv.md)) | Posts, discussions, channels and comments | Paid tiers for paid access | No |

What the table says:

1. **Four things can block the first post: readers, paid readers, the podcast redirect, and, softly, the sender.** Three of them are tied to the trial: the 2,500 cap, no paid subscriptions and no custom domain. Why it matters: for a migrator, the trial is not a free taste of the product. It blocks the parts they need to send. Confidence: high for the rules.
2. **Everything else is lost history, not a blocker.** Past statistics, sign-up dates, comments, podcast downloads and sponsor tracking do not come over. A migrator cannot tell whether the first send on beehiiv did better or worse than before. Why it matters: this is a reason to doubt the move after the first send, which hits retention more than publishing. Confidence: high for what is lost, low for its effect.
3. **Money comes last.** Ads, the sponsor storefront and payouts all need a paid plan, identity verification and a separate payout account. Why it matters: the tools that pull a migrator to beehiiv, money above all, sit behind the same payment the trial asks for. Confidence: high.



1. **The import is held.** For a migrator above 2,500, the trial cannot deliver beehiiv's own promise that "your audience is live" after import. The cap appears only at the last import step, and nothing gets in until they pay or cut the list. A migrator with a held import sees an empty audience, which also blocks an email post. Confidence: high for the rules, unknown for how often it happens. Why it matters: for the median migrator, paying comes before the first send, not after it.
2. **The trial switches off exactly what a migrator needs to test.** The trial is Free plus some Pro features. It withholds the subscriber room, paid subscriptions, the custom domain and test sends to anyone else. Those are the four things that keep a newsletter running unchanged. Confidence: high, from the [trial article](../knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md). Why it matters: the trial seems built for someone starting from zero. A migrator cannot try the real move without paying.
3. **The first big send carries the most risk.** It goes to thousands of readers, from a new sender, on new infrastructure, right after a bulk import. Bulk imports and bounces are named review triggers. On Reddit, a writer suspended after a bulk import asked: "Why have an import function at all if they're just scrutinizing their customers?" ([Reddit notes](../knowledge/market/sentiment/reddit.md)). In the selected public complaints, 7 of 32 Reddit threads are about suspensions or weak support, and about 20 of roughly 60 one-star Trustpilot reviews describe account restrictions, some around the first send. These are selected complaints, not a rate. Why it matters: a paused send looks like "never published" in the metric.

Below these come the paid-reader move (very painful, but only for paid newsletters) and the rebuild of automations and forms (tedious, rarely blocking).

What the good stories have in common: a person helped. A Kit mover got an onboarding call and published right after migrating. A Substack mover with about 7,000 readers moved with a beehiiv engineer. About 12 positive Trustpilot reviews name the setup webinars ([threads](../knowledge/market/sentiment/threads.md), [Trustpilot notes](../knowledge/market/sentiment/trustpilot.md)). Confidence: medium, these are selected stories. Why it matters: the smooth path today runs through a human, which does not scale to 1,500 migrators a week.

## How it fits the case data, and where it does not

1. **Does an imported archive count as a published post?** Imported posts go live on the website on day one. In our crawl of 259 new publications, about 1 in 4 put 3 or more posts live on the same first day, most likely imports ([crawl sample](../knowledge/market/sentiment/crawl-sample.md)). If the case counts these, part of the migrators' 46% is imports, not new sends. If it does not, the 46% is real sends. Ask Jake. Why it matters: it decides whether migrators are really as healthy as the table says.
2. **The cap story strains against the numbers.** At least half of the 690 migrator publishers, so at least 345, sent to 4,800 subscribers or more. Only 250 migrators paid within 90 days. So at least 95 sent above the 2,500 cap without converting. Possible reasons: some start on a paid plan from day one and so never "convert", some come through sales, or the illustrative numbers are loose. Why it matters: the cap may block fewer people than the rules suggest. It must be explained before we build on it.
3. **Some migrators pay and still never publish.** Our model ([value per publisher](value-per-publisher.md)) puts about 50 of the 250 paying migrators among those who never published. That is a model, not case data. It fits a Reddit story: a user paid about $95 for 2 months, set up the domain and sent tests, but never moved the list ([Reddit notes](../knowledge/market/sentiment/reddit.md)). Why it matters: they may be people who paid at the held import and then stalled. They are likely the first to cancel.
4. **The 300 lost in onboarding have no explanation in the case.** Phone codes, identity checks before large imports, and the plain fact that some people only wanted to look are all possible. The case cannot tell them apart.
5. **The exit survey hides the migrators.** It is not split by segment. "Too few subscribers to bother" (24%) sounds like a beginner, but it is also literally true for a migrator whose import is held. Why it matters: ask for the survey by segment.
6. **The 14-day trial and the 14-day publishing window overlap.** 85% of first posts happen by day 14, and the trial lasts 14 days. A migrator whose import is held has to decide about paying inside that window.

## Challenged from four sides

- **A CEO lens.** The cap is also why migrators pay: they bring 250 of the 447 paying accounts. Removing the pain at step 5 for free could remove the reason to pay. So the fix should move the payment later, not remove it ([safe bets sizing](safe-bets-sizing.md)).
- **A deliverability lens.** The friction at steps 2, 5 and 10 protects every sender's reputation from bought or stale lists. Some of it is the product working as intended, not a bug.
- **A data lens.** Most "felt" columns rest on fewer than 50 public stories, chosen by the people who wrote them. The ranking of pains is a judgement, not a measurement.
- **A designer's lens.** beehiiv already asks list size at signup. Anyone answering 5-25k or more will certainly hit the cap, so the shock at step 5 is predictable on day one and could be handled before they upload anything ([playing field](playing-field.md)).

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
5. **Experiments, one per worst moment,** from a safe bet to a big swing.

The persona scorecard stays above as backup, in case the panel asks who beehiiv should go after.

## What to ask beehiiv

1. Does an imported archive count as a first non-test post in the case?
2. How many migrator imports are held each week, and what happens to those accounts?
3. How do 95 or more migrators send above the cap without paying?
4. The exit survey split by segment.
5. How many new migrators hit an account review before or at the first send?
6. Which platform each migrator comes from, and whether they charge readers.

## Bottom line

Migrators lose 300 a week before finishing onboarding and 360 a week who start a post but never publish it, while they write faster than anyone, with a median of 3 days to the first post. The worst moments are the held import (the trial's 2,500 cap against a median list of 4,800), a trial that withholds paid subscriptions, the custom domain and external test sends, and the first big send, when automated reviews can pause sending. beehiiv's own migrate page names the fears as losing readers, search traffic, paid readers and the domain, and promises "your audience is live" after import, which the trial cannot deliver above 2,500. The case data partly fits: at least 95 migrators sent above the cap without paying, and the case does not say whether imported archives count as published posts. beehiiv fits best the migrators leaving an email tool such as Mailchimp, and paid Substack writers past about $950 a month in paid revenue. For them the move, not the decision, is the hard part. Across everything a migrator moves, four parts can block the first post: readers, paid readers, the podcast redirect and the sender. Three of these are tied to the trial. Past statistics, sign-up dates, comments, podcast downloads and sponsor tracking are lost rather than blocking.
