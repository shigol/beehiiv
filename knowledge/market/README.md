# Market: competitors, public numbers and what users say

This area has four parts. This page covers competitors. [metrics.md](metrics.md) has about 110 public numbers, with dates and conflicts. [sentiment/](sentiment/README.md) covers Reddit, Trustpilot and reviews. [media/](media/README.md) covers press coverage and rivals' comparison pages from June to November 2026.

Confidence in attribution is distinct from confidence in the underlying claim. An official page establishes what the company says; it does not independently validate outcomes, comparative superiority or causality. Self-selected complaints identify possible problems, not population rates. See the [2026-11-30 audit](../audit/market-methods-audit.md).

## Competitors: findings that are not obvious

The full comparison of why creators pick beehiiv over Kit, Substack and Ghost, and what each rival shipped from June to November 2026, is in [competitors/DIFFERENTIATION.md](competitors/DIFFERENTIATION.md).

1. **beehiiv's own comparison page admits Substack is better at bringing in readers.** It says: "Substack works if you have not started monetizing and want its built-in network to send you readers." ([beehiiv.com/comparisons/substack](https://www.beehiiv.com/comparisons/substack)). Reddit agrees. In 5 of 32 threads, writers with no budget are told to go to Substack. This matters because a new writer with 12 subscribers is exactly the person who needs readers. _Confidence: high._

2. **beehiiv leads its comparison pages with growth and monetization, and also promises speed to first send.** All four comparison pages open with "the dynamic and modern alternative to X, focused on newsletter growth and monetization", and lead on fees (0% against Substack's 10%). The pages also promise "send your first newsletter within minutes" ([competitors/beehiiv-comparisons.md](competitors/beehiiv-comparisons.md)). _Confidence: high._

3. **Kit lets free users sell, and beehiiv does not.** Kit's free plan goes up to 10,000 subscribers and allows paid newsletters for a 3.5% plus 30 cents fee. On beehiiv, paid subscriptions start at Lite ($49), and the free plan stops at 2,500 subscribers. Managed Ghost(Pro) has no free plan; Ghost software is free to self-host, with infrastructure and operating costs. It starts at $18, and paid subscriptions start at $29. Mailchimp is free up to 250 contacts. We checked the live pages on 2026-11-24. _Confidence: high._

4. **Kit blocks the first send until you add a mailing address and confirm your sender address.** beehiiv fills in its own footer address instead ([competitors/kit.md](competitors/kit.md)). So beehiiv already removes one step that a rival forces. _Confidence: high._

5. **Substack's help checklist includes connecting Stripe. This is not evidence that Stripe is a required gate for a free publication.** Yet its own advice says to post for free first ([competitors/substack.md](competitors/substack.md)). Right after the first publish, Substack asks you to share the post. _Confidence: high._

6. **Mailchimp shows a checklist inside the flow, with a checkmark for each required field.** The fields are To, From, Subject, Send time and Content ([Mailchimp help](https://mailchimp.com/help/create-a-regular-email-campaign/)). beehiiv's 5 tabs have no view of progress like this. _Confidence: high._

7. **Switching is easy in both directions.** Substack and Ghost both offer importers for beehiiv content. Kit and Substack publish guides on how to leave beehiiv. _Confidence: high._

8. **The reviewed competitor sources do not disclose first-publication failure reasons.** This is a bounded search result, not proof that no public evidence exists. _Confidence: medium._

9. **A historical teardown dated May 16, 2024 calls the checklist premature. It is outside the current UX window and does not establish the November 2026 flow.** The checklist asks you to customise the website and get a first subscriber. The author asks: "Who's going to subscribe to an empty newsletter?" They also say the signup screen asking what kind of user you are "puzzled me" ([alexdebecker teardown](https://alexdebecker.substack.com/p/product-teardown-beehiiv)). _Confidence: low, one source._

## Public numbers: findings that are not obvious (detail in [metrics.md](metrics.md))

1. **10,000 signups a week is about 520,000 a year, yet beehiiv has only 60,000+ active users and 15,000 to 20,000 paying.** The signup figure is from the case. The others are Tyler's, from July and November 2026. These are a hypothetical annualized flow, a point-in-time active stock and a paying stock from different dates and potentially different units. They cannot establish the share of signups that ever activate. _Confidence: high for this denominator limitation; source: case and dated metrics below._

2. **Newsletters launched in 2025 took a median of 66 days to earn their first dollar.** This is from beehiiv's State of Newsletters 2026 report. _Confidence: high._

3. **The median paid newsletter turns 0.62% of its readers into paying ones.** That is from beehiiv's own 2026 report. The top 10% in finance reach about 20%. Substack claims 5% to 10%. _Confidence: high._

4. **Tyler's revenue figures leave out ads.** In June 2026 he said "$30M ARR excl. Ad Network and Boosts". A year earlier, the research firm Sacra put revenue at $30M with ads included. Sacra said ads and Boosts were about 33% of revenue in June 2025. In November 2026 revenue was running at about $50M a year, "almost 100% YoY". _Confidence: high for the quotes, medium for the comparison._ The full split, and why the ad part is probably counted before creators are paid, is in [revenue](../revenue/README.md).

5. **Prices have moved.** In 2023 the plans were free, $42 and $84. In February 2026 they were reported as $43 and $96. Now Lite is $49 and Pro is $95, billed yearly. _Confidence: high._

6. **Many key numbers are not public anywhere.** That includes the signup-to-first-post rate, the free and paid mix, weekly signups, churn, net revenue retention and the cost to acquire a customer. Every activation number we have comes from the case PDF. _Confidence: high, based on what is missing._

## Deep files

- [competitors/COMPARISON.md](competitors/COMPARISON.md) compares the path from signup to first post on beehiiv, Substack, Kit, Ghost and Mailchimp. One file each: [substack](competitors/substack.md), [kit](competitors/kit.md), [ghost](competitors/ghost.md), [mailchimp](competitors/mailchimp.md), and [beehiiv's comparison pages](competitors/beehiiv-comparisons.md).
- The raw pages are in [archive/raw/competitors/](../../archive/raw/competitors/) and [archive/raw/market-metrics/](../../archive/raw/market-metrics/).

## Bottom line

beehiiv's own comparison page admits Substack is better at sending new writers readers, and Kit lets free users sell paid newsletters up to 10,000 subscribers. Both matter most to the new writer with 12 subscribers, and beehiiv's pitch, 0% fees, only pays off once a writer earns. The sources reviewed do not disclose comparable signup-to-first-publication cohorts. Annualized case signups cannot be divided into an active-user snapshot to infer activation or retention.
