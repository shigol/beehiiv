# Understanding your Suppression list
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/39295580451095-Understanding-your-Suppression-list
Category: Newsletter > Section: Email List Management
Updated: 2026-10-09T18:03:18Z  Images: 1

Every beehiiv publication maintains a Suppression list — a record of email addresses that will no longer be included in future email deliveries from your publication. Addresses are typically added when delivery signals indicate that sending to them is likely to fail or could pose a risk to your sending reputation.

Suppressions are designed to protect you. Repeatedly sending to addresses that fail delivery can hurt your sender reputation and reduce your ability to reach the inboxes of subscribers who are actively engaged.

### Suppressions and subscriber status: two separate systems

Suppressions and unsubscribes are related but distinct. When a subscriber unsubscribes, their subscription status changes to **Inactive**. Inactive subscribers are excluded from sends because they are no longer active, not because they are suppressed.

The Suppression list is a separate system. It contains addresses that beehiiv has flagged due to delivery problems: hard bounces (invalid or non-existent addresses) and repeated delivery failures. These suppressed addresses retain their subscription status (often Active) and are dropped at send time automatically, even though their status has not changed.

Spam complaints are the one case where both systems are triggered at once. When a subscriber reports an email as spam, beehiiv adds the address to the Suppression list and also transitions the subscription to Inactive. The address will neither receive future sends nor appear as an active subscriber.

