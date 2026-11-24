# How to set up and use group subscriptions as a publisher
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/41479263368087-How-to-set-up-and-use-group-subscriptions-as-a-publisher
Category: Monetization > Section: Paid Subscriptions
Updated: 2026-10-01T14:02:12Z  Images: 6

> paid plans

> This article is for beehiiv users who are setting up self-serve group subscription purchasing for their paid subscribers. For a comparison of self-serve group purchases against custom group deals, see [Group subscriptions overview](https://beehiivhelp.zendesk.com/hc/en-us/articles/42502679884055).  If you are a subscriber looking to purchase or manage a group subscription, see [How to manage a group subscription you purchased](https://beehiivhelp.zendesk.com/hc/en-us/articles/41479441846423).

Group subscriptions let a buyer purchase multiple paid subscriptions in a single transaction and then distribute them to readers through an invite-based seat system. Instead of collecting everyone's email up front or tracking redemptions by hand, the buyer manages a pool of seats and invites people to claim them.

Each claimed seat becomes a full paid subscriber to your publication, so group purchases roll into your normal subscriber and revenue numbers. A 50-seat purchase, for example, shows as 50 subscribers as seats are claimed.

This article covers enabling group purchasing on a tier, surfacing it on your upgrade page, how buyers purchase and manage seats, how recipients claim a seat, and where group data appears in your dashboard.

---

## What is a group subscription?

A group subscription is a single purchase of multiple seats on one of your paid tiers. The person who buys it (the admin) receives a pool of seats and distributes access by inviting readers: by email, by a shareable redemption link, or by uploading a list. Each invite that is claimed consumes one seat and grants that reader a full paid subscription.

The admin manages the whole group from one place: how many seats exist, who has claimed them, who is still pending, and when the group renews.

### How you can use group subscriptions

* Selling a block of annual subscriptions to a book club or community.
* Gifting subscriptions to family members.
* Providing paid access to an entire newsroom or team.
* Offering subscriptions as a corporate benefit.

---

## Individual vs. gift vs. group

Group purchasing sits alongside the two existing ways readers can buy a paid subscription. Your tier supports all three options, if enabled:

|  |  |  |
| --- | --- | --- |
| **Option** | **What it is** | **Best for** |
| Individual | A reader buys one subscription for themselves. | Standard paid subscribers. |
| Gift | A reader buys a subscription for one other person. | One-off gifts to a known recipient. |
| Group | A buyer purchases many seats at once and distributes them via invites. | Teams, communities, families, and corporate access. |

---

## Before you begin

* Paid subscriptions require a connected Stripe account to process payments. If you have not connected Stripe yet, see [Setting up a Stripe account for paid subscriptions and digital products](https://beehiivhelp.zendesk.com/hc/en-us/articles/12643795789335) before continuing.
* Group subscriptions can be added to any tier you create, providing you set up an annual billing cadence for that tier. For full instructions on how to create a tier, see our guide: [How to set up and use paid subscription tiers](https://beehiivhelp.zendesk.com/hc/en-us/articles/23080261008279).

---

## How to enable group purchasing on a tier

1. Go to the **Tiers** tab in your Paid Subscriptions area.
2. [Create a new tier](https://beehiivhelp.zendesk.com/hc/en-us/articles/23080261008279) by clicking on **+ New Tier** or open an existing tier by clicking on the **3 dots menu > Edit tier**.   
     

   [IMAGE 1: img01.png alt='']
3. Progress to the **Advanced** tab within the tier creation flow and enable the **Group** purchase option.  
     

   [IMAGE 2: img02.png alt='']

   > In order to set up a group subscription, you must have an annual billing cadence set up for your tier. For details on how to do this, read [How to set up and use paid subscription tiers](https://beehiivhelp.zendesk.com/hc/en-us/articles/23080261008279).
4. Set a **minimum number of seats** a buyer must purchase (required).   
     

   [IMAGE 3: img03.png alt='']
5. Set a **default discount** for group purchases (optional). This is a good option if you want to incentivize larger orders.  
     

   [IMAGE 4: img04.png alt='']
6. If you’re creating a new tier, click on **Create** to finalize your selections. If you are editing an existing tier, click on **Save**.

   > Enabling group subscriptions will not add the group subscription option to your pricing blocks or upgrade page in the Website Builder. Continue with the instructions below to surface your new payment option.

---

## How to surface group purchasing on your upgrade page

Enabling Group on a tier does not automatically add the Individual and Group options to your upgrade page. You turn them on in the Website Builder.

1. Open your publication site in the **Website Builder**.
2. Select a **Pricing block** on your upgrade page by clicking on the block.
3. With the pricing card selected, navigate to the design panel on the right and scroll down to the **Group** options. Click on **Yes** to enable the group subscription option in your pricing block.   
     

   [IMAGE 5: img05.png alt='']
4. **Publish** your changes. Readers will then see Individual and Group options in that pricing block.

> This enablement step is required; the Individual and Group tabs do not appear automatically when you enable group purchasing on a tier.

---

## How subscribers purchase a group subscription

> For your reference, we’ve compiled [a guide for your subscribers to purchase and manage group subscriptions](https://beehiivhelp.zendesk.com/hc/en-us/articles/41479441846423). This guide covers everything your subscribers need to know, including making their initial purchase, inviting readers, and managing seats.

1. On your upgrade page, the buyer selects the **Group** option.
2. They choose the number of seats, with the minimum number of seats you set up.
3. A live price preview updates as they adjust the seat count. For example, 10 annual subscriptions at $100/yr shows as a $1,000 total, with any per-seat discount applied.
4. They complete checkout, then land on the seat management page with a prompt to invite readers.

### How group subscriber admin manage seats

After purchase, the admin manages the group from a dedicated seat management page. Each group shows a summary with the tier and cadence, total seats purchased, seats claimed vs. remaining, the renewal date, and the total renewal cost.

> If a group subscription admin removes seats, it will take effect at the next renewal. There is no refund or partial credit for the current period.

### How recipients claim a seat

Recipients get a straightforward claim experience and are not shown seat, billing, or pricing details.

1. The invite email has a clear call to action to claim a subscription to your publication, and notes which admin invited them.
2. Clicking the link activates access:
   * If they already have a free account, it is upgraded to paid with no payment info required.
   * If they are new, an account is created and the subscription is activated.
   * If all seats are already claimed, they see a message that no seats remain and to contact the admin.

> A group member's [subscription management page](https://beehiivhelp.zendesk.com/hc/en-us/articles/23235404312727) shows that their subscription is managed by the admin who invited them.

---

## Billing for group subscriptions

The admin is billed for the group and has a dedicated billing view for it. Seat management, payment status, and any payment issues are surfaced only to the admin in their [subscriber management page](https://beehiivhelp.zendesk.com/hc/en-us/articles/23235404312727). Individual group members are not billed and do not see billing or payment details.

---

## Group subscriptions in your dashboard

Group subscriptions appear in your Paid Subscriptions dashboard under a dedicated **Group subscriptions** section on the **Tiers** tab. The breakdown shows the admin email, seats purchased, the plan and cadence, the tier, and seats redeemed.  
  
The **Status** section shows the payment status of the group subscription in Stripe. Until the status shows as **Active**, the group subscription admin will not be able to invite recipients or manage seats.   
  

[IMAGE 6: img06.png alt='']

> Group revenue and subscribers roll into your existing paid-subscription counts and revenue dashboards. Each claimed seat counts as its own subscriber, so growth reflects every redeemed seat.

---

## Frequently asked questions about setting up and using group subscriptions

What happens if a member already has the same tier individually?

The subscriber will receive an overlap notice when they already have the same tier, with the option to cancel their individual tier to avoid duplicate billing. A subscriber can also belong to multiple groups across different publications.

Can I offer a discount for buying more seats?

Yes. You can set an optional flat discount for all group purchases on a tier. This discount applies regardless of how many seats are purchased. Tiered volume discounts (different rates for different seat quantities) are not currently supported.

Can different members get different tiers within one group?

No. A group is tied to 1 specific tier and plan. All members receive the same tier.

Does a free trial on the tier apply to group purchases?

No. Free and paid trial offers do not apply to group purchases. Only the custom group discount you set on the tier applies, if you set one.

Can I migrate an existing group from another platform?

Not at this time. The ability to migrate existing group subscriptions from another provider is planned as a future update.

What's the difference between a custom group deal and a self-serve group subscription?

A self-serve group subscription is purchased by the buyer directly on your upgrade page or via a direct link, using your tier's standard pricing. A custom group deal is one you set up yourself on behalf of a specific buyer, with your own pricing, seat count, and choice of billing method (credit card, invoice, or off platform), which is useful for larger accounts like schools, organizations, or companies.