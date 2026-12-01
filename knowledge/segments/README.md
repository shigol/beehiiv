# beehiiv's customer segments: who they are, how many, and who pays

Last reviewed 2026-11-30. **The tables below are assumption-driven scenarios, not measured customer or revenue shares.** Public totals do not identify the segment distribution, and marketing routes do not establish actual acquisition paths. See [audit](../audit/strategy-audit.md). This reads beehiiv's own marketing site to see which customer groups it targets. Then it estimates how many accounts each group has and how much of the plan revenue each brings. Then it tests the estimates from six points of view and revises them. It does not solve the case.

Raw pages are in [archive/raw/segments/](../../archive/raw/segments/README.md). The sizing math is in [model.py](model.py), which anyone can rerun. The revenue side builds on [the revenue map](../revenue/README.md), which this file does not change.

## Solo creators moving from Substack

The [migration journey](SUBSTACK-MIGRATION-JOURNEY.md) maps a creator with a website, newsletter, podcast, paid readers and sponsors. It separates documented requirements from proposed difficulty and stress ratings. A second challenge adds follower portability, reader habits, community history, import-triggered messages, advertising payouts and sending readiness. Reviewed 1 December 2026.

## What beehiiv's own site says its segments are

1. **The menus and the footer name exactly four customer groups.** Both the "Solutions" menu and the footer list "Creators & Publishers", "Newsletter Businesses", "Media Companies" and "Marketing Teams". The menu defines Newsletter Businesses as "Established audiences (75k+ subscribers)" and Media Companies as "Editorial brands and newsrooms with a content portfolio". Beside them sit three groups that are not customers of the plans: advertisers ("Advertise with us"), affiliate partners ("Earn up to 60% commission") and creators who want sponsorships ("Become a creator partner"). Why it matters: beehiiv cuts its market by size and type of organisation, not by topic or by what the user wants to do. The case cuts signups by intent, so the two do not line up one to one. Confidence: high. Source: [beehiiv.com home page](https://www.beehiiv.com/), saved in [home-menus-footer-logos.md](../../archive/raw/segments/pages/home-menus-footer-logos.md).

2. **Only one of the four segment pages lets you sign up. The other three only offer "Talk to sales".** The Creators & Publishers link goes to [/newsletter-platform](https://www.beehiiv.com/newsletter-platform), which has 3 sign-up buttons and no sales button. [Newsletter Business](https://www.beehiiv.com/newsletter-business), [Media Companies](https://www.beehiiv.com/media-companies) and [Marketing Teams](https://www.beehiiv.com/marketing-teams) have 3, 3 and 4 "Talk to sales" buttons and no sign-up button. Why it matters: these pages promote sales assistance. Any group can still reach the general signup flow; the page CTAs do not identify the case’s actual acquisition mix. Confidence: high. Source: the four pages, saved in [archive/raw/revenue/pages/](../../archive/raw/revenue/pages/).

3. **beehiiv's own demo form sorts leads by list size at 10,000 and 100,000 subscribers.** Under 10,000 subscribers goes to self-serve signup. 10,000 to 99,999 gets "Book a newsletter strategy session". 100,000 and up goes to the enterprise team. Why it matters: these are observed routing thresholds for that demo form, not necessarily the internal segmentation, and we use them below. Confidence: high. Source: the [pricing page](https://www.beehiiv.com/pricing) script, saved in [price-ladder-2026-11-27.md](../../archive/raw/revenue/price-ladder-2026-11-27.md).

4. **The logo wall shows mostly media brands: 9 of the 14 logos.** The logos are TIME, Newsweek, Boston Globe Media, TechCrunch, VICE, The Texas Tribune, Status, The Rebooting and Publish Press. Three are independent newsletters (Exec Sum, Arnold's Pump Club, Miss Excel). Two are companies (Ramp, Pinterest). Why it matters: the shop window shows newsrooms, but beehiiv's own data (finding 6) says software companies are a much bigger share of its largest accounts. The logos sell trust, not the customer mix. Confidence: high for the count. Source: [home page](https://www.beehiiv.com/) script, saved in [home-menus-footer-logos.md](../../archive/raw/segments/pages/home-menus-footer-logos.md).

5. **The newest case studies are about companies, podcasts and people leaving Substack. None is about a newsroom.** beehiiv lists 78 case studies. 57 carry a 2025 date, most of them 2025-04-07, which looks like a bulk move to a new site. 11 were published in the last 6 months, from 2026-05-29 to 2026-11-04. Four are companies using a newsletter for marketing: [Ramp](https://www.beehiiv.com/case-studies/ramp) (2026-11-04), [Experts Exchange](https://www.beehiiv.com/case-studies/experts-exchange), [Fiscal.ai](https://www.beehiiv.com/case-studies/fiscal-ai) and [Brex](https://www.beehiiv.com/case-studies/brex). Three of those four are finance technology firms. Three lead with a podcast ([For the Long Run](https://www.beehiiv.com/case-studies/for-the-long-run), [No Cap](https://www.beehiiv.com/case-studies/no-cap), [The Chief of Staff](https://www.beehiiv.com/case-studies/the-chief-of-staff)). Three left Substack ([The Small Bow](https://www.beehiiv.com/case-studies/the-small-bow), [AI Central](https://www.beehiiv.com/case-studies/ai-central), No Cap). The last newsroom stories are older: [Community Impact](https://www.beehiiv.com/case-studies/community-impact) (2026-03-18), [The Center Square](https://www.beehiiv.com/case-studies/the-center-square) (2026-02-18) and [The Texas Tribune](https://www.beehiiv.com/case-studies/the-texas-tribune) (2026-04-16). Why it matters: what marketing writes about now shows where beehiiv is pushing, and it is pushing toward brands and toward bundling podcasts and community. Confidence: high for the dates, medium for reading intent from them. Source: all 78 pages, saved in [archive/raw/segments/case-studies/](../../archive/raw/segments/case-studies/), with a date index in [case-studies-index.json](../../archive/raw/segments/case-studies-index.json).

6. **In beehiiv's own data on its 799 largest business accounts, software companies are the biggest group, at 35%. Media is about 17%.** The report [beehiiv for Enterprise 2026](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026) (published 2026-09-23, data pull in September 2026) studied "4,755 custom domain publications across 799 of the largest business organizations on beehiiv, including 56 publications with more than 1 million subscribers". Its industry split: computer software 34.82%, professional training and coaching 10.32%, publishing 7.69%, entertainment 5.47%, capital markets 4.45%, consumer services 3.64%, broadcast media 3.44%, education management 2.83%, other 27.3%. This group's audience grew from 15 million in 2024 to 45 million in 2026. Why it matters: software is the largest reported industry in this selected business cohort. Industry does not establish content monetization, acquisition route, or the mix across all customers. Confidence: high for the reported industry shares, unknown for those extrapolations. The shares count organisations, not revenue. Source: [report](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026), saved in [blog-beehiiv-for-enterprise-2026.md](../../archive/raw/segments/pages/blog-beehiiv-for-enterprise-2026.md).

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

Why it matters: "135,000 customers" on a page is publications, not payers. The ratio of payers to publications cannot establish how many publications belong to paying accounts, because one account can operate multiple publications and the dates differ. Confidence: high for that limitation.

## Who is signing up now: the case data by segment

The case supplies a signup cohort. It does not establish which customer types or sales-assisted routes are excluded. The arithmetic is in [model.py](model.py).

| Group in the case | Share of signups | Share of new paying users | Share of new monthly revenue |
|---|---|---|---|
| Migrating | 15% | 56% | 70% |
| Experienced | 14% | 17% | 15% |
| No experience | 53% | 24% | 12% |
| Business or brand | 5% | 2% | 2.5% |
| Just exploring | 13% | 1.5% | 0.7% |

The case gives paid revenue per user of $49 to $135 a month and an average new paying user of about $95 a month. Dividing November's reported $3 million monthly plan revenue by the midpoint of July's 15,000–20,000 paying-customer range gives about $170, but this combines different dates and potentially different account definitions. It is not a measured contemporaneous average. Sales assistance, list growth, plan mix, billing mix and changed customer counts are possible explanations for the difference; their contributions are unknown. Confidence: high for the case arithmetic, low for comparing it with that public-data ratio. Sources: [case PDF](../../case/Growth_PM_Case_study.pdf), [chapter 5](https://mail.bigdeskenergy.com/p/chapter-5), [Kafka](https://pod.wave.co/podcast/channels-with-peter-kafka/substack-wants-to-become-a-social-network-beehiiv-wants-to-stay-invisible).

The case's "business or brand" group is 5% of signups and about 2.5% of implied new monthly revenue. Its overlap with the site's Marketing Teams segment, account sizes and acquisition routes are unknown. Calling it a small self-serve tail would be an assumption.

## Estimate: size and revenue of each segment

We split beehiiv's four segments into six, along beehiiv's own lines at 10,000 and 75,000 subscribers. Everything in the "accounts" and "average a month" columns is our assumption, chosen to fit the public totals above. The table shows the revised middle case after the challenges below.

| Segment (beehiiv's name) | Paying accounts | Average a month | Plan revenue a year | Share of plan revenue | Range |
|---|---|---|---|---|---|
| Creators under 10,000 subscribers (Creators & Publishers) | about 11,000 (62%) | $90 | $11.9M | 32% | $7.6M to $16.4M |
| Creators with 10,000 to 75,000 (Creators & Publishers) | about 4,500 (25%) | $200 | $10.8M | 29% | $6.1M to $17.3M |
| Newsletter businesses, 75,000 and up | about 550 (3%) | $800 | $5.3M | 14% | $2.9M to $9.2M |
| Brands, large (assumed Marketing Teams) | about 370 (2%) | $900 | $4.0M | 11% | $2.2M to $8.1M |
| Media companies | about 250 (1.4%) | $1,200 | $3.6M | 10% | $1.4M to $14.4M |
| Brands, small (assumed Marketing Teams) | about 1,000 (6%) | $135 | $1.6M | 4% | $0.8M to $2.5M |
| Total | about 17,700 | about $175 | $37.2M | | public: 15,000 to 20,000 payers, $36M |

How each row was built:
- **Creators under 10,000.** The fraction of all publications or free users in this band is unknown. Lite costs $49 to $119 a month and Pro $95 to $199 in this band on yearly billing, and about 20% more on monthly ([pricing](https://www.beehiiv.com/pricing), [price ladder](../../archive/raw/revenue/price-ladder-2026-11-27.md)). The case's new paying users bring $49 (no experience) and $82 (experienced). We assume $90, because the trial puts many on Pro and many pay monthly.
- **Creators with 10,000 to 75,000.** On the price ladder, 25,000 subscribers costs $169 on Lite and $299 on Pro per month equivalent, billed annually. We assume about 4,500 accounts from a common pattern for list sizes, where each tenfold rise in size cuts the count by about 8 to 12 times. We start that pattern from the 56 publications with more than a million subscribers ([enterprise report](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026)).
- **Newsletter businesses.** The same pattern gives about 600 to 800 publications above 100,000 subscribers, and about 800 to 1,100 above 75,000. We give about 60% of them to independents, which leaves about 550 accounts. Pro costs $499 at 75,000 and $869 at 250,000 a month on yearly billing. Above that the price is custom.
- **Media companies.** beehiiv says it serves "hundreds of leading publishers" ([media page](https://www.beehiiv.com/media-companies)). Publishing, broadcast media and entertainment are 16.6% of the 799 largest accounts, about 130 organisations. Adding a share of "other" gives about 200. We use 250. They run many newsletters each: TIME moved 13 newsletters with more than 2 million subscribers ([report](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026)).
- **Large brands.** Software, capital markets, consumer services and education management are 45.7% of the 799, about 365 organisations. We use 370. Brex says its newsletter costs about $2,500 a month in all, platform and content together ([Brex case study](https://www.beehiiv.com/case-studies/brex)).
- **Small brands.** The case has 500 business signups a week, of whom 1.6% pay, at $135. That is about 420 new paying brands a year. If they stay 2 to 3 years, that gives about 1,000.

## The order, biggest to smallest

**By number of publications.** No representative list-size distribution is available. The selected business cohort contains 4,755 publications, but that does not establish that more than 95% of the platform is below 10,000 subscribers. Confidence: unknown.

**By paying accounts.** Small creators (62%), then mid-sized creators (25%), then small brands (6%), then newsletter businesses (3%), large brands (2%) and media companies (1.4%). Confidence: low for both order and shares; these are outputs of assumed inputs.

**By plan revenue.** Two tiers, not a strict order. Individual creators under 75,000 bring about 60%, split roughly evenly between small and mid-sized. The three modeled larger-account groups (newsletter businesses, large brands, media) bring about 35%, from about 1,200 accounts, which is 7% of payers. Small brands bring about 4%. Inside each tier the ranges overlap too much to rank. Confidence: low for both the shares and grouping by revenue; neither is independently measured.

## Six points of view on these estimates

These are analytical perspectives, not quotations or verified positions of the named people.

- **Investor:** concentration could matter more than customer count, but the scenario's 7% of accounts and 35% of revenue are unmeasured outputs. A selected directory cannot validate the platform-wide size distribution. Request a current revenue concentration table before using either figure.
- **CFO:** fitting assumed counts and prices to a public total does not identify the true mix. Enterprise revenue, plan distribution and gross-versus-net advertising recognition remain unknown; the [revenue map](../revenue/README.md) records these limits. The ranges are sensitivity scenarios, not confidence intervals.
- **Founder:** the case's migrators account for about 70% of implied new monthly revenue, making existing audiences worth examining. This does not establish their share of company revenue or whether they acquired through sales. Advertising may change relative economics, but segment-level ad revenue is unavailable.
- **CMO:** brand-focused pages and recent stories show marketing emphasis. They do not measure budget allocation, actual acquisition routes, brand revenue share or successful positioning.
- **Competitor:** small creators are a plausible area of competition. Neither their assumed $90 average nor their modeled rank is observed evidence of customer value or competitive intensity; use current competitive research and win/loss data.
- **Data analyst:** the model mixes organisations, publications, signup cohorts and dates. Industry is not business model; list size is not company structure. Require account-level definitions and a cross-tab before treating the grid as a customer distribution.

## A second way beehiiv splits customers: is the content the product?

Eugene noticed that beehiiv also splits customers by the role content plays, the way Riverside does. The line is in beehiiv's own [Enterprise 2026 report](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026), right after it describes its 799 largest accounts: "This sample includes both content-led businesses and businesses that use content to educate, nurture, and drive adoption of other offerings, from software and professional services to consumer goods." The same report then sorts those accounts into three groups: "Non-Media Companies: Connecting Content to the Customer Journey", "Media Brands: Operating Publishing Portfolios at Scale" and "Large Independent Newsletters: Turning One Publication Into a Company". A few lines later the report says what each group does with content: "Media brands are running publishing portfolios. Computer software companies are using content to attract, educate, and onboard customers. Independent publishers are adding products, events, subscriptions, and communities around their work." Saved in [blog-beehiiv-for-enterprise-2026.md](../../archive/raw/segments/pages/blog-beehiiv-for-enterprise-2026.md). Confidence: high.

Those examples suggest different jobs for content; they do not identify acquisition routes. Media brands use beehiiv to run many titles at once: TIME moved 13 newsletters, Community Impact runs more than 40 markets ([report](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026), [Community Impact](https://www.beehiiv.com/case-studies/community-impact)). Software companies use it as a step in winning and onboarding customers: more than 50,000 Fiscal.ai customers have gone through its onboarding emails ([Fiscal.ai](https://www.beehiiv.com/case-studies/fiscal-ai)). Independent publishers grow from one newsletter into a bundle of products: Stark Raving Dad launched a paid community five weeks after moving and had close to 300 paying members in the first month ([Stark Raving Dad](https://www.beehiiv.com/case-studies/stark-raving-dad)). Why it matters: each group buys beehiiv for a different reason, which is why the menus give each one its own page. Confidence: high for the quotes, medium for the reading.

Two useful jobs for content are below. They can coexist within one customer:
- **Content is the product.** The newsletter, podcast or community is what the customer sells, through subscriptions, ads, sponsors or digital products. In the menus this is Creators & Publishers, Newsletter Businesses and Media Companies.
- **Content sells something else.** A company runs a newsletter to win, teach or keep customers for its software, services or goods. Brex, Ramp and Fiscal.ai are examples. In the menus this is Marketing Teams. Coaches and consultants who use a newsletter to sell their services sit here too, even though they sign up like creators.

How the two jobs map onto our illustrative assumptions, not a measured distribution:

| | Content is the product | Content sells something else |
|---|---|---|
| Menu segments | Creators & Publishers, Newsletter Businesses, Media Companies | Marketing Teams |
| Our rows | creators under 10,000 and 10,000 to 75,000, newsletter businesses, media | large brands, small brands |
| Share of paying accounts | about 92% | about 8% |
| Share of plan revenue | about 85% | about 15% |
| Share of the 799 largest accounts, by industry | publishing, entertainment and broadcast media: 16.6% | software, capital markets, consumer services, education management: 45.7%. With training and coaching: 56% |

The remaining 27.3% of the largest accounts are "other", so we cannot place them. Sources: [report](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026), [model.py](model.py).

What this supports, and what it does not:

1. **The report describes mixed business models among large accounts.** About 56% are in industries classified here as companies or services, but industry cannot establish whether content is their product. The model's 92% of payers and 85% of plan revenue attributed to content businesses are unmeasured assumptions, not evidence that most customers sell content. Confidence: high for reported industry shares; unknown for the platform-wide business-model mix.
2. **Creators may also sell services.** The model assigns one in six creators to that job. Changing this assumption moves the modeled revenue share materially; neither the starting fraction nor the resulting 25% share is measured. Topic tags cannot validate business models. Confidence: low.
3. **A first post may represent different value for different customers.** The case's business group has $135 monthly paid ARPU and 1.6% conversion. These aggregate figures motivate investigation of activation differences, but do not establish the relationship between publishing and paying within that group. Confidence: high for case arithmetic, low for the proposed explanation.
4. **Both kinds can use monetization products.** The Marketing Teams page explicitly promotes the Ad Network. Without product usage and revenue by business model, we cannot quantify which group contributes more ad revenue or assert that adding it raises the content-business share above 85%. Confidence: high for advertised eligibility, unknown for the revenue mix.

## The four boxes: individual or company, content as the business or content for engagement

Eugene sketched a two-by-two grid. One side asks who the customer is: an individual or a company. The other asks what the content is for: it is the business itself, or it keeps an audience engaged so they buy something else. Below we fill each box from the estimate above. All numerical shares below are unmeasured scenario outputs, using assumed totals of about 17,700 paying accounts and $37 million annualized plan revenue. They come from [model.py](model.py) and the assumptions under "Estimate" above.

One split is our guess. We do not know how many creators sell coaching, consulting or a company's product rather than the newsletter itself. We assume about 1 in 6. Newsletter businesses with 75,000 subscribers or more go in the company row, because beehiiv's own report describes them as "Turning One Publication Into a Company" ([Enterprise 2026 report](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026)).

| | Content as the business | Content for engagement |
|---|---|---|
| **Individual** | **73% of accounts, 51% of plan revenue.** Who: solo writers, podcasters and creators who sell subscriptions, ads, sponsors or digital products. Examples: [Out of Your League](https://www.beehiiv.com/case-studies/out-of-your-league), [Stark Raving Dad](https://www.beehiiv.com/case-studies/stark-raving-dad), [Extra Points](https://www.beehiiv.com/case-studies/extra-points). **Accounts:** about 12,900 (73%). **Plan revenue:** about $18.9M (51%), about $120 an account a month. | **15% of accounts, 10% of plan revenue.** Who: coaches, consultants and founders whose newsletter sells their services or company. Examples: [Open Source CEO](https://www.beehiiv.com/case-studies/open-source-ceo), where Athyna's CEO says up to 17% of the company's pipeline traces back to his newsletter and wider audience, and Tyler's own Big Desk Energy, which brought beehiiv about 16,000 signups ([CMO notes](../cmo/README.md)). **Accounts:** about 2,600 (15%). **Plan revenue:** about $3.8M (10%), about $120 an account a month. |
| **Company** | **4.5% of accounts, 24% of plan revenue.** Who: media companies and newsletter businesses. Examples: [TIME](https://www.beehiiv.com/case-studies/time), [TechCrunch](https://www.beehiiv.com/case-studies/techcrunch), [Milk Road](https://www.beehiiv.com/case-studies/milk-road). **Accounts:** about 800 (4.5%). **Plan revenue:** about $8.9M (24%), about $930 an account a month. | **8% of accounts, 15% of plan revenue.** Who: software, finance and consumer companies doing marketing. Examples: [Ramp](https://www.beehiiv.com/case-studies/ramp), [Brex](https://www.beehiiv.com/case-studies/brex), [Fiscal.ai](https://www.beehiiv.com/case-studies/fiscal-ai), [Experts Exchange](https://www.beehiiv.com/case-studies/experts-exchange). **Accounts:** about 1,400 (8%). **Plan revenue:** about $5.6M (15%), about $340 an account a month. |

Confidence: medium for the illustrative jobs, low for customer classification, all counts, ARPU estimates and shares. Named examples are not a representative sample. The individual row depends on the 1 in 6 guess. If it were 1 in 10, the top-left box would gain about 4 points of revenue from the top-right one.

What a first post means in each box:

- **Individual, content as the business.** The post is the product, and the first one goes to almost no one. Writers with no experience have a median of 12 subscribers at their first send ([case data](../../case/data/README.md)). The case does not cross-tab experience with either axis, so their allocation to this box is unknown. Why it matters: the case metric, a first published post, fits this box best. Confidence: medium.
- **Individual, content for engagement.** The post is a way to win clients, so success is replies and bookings, not list size. The case does not separate this group. Part of it probably sits in the 13% of signups who come for digital products, of whom only 8.1% publish ([case funnel](../../case/funnel.md)). Why it matters: this box is invisible in the case data. Confidence: low.
- **Company, content as the business.** The first post on beehiiv is usually the first send to a list that already exists. The median migrator's first send goes to 4,800 subscribers ([case data](../../case/data/README.md)). Their acquisition routes and inclusion in the 10,000 weekly signups are unknown. Why it matters: for them a first post is a step in a move from another platform, not a sign of a new habit. Confidence: medium.
- **Company, content for engagement.** The post is a marketing channel. The case's business group publishes at 14% and pays at only 1.6%, but at $135 a month, the highest of any group, and it has the fewest paying users for each publisher ([case data](../../case/data/README.md)). Why it matters: investigate how publishing relates to value for this job; the aggregate rates do not establish whether publishers are the people who pay. Confidence: medium.

## What the four boxes really split (2026-11-27)

Treat the examples as types, not as beehiiv customers: Lenny's (a person whose newsletter is the business), Shreyas Doshi (a person whose writing sells advice and courses), TIME (a company that sells content) and Brex (a company that uses content to sell software).

0. **How Eugene defines the axes (2026-11-27).** The columns describe the customer's own business. Either content is the main thing they sell, as with TIME or Lenny's, or content is a lever that wins and nurtures leads for the real business, as with a consultant like Shreyas Doshi or a software company like Brex. The yes-or-no test: if the content stopped, would the main revenue stop? The rows describe who the customer is: a company, or an individual. An individual may have a small team, but the business is built around one person. Points 1 to 3 below are hypotheses to investigate using these axes, not their definition or measured consequences.
1. **The columns suggest different priorities to investigate.** Either column can use advertising, paid recommendations or reader subscriptions when eligible; beehiiv takes fees on some ad/recommendation products and 0% on reader subscriptions. Content-led customers may prioritize monetization, but product usage is not exclusive to a column. Confidence: medium for this hypothesis; usage by column is unknown.
2. **The rows do not establish how customers buy.** The creator segment page offers signup, while three other segment pages emphasize sales. Customers can reach general signup regardless of page. Actual routes, sales assistance and case inclusion remain unknown. Confidence: high for the observed CTAs only.
3. **The grid organizes questions about the business.** The top-left box's roughly half of plan revenue and bottom-left box's roughly $930 monthly ARPU follow from assumed inputs. They do not establish either box's size, relative value or route to purchase. All four boxes can combine plan fees with eligible monetization products. Confidence: low for every numerical output and unknown for acquisition-route shares.
4. **A first post means something different in each box.** In the top left it is the product. In the bottom left it is usually a step in moving an existing list. In the two lever boxes it is a marketing channel, and success is leads or sales, not posting. Why it matters: the case metric fits the top left best. Confidence: medium.
5. **The grid omits an important observed difference: whether the customer already has an audience.** No-experience writers (53% of signups, 14% publish) and migrators (15% of signups, 46% publish) can occupy multiple boxes; their precise distribution is unavailable. beehiiv's own demo form splits leads at 10,000 and 100,000 subscribers. Why it matters: add audience maturity as a separate variable; this is an association, not a causal estimate. Confidence: high for the case rates.
6. **The rows are not fully yes or no.** A person's newsletter can become a company, as Milk Road and Morning Brew did. A cleaner test is whether the brand is a person's name or a company's. Confidence: medium.

## What is still unknown

- Current paying-account counts by plan and Enterprise status; the reviewed sources do not disclose these.
- How beehiiv itself labels accounts. The case uses intent at signup. The site uses organisation type. The Enterprise report uses the role of content. We do not know which one its data team uses.
- How many creators use their newsletter to sell services rather than the newsletter itself.
- How many signups come through sales, and how sales-assisted users are included in the case cohort.

## Bottom line

beehiiv’s site markets four customer groups and its report distinguishes content businesses from businesses using content to sell something else. A publication can serve both purposes. Page CTAs suggest intended acquisition routes but do not determine who can self-serve or enters the case cohort. The numerical segment and two-by-two shares are scenario outputs, not measured facts about beehiiv. The linked migration journey adds a specific creator scenario whose pain ratings remain hypotheses and whose scope includes the reader relationship as well as technical transfer.
