# Integrating Clickfunnels with your beehiiv publication
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/28938156856727-Integrating-Clickfunnels-with-your-beehiiv-publication
Category: Integrations & API > Section: Native Integrations
Updated: 2026-10-09T18:03:19Z  Images: 12

It's easy to connect your Clickfunnels account to beehiiv using Zapier. This integration enables you to automatically add new subscribers to beehiiv whenever a new customer is created in Clickfunnels, helping you keep your email list up to date effortlessly. You can explore all possible triggers and actions for [Clickfunnels and beehiiv on Zapier's website](https://zapier.com/apps/clickfunnels/integrations/beehiiv).

A ‘Zap’ is an automated workflow that connects apps and services together using the program Zapier. If this is your first time creating a Zap, you can learn more from the [Create your first Zap article](https://zapier.com/resources/guides/quick-start/create-zap) from Zapier.

In this guide, we’ll first cover the requirements for integrating Clickfunnels with beehiiv. Then, we’ll walk you through creating a Zap to transfer customer data from Clickfunnels to Zapier. Finally, we’ll show you how to connect the Zap to beehiiv to complete the integration.

> While our support team is happy to help with beehiiv's functionality, we are unable to assist with third-party tools or services. For beehiiv-related assistance, please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).

---

## What you need for this process

* A [verified beehiiv account](https://www.beehiiv.com/support/article/12889886149655-how-to-confirm-your-account-with-stripe-identity-verification) via Stripe.
* An account with [Zapier](https://zapier.com/).
* An account with [Clickfunnels](https://www.clickfunnels.com/).
* Admin or Owner access to the beehiiv account you’re integrating.
* An [API key](https://beehiivhelp.zendesk.com/hc/en-us/articles/13091918395799) created by an Admin or Owner in beehiiv.

---

## How to create a Zap and connect Clickfunnels to Zapier

> All subscribers added to your beehiiv account must have provided explicit consent to receive emails from you, in order to be in compliance with our [terms of use](https://www.beehiiv.com/tou) and [privacy policy](https://www.beehiiv.com/privacy).

1. Log into your Zapier account and open the **Zap Editor**. This is where you’ll create new Zaps and edit existing Zaps.
2. Click **Create > New Zap**.  
     

   [IMAGE 1: img01.png alt='']
3. You’ll see a box prompting you to select a Trigger. Click on **Trigger** to open the app module. For the App, search for and select **Clickfunnels**.  
     

   [IMAGE 2: img02.png alt='']

   > In the following images, you’ll see the 3 steps at the top (Setup, Configure, and Test) marked with a checkmark, indicating completion. However, if this is your first time creating a Zap for Clickfunnels, these steps will only be checked off as you complete them one by one.
4. Next in the **Setup** step, you’ll set a trigger. Under the Trigger event, choose **Contact Identified**. This will trigger the zap to run whenever a new contact is created within Clickfunnels.  
     

   [IMAGE 3: img03.png alt='']
5. For the final part of the Setup step, connect your Clickfunnels account to Zapier by selecting it under **Account**. Once connected, click **Continue** at the bottom to proceed.  
     

   [IMAGE 4: img04.png alt='']
6. In the Configure step, select the funnel or page you wish to collect contact information from. Review your settings, then click **Continue** to proceed.  
     

   [IMAGE 5: img05.png alt='']
7. You’ll now be in the Test step. Click **Test trigger** to verify that Clickfunnels is connected to Zapier and that the trigger event is set up correctly. A sample contact will be identified and presented to you.  
     

   [IMAGE 6: img06.png alt='']
8. When you’re done testing your trigger, click **Continue with selected record** to proceed. You’ll be taken back to the Zap Editor, where you’ll see the **Action** block to continue creating your workflow.  
     

   [IMAGE 7: img07.png alt='']

---

## How to connect your Zap to beehiiv

9. Next, you’ll connect beehiiv to your Zap. Click on the **Action** block to open the app selection module. Search for and select **beehiiv**.  
     

   [IMAGE 8: img08.png alt='']
10. You’ll be prompted to select an Action event, choose **Create a Subscriber**. This will create a subscriber based on the contact added to the Zap in the previous steps.  
      

    [IMAGE 9: img09.png alt='']
11. Under **Account**, you’ll need to connect your beehiiv account to Zapier. After establishing the connection, click **Continue** to proceed to the Configuration step.  
      

    [IMAGE 10: img10.png alt='']
12. If you have multiple publications on beehiiv, select the publication you wish to add subscribers to under **Publication**. Under **Email** select the **Clickfunnels Email** option. Make sure that **False** is selected under **Reactivate existing?**.  
      

    [IMAGE 11: img11.png alt='']

      
    You can also configure your [Double Opt In](https://beehiivhelp.zendesk.com/hc/en-us/articles/13081072798743) settings in Zapier. If you don't set it in Zapier, your beehiiv publication settings will apply as usual. If you enable Double Opt In in Zapier, it will override your beehiiv settings for subscribers coming through the Zap.

    > If you have Double Opt In set to **ON** in Zapier, but toggled **OFF** in beehiiv, for a smoother experience, consider turning on [Smart Nudge](https://beehiivhelp.zendesk.com/hc/en-us/articles/13081072798743) in beehiiv as well. This ensures subscribers receive a reminder to confirm their subscription.
13. Review your selections and then click **Continue** to move to the Test step.
14. At the bottom, click **Test step** to ensure the trigger is correctly sending information to beehiiv via the Zap. When everything is working as expected, click **Publish** to activate the Zap.  
      

    [IMAGE 12: img12.png alt='']