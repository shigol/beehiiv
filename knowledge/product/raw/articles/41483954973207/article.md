# Troubleshooting post publishing, scheduling, and delivery issues
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/41483954973207-Troubleshooting-post-publishing-scheduling-and-delivery-issues
Category: Newsletter > Section: Writing & Publishing
Updated: 2026-10-09T18:02:49Z  Images: 4

Publishing and scheduling posts in beehiiv involves a few moving parts. Audience settings, email configuration, web visibility, and send timing all work together to get your content to the right people at the right time.

If a post isn't auto-publishing, subscribers aren't receiving the email, a published post is returning a 404, or your analytics aren't populating as expected, there's usually a configuration detail worth double-checking. This article walks through the most common causes and how to resolve them.

---

## Scheduled posts are not publishing automatically

If you scheduled a post from the Review page by selecting a date and time, it should publish automatically when that time arrives. If your post wasn’t sent when you expected it to be, check the following.

### Confirm the post is actually scheduled

Posts are scheduled from the Review page in the post creation flow, and your posts will automatically appear on the calendar once scheduled or published. In the **Newsletter >** [**Posts**](https://app.beehiiv.com/posts) area of your account, confirm the Post is marked as ‘Scheduled’ instead of ‘Draft.’

[IMAGE 1: img01.png alt='']

You can also go to the **Calendar** in your account (click on the calendar icon in the top navigation) and confirm the post shows as scheduled on the correct day and time in your calendar.

> Draft posts that have not been scheduled will not be published automatically. You must click **Schedule** at the bottom of the Review page and either choose a date and time or select **Publish now.**

### Verify the scheduled time and timezone

Double-check the scheduled date and time by opening the post and navigating to the **Review** tab. The **Schedule for later** option allows you to click on the calendar icon to choose a date and time, and the **Publish** button will update to reflect your chosen schedule.

If your audience is international, note that scheduled times use your browser's local timezone. The time you select in the scheduling modal is based on your browser/computer's timezone setting, which is displayed at the bottom of the scheduling modal for reference. The Default Timezone in your publication settings (**Settings >** [**General Info**](https://app.beehiiv.com/settings/publication/general)) only affects how dates are displayed in sent emails; it does not change when a scheduled post is sent

### Check for incomplete post configuration

A post must have valid audience, email, and web settings to be published. If any required field is missing or invalid, beehiiv will display an error message when you attempt to publish or schedule. Additionally, if you schedule a post for a future time and the selected audience has no active subscribers when that time arrives, the post will be moved back to a draft state without notification*.* To verify:

1. Open the post in the Post Builder.
2. Click through the **Audience**, **Email**, and **Web** tabs to double-check your settings.
3. Under **Review and Publish** on the Review page, expand the audience section to check your audience there. If you need to make any changes, click **Edit** at the bottom of the audience section to return to the Audience page and make modifications.

Common configuration issues include removing all subscriber groups from both Email and Web audiences (which leaves no one to send to) or leaving the subject line blank in the **Email** tab.

### Wait a few minutes

Publishing is not always instant, especially during high-traffic periods. Allow a few minutes past the scheduled time before troubleshooting further. During times of high volume, emails may not be dispatched immediately.

### Contact support if the issue persists

If your post is correctly scheduled and configured but does not auto-publish within a reasonable window of the scheduled time, please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help). Include the post title and scheduled time in your support request.

---

## Published post returns a 404 error on the web

If you are receiving a 404 error or your page is redirecting unexpectedly, verify that your post is published and that your Dynamic Post page in the Website Builder is enabled and published. If a page is disabled, attempting to view it on your live site will result in a 404 error.

### Check if the post is published

1. Go to **Newsletter >** [**Posts**](https://app.beehiiv.com/posts) from the left sidebar.
2. Find the post in question.

Once a post is published, its tag turns green and updates to ‘Published’, and the date updates to reflect ‘Published on [date].’

[IMAGE 2: img02.png alt='']

### Verify the post was published to the web

The Audience page in the post creation flow allows you to customize which segments of your audience receive your newsletter. You have complete control over whether a post is published via email, web, or both.

If you removed all subscriber groups from the **Web audience** section, the post was published as email-only and will not appear on your site. To fix this:

1. Open the post in the Post Builder.
2. Navigate to the **Audience** tab.
3. Add at least one subscriber group back to the **Web audience** section.
4. Click **Update web** in the top right corner.

[IMAGE 3: img03.png alt='']

### Check to see if the Dynamic Post page is unpublished or disabled in the Website Builder

Your published posts are displayed on your site through the **Post page**, a dynamic page in the Website Builder that automatically renders each individual web post. If the Post page itself is disabled or unpublished, your posts will return a 404 error even if they are fully published in the Post Builder.

To check the Post page status:

1. Go to **Website >** [**Builder**](https://app.beehiiv.com/website_builder_v2/editor) from the left sidebar.
2. Click on the **Pages** icon in the left icons menu.
3. Under **Dynamic pages**, find **Post**.

Check the following:

* Disabled pages appear greyed out in the Pages list. If the Post page is disabled, click on the **3 dots menu** next to it and select **Enable**.
* Unpublished draft pages display an indicator next to the page name. If the Post page has unpublished changes, click on **Publish** in the top-right corner of the builder and publish the page to push those changes live.

> If the Post page is not listed under Dynamic pages at all, click on **+ Add page** to add it. The pages included on your site depend on the choices made during Website Builder onboarding.

### Contact support for persistent 404s

If the post is published, enabled, and set to appear on the web but still returns a 404 error, please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).

---

## Analytics not populating or showing unexpected numbers

beehiiv uses sophisticated filtering to remove bot clicks and provide accurate engagement metrics. If your analytics look lower than expected or take time to appear, the most common explanations are below.

### Allow time for analytics to populate

Analytics populate as your subscribers engage with your post, so what you see will grow over time. Opens and clicks appear as readers interact with the email, which can take hours or even days, depending on when your audience typically engages. If you published recently, check back later before assuming data is missing.

### Understand Total Clicks vs Verified Clicks

You may see a discrepancy between Total Clicks and Verified Total Clicks. This is expected. ISPs and anti-phishing software routinely scan emails and test links, generating automated clicks that inflate your raw click count. beehiiv's filtering identifies and excludes these non-human interactions so your Verified Clicks reflect actual reader engagement. Fewer Verified Clicks than Total Clicks is normal and reflects cleaner data, not missing engagement.

For a full explanation of how this filtering works and where to view each metric, see [Understanding Verified Clicks for accurate email engagement metrics](https://beehiivhelp.zendesk.com/hc/en-us/articles/28404633659159).

### Compare beehiiv data to external analytics

It is common to see differences between the click counts in your beehiiv dashboard and what an external advertiser reports through their own tracking tools. This variance occurs across the ad industry and is not unique to beehiiv. Your beehiiv Clicks Report should be considered the central source of truth for campaign performance.

For a detailed breakdown of why these discrepancies happen and how to interpret your link data, see [Understanding your Clicks Report](https://beehiivhelp.zendesk.com/hc/en-us/articles/29771239226391).

### Contact support if data is missing

If you published a post more than a few days ago and still see zero clicks or opens despite knowing subscribers engaged with the email, please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help). Include the post title and publish date in your message.

---

## Email is not delivering to subscribers

If you published a post, but subscribers report not receiving it, or your dashboard shows unexpectedly low delivery numbers, review these common causes.

### Verify the audience selection

The Audience page in the post creation flow allows you to customize which segments of your audience receive your newsletter. You have complete control over whether a post is published via email, web, or both.

Open the post and check the **Audience** tab. If you accidentally removed all subscriber groups from the Email audience section, the post was published as web-only, and no email was sent.

### Check subscriber status

Not all subscribers on your list will receive every send. beehiiv filters addresses at send time for several reasons:

* **Inactive subscribers:** Inactive subscribers (unsubscribed, manually unsubscribed, or set to Inactive by an automation) are excluded from sends because they are no longer active.
* **Suppressed addresses:** Suppressed subscribers are excluded because beehiiv has flagged them due to delivery problems such as hard bounces or repeated delivery failures. Importantly, suppressed addresses can still show as Active in your subscriber count. They are dropped at send time automatically, not by status change.
* **Spam complaints:** Spam complaints trigger both systems at once: the address is added to the Suppression list and the subscription is set to Inactive.
* **Pending subscribers:** These subscribers, who have not yet confirmed via double opt-in, will not receive email sends.

If your delivery numbers look lower than your subscriber count, this is the most common explanation. To check for suppressed addresses, go to **Subscribers >** [**Suppressions**](https://app.beehiiv.com/suppression_list). For more details on how the suppression system works, see [Understanding your Suppression list](https://beehiivhelp.zendesk.com/hc/en-us/articles/39295580451095).

### Review delivery events

To see delivery information for a specific post:

1. Go to **Newsletter >** [**Posts**](https://app.beehiiv.com/posts) from the left sidebar.
2. Click the post to open it, then navigate to the **Performance** tab.
3. Review the Analytics and Delivery sections.

[IMAGE 4: img04.png alt='']

The Analytics section shows high-level metrics including delivered count, open rate, click-to-open rate, bounce rate (with soft and hard bounce breakdowns), and unsubscribe rate.

The Delivery bar chart shows:

* **Send attempts**: The total number of addresses beehiiv attempted to send to.
* **Suppressed:** Addresses that were filtered out at send time due to being on your suppression list.
* **Sends delivered**: Emails successfully accepted by the recipient's mailbox provider.
* **Sends still retrying:** Emails that were temporarily deferred and are still being retried. beehiiv retries delivery for up to 72 hours.
* **Sends bounced**: Emails that could not be delivered. Soft bounces (temporary rejections, such as a full inbox) and hard bounces (permanent rejections, such as an invalid address) are broken out separately under Bounce rate in the Analytics section above.

If you see a high suppressed count, check your Suppression list under **Subscribers >** [**Suppressions**](https://app.beehiiv.com/suppression_list). If sends bounced is higher than expected, the bounce rate breakdown will show whether these are soft or hard bounces. Repeated hard bounces from the same acquisition source are worth investigating for list quality issues.

For a full explanation of what each delivery event means, see [The email journey: Key delivery events at beehiiv](https://beehiivhelp.zendesk.com/hc/en-us/articles/13844467358231).

### Check your custom domain and email authentication setup

If you recently connected a custom domain, beehiiv automatically begins warming it through [Smart Warming](https://beehiivhelp.zendesk.com/hc/en-us/articles/14976017431319), a process that gradually increases send volume to build your domain's sending reputation. During this period, some emails may land in promotions or spam folders rather than the inbox while your reputation is being established. This is expected and resolves over time.

If deliverability issues persist beyond the early warming period, the more likely cause is an email authentication problem. Confirm that your SPF, DKIM, and DMARC records are correctly configured for your sending domain. Misconfigured or missing authentication records are a common cause of emails being filtered or rejected. For help verifying your setup, see [Understanding domains in beehiiv](https://beehiivhelp.zendesk.com/hc/en-us/articles/12999491162391).

### Contact support for persistent delivery issues

If you have verified all settings and subscribers are still not receiving emails, please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help). Include the post title, publish date, and any specific subscriber email addresses affected.

---