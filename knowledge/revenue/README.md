# How beehiiv makes money

Last updated 2026-11-27, second round. This maps every way beehiiv earns money, how the money reaches beehiiv, and how sticky each stream is. It estimates how much each one brings and tests those estimates from nine points of view. It is analysis only. It does not solve the case or pick levers.

**How to check any number.** Every number links to its live public source. On 2026-11-27 a script read each source and confirmed the exact phrase is still there: 39 of 47 of 47 were found. The results are in [SOURCES-CHECK.md](SOURCES-CHECK.md). To check again later, run `python3 -I tools/revenue/verify_sources.py`. Saved copies of every page are in [archive/raw/revenue/](../../archive/raw/revenue/README.md), in case a page changes.

## The short version

1. **About 70% of the headline $50 million is plan fees, and about 30% is ads and Boosts.** Tyler wrote "we surpassed $3M MRR" and that beehiiv "generates $50M of annualized revenue" ([Big Desk Energy, 2026-11-17](https://mail.bigdeskenergy.com/p/chapter-5)). $3 million a month is $36 million a year. The gap of about $14 million matches his June line that the Ad Network and Boosts "account for another ~$15M in revenue" ([Big Desk Energy, 2026-06-09](https://mail.bigdeskenergy.com/p/10-lessons-from-30m-arr)). Why it matters: plan fees are still most of the business. Confidence: high for the inputs, medium for the split.

2. **The ad money in that $50 million is very likely counted before creators are paid.** beehiiv keeps about 20% to 25% of newsletter ads ([AdExchanger](https://www.adexchanger.com/audio/beehiiv-brings-dynamically-inserted-podcast-ads-to-its-publisher-platform/)) and 20% of Boosts ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/14194737991319)). If $15 million were only beehiiv's share, advertisers would spend about $70 million a year and creators would get about $55 million a year. But the Ad Network's counter says creators have earned $37,872,727 in its whole life ([ad-network page](https://www.beehiiv.com/ad-network)). So the $15 million must be what advertisers and Boost buyers pay. beehiiv probably keeps $3 million to $4 million of it. The money does pass through beehiiv: for direct sponsorships, "Advertisers pay beehiiv directly, and we pay you", and beehiiv is the "Merchant of Record" ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/31674987552535)). Why it matters: counted the way most software companies count, revenue is about $40 million, and plan fees are about 90% of it. Confidence: medium. This is our inference. beehiiv has not said how it books ad revenue.

3. **Tyler's monthly "revenue" figures are cash billed, not revenue earned that month.** He wrote that before November 2024 beehiiv made "roughly $1M per month", then "$1.7M (+70% MoM) in November with the promotion" of 20% off yearly plans ([Big Desk Energy, 2025-12-02](https://mail.bigdeskenergy.com/p/black-friday-2025)). A month can only jump 70% if yearly plans are billed up front and counted in the month they are paid. Why it matters: his monthly numbers swing with yearly renewals and promotions, so a single month is a weak guide to trend. Confidence: medium.

4. **Plan revenue has growth built into the price.** The price rises with the number of subscribers, in 11 steps from 1,000 to 250,000 ([price ladder from the pricing page code](../../archive/raw/revenue/price-ladder-2026-11-27.md), check on the [pricing page](https://www.beehiiv.com/pricing)). Customers can turn on an auto-upgrade. Then, when they pass their limit, "you're charged a prorated amount for the next tier". If they do not, "sends to your subscribers may be delayed" ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/13092031997847)). Why it matters: a customer whose list grows pays more without deciding to upgrade. That offsets churn. Confidence: high.

5. **A rough sum suggests beehiiv loses about a third of its plan revenue each year, before growth from list size and price rises.** This uses the case's numbers. The case implies about $26.5 million of new yearly plan revenue each year ([case data](../../case/data/CALCULATIONS.md)). But yearly plan revenue rose only from $30 million in early June to $35 million by 2026-10-13 ([Big Desk Energy](https://mail.bigdeskenergy.com/p/founder-death-spiral)). That is about $14 million a year. The difference, about $12 million a year, must be lost to cancellations and downgrades. It is about 37% of a $32 million base. Why it matters: if this is right, keeping paying customers is worth about as much as finding new ones. Confidence: low. The case says its numbers are "directionally representative, not exact".

6. **Creators earned less from paid subscriptions on beehiiv than beehiiv earned from them.** Paid subscriptions "generated $19M in 2025 vs. $8M in 2024" for creators ([beehiiv's 2026 report](https://www.beehiiv.com/blog/the-state-of-newsletters-2026)). beehiiv's own 2025 revenue was $27 million ([Big Desk Energy](https://mail.bigdeskenergy.com/p/hacker-house-mexico)). Substack's 10% cut would have brought beehiiv only about $1.9 million. Why it matters: the "0% take rate" ([pricing page](https://www.beehiiv.com/pricing)) costs beehiiv little. Confidence: high.

7. **A Free user can earn money only through one digital product.** On Free, the pricing page code shows no paid subscriptions, no Ad Network, no paid recommendations and no programmatic ads. It allows 1 digital product ([plan table from the pricing page code](../../archive/raw/revenue/pricing-compare-table.md), check under "Monetization" and "Digital products" on the [pricing page](https://www.beehiiv.com/pricing)). Why it matters: every way to earn that a first post could lead to sits behind Lite. Confidence: high.

8. **The average paying customer pays about $150 to $200 a month.** $36 million a year over 15,000 to 20,000 paying customers ([Tyler on the Kafka podcast, July 2026](https://pod.wave.co/podcast/channels-with-peter-kafka/substack-wants-to-become-a-social-network-beehiiv-wants-to-stay-invisible), [saved transcript](../../archive/raw/founder/external/kafka-channels-substack-vs-beehiiv.md)) is $150 to $200 a month each. $199 a month buys Pro at 10,000 subscribers on yearly billing ([price ladder](../../archive/raw/revenue/price-ladder-2026-11-27.md)). The case gives new paying users far less: $49 a month for no-experience writers and $118 for migrators ([case data](../../case/data/README.md)). Why it matters: plan revenue comes mostly from big, older lists and Enterprise, and accounts grow into higher prices over time. Confidence: medium.

## Every revenue stream

"Gross" is what the buyer pays. "Kept" is what beehiiv keeps after paying creators. Each "what beehiiv charges" cell links to its source.

| Stream | What beehiiv charges | Gross a year | Kept a year | Confidence |
|---|---|---|---|---|
| Lite and Pro plans | [$49 to $869 a month yearly, $59 to $999 monthly](../../archive/raw/revenue/price-ladder-2026-11-27.md), by list size ([pricing page](https://www.beehiiv.com/pricing)) | $26M to $31M | same | medium |
| Enterprise contracts | Custom price ([pricing page](https://www.beehiiv.com/pricing)). Storage sync is "a paid add-on" ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/39319369945367)) | $5M to $10M | same | low |
| Ad Network in newsletters | Keeps about 20% to 25% ([AdExchanger](https://www.adexchanger.com/audio/beehiiv-brings-dynamically-inserted-podcast-ads-to-its-publisher-platform/)). Brands pay at least "$20k minimum spend over a 6 week campaign period" ([advertiser page](https://www.beehiiv.com/i-want-to/advertise)) | $10M to $13M | $2M to $3.3M | medium |
| Boosts (paid recommendations) | Keeps 20% ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/14194737991319)) | $2M to $5M | $0.4M to $1M | low |
| Direct sponsorships sold on a creator's storefront | $10 per deal ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/30651400536727)). beehiiv collects the whole payment first ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/31674987552535)) | unknown, maybe in the $15M | under $0.3M | low |
| Programmatic podcast ads | Creator keeps "50% on Lite, 55% on Pro, and 60% on Enterprise" ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/44481899429783)). Started late October 2026 | under $0.5M | under $0.25M | low |
| Podcast download overage | "$1.25 per 1,000 additional downloads" over 15,000 on Lite and 50,000 on Pro ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/44993555085719)). Article created 2026-11-13 | under $0.5M | same | low |
| Paid subscriptions, digital products, tips and webinars | 0%, only Stripe's 2.9% plus 30 cents ([pricing page](https://www.beehiiv.com/pricing), [digital products page](https://www.beehiiv.com/features/digital-products)) | $0 | $0 | high |
| Total | | about $50M | about $40M | medium |

How we split plan revenue. Plans bring about $36 million. If self-serve customers average $120 a month, Enterprise is about $11 million. If they average $150, Enterprise is about $5 million. Nothing public splits Lite, Pro and Enterprise.

How we split the ad money. In 2024 creators earned $3.7 million from the Ad Network and $2.1 million from Boosts ([beehiiv's 2025 report](https://www.beehiiv.com/blog/2025-state-of-email-newsletters-by-beehiiv)). Tyler says the Ad Network now pays creators more than $1 million a month ([Big Desk Energy](https://mail.bigdeskenergy.com/p/hacker-house-mexico)). At a 20% to 25% cut, that alone is $15 million or more of advertiser spend. So either Boosts are now small, or ad payouts are closer to $1 million a month than above it.

## How the money flows to beehiiv

1. **Plans.** The creator pays beehiiv by card, monthly or yearly. Yearly "saves up to 20%" ([pricing page](https://www.beehiiv.com/pricing)). Lite and Pro start with a free trial and no card ([pricing page](https://www.beehiiv.com/pricing)). "All sales are final upon subscription" ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/13092084756631)). Price steps up with list size, by auto-upgrade or by a hold on sends ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/13092031997847)). If a partner referred the customer, beehiiv pays the partner "up to 60%" of it every month for a year, and the customer gets "20% off their first 3 months" ([partners page](https://www.beehiiv.com/partners)). The partner is paid only after a 14-day trial and a "30-day provisioning window" ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/13091611134103)).

2. **Enterprise.** Sales-led. The demo form in the site code sends leads with 10,000 to 99,999 subscribers to "Book a newsletter strategy session" and leads with 100,000 or more to an Enterprise call ([price ladder note](../../archive/raw/revenue/price-ladder-2026-11-27.md)). Tyler says "the enterprise sales team and ad sales team had record quarters" in early 2026 ([Big Desk Energy](https://mail.bigdeskenergy.com/p/we-almost-sold)).

3. **Ad Network.** The brand pays beehiiv. The creator picks an offer, sends it, and clicks and opens count for 72 hours. Earnings land in the creator's beehiiv wallet "on the 20th of each month" for the month before ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/17507491038231)). So beehiiv holds the brand's money for about three to seven weeks before paying out.

4. **Boosts.** The buyer first deposits money into the beehiiv wallet. They are "only charged for subscribers who pass verification" ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/14492963616279)). The recommending newsletter gets 80% in its wallet. A creator can "transfer available earnings from outgoing paid recommendations" straight into money for buying Boosts ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/14194737991319)). So the same dollar can go round inside beehiiv several times, and beehiiv keeps 20% each time.

5. **Direct sponsorships.** The advertiser pays beehiiv by card. beehiiv handles VAT and pays the creator the price minus Stripe fees and $10 ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/31674987552535), [help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/30651400536727)).

6. **Podcast ads and overage.** Programmatic podcast ad money comes to beehiiv, and the creator's share is paid through the wallet ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/44481899429783)). Overage is a separate monthly bill. On Free, reaching 5,000 downloads stops new episodes until the creator upgrades ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/44993555085719)).

7. **Paid subscriptions, products, tips and webinars.** The reader pays into the creator's own Stripe account. beehiiv never holds this money. So this stream gives beehiiv no revenue and no hold over the creator.

## How sticky each stream is

| Stream | What keeps it | What makes it leave | How sticky | Confidence |
|---|---|---|---|---|
| Yearly plans | Paid up front, no refunds. Tyler: yearly users are "much less likely to churn… because they already paid for the full year" ([Big Desk Energy](https://mail.bigdeskenergy.com/p/black-friday-2025)) | Renewal day. The price rise hits at the first renewal on or after 2026-11-01 ([beehiiv blog](https://www.beehiiv.com/blog/beehiiv-pricing-2026)) | High for 12 months | high |
| Monthly plans | Website, custom domain, automations, podcast feed, community, and ad income that exists only on beehiiv | Can cancel any month. Export is open. Paid subscribers sit in the creator's own Stripe, so a move does not break them | Low to medium | medium |
| Enterprise | Contracts, single sign-on, dedicated sending addresses, a success manager, many publications in one workspace ([enterprise page](https://www.beehiiv.com/enterprise)) | Contract end | High | low (no data) |
| Ad Network | Creators get ad income without selling ads themselves | Brands buy in campaigns of about 6 weeks. Tyler admits advertisers complained about "lower-quality clicks" last quarter ([Big Desk Energy](https://mail.bigdeskenergy.com/p/founder-death-spiral)). A creator said "the sponsor choices and ad rates have tanked" ([NetInfluencer](https://www.netinfluencer.com/beehiiv-raises-prices-faces-pushback-from-creators/)) | Low on the brand side, higher on the creator side | medium |
| Boosts | Money is prepaid into the wallet and can be recycled from earnings | Growth budgets are cut first when money is tight | Low to medium | low |
| Podcast hosting and overage | Moving a podcast host means moving the feed | Few. It is new, so there is no history | Medium | low |

Three things that hold the whole account in place:
- **Ad income only works on beehiiv.** The pricing page shows "Ad monetization: Avg. $39/mo" next to Lite ([pricing page](https://www.beehiiv.com/pricing)), and the page code shows higher averages for bigger lists ([price ladder](../../archive/raw/revenue/price-ladder-2026-11-27.md)). A creator who leaves loses that income. Confidence: high that the page claims it. We cannot check the averages.
- **Downgrading to Free switches off earning.** "If you downgrade from Lite to Free, you lose access to programmatic advertising going forward" ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/44481899429783)). Money already earned is still paid ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/14194157250583)). Confidence: high.
- **beehiiv makes leaving easy on purpose.** Tyler names "no lock-in" and open APIs as defences ([founder notes](../founder/README.md)). So stickiness has to come from value, not from barriers. Confidence: high.

## What the second round added

- Direct sponsorships flow through beehiiv in full, with beehiiv as "Merchant of Record". So their full value may sit inside the $15 million too. Before, we only counted the $10 fee.
- The auto-upgrade by list size, which grows plan revenue without a sales step.
- The wallet. Ad and Boost money waits there before payout, and Boost earnings can be spent again inside beehiiv.
- The $20,000 minimum for brands buying the Ad Network directly.
- Proof that monthly revenue figures are cash billed, from the Black Friday jumps.
- A rough churn sum from the case numbers and Tyler's yearly plan revenue.

We also looked for these and found nothing, so they are not revenue today: selling domains, paid extra seats, AI credit packs, paid Getty images (Pro gets 3 a cycle included), and fees on wallet withdrawals ([help center](https://beehiivhelp.zendesk.com/hc/en-us/articles/17507491038231)). One small thing is income but not product revenue: interest on cash and on money held in wallets before payout.

## Nine points of view on these estimates

**A skeptical investor.** About $10 million to $12 million of the $50 million is creators' money passing through. Valued like software, the company has about $40 million in revenue. Revision: we show both numbers.

**A CFO.** Plans on beehiiv's own sending system probably keep 75% to 85% as gross profit, about $27 million to $31 million. Ads and Boosts keep $3 million to $4 million. So ads are about 30% of revenue but about 10% of gross profit. The margin is our assumption. Confidence: low.

**Tyler.** "The ad network is going to be the story over the next two years" ([media notes](../market/media/README.md)). Ads matter beyond their margin because they let small creators earn, which helps justify plan fees. Each $1 million more kept from ads needs about $4 million to $5 million more brand spend.

**A competitor at Substack.** Substack says beehiiv "charges a monthly fee before you can sell a single subscription" ([saved Substack page](../../archive/raw/media/substack-vs-beehiiv-page.md)). True, and it is the trade. Substack's 10% on $19 million would be $1.9 million. Plan fees bring far more.

**A creator with 3,000 subscribers.** Lite costs $95 a month yearly at this size, because the price steps up after 2,500 ([price ladder](../../archive/raw/revenue/price-ladder-2026-11-27.md)). The page suggests ads earn about $39 to $78 a month. If they sell subscriptions, beehiiv is cheaper than Substack once paid revenue passes about $950 a month.

**A data analyst.** The "$3M MRR" may include some ad money, which would make plan revenue smaller. The 15,000 to 20,000 paying customers figure is from July. The $37.9 million counter showed the same number on 2026-11-24 and 2026-11-27 and on two pages, so it is a fixed figure that may be stale. Revision: wider ranges, and medium confidence on the gross reading.

**An auditor (new).** Is beehiiv acting as the seller, or as an agent? For direct sponsorships beehiiv says it is the Merchant of Record. That is the usual basis for booking the full amount. For the Ad Network we found no such statement, so the gross reading still rests on the arithmetic. Revision: confidence stays medium.

**A brand buying ads (new).** A $20,000 minimum over 6 weeks makes this a campaign budget, not a standing line item. Bot-click complaints last quarter show buyers watch quality closely. Revision: we rate ad revenue as the least sticky stream.

**A creator who left (new).** Leaving is easy. Paid subscribers stay in their own Stripe, and exports are open. What they lose is ad income, Boost income and the auto-run setup. Revision: we moved monthly plans to "low to medium" stickiness.

## Revised estimate after round two

| Stream | Share of $50M billed | Share of about $40M kept | How sticky |
|---|---|---|---|
| Lite and Pro plans | 52% to 62% | 65% to 78% | high on yearly, low to medium on monthly |
| Enterprise | 10% to 20% | 12% to 25% | high |
| Ad Network, plus any direct sponsorships counted gross | 20% to 26% | 5% to 8% | low |
| Boosts | 4% to 10% | 1% to 3% | low to medium |
| Everything else | under 3% | under 3% | medium |

Confidence: medium for the order of the rows, low for the exact shares.

## What is still unknown

- Whether beehiiv books ad revenue gross or net. Nobody has said.
- The split between Lite, Pro and Enterprise, and between yearly and monthly billing.
- Churn and net revenue retention. beehiiv has never published them ([metrics](../market/metrics.md)).
- Ad Network and Boosts spend for 2025 and 2026 on their own.
- Whether beehiiv earns anything from Stripe on payments it does not hold.

## Bottom line

Plan fees are most of beehiiv's money: about $36 million of the $50 million run rate, and probably about 90% of revenue if ads are counted after creators are paid. Prices rise automatically with list size, so growing lists pay more without anyone deciding. A Free user can earn only through one digital product, so every way of earning that a first post might lead to sits behind the $49 Lite plan. A rough sum also suggests beehiiv loses about a third of its plan revenue each year, so keeping payers may be worth as much as finding new ones (confidence: low).
