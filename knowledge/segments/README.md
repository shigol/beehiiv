# beehiiv's customer segments: who they are, how many, and who pays

Last updated 2026-11-27. This reads beehiiv's own marketing site to see which customer groups it targets. Then it estimates how many accounts each group has and how much of the plan revenue each brings. Then it tests the estimates from six points of view and revises them. It does not solve the case.

Raw pages are in [archive/raw/segments/](../../archive/raw/segments/README.md). The sizing math is in [model.py](model.py), which anyone can rerun. The revenue side builds on [the revenue map](../revenue/README.md), which this file does not change.

## What beehiiv's own site says its segments are

1. **The menus and the footer name exactly four customer groups.** Both the "Solutions" menu and the footer list "Creators & Publishers", "Newsletter Businesses", "Media Companies" and "Marketing Teams". The menu defines Newsletter Businesses as "Established audiences (75k+ subscribers)" and Media Companies as "Editorial brands and newsrooms with a content portfolio". Beside them sit three groups that are not customers of the plans: advertisers ("Advertise with us"), affiliate partners ("Earn up to 60% commission") and creators who want sponsorships ("Become a creator partner"). Why it matters: beehiiv cuts its market by size and type of organisation, not by topic or by what the user wants to do. The case cuts signups by intent, so the two do not line up one to one. Confidence: high. Source: [beehiiv.com home page](https://www.beehiiv.com/), saved in [home-menus-footer-logos.md](../../archive/raw/segments/pages/home-menus-footer-logos.md).

2. **Only one of the four segment pages lets you sign up. The other three only offer "Talk to sales".** The Creators & Publishers link goes to [/newsletter-platform](https://www.beehiiv.com/newsletter-platform), which has 3 sign-up buttons and no sales button. [Newsletter Business](https://www.beehiiv.com/newsletter-business), [Media Companies](https://www.beehiiv.com/media-companies) and [Marketing Teams](https://www.beehiiv.com/marketing-teams) have 3, 3 and 4 "Talk to sales" buttons and no sign-up button. Why it matters: three of the four groups beehiiv names do not enter through the self-serve signup flow at all. The case's 10,000 signups a week are mostly the first group. Confidence: high. Source: the four pages, saved in [archive/raw/revenue/pages/](../../archive/raw/revenue/pages/).

3. **beehiiv's own demo form sorts leads by list size at 10,000 and 100,000 subscribers.** Under 10,000 subscribers goes to self-serve signup. 10,000 to 99,999 gets "Book a newsletter strategy session". 100,000 and up goes to the enterprise team. Why it matters: these are beehiiv's real internal lines between segments, and we use them below. Confidence: high. Source: the [pricing page](https://www.beehiiv.com/pricing) script, saved in [price-ladder-2026-11-27.md](../../archive/raw/revenue/price-ladder-2026-11-27.md).

4. **The logo wall shows mostly media brands: 9 of the 14 logos.** The logos are TIME, Newsweek, Boston Globe Media, TechCrunch, VICE, The Texas Tribune, Status, The Rebooting and Publish Press. Three are independent newsletters (Exec Sum, Arnold's Pump Club, Miss Excel). Two are companies (Ramp, Pinterest). Why it matters: the shop window shows newsrooms, but beehiiv's own data (finding 6) says software companies are a much bigger share of its largest accounts. The logos sell trust, not the customer mix. Confidence: high for the count. Source: [home page](https://www.beehiiv.com/) script, saved in [home-menus-footer-logos.md](../../archive/raw/segments/pages/home-menus-footer-logos.md).

5. **The newest case studies are about companies, podcasts and people leaving Substack. None is about a newsroom.** beehiiv lists 78 case studies. 57 carry a 2025 date, most of them 2025-04-07, which looks like a bulk move to a new site. 11 were published in the last 6 months, from 2026-05-29 to 2026-11-04. Four are companies using a newsletter for marketing: [Ramp](https://www.beehiiv.com/case-studies/ramp) (2026-11-04), [Experts Exchange](https://www.beehiiv.com/case-studies/experts-exchange), [Fiscal.ai](https://www.beehiiv.com/case-studies/fiscal-ai) and [Brex](https://www.beehiiv.com/case-studies/brex). Three of those four are finance technology firms. Three lead with a podcast ([For the Long Run](https://www.beehiiv.com/case-studies/for-the-long-run), [No Cap](https://www.beehiiv.com/case-studies/no-cap), [The Chief of Staff](https://www.beehiiv.com/case-studies/the-chief-of-staff)). Three left Substack ([The Small Bow](https://www.beehiiv.com/case-studies/the-small-bow), [AI Central](https://www.beehiiv.com/case-studies/ai-central), No Cap). The last newsroom stories are older: [Community Impact](https://www.beehiiv.com/case-studies/community-impact) (2026-03-18), [The Center Square](https://www.beehiiv.com/case-studies/the-center-square) (2026-02-18) and [The Texas Tribune](https://www.beehiiv.com/case-studies/the-texas-tribune) (2026-04-16). Why it matters: what marketing writes about now shows where beehiiv is pushing, and it is pushing toward brands and toward bundling podcasts and community. Confidence: high for the dates, medium for reading intent from them. Source: all 78 pages, saved in [archive/raw/segments/case-studies/](../../archive/raw/segments/case-studies/), with a date index in [case-studies-index.json](../../archive/raw/segments/case-studies-index.json).

6. **In beehiiv's own data on its 799 largest business accounts, software companies are the biggest group, at 35%. Media is about 17%.** The report [beehiiv for Enterprise 2026](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026) (dated 2026-10-25, data from September 2026) studied "4,755 custom domain publications across 799 of the largest business organizations on beehiiv, including 56 publications with more than 1 million subscribers". Its industry split: computer software 34.82%, professional training and coaching 10.32%, publishing 7.69%, entertainment 5.47%, capital markets 4.45%, consumer services 3.64%, broadcast media 3.44%, education management 2.83%, other 27.3%. This group's audience grew from 15 million in 2024 to 45 million in 2026. Why it matters: the biggest sales-led group is companies doing marketing, not newsrooms, even though the logos and the media pages suggest the opposite. Confidence: high, it is beehiiv's own data. The shares count organisations, not revenue. Source: [report](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026), saved in [blog-beehiiv-for-enterprise-2026.md](../../archive/raw/segments/pages/blog-beehiiv-for-enterprise-2026.md).

7. **Among independent newsletters, business, technology and AI are the biggest topics.** An outside study of 6,251 beehiiv newsletters, published 2026-11-10 by Featured, found business on 27.0%, technology on 16.8% and AI on 14.6%. Marketing, community, news and finance sit near 10% each. 16.1% offer paid subscriptions and 7.4% also run a podcast. Of the 470 that show a subscriber count, the median is 17,000, and 86 show 100,000 or more. Why it matters: even the creator segment leans to business topics, which is why beehiiv can sell the same tools to creators and to companies. Confidence: medium. The database favours active newsletters that want press, so it overstates big and busy ones. Source: [Featured study](https://www.helpareporter.com/news-releases/the-state-of-beehiiv-for-pr-what-6251-beehiiv-newsletters-tell-pr), saved in [featured-state-of-beehiiv-for-pr-2026-11-10.md](../../archive/raw/segments/pages/featured-state-of-beehiiv-for-pr-2026-11-10.md).

8. **The older "I am a" and "beehiiv for" pages are still live but no longer in the menus.** The sitemap still has 8 persona pages (writer, independent journalist, influencer, founder, publisher, startup, small business, newsroom) and 10 topic pages (fashion and beauty, journalism, podcasters, pop culture, crypto, sports, business, food, content creators, fitness). All load, but no menu links to them. Why it matters: beehiiv moved from persona and topic segments to four segments by organisation size. Confidence: high. Source: [sitemap](https://www.beehiiv.com/sitemap.xml), saved in [sitemap-urls-2026-11-27.txt](../../archive/raw/revenue/sitemap-urls-2026-11-27.txt).

## beehiiv's own counts do not agree with each other

These are the numbers the estimates must fit. They are all beehiiv's own, and they measure different things.

| What is counted | Number | Source |
|---|---|---|
| Publications ever created | 188,000+ | [about page](https://www.beehiiv.com/about) |
| "Publishers, creators, and brands" | 135,000+ | [beehiiv for business](https://www.beehiiv.com/beehiiv-for/business) |
| "Businesses" | 130,000 | [case studies page](https://www.beehiiv.com/case-studies) |
| Active users | 60,000+ (November 2026) | [Big Desk Energy, chapter 5](https://mail.bigdeskenergy.com/p/chapter-5) |
| "Customers" behind the 4.9 rating | 28,479 | [home page](https://www.beehiiv.com/) |
| Paying customers | 15,000 to 20,000 (July 2026) | [Tyler on Channels with Peter Kafka](https://pod.wave.co/podcast/channels-with-peter-kafka/substack-wants-to-become-a-social-network-beehiiv-wants-to-stay-invisible) |
| Plan revenue a month | $3 million (November 2026) | [Big Desk Energy, chapter 5](https://mail.bigdeskenergy.com/p/chapter-5) |
| Largest business accounts studied | 799 organisations, 4,755 publications | [beehiiv for Enterprise 2026](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026) |

Why it matters: "135,000 customers" on a page is publications, not payers. Only about 1 in 10 publications belongs to a paying account. Confidence: high.

## Who is signing up now: the case data by segment

The case gives the self-serve flow. It covers the 10,000 signups a week, so it leaves out most of the sales-led segments. The arithmetic is in [model.py](model.py).

| Group in the case | Share of signups | Share of new paying users | Share of new monthly revenue |
|---|---|---|---|
| Migrating | 15% | 56% | 70% |
| Experienced | 14% | 17% | 15% |
| No experience | 53% | 24% | 12% |
| Business or brand | 5% | 2% | 2.5% |
| Just exploring | 13% | 1.5% | 0.7% |

The case gives a paid revenue per user of $49 to $135 a month. The average new paying user brings about $95 a month. The average across all paying customers is about $170 a month ($3 million spread over about 17,500). Why it matters: the gap between $95 and $170 is the sales-led segments plus lists that grow and move up the price ladder. A new self-serve customer is worth about half an average customer on day one. Confidence: high for the case arithmetic, medium for the $170, because the customer count is a range. Sources: [case PDF](../../case/Growth_PM_Case_study.pdf), [chapter 5](https://mail.bigdeskenergy.com/p/chapter-5), [Kafka](https://pod.wave.co/podcast/channels-with-peter-kafka/substack-wants-to-become-a-social-network-beehiiv-wants-to-stay-invisible).

The "business or brand" group in the case is the small self-serve tail of the Marketing Teams segment. It is 5% of signups and 2.5% of new monthly revenue. The large brands come in through sales, so the case does not show them.

## Estimate: size and revenue of each segment

We split beehiiv's four segments into six, along beehiiv's own lines at 10,000 and 75,000 subscribers. Everything in the "accounts" and "average a month" columns is our assumption, chosen to fit the public totals above. The table shows the revised middle case after the challenges below.

| Segment (beehiiv's name) | Paying accounts | Average a month | Plan revenue a year | Share of plan revenue | Range |
|---|---|---|---|---|---|
| Creators under 10,000 subscribers (Creators & Publishers) | about 11,000 (62%) | $90 | $11.9M | 32% | $7.6M to $16.4M |
| Creators with 10,000 to 75,000 (Creators & Publishers) | about 4,500 (25%) | $200 | $10.8M | 29% | $6.1M to $17.3M |
| Newsletter businesses, 75,000 and up | about 550 (3%) | $800 | $5.3M | 14% | $2.9M to $9.2M |
| Brands, large and sales-led (Marketing Teams) | about 370 (2%) | $900 | $4.0M | 11% | $2.2M to $8.1M |
| Media companies | about 250 (1.4%) | $1,200 | $3.6M | 10% | $1.4M to $14.4M |
| Brands, small and self-serve (Marketing Teams) | about 1,000 (6%) | $135 | $1.6M | 4% | $0.8M to $2.5M |
| Total | about 17,700 | about $175 | $37.2M | | public: 15,000 to 20,000 payers, $36M |

How each row was built:
- **Creators under 10,000.** This is nearly all of the 188,000 publications and nearly all free users. Lite costs $49 to $119 a month and Pro $95 to $199 in this band on yearly billing, and about 20% more on monthly ([pricing](https://www.beehiiv.com/pricing), [price ladder](../../archive/raw/revenue/price-ladder-2026-11-27.md)). The case's new paying users bring $49 (no experience) and $82 (experienced). We assume $90, because the trial puts many on Pro and many pay monthly.
- **Creators with 10,000 to 75,000.** On the price ladder, 25,000 subscribers costs $169 on Lite and $299 on Pro a year. We assume about 4,500 accounts from a common pattern for list sizes, where each tenfold rise in size cuts the count by about 8 to 12 times. We start that pattern from the 56 publications with more than a million subscribers ([enterprise report](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026)).
- **Newsletter businesses.** The same pattern gives about 600 to 800 publications above 100,000 subscribers, and about 800 to 1,100 above 75,000. We give about 60% of them to independents, which leaves about 550 accounts. Pro costs $499 at 75,000 and $869 at 250,000 a month on yearly billing. Above that the price is custom.
- **Media companies.** beehiiv says it serves "hundreds of leading publishers" ([media page](https://www.beehiiv.com/media-companies)). Publishing, broadcast media and entertainment are 16.6% of the 799 largest accounts, about 130 organisations. Adding a share of "other" gives about 200. We use 250. They run many newsletters each: TIME moved 13 newsletters with more than 2 million subscribers ([report](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026)).
- **Large brands.** Software, capital markets, consumer services and education management are 45.7% of the 799, about 365 organisations. We use 370. Brex says its newsletter costs about $2,500 a month in all, platform and content together ([Brex case study](https://www.beehiiv.com/case-studies/brex)).
- **Small brands.** The case has 500 business signups a week, of whom 1.6% pay, at $135. That is about 420 new paying brands a year. If they stay 2 to 3 years, that gives about 1,000.

## The order, biggest to smallest

**By number of publications.** Creators under 10,000 make up well over 95% of the 188,000 publications. Then creators with 10,000 to 75,000 (a few thousand). Then the sales-led groups, which hold 4,755 publications between them, about 2.5% of the total ([report](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026)). Confidence: medium.

**By paying accounts.** Small creators (62%), then mid-sized creators (25%), then small brands (6%), then newsletter businesses (3%), large brands (2%) and media companies (1.4%). Confidence: medium for the order, low for the exact shares.

**By plan revenue.** Two tiers, not a strict order. Individual creators under 75,000 bring about 60%, split roughly evenly between small and mid-sized. The three sales-led groups (newsletter businesses, large brands, media) bring about 35%, from about 1,200 accounts, which is 7% of payers. Small brands bring about 4%. Inside each tier the ranges overlap too much to rank. Confidence: low for the shares, medium for the two tiers.

## Six points of view on these estimates

**A skeptical investor.** "Your counts of big lists come from a pattern you chose." That is fair, so we checked it. In the Featured study, 86 newsletters show 100,000 or more and 6 show a million or more ([Featured](https://www.helpareporter.com/news-releases/the-state-of-beehiiv-for-pr-what-6251-beehiiv-newsletters-tell-pr)). That is about 14 times as many per tenfold step, a bit above the 8 to 12 we used. So our count above 100,000 may be a little low, and newsletter businesses may be a little bigger than shown. The investor's real worry is concentration: about 7% of accounts bring about 35% of plan revenue. Revision: none to the numbers. We added the concentration point. Confidence: medium.

**A CFO.** "Your sales-led groups add up to about $14 million. The revenue map puts Enterprise at $5 million to $10 million." Not every sales-led account is on Enterprise, since Pro goes up to 250,000 subscribers. Even so, the first pass was high. Revision: we cut the media average from $1,500 to $1,200 a month. We raised small creators from $85 to $90, because many pay monthly, which costs about 20% more. Confidence: low for both averages. Source: [revenue map](../revenue/README.md).

**Tyler.** "Migrators are the money." The case agrees: migrators are 15% of signups but 70% of new monthly revenue from self-serve. In our table, migrators are spread across every creator row, so the table hides them. He would also add ads. The pricing page shows average ad earnings of $39 a month at 2,500 subscribers and $400 at 100,000 ([price ladder](../../archive/raw/revenue/price-ladder-2026-11-27.md)). So ad money ($10 million to $13 million gross, from the [revenue map](../revenue/README.md)) leans even harder to newsletter businesses and media than plan fees do. Revision: no change to plan revenue. Counting ads would move newsletter businesses and media up. Confidence: medium.

**Darren, the CMO.** "Where are we spending?" Three of the four segment pages only sell through sales. The Marketing Teams page is the longest, at about 1,100 words. 4 of the 11 newest case studies are brands, and 0 are newsrooms. So marketing is aiming at brands, which bring about 15% of plan revenue today. Revision: none. This is about direction, not size. Confidence: medium.

**A competitor at Substack or Kit.** "Your biggest segment by count is the one we fight for." Substack wins small writers with its reader network, which beehiiv's own comparison page admits. Kit's free plan sells paid newsletters up to 10,000 subscribers. So the small-creator segment is the most contested, and the one where beehiiv earns the least per account ($90). Revision: none. Confidence: medium. Source: [market](../market/README.md).

**A data analyst.** Four weak spots. First, the 799-account industry shares count organisations, not money. A media group like TIME is worth more than a software firm with one newsletter. Second, we split "other" (27.3%) evenly by hand. Third, the paying count is from July, and the revenue is from November. Fourth, the case figures are "directionally representative", not exact. Revision: we report revenue as two tiers rather than six ranks, and we widened the media range to $1.4 million to $14.4 million. Confidence: the ranges, not the middle numbers, are the real result.

## A second way beehiiv splits customers: is the content the product?

Eugene noticed that beehiiv also splits customers by the role content plays, the way Riverside does. The line is in beehiiv's own [Enterprise 2026 report](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026), right after it describes its 799 largest accounts: "This sample includes both content-led businesses and businesses that use content to educate, nurture, and drive adoption of other offerings, from software and professional services to consumer goods." The same report then sorts those accounts into three groups: "Non-Media Companies: Connecting Content to the Customer Journey", "Media Brands: Operating Publishing Portfolios at Scale" and "Large Independent Newsletters: Turning One Publication Into a Company". A few lines later the report says what each group does with content: "Media brands are running publishing portfolios. Computer software companies are using content to attract, educate, and onboard customers. Independent publishers are adding products, events, subscriptions, and communities around their work." Saved in [blog-beehiiv-for-enterprise-2026.md](../../archive/raw/segments/pages/blog-beehiiv-for-enterprise-2026.md). Confidence: high.

That gives each of beehiiv's sales-led groups a job for its content. Media brands use beehiiv to run many titles at once: TIME moved 13 newsletters, Community Impact runs more than 40 markets ([report](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026), [Community Impact](https://www.beehiiv.com/case-studies/community-impact)). Software companies use it as a step in winning and onboarding customers: more than 50,000 Fiscal.ai customers have gone through its onboarding emails ([Fiscal.ai](https://www.beehiiv.com/case-studies/fiscal-ai)). Independent publishers grow from one newsletter into a bundle of products: Stark Raving Dad launched a paid community five weeks after moving and had close to 300 paying members in the first month ([Stark Raving Dad](https://www.beehiiv.com/case-studies/stark-raving-dad)). Why it matters: each group buys beehiiv for a different reason, which is why the menus give each one its own page. Confidence: high for the quotes, medium for the reading.

So there are two kinds of customer:
- **Content is the product.** The newsletter, podcast or community is what the customer sells, through subscriptions, ads, sponsors or digital products. In the menus this is Creators & Publishers, Newsletter Businesses and Media Companies.
- **Content sells something else.** A company runs a newsletter to win, teach or keep customers for its software, services or goods. Brex, Ramp and Fiscal.ai are examples. In the menus this is Marketing Teams. Coaches and consultants who use a newsletter to sell their services sit here too, even though they sign up like creators.

How the two kinds map onto our estimate:

| | Content is the product | Content sells something else |
|---|---|---|
| Menu segments | Creators & Publishers, Newsletter Businesses, Media Companies | Marketing Teams |
| Our rows | creators under 10,000 and 10,000 to 75,000, newsletter businesses, media | large brands, small brands |
| Share of paying accounts | about 92% | about 8% |
| Share of plan revenue | about 85% | about 15% |
| Share of the 799 largest accounts, by industry | publishing, entertainment and broadcast media: 16.6% | software, capital markets, consumer services, education management: 45.7%. With training and coaching: 56% |

The remaining 27.3% of the largest accounts are "other", so we cannot place them. Sources: [report](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026), [model.py](model.py).

What this shows:

1. **Among the largest accounts, most use content to sell something else. Across all payers, most sell the content itself.** At least 56% of the 799 largest accounts are companies or service firms, and at most about 44% are content-led. But across all payers, the content-led kind is about 92% of accounts and 85% of plan revenue. Why it matters: the second kind is small in number but heavy at the top, and it is where the sales team and the newest case studies point. Confidence: high for the 799 shares, low for the overall shares.

2. **The line between the two runs through the creator segment too.** Professional training and coaching is 10.3% of the 799 largest accounts. On the creator side, the Featured study tags 27.0% of beehiiv newsletters "business" and 10.5% "marketing" ([Featured](https://www.helpareporter.com/news-releases/the-state-of-beehiiv-for-pr-what-6251-beehiiv-newsletters-tell-pr)). Some of those writers sell consulting or coaching rather than the newsletter. If about 1 in 6 creator accounts works this way, the "content sells something else" share of plan revenue rises from about 15% to about 25%. That 1 in 6 is our guess. Confidence: low.

3. **The two kinds want different things from a first post.** For a content-led creator, the post is the product. For a company, the post is a channel, and the case's own numbers show the gap. The "business or brand" group pays the most ($135 a month) but only 1.6% pay, and it has the fewest paying users for each publisher of any group ([case data](../../case/data/README.md)). Why it matters: the case metric, a first published post, fits the content-led kind much better than the other. This is a reading of the data, not a recommendation. Confidence: medium.

4. **The two kinds earn beehiiv money in different ways.** Content-led customers can earn through the Ad Network, Boosts and paid subscriptions, where beehiiv takes a cut of ads and Boosts. Companies mostly pay plan fees. The Marketing Teams page does pitch the Ad Network as "a revenue line on its own" ([marketing teams page](https://www.beehiiv.com/marketing-teams)), but its main promise is cutting email costs by "50 to 75%". Why it matters: counting ad money, the content-led share is even higher than 85%. Confidence: medium.

## The four boxes: individual or company, content as the business or content for engagement

Eugene sketched a two-by-two grid. One side asks who the customer is: an individual or a company. The other asks what the content is for: it is the business itself, or it keeps an audience engaged so they buy something else. Below we fill each box from the estimate above. All shares are of about 17,700 paying accounts and $37 million of plan revenue a year. They come from [model.py](model.py) and the assumptions under "Estimate" above.

One split is our guess. We do not know how many creators sell coaching, consulting or a company's product rather than the newsletter itself. We assume about 1 in 6. Newsletter businesses with 75,000 subscribers or more go in the company row, because beehiiv's own report describes them as "Turning One Publication Into a Company" ([Enterprise 2026 report](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026)).

| | Content as the business | Content for engagement |
|---|---|---|
| **Individual** | **73% of accounts, 51% of plan revenue.** Who: solo writers, podcasters and creators who sell subscriptions, ads, sponsors or digital products. Examples: [Out of Your League](https://www.beehiiv.com/case-studies/out-of-your-league), [Stark Raving Dad](https://www.beehiiv.com/case-studies/stark-raving-dad), [Extra Points](https://www.beehiiv.com/case-studies/extra-points). **Accounts:** about 12,900 (73%). **Plan revenue:** about $18.9M (51%), about $120 an account a month. | **15% of accounts, 10% of plan revenue.** Who: coaches, consultants and founders whose newsletter sells their services or company. Examples: [Open Source CEO](https://www.beehiiv.com/case-studies/open-source-ceo), where Athyna's CEO says up to 17% of the company's pipeline traces back to his newsletter and wider audience, and Tyler's own Big Desk Energy, which brought beehiiv about 16,000 signups ([CMO notes](../cmo/README.md)). **Accounts:** about 2,600 (15%). **Plan revenue:** about $3.8M (10%), about $120 an account a month. |
| **Company** | **4.5% of accounts, 24% of plan revenue.** Who: media companies and newsletter businesses. Examples: [TIME](https://www.beehiiv.com/case-studies/time), [TechCrunch](https://www.beehiiv.com/case-studies/techcrunch), [Milk Road](https://www.beehiiv.com/case-studies/milk-road), [Morning Brew](https://www.beehiiv.com/case-studies/morning-brew). **Accounts:** about 800 (4.5%). **Plan revenue:** about $8.9M (24%), about $930 an account a month. | **8% of accounts, 15% of plan revenue.** Who: software, finance and consumer companies doing marketing. Examples: [Ramp](https://www.beehiiv.com/case-studies/ramp), [Brex](https://www.beehiiv.com/case-studies/brex), [Fiscal.ai](https://www.beehiiv.com/case-studies/fiscal-ai), [Experts Exchange](https://www.beehiiv.com/case-studies/experts-exchange). **Accounts:** about 1,400 (8%). **Plan revenue:** about $5.6M (15%), about $340 an account a month. |

Confidence: medium for who belongs in each box, low for every share. The individual row depends on the 1 in 6 guess. If it were 1 in 10, the top-left box would gain about 4 points of revenue from the top-right one.

What a first post means in each box:

- **Individual, content as the business.** The post is the product, and the first one goes to almost no one. Writers with no experience have a median of 12 subscribers at their first send ([case data](../../case/data/README.md)). This box holds most of the case's no-experience, experienced and exploring signups. Why it matters: the case metric, a first published post, fits this box best. Confidence: medium.
- **Individual, content for engagement.** The post is a way to win clients, so success is replies and bookings, not list size. The case does not separate this group. Part of it probably sits in the 13% of signups who come for digital products, of whom only 8.1% publish ([case funnel](../../case/funnel.md)). Why it matters: this box is invisible in the case data. Confidence: low.
- **Company, content as the business.** The first post on beehiiv is usually the first send to a list that already exists. The median migrator's first send goes to 4,800 subscribers ([case data](../../case/data/README.md)). Most of these accounts come in through sales, outside the 10,000 weekly signups. Why it matters: for them a first post is a step in a move from another platform, not a sign of a new habit. Confidence: medium.
- **Company, content for engagement.** The post is a marketing channel. The case's business group publishes at 14% and pays at only 1.6%, but at $135 a month, the highest of any group, and it has the fewest paying users for each publisher ([case data](../../case/data/README.md)). Why it matters: for this box, publishing tells you the least about whether they will pay. Confidence: medium.

## What the four boxes really split (2026-11-27)

Treat the examples as types, not as beehiiv customers: Lenny's (a person whose newsletter is the business), Shreyas Doshi (a person whose writing sells advice and courses), TIME (a company that sells content) and Brex (a company that uses content to sell software).

0. **How Eugene defines the axes (2026-11-27).** The columns describe the customer's own business. Either content is the main thing they sell, as with TIME or Lenny's, or content is a lever that wins and nurtures leads for the real business, as with a consultant like Shreyas Doshi or a software company like Brex. The yes-or-no test: if the content stopped, would the main revenue stop? The rows describe who the customer is: a company, or an individual. An individual may have a small team, but the business is built around one person. Points 1 to 3 below are consequences of these axes for beehiiv, not their definition.
1. **The columns decide how beehiiv can earn from a customer.** Only the "content is the business" column can use the Ad Network, Boosts and paid subscriptions, where beehiiv takes a cut. The lever column pays plan fees, and the Marketing Teams page leads with cutting email costs by "50 to 75%". Why it matters: the left column carries beehiiv's second engine, the ad marketplace, and the right column does not. Confidence: medium.
2. **The rows decide how a customer buys.** Of beehiiv's four segment pages, only the creator page lets you sign up. The three company pages only offer "Talk to sales". Why it matters: the top row is the self-serve funnel the case measures, and the bottom row mostly arrives through sales and is outside the 10,000 weekly signups. Confidence: high.
3. **So the grid is beehiiv's business in one picture.** The top left is self-serve with every way to earn, about half of plan revenue. The bottom left is sales-led with the highest value, about $930 an account a month. The bottom right is sales-led and pays fees only. The top right is self-serve, pays fees only, and has no page of its own in beehiiv's menus. Confidence: medium.
4. **A first post means something different in each box.** In the top left it is the product. In the bottom left it is usually a step in moving an existing list. In the two lever boxes it is a marketing channel, and success is leads or sales, not posting. Why it matters: the case metric fits the top left best. Confidence: medium.
5. **The grid hides the strongest predictor: whether the customer already has an audience.** Both no-experience writers (53% of signups, 14% publish) and migrators (15% of signups, 46% publish) sit in the top left. beehiiv's own demo form splits leads at 10,000 and 100,000 subscribers. Why it matters: the top-left box is two very different groups. Confidence: high.
6. **The rows are not fully yes or no.** A person's newsletter can become a company, as Milk Road and Morning Brew did. A cleaner test is whether the brand is a person's name or a company's. Confidence: medium.

## What is still unknown

- How many paying accounts beehiiv has in each plan, and how many are on Enterprise. Nothing public says.
- How beehiiv itself labels accounts. The case uses intent at signup. The site uses organisation type. The Enterprise report uses the role of content. We do not know which one its data team uses.
- How many creators use their newsletter to sell services rather than the newsletter itself.
- How many signups come through sales. The case covers self-serve only.

## Bottom line

beehiiv's site names four customer groups, but only creators and publishers can sign up on their own, so the case's 10,000 weekly signups are mostly that one group. beehiiv also splits customers by what the content is for: the business itself, or a way to sell something else. In that grid the column decides whether beehiiv can earn from ads and Boosts, and the row decides whether the customer signs up alone or through sales. In a two-by-two of individual or company against those two purposes, individuals whose content is the business are about 73% of paying accounts but only about 51% of plan revenue. Media companies and newsletter businesses are about 4.5% of accounts but about 24% of revenue, and companies doing marketing are about 8% of accounts and 15% of revenue.
