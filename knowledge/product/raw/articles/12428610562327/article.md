# Managing your subscribers on beehiiv
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/12428610562327-Managing-your-subscribers-on-beehiiv
Category: Newsletter > Section: Email List Management
Updated: 2026-09-22T23:09:28Z  Images: 13

> This article is for beehiiv publications looking to manage their subscribers. If you are a subscriber to a beehiiv publication looking to manage your subscription, see [How subscribers can manage their accounts](https://beehiivhelp.zendesk.com/hc/en-us/articles/23235404312727).

Effectively managing your newsletter subscribers is crucial for maintaining a clean and engaged email list. When too many subscribers aren’t interacting with your emails, it can negatively affect your newsletter metrics and deliverability.

You can easily remove unengaged subscribers from your list, both automatically and manually. While this article covers manually managing your audience, you can [create a re-engagement campaign that proactively removes dormant subscribers](https://beehiivhelp.zendesk.com/hc/en-us/articles/16666074781975).

We'll start with some quick tips and resources to help you get started. Then, we'll walk through the different actions you can take including deleting subscribers in bulk. Finally, we'll answer some frequently asked questions about managing subscribers.

---

## Quick tips to get you started

* [**Each subscriber has a profile dashboard**](https://beehiivhelp.zendesk.com/hc/en-us/articles/25257855415191)where you can access key data and manually manage their subscription from your account.
* [**Subscribers can have 1 of 5 statuses**](https://beehiivhelp.zendesk.com/hc/en-us/articles/12428998664471), indicating their level of engagement with your publication. You can view this information in their [subscriber profile dashboard](https://beehiivhelp.zendesk.com/hc/en-us/articles/25257855415191).
* **It’s best to** [**set up a Subscriber Preference Center**](https://beehiivhelp.zendesk.com/hc/en-us/articles/25861115929495) to manage and allow your subscribers to customize their preferences.
* [**Subscriber tags**](https://beehiivhelp.zendesk.com/hc/en-us/articles/22044432486295) **give you the ability to internally organize** your subscribers, by tagging them based on certain criteria.
* **You can** [**export your subscriber list**](https://beehiivhelp.zendesk.com/hc/en-us/articles/12258595483543) to a CSV file directly from your beehiiv account.
* [**Segments are a powerful tool**](https://beehiivhelp.zendesk.com/hc/en-us/articles/9366426644503) that you can leverage to help you decide which subscribers to remove from your email list.
  + For example, if a reader has unsubscribed or if you want to remove someone from your list, you can easily delete them using a segment. You can also [create a segment specifically for readers who have unsubscribed](https://beehiivhelp.zendesk.com/hc/en-us/articles/9366426644503).

---

## Individual subscriber options

1. From the left panel dashboard, go to [**Audience > Subscribers**](https://app.beehiiv.com/subscribers).
2. On the **Subscribers** page, your audience appears in a table. Click any email address to open that [subscriber profile dashboard](https://www.beehiiv.com/support/article/25257855415191).  
     

   [IMAGE 1: img01.png alt='']

     
   **Subscriber stats at a glance:**

* **Email:** Address used to subscribe. *(Click to open the subscriber’s profile dashboard.)*
* **Status:** One of [Active, Paused, Pending, Needs Approval, Inactive](https://www.beehiiv.com/support/article/12428998664471-subscriber-status-types-in-beehiiv).
* **Tags:** [Any tags](https://www.beehiiv.com/support/article/22044432486295) applied to the subscriber.
* **Tiers:** Which subscription tier(s) they’re on; free and/or [paid subscriptions](https://www.beehiiv.com/support/article/23080261008279).
* **Subscribed on:** Local date/time the subscription was created.
* **Acquisition source:** Shown as `channel: source / detail`.
  + **Channel:** How they joined (e.g., recommendation, website).
  + **Source:** Recommender domain or `utm_source` (e.g., facebookads, auto\_signup).
  + **Detail:** Prefers `utm_campaign`; if missing, `utm_medium`; if neither is present you may see `referral`; otherwise `(none)`.

    > You can dig in deeper on your UTM parameters in the [subscriber profile dashboard](https://beehiivhelp.zendesk.com/hc/en-us/articles/25257855415191), under **Acquisition details**.  
    >   
    >
    > [IMAGE 2: img02.png alt='']

3. In the upper-right corner of the subscriber's dashboard, click the arrow next to **Unsubscribe** to view available actions: **Unsubscribe, Add to Automations, Reset Password**, or **Delete.**  
     
   **[IMAGE 3: img03.png alt='']**

---

### Unsubscribe

Selecting **Unsubscribe** from a subscriber profile will manually unsubscribe the subscriber from your audience. 

> Subscribers that you unsubscribe but do not delete will be marked as Inactive.

[IMAGE 4: img04.png alt='']

A confirmation prompt will appear asking if you’re sure you want to unsubscribe this subscriber. Click **Unsubscribe** to confirm.

[IMAGE 5: img05.png alt='']

---

### Add to Automation

Selecting **Add to Automation** from a subscriber profile allows you to enroll the subscriber in any of your automation workflows.  
  
A modal will ask you to **Choose Automation(s)**. Use the dropdown to select one or more workflows. Selected automations will be listed, with an option to remove them by clicking the trashcan icon. Once you've made your selections, click **Enroll**.  
  

[IMAGE 6: img06.png alt='']

---

### Reset Password

Selecting **Reset Password** from a subscriber profile will send an email prompting the subscriber to update their password for your publication website. A modal will ask you to confirm this action. Click **Send Email** to proceed.  
  

[IMAGE 7: img07.png alt='']

---

### Delete

Selecting **Delete** from a subscriber profile will permanently remove the subscriber from your audience.  
  
You’ll be prompted to confirm this action, with a reminder that all associated data will be permanently lost. To proceed, click **Delete**.

[IMAGE 8: img08.png alt='']

> Deleting a subscriber is permanent and will remove both the subscriber and all their associated data.

---

## Bulk subscriber options

The individual actions above apply to one subscriber at a time. To manage a group of subscribers at once, you'll use a segment instead. [Create a segment](https://beehiivhelp.zendesk.com/hc/en-us/articles/9366426644503) that identifies the subscribers you want to act on (for example, non-human interaction, spam signups, or inactive users), then choose **Delete** or **Unsubscribe** from that segment's dropdown menu, depending on whether you want to permanently remove those subscribers or just stop sending to them while keeping their data.

---

### Delete in bulk

To delete subscribers in bulk:

1. **Create a segment for the subscribers.** Determine the subscribers you wish to delete and [create a segment](https://beehiivhelp.zendesk.com/hc/en-us/articles/9366426644503) that includes all users matching your criteria.  
     

   [IMAGE 9: img09.png alt='']
2. **Access the segment’s dashboard.** Once the segment is created, locate it in [your list of segments](https://app.beehiiv.com/segments) and click to open the segment dashboard. In the **Overview** tab, the segment's total subscriber count appears above the subscriber list, so you can confirm the size of your audience before taking any action.
3. **Delete the subscribers in the segment.** In the segment dashboard, go to the **Overview** **tab**. Below the statistics and above the subscriber list, click the down arrow next to **Quick Export**. From the dropdown, select **Delete**. Confirming this action will permanently delete all subscribers within the segment.

   > Since this action is irreversible, it’s highly recommended to back up your subscriber data before proceeding with the deletion.

   [IMAGE 10: img10.png alt='']

---

### Unsubscribe in bulk

If you want to stop sending to a group of subscribers without permanently removing their data, use **Unsubscribe** instead of **Delete**. This is the right option if you want to preserve subscriber history and records while excluding them from future sends.

1. **Create or open a segment.** Follow the same steps above to [create a segment](https://beehiivhelp.zendesk.com/hc/en-us/articles/9366426644503) for the subscribers you want to unsubscribe, or open an existing segment from [your list of segments](https://app.beehiiv.com/segments).
2. **Use the drop-down to Unsubscribe in bulk.** In the segment's **Overview** tab, click the down arrow next to **Quick Export**. Then, select **Unsubscribe.** Confirm the action when prompted. This marks every subscriber in the segment as **Inactive** rather than deleting them: their subscriber profile, engagement history, and other data all stay intact.

   [IMAGE 11: img11.png alt='']

> Unsubscribe and Delete are not the same action. **Unsubscribe** marks subscribers Inactive and preserves their data. **Delete** permanently removes both the subscribers and all associated data. Choose Unsubscribe when you want to stop sending to a group but keep their records, and Delete only when you want the subscribers permanently gone.

---

## Frequently asked questions about managing subscribers

Why don’t the numbers in my account dashboard match what I see in my Subscribers Report?

The subscriber numbers you see in your account dashboard upon logging in and the total number you see in your Subscribers Report are not expected to match because they represent different metrics, one shows the number of your *active subscribers* and the other showcases a tally of your *new subscribers*.

**Account Dashboard:** The **Active Subscribers** number you see on the Overview tab of your account dashboard represents the total number of active subscribers over the selected timeframe. This number specifically reflects those who are currently receiving your emails because they have confirmed their subscription and are not marked as Inactive.  
  

[IMAGE 12: img12.png alt='']

**Subscribers Report:** The number of subscribers displayed in the Overview tab of your [Subscribers Report](https://beehiivhelp.zendesk.com/hc/en-us/articles/14492955466007) represents the total number of **New Subscribers** within the selected timeframe, which includes a tally of Active, Inactive, Pending, and Validating subscribers. [Learn more about subscriber status types here.](https://beehiivhelp.zendesk.com/hc/en-us/articles/12428998664471)  
  

[IMAGE 13: img13.png alt='']

How should I find which inactive or disengaged users to remove from my list?

The first step in identifying inactive or disengaged users is to define what 'disengaged' means for your audience. Once you've set your criteria, you can [create a segment](https://beehiivhelp.zendesk.com/hc/en-us/articles/9366426644503) to identify those subscribers.

Some common examples of inactive users to include in a segment:

* Select Conditions: Subscriber data > Engagement > Open rate is 0% (or less than 5% in some cases).
* Select Conditions: Subscriber data > Engagement > Click-to-open rate is less than 1%.

> beehiiv does not create engagement-based segments automatically. There is no pre-built "cold subscribers" segment in your account. The open rate and click-to-open rate figures you see on an individual subscriber's profile are data points, not links to a segment. To act on those metrics across your list, you need to create a dynamic segment using the conditions above. A dynamic segment refreshes daily, so it will automatically include or exclude subscribers as their engagement changes over time.

How do I remove subscribers who are inactive from my list?

After creating and running a segment that identifies which of your subscribers are inactive (see answer above), you can [delete these subscribers in bulk](#h_01JA9M3KZ12YTFK31YBAJ24138) from your list.

> Deleting subscribers is a permanent action and cannot be undone.

Are there any templates I can use to re-engage my subscribers before deleting them?

Yes, we offer a variety of automation templates and you can use the [**Re-engagement Flow (90-day Inactivity)**](https://www.beehiiv.com/support/article/16666074781975-types-of-workflows-building-a-re-engagement-campaign) template that targets disengaged subscribers with automated check-in emails, so you can encourage them to re-engage before marking them as inactive and deleting them.

How do I prevent unsubscribed subscribers from receiving emails?

Subscribers marked as Inactive, whether through a manual unsubscribe, a bulk unsubscribe, or an automation unsubscribe, are automatically excluded from all campaign and automation sends. You don't need to build a separate exclusion segment for them. For more on how subscriber status affects sending, see [Subscriber status types in beehiiv](https://www.beehiiv.com/support/article/12428998664471) and [Understanding your Suppression list](https://www.beehiiv.com/support/article/39295580451095).