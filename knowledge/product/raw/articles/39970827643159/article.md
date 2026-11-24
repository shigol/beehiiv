# How to set up metered paywall access
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/39970827643159-How-to-set-up-metered-paywall-access
Category: Monetization > Section: Paid Subscriptions
Updated: 2026-09-21T19:42:10Z  Images: 7

> paid plans

> The Paid Subscriptions area has been redesigned. Paywalls now have a dedicated page. If your navigation looks different from what you remember, see [How to navigate the redesigned paid subscriptions area](https://beehiivhelp.zendesk.com/hc/en-us/articles/41454831643799) for a full map of where everything moved. Paywall functionality is unchanged.

A metered paywall gives free readers access to a set number of paid posts before prompting them to upgrade — rather than locking every paid post behind a hard paywall from the start. This lets readers experience your premium content firsthand, which tends to convert at a higher rate than a standard paywall alone. If you have both enabled, the metered paywall takes effect first, and your standard paywall appears once a reader's meter runs out.

This article covers how to set up metered paywall access, configure the post limit and timeframe, and customize the two reader-facing surfaces: the subscribe modal and the usage banner. For help with standard paywalls, see [How to create and apply standard paywalls](https://www.beehiiv.com/support/article/9363839870743).

---

## Subscriber experience

Each subscriber's progress through the meter is tracked independently, so the paywall appears at different times for different readers. A metered paywall presents different interfaces depending on the reader's status. There are 3 states to understand before configuring your metered paywall:

### Logged-out visitor: Subscribe modal

A visitor who isn't logged in sees a full-screen **subscribe modal** when they open a paid post. The modal offers two paths side-by-side: subscribe with their email for limited metered access, or upgrade now for full access. A 'Log in' link is included for existing subscribers.

### Free subscriber (logged-in) under the limit: Usage banner

A free subscriber who still has allowance remaining sees a usage banner pinned to the bottom of paid posts. The banner shows their progress (for example, 'You're reading 1 of 3 premium posts this month') and includes an **Upgrade** button. The reader can dismiss the banner with the close icon and still read the full post.

### Free subscriber (logged-in) at or over the limit: Standard paywall

Once a free subscriber has used up their allowance, the usage banner disappears and your standard paywall appears in its place. This is the same paywall configured under **Subscriptions >** [**Paywalls**](https://app.beehiiv.com/monetize/subscriptions/paywalls). The metered system does not introduce a separate limit-reached modal.

> When you open the metered paywall editor, you'll see a callout summarizing these 3 states for reference.

---

## How to set up a metered paywall

1. From the left panel, go to **Subscriptions** **>** [**Paywalls**](https://app.beehiiv.com/monetize/subscriptions/paywalls) **> Metered access tab**.  Then, click **Enable metered access**.   

   [IMAGE 1: img01.png alt='']
2. A configuration modal will open with a preview on the canvas and your customization options on the right. Configure the post limit and timeframe (see the next section), then click **Next**.
3. The Style settings will open. Customize the subscribe modal and usage banner (see below).
4. Click **Publish**. Your metered paywall will now apply to paid posts for subscribers on the selected tier.

> Only one metered paywall can be configured per account.

---

## Configuring the post limit and timeframe

These settings control how the meter behaves (step 5 above).  
  

[IMAGE 2: img02.png alt='']

### Post limit

Enter the number of paid posts a free subscriber can access before the paywall appears.

### Limit Timeframe

Select the window in which the limit resets. For per month and per year timeframes, the reset date is anchored to when you published your metered paywall, not the calendar. Each period repeats on that same date going forward, and the anchor date is the same for every reader.

* **Per day:** Resets every day.
* **Per week:** Resets every 7 days.
* **Per month:** Resets on the same date each month as your paywall's publish date. For example, if you publish your metered paywall on August 5, the limit resets on September 5, and on the 5th of each month after that.
* **Per year:** Resets on the same date each year as your paywall's publish date. For example, if you publish your metered paywall on August 5, the limit resets the following August 5, and on that date each year after that.
* **For all time:** Lifetime cap, never resets.

### Offer for this paywall (optional)

Attach a Paid Subscription Offer so readers are routed to the Upgrade page with that offer preloaded. Click the arrow and select an offer from the dropdown. If no offers appear, you'll need to create one first before completing your metered paywall setup.

### Example paywall configurations

|  |  |
| --- | --- |
| **Setup** | **What readers experience** |
| 3 posts, per month | 3 free paid posts every month |
| 3 posts, for all time | 3 free paid posts total, ever |
| 1 post, per week | 1 free paid post per week |

---

## Customizing the subscribe modal

The subscribe modal is the full-screen modal shown to logged-out visitors when they open a paid post. You’ll configure it in the Style settings (step 6 above). Toggle on the **Subscribe modal** at the top of the preview, and the Content tab settings will open on the left.

### Content tab settings

[IMAGE 3: img03.png alt='']

* **Logo:** Keep this toggled on if your brand is well known to your audience, it reinforces trust at the moment of conversion. Turn it off if your modal already feels visually heavy, or if your logo clashes with the background color.
* **Header:** The title is the first thing visitors read. Lead with what they'll gain. Use the Description to reinforce what subscribing free gets them, and include the {{post\_limit}} and {{timeframe}} variables so the numbers stay in sync with your settings.
* **Subscribe form:** This is the free signup path. You can customize the email placeholder and subscribe button text.
* **Upgrade:** The upgrade button is your high-intent path — readers who click it skip the meter entirely.
* **Benefits (optional):** Turn this on if your paid tier has 3 to 5 concrete, distinct perks. Use the benefits header to frame the list, then add each benefit individually.
* **Login:** This section allows existing free or paid subscribers to log in and access your content.

### Style tab settings

[IMAGE 4: img04.png alt='']

From the Style tab for the subscribe modal, you can customize the following inputs:

* Logo height
* Background color
* Text color
* Shadow
* Button background color
* Button text color
* Input background color
* Input border color
* Placeholder text color
* Input text color
* Divider color

---

## Customizing the usage banner

The usage banner is the sticky banner shown at the bottom of paid posts to free subscribers who are still under their limit. Toggle the canvas preview to the **Usage banner** at the top of the editor to configure it.   
  
The banner is more direct than the subscribe modal — the reader is already engaged with your content, so your job here is to create gentle urgency rather than re-sell the entire subscription.

### Content tab settings

[IMAGE 5: img05.png alt='']

* **Title:** To make the banner feel tailored rather than generic, use {{viewed\_posts}}, {{post\_limit}}, and {{timeframe}} together in your title copy so each reader sees their personal progress.
* **Description:** Keep this to one sentence with a single, clear promise.
* **Button text:** The button is the primary action, so it’s best to write copy that describes the outcome of clicking, not the act of clicking itself.

### Style tab settings

[IMAGE 6: img06.png alt='']

From the Style tab for the usage banner, you can customize the following inputs:

* Background color
* Text color
* Button background color
* Button text color
* Close icon color

---

## Previewing your metered paywall

The preview on the canvas of the Style settings shows how your metered paywall will appear to readers. A banner within the preview reminds you that the meter limit is dynamic, meaning each reader will see their own remaining allowance, not the static value shown in the preview.  
  

[IMAGE 7: img07.png alt='']

---

## Frequently asked questions about metered paywalls

How is meter usage tracked?

Usage is tracked per subscriber. When a free subscriber opens a paid post, it counts toward their allowance. The count is stored against their subscriber record and powers the {{viewed\_posts}} variable in the usage banner.

What happens when the timeframe resets?

For per week, per month, and per year meters, the counter resets based on your metered paywall's publish date rather than the calendar. For example, a paywall published on August 5 with a monthly timeframe resets on the 5th of every month going forward. For all time meters, the counter never resets.

Can I have more than one metered paywall?

No, only one metered paywall can be active per account at a time.

Does the usage banner appear on every paid post?

The usage banner appears on paid posts for logged-in free subscribers who are still under their limit. Once the reader reaches the limit, they see your standard paywall instead. Readers can dismiss the banner using the close icon and still read the full post.

Do paid subscribers see the subscribe modal or usage banner?

No, logged-in paid subscribers see the full post with no paywall, modal, or banner. If a paid subscriber is logged out, they will see the subscribe modal, the same as any other logged-out visitor.

Can I see how close a specific subscriber is to their limit?

This isn't currently available, but is on our roadmap.

Can I turn the metered paywall off?

Yes. Once you've created a metered paywall, a toggle appears next to **Metered access** under **Subscriptions** > [**Paywalls**](https://app.beehiiv.com/monetize/subscriptions/paywalls). Toggle it off and the metered paywall will no longer appear on your website. You can toggle it back on at any time.