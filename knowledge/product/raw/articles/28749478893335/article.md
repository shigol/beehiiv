# Integrating HubSpot with your beehiiv publication
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/28749478893335-Integrating-HubSpot-with-your-beehiiv-publication
Category: Integrations & API > Section: Native Integrations
Updated: 2026-10-09T18:03:19Z  Images: 13

It's easy to connect your HubSpot account to beehiiv using Zapier. This integration allows you to automatically add new subscribers from HubSpot to beehiiv, with the option to include additional properties like first and last name, or any other subscriber information you wish to collect. You can explore all possible triggers and actions for [HubSpot and beehiiv on Zapier's website.](https://zapier.com/apps/hubspot/integrations/beehiiv)

A ‘Zap’ is an automated workflow that connects apps and services together using Zapier. If this is your first time creating a Zap, check out Zapier’s [Create your first Zap article](https://zapier.com/resources/guides/quick-start/create-zap) for guidance.

In this guide, we’ll first outline the requirements for integrating HubSpot with beehiiv. Then, we’ll walk you through creating a Zap to transfer data from HubSpot to Zapier. Finally, we’ll show you how to link the Zap with beehiiv to complete the integration.

> While our support team is happy to help with beehiiv's functionality, we are unable to assist with third-party tools or services. For beehiiv-related assistance, please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).

## What you’ll need for this process

* A [verified beehiiv account](https://beehiivhelp.zendesk.com/hc/en-us/articles/12889886149655) via Stripe.
* An account with [Zapier](https://zapier.com/).
* An account with [HubSpot](https://app.hubspot.com/login).
* A form set up with HubSpot, that already has at least one form submission.
* Admin or Owner access to the beehiiv account you’re integrating.
* An [API key](https://beehiivhelp.zendesk.com/hc/en-us/articles/13091918395799) created by an Admin or Owner in beehiiv.

---

## How to create a Zap and connect HubSpot to Zapier

> All subscribers added to your beehiiv account must have provided explicit consent to receive emails from you, in order to be in compliance with our [terms of use](https://www.beehiiv.com/tou) and [privacy policy](https://www.beehiiv.com/privacy).

1. Log into your Zapier account and open the **Zap Editor**. This is where you’ll create new Zaps and edit existing Zaps.
2. Click **Create > New Zap**.  
     

   [IMAGE 1: img01.png alt='']
3. You’ll see a box prompting you to select a Trigger. Click on **Trigger** to open the app module. Search for and select **HubSpot**.  
     

   [IMAGE 2: img02.png alt='']
4. You’ll be asked to select a Trigger event. Choose **New Contact**, which will initiate the Zap whenever a new contact is created in HubSpot.

   > In the following images, you’ll see the 3 steps at the top (Setup, Configure, and Test) marked with a checkmark, indicating completion. However, if this is your first time creating a Zap for HubSpot, these steps will only be checked off as you complete them one by one.

   [IMAGE 3: img03.png alt='']
5. Under **Account**, select to connect your HubSpot account to Zapier. Once connected, click **Continue** at the bottom.  
     

   [IMAGE 4: img04.png alt='']
6. Now in the **Configure** step, you’ll see a list of **Properties to retrieve**, which includes the information collected from your HubSpot form. To add additional properties, access the **Choose value** dropdown menu and select the desired options.  
     
   Once everything is set to your preference, click **Continue**.  
     

   [IMAGE 5: img05.png alt='']

   > If you want to bring additional properties from HubSpot into beehiiv, you'll need to [create custom fields](https://beehiivhelp.zendesk.com/hc/en-us/articles/7712894720023) in beehiiv that match the properties in HubSpot. However, beehiiv includes a predefined list of [reserved custom fields](https://beehiivhelp.zendesk.com/hc/en-us/articles/7606088263191) that already correspond to certain properties. Be sure to review this list before creating new custom fields.
7. Click **Test trigger** to verify that HubSpot is connected to Zapier and that the trigger event is set up correctly.  
     

   [IMAGE 6: img06.png alt='']

   > To test your trigger in Zapier, there must be at least one real instance of the event in HubSpot. For this setup, you’ll need at least one form submission in HubSpot. If no forms have been submitted yet, you can submit a test form yourself. If you require further assistance, reach out to [Zapier customer support](https://zapier.com/l/support).
8. When you’re done testing your trigger, click **Continue** to proceed. You’ll be taken back to the Zap Editor, where you’ll connect beehiiv to your Zap.  
     

   [IMAGE 7: img07.png alt='']

## How to connect your Zap to beehiiv

9. In the Zap Editor, click on the **Action** block to open the app selection module, then search for and select **beehiiv**.  
     

   [IMAGE 8: img08.png alt='']
10. You’ll be prompted to select an action event. From the dropdown, choose **Create a Subscriber**. This will create a subscriber based on the contact added to the Zap in the previous steps.  
      

    [IMAGE 9: img09.png alt='']
11. Under **Account**, you’ll need to connect your beehiiv account (as the App) to Zapier. After establishing the connection, click **Continue** to proceed to the Configuration step.  
      

    [IMAGE 10: img10.png alt='']
12. If you have multiple publications on beehiiv, select the desired publication under **Publication**.  
      
    For **Email**, choose the HubSpot Email option, and under **Referring Site**, select the HubSpot account from which you want to collect the information. Ensure that **False** is selected for **Reactivate existing?**.  
      

    [IMAGE 11: img11.png alt='']

      
    You can also configure your [Double Opt In](https://www.beehiiv.com/support/article/13081072798743-how-to-enable-double-opt-in-and-smart-nudge) settings in Zapier. If you don't set it in Zapier, your beehiiv publication settings will apply as usual. If you enable Double Opt In in Zapier, it will override your beehiiv settings for subscribers coming through the Zap.

    > If you have Double Opt In set to **ON** in Zapier, but toggled **OFF** in beehiiv, for a smoother experience, consider turning on [Smart Nudge](https://beehiivhelp.zendesk.com/hc/en-us/articles/13081072798743) in beehiiv as well. This ensures subscribers receive a reminder to confirm their subscription.
13. Review your selections and then click **Continue** to move to the Test step.  
      

    [IMAGE 12: img12.png alt='']
14. At the bottom, click **Test Step** to ensure the trigger is correctly sending information to beehiiv via the Zap. If everything is working as expected, click **Publish** to activate the Zap.  
      

    [IMAGE 13: img13.png alt='']