# Integrating Shopify with your beehiiv publication
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/9366934532247-Integrating-Shopify-with-your-beehiiv-publication
Category: Integrations & API > Section: Native Integrations
Updated: 2026-10-09T18:03:21Z  Images: 10

It's easy to connect your Shopify account to beehiiv using Make. This integration automatically adds new subscribers to beehiiv whenever a purchase is made in Shopify, keeping your email list up to date effortlessly. You can explore all possible triggers and actions for [Shopify and beehiiv on Make's website.](https://www.make.com/en/integrations/shopify/beehiiv)

In this guide, we’ll be creating a connection that is triggered when a Shopify customer selects the ‘**Email me with news and offers’** option during checkout or when a new contact is created in Shopify.

[IMAGE 1: img01.png alt='']

We’ll first outline the requirements for integrating Shopify with beehiiv, then walk you through creating a scenario in Make to transfer new customer data from Shopify. Lastly, we'll show you how to connect it to beehiiv to complete the integration.

> While our support team is happy to help with beehiiv's functionality, we are unable to assist with third-party tools or services. For beehiiv-related assistance, please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).

---

## What you need for this process

* A [verified beehiiv account](https://beehiivhelp.zendesk.com/hc/en-us/articles/12889886149655) via Stripe.
* An active account with [Make](https://www.make.com/en/login).
* An active [Shopify Plus](https://www.shopify.com/) account.

---

## How to create a scenario in Make to connect Shopify to beehiiv

> All subscribers added to your beehiiv account must have provided explicit consent to receive emails from you, in order to be in compliance with our [terms of use](https://www.beehiiv.com/tou) and [privacy policy](https://www.beehiiv.com/privacy).

1. Log into your Make account and navigate to **Scenarios**, then select the option to **Create a new scenario**.  
     

   [IMAGE 2: img02.png alt='']
2. Select a trigger for the integration. Click the plus (+) icon, and a list of apps will appear. Use the search field to find and select the module **Watch Customers (Shopify)**.  
     
   For **Connection**, select the Shopify account you want to connect. For **Limit**, set a value based on your customer base.  
     

   [IMAGE 3: img03.png alt='']

   > The **Limit** setting in Shopify determines the maximum number of results (customers) the integration retrieves and processes in a single execution cycle. For example, setting a limit of 5 means that each time the scenario runs, it fetches up to 5 new customers from Shopify within the last 15 minutes.  
   >   
   >
   > [IMAGE 4: img04.png alt='']
3. Select an action for the integration. Use the search field to find and select the module for **Create a Subscriber (beehiiv)**.  
     

   [IMAGE 5: img05.png alt='']
4. Within the beehiiv module, for the **Email address** field, search for and select the **‘Email’** variable to be passed over to beehiiv.  
     

   [IMAGE 6: img06.png alt='']
5. For the **Source** field, specify that it is Shopify. If you already have a tracking campaign setup, then you can also set the **Medium** and **Campaign**, otherwise it’s fine to leave these blank.  
     
   For the **Referring Site**, list your company website.  
     

   [IMAGE 7: img07.png alt='']
6. Review your selections to ensure all is set up as you wish and then click on the **Save** icon in the bottom bar.  
     

   [IMAGE 8: img08.png alt='']
7. Be sure to run the new integration at least once to test it out. From the bottom bar, click the **Run once** option.  
     

   [IMAGE 9: img09.png alt='']
8. When everything is working as intended, enable the scenario to run automatically by toggling the option **On** at the top.  
     

   [IMAGE 10: img10.png alt='']