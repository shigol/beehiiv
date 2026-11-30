# Plan eligibility and customer value

Evidence review: 2026-11-30. Scope: official beehiiv pricing and support documentation only. This maps features to plans; the companion revenue model must separately calculate transaction fees and creator payouts. **Documented** means the company states it, not that a live account was tested. Prices are USD before applicable tax.

## Audience size and billing are separate decisions

**High confidence, documented:** Plan type controls features; subscriber tier controls the subscription price. Billing counts active subscribers summed across the workspace's publications. Unsubscribed/inactive contacts are excluded. A creator with 9,900 free and 100 paid active readers has 10,000 active subscribers, not 10,100. Podcast listeners/downloads are not an additional email-subscriber count. Do not assume cross-publication deduplication: support gives a sum across publications, while the pricing FAQ describes unique addresses within a publication. [Plan types and subscriber pricing](https://www.beehiiv.com/support/article/23874462928663-plan-types-and-subscriber-plan-tier-pricing), updated October 1, 2026; retrieved November 30.

| Constraint | Free | Lite | Pro | Enterprise |
|---|---:|---:|---:|---:|
| Active subscriber ceiling | 2,500 | 100,000 | 250,000 | Custom |
| Publications | 1 | 3 | 10 | Custom |
| Workspace seats | 1 | 2 | 10 | Unlimited |
| Remove beehiiv branding | No | No | Yes | Yes |

