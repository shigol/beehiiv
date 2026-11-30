# Creator fee verification, 30 November 2026

Concise verification memo, not a verbatim capture. See the [worked model](../../../knowledge/revenue/CREATOR-ECONOMICS.md). Official sources were opened through web search and page reading. An independent reviewer challenged fee units, eligibility, double counting and accounting assumptions.

| Source | Verified fact and boundary |
|---|---|
| [Pricing](https://www.beehiiv.com/pricing?subscriberCount=10000) | Chrome calculator at 10,000 subscribers and Monthly showed Lite list $139 and Pro list $239. Existing referral state also showed promotional prices; model uses list price. No signup, checkout or account mutation. |
| [Pricing FAQ](https://www.beehiiv.com/pricing) | Zero platform commission on paid subscriptions and digital products; page cites 2.9% plus $0.30 processing. Model treats processing as illustrative, not universal or beehiiv revenue. |
| [Tip Jar](https://www.beehiiv.com/support/article/45125402323735-setting-up-and-sharing-your-tip-jar) | One-time tips use connected Stripe; no beehiiv cut. Processing responsibility can differ. |
| [Newsletter sponsorship storefront](https://www.beehiiv.com/support/article/30651400536727-how-to-create-a-direct-sponsorship-storefront) | Pro/Enterprise; payout subtracts $10 and Stripe processing from sale amount. Model uses separate single-placement purchases to avoid package-unit ambiguity. |
| [Podcast payout](https://www.beehiiv.com/support/article/44481899429783-getting-paid-for-programmatic-podcast-ads) | Creator receives 50% Lite, 55% Pro, 60% Enterprise of gross programmatic revenue. Payout delayed three months after earning-month close. Remainder is not established profit or net recognized revenue. |
| [Podcast monetization](https://www.beehiiv.com/support/article/44480287118103-podcast-monetization-on-beehiiv-overview) | Public direct and programmatic campaigns can coexist. Direct sponsors pay externally. Premium feeds excluded. Downloads differ from ad impressions. |
| [Podcast usage](https://www.beehiiv.com/support/article/44993555085719-understanding-usage-based-billing-for-podcast-downloads) | Pro allowance 50,000 downloads per monthly period, across workspace shows; $1.25 per 1,000 extra. |
| [Recommendations FAQ](https://www.beehiiv.com/support/article/14194737991319-faqs-about-the-recommendations-network) | 20% embedded fee: $2.50 buyer spend yields $2 publisher payment. Do not charge the percentage twice. |
| [Newsletter Ad Network FAQ](https://www.beehiiv.com/support/article/17507491038231-ad-network-faq) | Offer-specific publisher CPC/CPM. Advertiser and publisher use same payable-click quantity at different rates. Publisher payout alone does not reveal margin. |
| [June disclosure](https://mail.bigdeskenergy.com/p/10-lessons-from-30m-arr), [November disclosure](https://mail.bigdeskenergy.com/p/chapter-5) | Supports broad subscription-led reading; exact current mix and recognition basis not established. |

Direct Python pricing fetch returned HTTP 403. Public Chrome calculator successfully confirmed the needed price. This is not a new complete ladder scrape. Screenshots were not archived.

Decimal arithmetic check: plan $239; usage $25; storefront fees $20; recommendation fee $100; podcast remainder $450; identified allocation total $834. Creator earning rows total $5,980 before plan/usage and processing, then $5,716 after the $264 invoice. Illustrative processing totals $210.85, leaving $5,505.15 before other expenses and taxes. The $800 newsletter ad amount is already a creator payout.
