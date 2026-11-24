# Using webhooks with your beehiiv account
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/18034325358743-Using-webhooks-with-your-beehiiv-account
Category: Getting Started > Section: Setting Up Your Publication
Updated: 2026-10-09T18:03:19Z  Images: 16

> paid plans

## Working with webhooks

Webhooks are automated messages that trigger actions between applications, enabling seamless integration between beehiiv and virtually any platform. They open up endless possibilities for customizing and enhancing your workflows.

In beehiiv, you can also incorporate [webhooks into automation workflows](https://beehiivhelp.zendesk.com/hc/en-us/articles/25322203243415). For example, you can send subscriber data to another platform as part of your automation process.

The number of webhook endpoints you can create depends on your [beehiiv plan](https://www.beehiiv.com/pricing). **Send webhook** steps in automations follow the same limits.

|  |  |
| --- | --- |
| **Plan** | **Webhook endpoints** |
| **Lite** | 3 |
| **Pro** | Unlimited |
| **Enterprise** | Unlimited |

This article will guide you through:

1. The webhook events available on beehiiv.
2. A video example of setting up webhooks.
3. Step-by-step written instructions for creating a webhook using [Make.com](http://make.com), beehiiv, and Slack.

> While our support team is happy to help with beehiiv's functionality, we are unable to assist with third-party tools or services. For beehiiv-related assistance, please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).

---

## Webhook events in beehiiv

We provide webhooks for the following events on the beehiiv platform, grouped below by the resource they relate to.

### Newsletter list subscription events

These events are available to publications using [Newsletter lists](https://beehiivhelp.zendesk.com/hc/en-us/articles/41827440725783), available to users on Pro and Enterprise plans.

* **Newsletter List Subscription Subscribed**: Triggered when a subscriber joins a specific newsletter list, whether through a subscribe form, an automation, a manual add, or by opting in from their preference center.
* **Newsletter List Subscription Unsubscribed**: Triggered when a subscriber leaves a specific newsletter list, whether through a list-specific one-click unsubscribe or from their preference center.
* **Newsletter List Subscription Paused**: Triggered when a subscriber's membership on a newsletter list is paused. This happens automatically when the subscriber pauses their paid subscription.
* **Newsletter List Subscription Resumed**: Triggered when a subscriber's paused newsletter list membership resumes.

### Post events

* **Post Sent**: Triggered whenever a post is published as an email.
* **Post Updated**: Triggered when an existing post is edited, for example its title, subject line, or content tags.
* **Post Scheduled**: Triggered when a post is scheduled to send or publish at a future date and time, rather than immediately.

### Subscription events

* **Subscription Created**: Triggered when a new subscriber signs up.
* **Subscription Confirmed**: Triggered when a new subscriber opts in and moves to Active status.
* **Subscription Deleted**: Triggered when a subscriber unsubscribes.
* **Subscription Upgraded**: Triggered when a subscriber upgrades their account.
* **Subscription Downgraded**: Triggered when a new subscriber downgrades their account.
* **Subscription Paused**: Triggered when a subscriber pauses their subscription, for example through the [Subscriber Retention Flow](https://beehiivhelp.zendesk.com/hc/en-us/articles/34177235644823). Emails stop temporarily without the subscriber unsubscribing.
* **Subscription Resumed**: Triggered when a paused subscription resumes, either automatically when the pause period ends or when the subscriber resumes manually.
* **Subscription Tier Added**: Triggered when any subscription, free or premium, is added to a new premium tier.
* **Subscription Tier Paused**: Triggered when a subscriber's premium tier subscription is paused.
* **Subscription Tier Resumed**: Triggered when a subscriber's paused premium tier subscription resumes.
* **Subscription Tier Deleted**: Triggered when a subscription is removed from a premium tier, even if they keep access via another premium tier.

### Survey events

* **Survey Response Submitted**: Triggered when a subscriber completes any survey form.

---

## Part 1: Create the webhook

1. Log into your [Make account](https://www.make.com/en/login). Navigate to **Scenarios** and then click **Create a New Scenario** in the top right corner.  
     

   [IMAGE 1: img01.png alt='']
2. You will first need to create the trigger for the webhook. For this example, the trigger will occur when a new beehiiv post is live. Click the **+ icon** and select beehiiv as the trigger location.  
     

   [IMAGE 2: img02.png alt='']
3. You’ll be prompted to ‘Choose a hook’ or add a new one. You’ll be presented with a list of hook options to choose from. Select **Watch for Subscribers**, which triggers when a new subscriber is added.  
     

   [IMAGE 3: img03.png alt='']
4. Once you’ve selected the webhook, give it a name that is easy to identify. We've used ‘New subscribers’ for this example. Click **Save** to save your webhook name.  
     

   [IMAGE 4: img04.png alt='']
5. After saving, a URL will appear below the webhook name. Click **Copy address to clipboard** to copy the URL link.  
     

   [IMAGE 5: img05.png alt='']
6. Log into your beehiiv account and scroll down to **Settings** from the left panel dashboard. At the top of the Settings panel, ensure you're in the correct publication, then click [**Webhooks**](https://app.beehiiv.com/settings/publication/webhooks).  
     

   [IMAGE 6: img06.png alt='']
7. In the Webhooks section, click **Create Webhook Endpoint**.  
     

   [IMAGE 7: img07.png alt='']
8. Under **Endpoint URL**, paste the URL that you copied from Make in step 5. Then, add a description of your webhook endpoint to help you identify it later.  
     

   [IMAGE 8: img08.png alt='']
9. Select the event types you want to trigger your webhook. For this example, we selected **Subscription Created**.

   > You can find descriptions of the available event types in the 'Webhook events in beehiiv' section above.

   [IMAGE 9: img09.png alt='']
10. Review the summary of your webhook configuration on the right side. If everything is set up correctly, click **Create Webhook**.  
      
    Once created, all of your webhooks will be displayed on the [**Webhooks**](https://app.beehiiv.com/settings/publication/webhooks) page in your beehiiv account, where you can deactivate or edit them at any time.  
      

    [IMAGE 10: img10.png alt='']

---

## Part 2: Activate the webhook

Now, we’ll set up what happens after a new subscriber triggers the webhook to create a Slack message.

11. Return to your Make account and navigate to **Scenarios** again. Click on the **+ icon** to add another module to your webhook. For this example, we selected **Slack**.  
      

    [IMAGE 11: img11.png alt='']
12. Depending on the webhook event you are tracking, you’ll see various information options to choose from. For this example, we selected **Create a Message**.  
      

    [IMAGE 12: img12.png alt='']
13. Since we are tracking new subscribers, information like email, subscription tier, and more will be available. Fill out the required details and click **Save**.  
      

    [IMAGE 13: img13.png alt='']

---

## Part 3: Test the webhook

It’s important to test your webhook to ensure everything is set up correctly.

14. In your Make account, click the **Play** icon to start testing your webhook.  
      

    [IMAGE 14: img14.png alt='']
15. Go to your beehiiv website and use a test email address to subscribe as a new user.  
      

    [IMAGE 15: img15.png alt='']
16. After a short time, return to your Make account. You should see a number ‘1’ displayed on top of each scenario, indicating one new subscriber and one Slack message sent.  
      

    [IMAGE 16: img16.png alt='']
17. To keep the webhook automation active, toggle the **On/Off** switch to **On**, then click **Save** in the bottom left corner.

Congratulations! Your webhook is now active! 🎉