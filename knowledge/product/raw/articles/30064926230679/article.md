# Using Stripe with beehiiv: Account types explained
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/30064926230679-Using-Stripe-with-beehiiv-Account-types-explained
Category: Getting Started > Section: Billing & Plan
Updated: 2026-09-22T23:08:51Z  Images: 1

**beehiiv partners with Stripe** for identity verification, payment processing, and monetization payouts. Depending on how you use beehiiv — from paid subscriptions to running ads — you may interact with Stripe in several different ways.

This article explains each type of Stripe connection you might encounter and what it’s used for.

## Stripe account overview chart

|  |  |  |
| --- | --- | --- |
| **Stripe Account Type** | **Purpose** | **Who Uses It** |
| [Stripe Identity Verification](#h_01JMCXKHP22HKW649VK8VK19SV) | Confirms your identity to enable payouts and monetization features. | All users |
| [Personal Stripe account](#h_01K9Z4ZCSNGXZTXBN1X8X41NXH) | Processes and receives revenue from paid subscriptions and digital products; fully owned and managed by you. | Creators selling paid subscriptions or paid digital products. Free digital products do not require a personal Stripe account. |
| [Stripe Express publication account](#h_01JMCXKHP39E4SJNQ8QNRBHXRY) | Manages payments for the Ad Network, paid recommendations, and direct sponsorships; connected to your beehiiv Wallet. | Publishers monetizing content |
| [Stripe Express workspace billing account](#h_01JMCXKHP380ZH3RCVSQTW2J8X) | Handles payments for your beehiiv plan; separate from monetization or publication accounts. | All paid users |

---

## Stripe Identity Verification

To access certain beehiiv features — including using the Ad Network,  paid recommendations (both [Incoming and Outgoing paid recommendations](https://www.beehiiv.com/support/article/14194737991319-faqs-about-grow-and-monetize-boosts)), [direct sponsorships](https://www.beehiiv.com/support/article/30651400536727-how-to-create-a-direct-sponsorship-storefront), or generating [API keys](https://www.beehiiv.com/support/article/13091918395799-how-to-access-your-publication-id-or-api-keys) — you must first [complete Stripe Identity Verification](https://www.beehiiv.com/support/article/12889886149655). This step confirms your identity with Stripe and enables secure payments on your account.

For a list of accepted [verification documents by country, refer to Stripe’s documentation](https://docs.stripe.com/acceptable-verification-documents).

---

## Personal Stripe account (for paid subscriptions and digital products)

If you sell paid subscriptions or paid digital products on beehiiv, you'll connect your own personal Stripe account. [Free digital products](http://beehiiv.com/support/article/39024852575767-using-free-digital-products-as-lead-magnets) do not require a connected Stripe account.

* This account processes and receives all revenue from your paid subscribers and/or digital product sales.
* If you don’t already have a Stripe account, you can [sign up here](https://dashboard.stripe.com/register).

### Accessing your beehiiv payments in Stripe:

After connecting Stripe to beehiiv, a new account will appear in your Stripe dashboard. To access it, click your account name in the top left corner of Stripe, then select the account associated with your paid subscriptions.  
  

[IMAGE 1: img01.png alt='']

We’ve compiled [a guide to help you set up your Stripe account for paid subscriptions and digital products](https://beehiivhelp.zendesk.com/hc/en-us/articles/12643795789335). Refer to this article for details on how to connect your Stripe account, manage payment options for your subscribers, and the answers for common questions.

---

## Stripe Express publication account (for monetization)

If you use beehiiv's [Ad Network](https://beehiivhelp.zendesk.com/hc/en-us/articles/17525818225431), [paid recommendations](https://beehiivhelp.zendesk.com/hc/en-us/articles/29786467662871), or [direct sponsorships](https://beehiivhelp.zendesk.com/hc/en-us/articles/30651400536727) for monetization, you’ll automatically create a [Stripe Express account](https://www.beehiiv.com/support/article/30065237532823) for each publication.

Since each publication has its own dedicated Stripe Express account, you cannot use the same account across multiple publications. Your [beehiiv Wallet connects](https://www.beehiiv.com/support/article/14194157250583-using-the-beehiiv-wallet) to this account to handle all ad and sponsorship funds.

You can use the Wallet to:

* **Deposit funds** for Incoming paid recommendations.
* **Withdraw earnings** from Outgoing paid recommendations, the Ad Network, and direct sponsorships.
* Transfer balances between your earnings and paid recommendation funds.

---

## Stripe Express workspace billing account (for plan payments)

When you upgrade your beehiiv plan, payments are handled through a Stripe Express workspace billing account. This account is separate from your monetization and publication accounts and is used only for [paying your beehiiv plan](https://www.beehiiv.com/support/article/13092029689495-how-to-update-the-payment-or-billing-info-in-your-beehiiv-account) fees.

---

## Integrating Stripe with beehiiv (for new subscribers)

You can also use Stripe as part of your subscriber acquisition strategy by connecting it to beehiiv via Zapier. This integration automatically adds new subscribers to beehiiv whenever a new customer is created in Stripe.  
  
To implement this integration, you can:

* [Use Zapier’s pre-built template for Stripe and beehiiv](https://zapier.com/apps/beehiiv/integrations/stripe/255593601/add-new-stripe-customers-as-subscribers-in-beehiiv), or
* Follow the setup steps in our guide: [Integrating Stripe with your beehiiv publication](https://www.beehiiv.com/support/article/28935138381335-integrating-stripe-with-your-beehiiv-publication-to-add-new-subscribers).

---