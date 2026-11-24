# Double opt-in and Smart Nudge: How they work and why they matter
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/13081072798743-Double-opt-in-and-Smart-Nudge-How-they-work-and-why-they-matter
Category: Getting Started > Section: Setting Up Your Publication
Updated: 2026-10-09T18:03:22Z  Images: 9

Double opt-in and Smart Nudge are two features that work together to help you build a higher-quality subscriber list and protect your email deliverability. This article explains what each feature does, why they matter, how to enable and customize them, and how they interact with other parts of your beehiiv account. You'll also find guidance on the API workflow for adding subscribers, troubleshooting confirmation and welcome email delivery issues, and answers to frequently asked questions.

---

## What double opt-in and Smart Nudge do

**Double opt-in** is a subscription confirmation process. When enabled, every new subscriber receives an automatic confirmation email immediately after signing up. Their status is set to **Pending** until they click the confirmation button in that email. And until they confirm, they will not receive any emails from your publication, including newsletter posts and your welcome email.

**Smart Nudge** is a beehiiv feature that sends one follow-up reminder email to pending subscribers who have not confirmed within 48 hours of their initial confirmation email. It is designed to be used alongside double opt-in to improve the rate at which new subscribers complete the confirmation step.

Both features are optional and are located in the same place: **Settings >** [**Emails > Preset Emails**](https://app.beehiiv.com/settings/publication/emails)**.**  
  
**[IMAGE 1: img01.png alt='']**

### **Why these features matter for deliverability**

Enabling double opt-in and Smart Nudge is a best practice for email deliverability, and not just a security measure. Here is why.

**Pending subscribers are excluded from all sends.** Until a subscriber confirms, they are not included in your newsletter posts or any other publication emails. This means unverified, invalid, or mistyped email addresses cannot generate bounces or sit silently on your list dragging down your engagement rates.

**Confirmed subscribers signal intent to mailbox providers.** Gmail, Yahoo, Outlook, and other mailbox providers track how recipients interact with your emails. A subscriber who clicked to confirm their address before receiving anything is more likely to open and engage with your emails. Over time, stronger engagement rates reinforce your domain reputation and support better inbox placement.

**Double opt-in reduces bounce rates.** Invalid or mistyped email addresses are filtered out before they ever reach your active list. Hard bounces from bad addresses are a negative signal to mailbox providers and can suppress your inbox placement over time.

**Double opt-in reduces spam complaints.** Subscribers who actively confirmed their subscription are less likely to mark your emails as spam. Spam complaint rates are one of the most heavily weighted signals mailbox providers use when evaluating sender reputation.

**Smart Nudge converts more signups into active subscribers.** Pending subscribers who never confirm do not harm your deliverability directly, but they also never become engaged readers. Smart Nudge gives those subscribers a second opportunity to confirm, turning more signups into verified, active subscribers rather than leaving them in a permanent Pending state.

---

## How to enable double opt-in and Smart Nudge

1. From the left panel, scroll down and click on **Settings.**
2. Your publication settings will open. Select [**Emails**](https://app.beehiiv.com/settings/publication/emails) from the left panel.  
     

   [IMAGE 2: img02.png alt='']
3. Scroll down to the **Preset Emails** section.
4. Toggle on **Double Opt-in Email** to enable it.  
     
   Once enabled, new subscribers will receive a confirmation email immediately after signing up and will remain in a **Pending** status until they confirm.  
     

   [IMAGE 3: img03.png alt='']
5. (Optional) By default, clicking the confirmation button in the email redirects subscribers to your publication's home page. To send confirmed subscribers to a different destination, enter a URL in the **Opt-in Redirect URL** field.  
     

   [IMAGE 4: img04.png alt='']
6. Scroll down to **Smart Nudge** and toggle it on.  
     
   Once enabled, subscribers in a Pending status will be sent a follow-up reminder email 48 hours after the initial welcome message to encourage confirmation.   
     

   [IMAGE 5: img05.png alt='']

---

## How double opt-in affects your welcome email

When double opt-in is enabled, your [welcome email](https://www.beehiiv.com/support/article/12314772394519) is not sent immediately upon signup. Instead, it sends only after a subscriber completes the confirmation step.

The sequence is: sign up → receive confirmation email → confirm → receive welcome email.

Subscribers in Pending status will not receive any emails from your publication — including newsletter posts, welcome emails, or automation sequences — until they complete the confirmation step. This ensures that only verified, engaged subscribers receive your content.

If double opt-in is not enabled, your welcome email will send immediately upon signup. For more options, see [Welcome email vs. welcome automation: Which should you use?](https://www.beehiiv.com/support/article/38813477234071-welcome-email-vs-welcome-automation-which-should-you-use)

> Allow up to 15-30 minutes for your welcome email to reach a subscriber after they confirm. During high-volume periods, there may be a short delay between confirmation and delivery.

---

## How to customize your double opt-in or welcome emails

You can customize the subject line, preview text, body content, and confirmation button text of the double opt-in confirmation email and your welcome email from the same place.

1. Navigate to **Settings >** [**Emails**](https://app.beehiiv.com/settings/publication/emails)and scroll down to the **Preset Emails** section.
2. Under **Double Opt in Email**, click **View Opt in Email.**  
   Or, under **Welcome Email**, click **view Welcome Email**.  
     

   [IMAGE 6: img06.png alt='']
3. The email editor will open. Click **Edit Email** in the upper right corner.  
     

   [IMAGE 7: img07.png alt='']

> The Confirm Subscription button cannot be removed from the Double Opt In email, as it is required for the confirmation process. However, you can customize the button text and reposition it anywhere within the email body.

4. The **Details** tab will open on the right where you can update the **Subject Line**, **Preview Text,** and **Author**.  
     

   [IMAGE 8: img08.png alt='']
5. Switch to the **Write** tab to edit the content of the email.
6. Switch to the **Style** tab to adjust the look and design of the email.
7. Use the **Preview** option to review how the email will appear.
8. Click **Save** in the top right corner when finished.
9. To exit the email editor, click the **arrow** in the top left corner.
10. You’ll return to the email page where you can use the **Analytics** tab to monitor the performance of these emails. The Welcome Email also has tabs for Polls and Paid Subscriptions data.    
      

    [IMAGE 9: img09.png alt='']

---

## Embedded subscribe forms

If you use [embedded subscribe forms](https://www.beehiiv.com/support/article/12977090590487-creating-an-embedded-subscribe-form), you may notice a **Require double opt-in** option in the form builder. This is a form-level setting, not a separate toggle in your publication settings.

This setting applies only to that specific embedded subscribe form. It can be used to require double opt-in for subscribers coming through that form when double opt-in is not enabled at the publication level. It does not override or replace your publication-wide double opt-in setting; which means if double opt-in is already enabled for your publication, all new subscribers will go through confirmation regardless of this setting.

---

## Adding subscribers via the API

When double opt-in is enabled at the publication level, subscribers added via the beehiiv API follow the same confirmation flow as web signups. The confirmation email sends automatically and the subscriber enters **Pending** status until they click the confirmation link. Smart Nudge applies in the same way if it is enabled.

There is no way to programmatically move a subscriber from **Pending** to **Active**. Confirmation must come from the subscriber clicking the link in the confirmation email.

If you need to control double opt-in behavior for a specific subscriber regardless of your publication-level setting, the API supports a double\_opt\_override parameter. By default, if the parameter is omitted, the publication's setting applies automatically. To override it, pass one of the following values:

|  |  |
| --- | --- |
| **Value** | **Behavior** |
| on | Forces double opt-in for this subscriber, even if the publication setting is off. |
| off | Skips double opt-in for this subscriber, even if the publication setting is on. |
| not\_set | Falls back to the publication's default setting (default behavior if omitted). |

For full API reference, see the [beehiiv API documentation](https://developers.beehiiv.com/api-reference/subscriptions/create).

---

## The double opt-in confirmation email is not the same as your purchase confirmation email

If you are trying to customize an automated email that subscribers or customers receive after purchasing a [digital product](https://www.beehiiv.com/support/article/36315392222615-creating-digital-products-for-your-website) — such as one containing a button labeled Redeem Purchase — that is a separate email from the double opt-in confirmation email. The two are not connected, and changes to your double opt-in email will not affect purchase confirmation emails.

---

## Troubleshooting double opt-in and welcome emails

If you're experiencing issues with confirmation emails, welcome emails, or the signup flow, the sections below cover the most common causes and how to resolve them.

### A subscriber didn't receive the confirmation email

If a subscriber signed up but didn't receive the confirmation email, ask them to try the following:

1. Check spam, junk, promotions, social, and forums folders; confirmation emails can be filtered by some email providers.
2. Safelist emails from your publication's sending domain.
3. Confirm the email address was entered correctly during signup.

If the issue persists after checking these, please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).

### A subscriber didn't receive the welcome email

If double opt-in is enabled, the welcome email sends only after a subscriber confirms. If a confirmed subscriber still hasn't received it, allow up to 15-30 minutes before investigating further.

If double opt-in is disabled and an active subscriber hasn't received the welcome email, verify the following:

1. The welcome email is enabled under **Settings >** [**Emails**](https://app.beehiiv.com/settings/publication/emails) **> Preset Emails**.
2. If subscribers were added via API, confirm the send\_welcome\_email field is set to true.

For detailed guidance, see [Reasons your welcome emails may not have sent](https://www.beehiiv.com/support/article/12314708619159-reasons-your-welcome-emails-may-not-have-sent).

### The subscribe page is stuck on the signup button

If the subscribe button appears frozen during signup, the most common self-serviceable causes are listed below.

* If you're using the current **Website Builder v2**, confirm that your subscribe page is published and has a [signup flow assigned](https://www.beehiiv.com/support/article/33701445445271-adding-signup-flows-to-your-website-subscribe-forms) to the signup block. If the subscribe page isn't set up, the /subscribe path won't load correctly.
* If the page appears stuck for visitors but your subscribe page is correctly configured, the issue may involve anti-bot protection or redirect conflicts that require investigation by beehiiv support. Please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).

---

## FAQs about double opt-in and Smart Nudge

How long do subscribers remain in Pending status?

It is normal for some subscribers to remain in Pending status indefinitely. Not every subscriber will complete the confirmation process, and that is expected behavior. Pending subscribers are excluded from all sends, so they do not affect your deliverability.  
  
Enabling Smart Nudge sends a follow-up reminder 48 hours after the initial confirmation email, giving pending subscribers a second opportunity to confirm.

Do pending subscribers receive my newsletter posts?

No. Pending subscribers are excluded from all email sends until they confirm their subscription. This includes newsletter posts, welcome emails, and automation sequences.

Will enabling double opt-in affect my existing active subscribers?

No. Double opt-in applies only to new subscribers who sign up after you enable the feature. Existing active subscribers are not affected.

Do subscribers who join through recommendations or referrals go through double opt-in?

Yes, if you have double opt-in enabled, subscribers who sign up through a recommendation or referral will also enter a Pending status until they confirm their subscription.

What is the difference between the double opt-in confirmation email and my welcome email?

These are two separate emails with different purposes. The confirmation email is sent immediately after signup and contains the button a subscriber must click to confirm. Whereas, the welcome email sends after the subscriber confirms, or immediately upon signup if double opt-in is not enabled. For more details, see [Welcome email vs. welcome automation: Which should you use?](https://www.beehiiv.com/support/article/38813477234071-welcome-email-vs-welcome-automation-which-should-you-use)