> To find subscribers who have unsubscribed, create a segment with the condition **Subscriber data > Status > Inactive**. Inactive status covers subscribers who unsubscribed on their own, were manually unsubscribed, or were set to Inactive by a re-engagement automation. For more on subscriber statuses, see [Subscriber status types in beehiiv](https://beehiivhelp.zendesk.com/hc/en-us/articles/12428998664471), and for more on how to bulk remove inactive subscribers once you have identified them, see [Managing your subscribers on beehiiv](https://beehiivhelp.zendesk.com/hc/en-us/articles/12428610562327).

---

## Where to find your Suppression list

1. From your dashboard, go to [**Subscribers**](https://app.beehiiv.com/subscribers).
2. Click on the [**Suppression list**](https://app.beehiiv.com/subscribers?tab=suppression_list) tab.  
     

   [IMAGE 1: img01.png alt='']

     
   The Suppression list displays the following for each address:

* **Recipient email:** The recipient address that has been suppressed.
* **Type:** Whether the suppression is **Permanent** or **Temporary**.
* **Date added:** The date the address was added to the list.
* **Reason:** Why the address was suppressed.
* **Last bounce response:** The most recent bounce response received for that recipient.

You can sort the list by **Email** or **Date Added** to zero in on specific categories.

---

## Permanent vs. Temporary suppression types

Every suppressed address is categorized as either **Permanent** or **Temporary**.

### Permanent

A Permanent suppression means beehiiv has determined the address is undeliverable and is not expected to recover. Common examples include invalid or mistyped email addresses (such as john.smith@gmal.com instead of john.smith@gmail.com), or addresses that belong to a domain that no longer exists. An address like john.smith@gmal.com will typically fail with a hard bounce and will not receive future sends, though permanent suppressions can also accumulate through repeated soft bounces

### Temporary

A Temporary suppression means the address has been paused from receiving emails, but the situation may resolve on its own. beehiiv will automatically retry delivery. If the issue has been resolved — for example, a previously full inbox has been cleared — the address will be resubscribed automatically. If delivery fails again, the address will become permanently suppressed

Because Temporary suppressions are managed automatically, each one will either resolve on its own if delivery succeeds, or become Permanent if it fails again.

---

## Reasons for suppression

Each suppressed address includes a reason that explains why it was added to the list. Below is a breakdown of each reason and how it typically occurs.

| **Reason** | **What it means** |
| --- | --- |
| **Bad address** | The recipient address is invalid or does not exist. These come back as hard bounces and are always Permanent. |
| **Not deliverable** | beehiiv’s system suppressed the address based on repeated delivery signals, such as a persistently full inbox. These can be either Temporary or Permanent. |
| **Manual** | A beehiiv administrator manually added an address to your publication’s Suppression list. |

### Bad address

This is an email address that is invalid and cannot receive mail. This most commonly happens when a subscriber mistyped their address at signup; for example, john.smith@gmal.com instead of john.smith@gmail.com. When a delivery attempt returns a hard bounce confirming that the address doesn't exist, it is permanently suppressed and will not recover.

### Not deliverable

These are addresses where delivery has consistently failed, but without a clear hard bounce signal, indicating that the email address exists, but emails cannot be delivered there. Unlike a bad address, the reason may not be fully explicit — but the outcome is the same: the address cannot receive email. These will show up as either Temporary or Permanent suppressions.

### Manual

This address was manually suppressed by beehiiv. Manual suppressions are uncommon and typically happen in specific circumstances — such as a compliance or legal request, the identification of a known spam trap, or another situation where beehiiv's team has determined that continued sending to this address poses a risk.

---

## Transactional emails and suppression

Suppressed addresses will not receive any emails from your publication — with one exception: transactional emails.

At beehiiv, transactional emails are system-generated messages that beehiiv sends automatically on behalf of the platform itself — things like password resets and account verifications. These are not emails you create or control as a publisher. Because they are essential to account access and security, they are not subject to suppression.

> The term ‘transactional’ can mean different things depending on the platform. At beehiiv, only system-generated emails qualify — publisher-controlled emails such as automations and welcome emails are subject to suppression like any other send.

---

## How to segment your suppression list

You can [create a segment](https://beehiivhelp.zendesk.com/hc/en-us/articles/9366426644503) of your audience using the **Suppression** attribute to identify which subscribers are, or are not, suppressed.   
  
From **Segments**, set your conditions to: **Subscriber data > Attribute > Suppression > exists** or **does not exist**.  
  
From here, you can [bulk delete the suppressed subscribers](https://beehiivhelp.zendesk.com/hc/en-us/articles/12428610562327) in the segment to remove them from your list entirely.

Keeping your Suppression list in check is one part of broader list hygiene. Other workflows that help maintain good deliverability include:

* Re-engagement campaign: Use [this template to create an automation that targets inactive subscribers](https://beehiivhelp.zendesk.com/hc/en-us/articles/16666074781975) before they disengage completely.
* Disengaged subscriber segment: Create a [segment to identify subscribers with low engagement](https://beehiivhelp.zendesk.com/hc/en-us/articles/12428610562327), then [bulk delete](https://beehiivhelp.zendesk.com/hc/en-us/articles/12428610562327) if needed. Example conditions: **Subscriber data > Engagement > Open rate is 0%**.

> Bulk deleting subscribers is permanent and cannot be undone. Back up your subscriber data before proceeding.

---

## Reducing your suppression rate

Beyond cleaning up existing suppressions, you can take steps to prevent addresses from being suppressed in the first place.

### Use double opt-in to verify new subscribers

Double opt-in requires new subscribers to confirm their email address before they become Active. This keeps unconfirmed or mistyped addresses in Pending status rather than entering your active list and later bouncing. You can enable it in **Settings > Emails >** [**Preset Emails**](https://app.beehiiv.com/settings/publication/emails#preset) by toggling on **Double Opt-in Email**.

For full setup instructions, see [Double opt-in and Smart Nudge: How they work and why they matter](https://beehiivhelp.zendesk.com/hc/en-us/articles/13081072798743).

### Set up a re-engagement automation

The **Unengaged** trigger lets you build re-engagement campaigns that reach subscribers who haven't opened or clicked for a set period. After sending a re-engagement sequence, you can add an **Update Subscription** action at the end of the workflow to automatically set non-responders to Inactive, removing them from future sends without requiring a separate manual step.

For step-by-step instructions on building the automation, see [How to create an automation for re-engaging subscribers,](https://beehiivhelp.zendesk.com/hc/en-us/articles/16666074781975) and for details on the Update Subscription action and its options, see [Using the Update Subscription action](https://beehiivhelp.zendesk.com/hc/en-us/articles/16681141352343).

### Monitor your delivery events

Check your post analytics regularly to spot patterns in bounces, blocks, or spam complaints. Hard bounces occur when an email is permanently rejected due to invalid or non-existent addresses, or domains that no longer accept mail. If you see repeated hard bounces from a specific acquisition source, review the quality of signups from that channel.

For more context on what each delivery event means, see [The email journey: Key delivery events at beehiiv](https://beehiivhelp.zendesk.com/hc/en-us/articles/13844467358231).

### Audit your import and acquisition sources

A high suppression rate often traces back to your list quality at import. If you imported subscribers from another platform or a third-party source, some addresses may have already been inactive or invalid at the time of import. beehiiv deduplicates email addresses during import and, when email validation is enabled, rejects addresses identified as invalid or undeliverable. However, addresses that were deliverable at import can still be suppressed later if they begin bouncing. Review which embed forms, referral sources, or campaigns are generating the most suppressed addresses, and consider enabling double opt-in for your publication to protect against low-quality signups.

---

## FAQs about suppression lists

Does suppression affect all email types?

Yes. Suppressed addresses will not receive any emails from your publication, including posts, welcome emails, and automations. The only exception is transactional emails — system-generated messages like password resets and account verifications that beehiiv sends automatically.

Will my subscriber count or delivery rates change?

You may notice a small decrease in your Total Delivered count and an improvement in your Delivered Rate as undeliverable addresses are removed from future sends. This is expected and a sign of a healthier list.

Do I need to manage my Suppression list?

In most cases, no. Temporary suppressions are retried and resolved automatically. Permanent suppressions are addresses that are no longer reachable. The suppression system works in the background to protect your sending reputation without requiring ongoing action from you.

What happens if I import a suppressed address via CSV?

Suppressed addresses are accepted during a CSV subscriber import and will be counted under Accepted in your Historical Imports table. The suppression check happens at send time, not at import time. Once an email is scheduled, beehiiv automatically filters out any suppressed addresses, so they will not receive posts, welcome emails, or automation emails.

Can an address be removed from the Suppression list?

Permanent suppressions will remain on the list because the addresses are undeliverable, and removing them would result in failed sends that harm your sender reputation. If you believe an address was suppressed in error, please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).

Why is an address showing as Temporary if it keeps failing?

beehiiv retries delivery automatically for Temporary suppressions. If the underlying issue doesn't resolve after repeated attempts, the address will be upgraded to a Permanent suppression. No action is needed from you during this process.

Why is my send count lower than my total subscriber count?

When beehiiv sends a post, it filters your audience to remove addresses that are ineligible to receive it. Your send count will be lower than your total subscriber count when your list includes:

* **Inactive subscribers:** Addresses where the subscription status is Inactive (unsubscribed, manually unsubscribed, or set Inactive by an automation).
* **Pending subscribers:** Addresses not yet confirmed via double opt-in or a referral signup.
* **Suppressed addresses:** Addresses on your Suppression list (hard bounces, spam complaints, repeated delivery failures). Note that suppressed subscribers may still appear as Active in your subscriber count — they are filtered at send time, not by status.
* **Paused subscribers:** Subscribers who have temporarily paused emails via the Subscriber Retention Flow (available to publications on paid plans).

To estimate how many subscribers are currently eligible to receive emails, start with your Active Subscribers count, then subtract any suppressed addresses visible under the **Suppression list** tab.

For more on subscriber status types, see [Subscriber status types in beehiiv](https://beehiivhelp.zendesk.com/hc/en-us/articles/12428998664471).

Why is my suppression rate high, and how can I reduce it?

A high suppression rate typically signals list-quality issues, often from imported data, a lack of double opt-in, or a long-inactive subscriber base. See the [**Reducing your suppression rate**](#h_01KV8ZXGTASW77G452DHS31ZHW) section above for a full set of steps.