Source: [pricing](https://www.beehiiv.com/pricing), retrieved November 30. Lower subscriber tiers have lower prices within Lite/Pro; reaching 10,000 subscribers does not itself require Pro.

The freshly verified [complete price ladder](../../archive/raw/revenue/price-ladder-2026-11-30.md) distinguishes month-to-month prices from annual-plan monthly equivalents. At 10,000 subscribers, Lite is $139 month-to-month or $119/month equivalent billed $1,428 annually; Pro is $239 month-to-month or $199/month equivalent billed $2,388 annually. These are **list prices**, not the extra promotional discount visible in the user's November 30 screenshot. That screenshot shows $95.20/$159.20 with yearly billing selected, respectively; multiplying by 12 gives $1,142.40/$1,910.40 if that displayed rate applies for all twelve months. Eligibility, duration and renewal terms must be confirmed before treating the promotion as an enduring price. Never combine a promotional annual equivalent with a month-to-month invoice.

## Monetization eligibility

The numbers below are feature limits, not sales forecasts. Full numerical pricing-table extraction: [November 27 comparison receipt](../../archive/raw/revenue/pricing-compare-table.md). The current support articles corroborate key access gates; see the source notes below.

| Capability | Free | Lite | Pro | Enterprise | Customer value / revenue mechanism |
|---|---|---|---|---|---|
| Paid membership tiers | None | 1 | Unlimited | Unlimited | Recurring reader payments; bundled newsletter, podcast and community benefits; 0% beehiiv subscription commission |
| File/download or link/media digital products | 1 product | 3 products | Unlimited | Unlimited | Sell reusable content; 0% beehiiv product commission |
| Coaching and webinars | No | No | Yes | Yes | Sell expertise/live experiences; plan upgrade gate, not a separately documented platform commission |
| Tip Jar | No | Yes | Yes | Yes | One-time reader support; no beehiiv cut |
| Newsletter Ad Network | No | Yes | Yes | Yes | Access advertiser demand; offer eligibility and actual performance determine payouts |
| Paid recommendations | No | Yes | Yes | Yes | Earn by referring verified subscribers, or pay to acquire them |
| Direct newsletter sponsorship storefront | No | No | Yes | Yes | Creator sets ad prices and sells bookings; separate service fee applies |
| Programmatic podcast ads | No | Yes | Yes | Yes | Monetize eligible public listening; revenue share differs by plan |
| Premium podcast feeds | 0 | 1 | 2 | Unlimited | Gate audio through paid membership tiers |

**Important correction:** Lite's digital-product limit is **3**, not 10. Ten is the captured Lite limit for live custom automations and custom website pages. Digital product count is different from the number of units sold. The limits above come from the official pricing-table capture, not a third-party comparison.

Supporting official documentation, retrieved November 30:

- [Paid tiers](https://www.beehiiv.com/support/article/23080261008279-how-to-set-up-and-use-paid-subscription-tiers), updated November 17: paid plans and Stripe required. A single membership can grant multiple benefits; do not count the same payment once as newsletter revenue and again as podcast/community revenue.
- [Digital products](https://www.beehiiv.com/support/article/36315392222615-creating-digital-products-for-your-website), updated October 1: link/media and file/download products on all plans; coaching/webinars require Pro/Enterprise. Paid purchases require connected Stripe; free lead magnets do not. Product price and purchase volume are creator inputs, never platform guarantees.
- [Tip Jar](https://www.beehiiv.com/support/article/45125402323735-setting-up-and-sharing-your-tip-jar), updated November 18: all paid plans, one-time support, no commission. Readers can choose to cover card fees; this changes who pays the processor, not beehiiv's commission.
- [Sponsorship storefront](https://www.beehiiv.com/support/article/30651400536727-how-to-create-a-direct-sponsorship-storefront), updated July 28: Pro/Enterprise; creator controls prices and packages. The documented payout deducts Stripe processing and a $10 beehiiv service fee. This is a newsletter sponsorship tool; do not apply its fee automatically to direct podcast campaign tooling.
- [Premium podcasts](https://www.beehiiv.com/support/article/42678894045079-creating-a-gated-premium-podcast-on-beehiiv), updated October 4: requires an active paid tier; explicitly lists private feed limits 1/2/unlimited. A public show and its separate premium version are two shows, not one. Separate episodes must be uploaded to each.
- [Podcast monetization](https://www.beehiiv.com/support/article/44480287118103-podcast-monetization-on-beehiiv-overview) and [paid outgoing recommendations](https://www.beehiiv.com/support/article/41831000051735-monetizing-your-newsletter-with-paid-outgoing-recommendations) define the separate monetization systems; use their fee rules, not the 0% reader-subscription claim, for those streams.

## Podcast hosting is also a usage revenue stream

| Hosting allowance | Free | Lite | Pro | Enterprise |
|---|---:|---:|---:|---|
| Shows | 1 | 2 | Unlimited | Unlimited |
| Downloads each monthly billing period | 5,000 | 15,000 | 50,000 | Contract |
| Above allowance | New publishing paused | $1.25 per 1,000 | $1.25 per 1,000 | Contract |

**High confidence, documented:** Downloads sum across all shows in a workspace. Allotments reset on the monthly billing day and do not roll over. Annual subscribers still receive monthly usage invoices separate from the annual plan invoice. On Free, existing audio and RSS distribution continue when publishing pauses. Mid-period upgrades prorate the additional allowance. The public article does not specify fractional-thousand invoice rounding; do not invent a round-up-to-1,000 rule. [Usage billing](https://www.beehiiv.com/support/article/44993555085719-understanding-usage-based-billing-for-podcast-downloads), updated November 13, retrieved November 30. Show counts: pricing comparison receipt.

## Additional value does not necessarily mean another charge

| Area | What the creator receives | Treatment in an economic model |
|---|---|---|
| Publishing and website | Email sends, hosting, content creation; paid plans add custom domains and automation | Included subscription value; no invented per-email/per-channel fee |
| Community | Reader discussion, member access, newsletter/podcast synchronization; paid memberships can gate access | Count an actual membership charge once; activity is not automatically revenue |
| Growth and analytics | Free recommendations; paid-tier segmentation, referrals, automations and longer analytics history | Potential conversion/retention value, not a verified uplift or guaranteed revenue |
| AI | Plan-dependent usage; Pro advertises more credits | No public top-up price or separately priced AI credit pack was established by this review; leave unpriced |
| Enterprise | Custom volume, security, integrations and service | Contract price input; no inferred public rate |
| S3-compatible data export | Export interaction data to the creator's own storage | Explicit Enterprise **paid add-on**; price undisclosed |

Sources: [pricing](https://www.beehiiv.com/pricing); [S3 integrations](https://www.beehiiv.com/support/article/39319369945367-setting-up-s3-compatible-storage-integrations), updated October 9, retrieved November 30; [AI website builder](https://www.beehiiv.com/support/article/36309935373591-using-ai-chat-in-advanced-website-builder), updated November 23, retrieved November 30. The last source says custom interactive HTML components require Pro/Enterprise, but provides no AI top-up price. No absence claim is intended: undiscovered/private pricing may exist.

## Conflicts and safeguards

1. **Free Community conflict:** Current pricing says all plans include Community, and the current [free-trial article](https://www.beehiiv.com/support/article/22101553752471-whats-included-in-a-beehiiv-free-trial) says core Community remains after trial. The October 1 [community setup article](https://www.beehiiv.com/support/article/42005816196375-creating-your-community-on-beehiiv) has an All Plans header but a paid-plans-only sentence. Use pricing for current advertised availability and retain this discrepancy; live account entitlement is not independently tested.
2. **Legacy plan names:** Older Launch/Scale/Max passages do not independently establish today's Free/Lite/Pro limits. Preserve dated sources and attach current evidence to calculator constants.
3. **Trial is not a paid plan:** The trial has exceptions and limits. Do not make paid recommendations, paid subscriptions or storefront operational merely because a user has temporary Pro feature access.
4. **Coming soon is not available:** The captured comparison labels YouTube video publishing, VAST tags and certain reporting as coming soon. Exclude future features from current revenue calculations.
5. **Do not monetize every feature twice:** Paid membership, Tip Jar and digital purchases create value and may support plan conversion, but their documented 0% commission is not additional transaction revenue for beehiiv. Processor fees are not beehiiv revenue.
6. **No automatic ROI claim:** Choosing Pro can be justified by a required feature or by an explicit modeled return. The pricing page's average ad earnings are not a forecast for this creator. Lower-cost Lite remains a valid comparison when storefront and other Pro-only requirements are switched off.

## Bottom line

For the user's chosen beehiiv sponsorship storefront, **Pro is the lowest eligible plan**. Newsletter plus podcast alone does not require Pro: Lite already supports one paid tier, premium audio, three basic digital products, tips and monetization access. Select the cheapest plan that actually supports the inputs, then separate its subscription fee, usage charges, transaction fees, processor charges and creator proceeds. Anything not publicly priced stays explicitly unknown or a contract input.
