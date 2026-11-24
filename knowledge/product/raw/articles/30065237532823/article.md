# How to set up a Stripe Express account for monetization
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/30065237532823-How-to-set-up-a-Stripe-Express-account-for-monetization
Category: Monetization > Section: Ad Network
Updated: 2026-11-16T13:56:14Z  Images: 10

> paid plans

To earn revenue through paid recommendations, the Ad Network, or programmatic podcast ads, each publication must have its own Stripe Express account. This account allows you to receive earnings and deposit funds securely. Since each publication requires a separate Stripe Express account, you cannot use the same account across multiple publications.

This article will walk you through setting up your Stripe Express account in beehiiv, ensuring you're ready to start earning. For info on other Stripe accounts you may encounter on beehiiv, read our [overview article explaining the types of Stripe accounts](https://www.beehiiv.com/support/article/30064926230679-types-of-stripe-accounts-used-in-beehiiv).

1. From the left panel in your account, scroll down and click **Settings**, then select [Payment Accounts](https://app.beehiiv.com/settings/publication/payment_accounts).
2. Click **Connect New Express Account**.  
     

   [IMAGE 1: img01.png alt='']
3. Select your country from the **dropdown,** then click **Create new account**.  
     

   [IMAGE 2: img02.png alt='']

   > In rare cases, certain currencies may not be supported by Stripe due to country restrictions. This is outside of beehiiv’s control. Refer to [Stripe’s global availability](https://stripe.com/global) and contact Stripe support for assistance if needed.
4. You’ll be redirected to Stripe’s website to complete the setup. Fill in your **Email**, **Full Name**, **Password**, and **Country**. Click **Create account**.  
     

   [IMAGE 3: img03.png alt='']

   > This is a publication-specific Stripe Express account. If it's your first time setting up an account for this publication, do not use an existing Stripe login.
5. You’ll be asked to verify your email. Check your inbox and follow Stripe’s instructions to verify your email address.  
     

   [IMAGE 4: img04.png alt='']
6. After verifying, Stripe will prompt you to complete your Stripe Express setup by providing your business info. Click **Add business information** and complete the required fields.  
     

   [IMAGE 5: img05.png alt='']
7. Follow the prompts to finalize your Stripe Express setup.  
     

   [IMAGE 6: img06.png alt='']
8. Once your account is created, your Payment Accounts page will show the account as Active. To make updates, click **View Stripe Express Account** to access your Stripe dashboard.  
     

   [IMAGE 7: img07.png alt='']

---

## Frequently asked questions about using a Stripe Express account

I see a warning on my Ad Network dashboard that says ‘Stripe Required: All Ad Network payments are made through Stripe directly into your beehiiv wallet. Please ensure your Stripe account is set up to receive earnings.’ What do I need to do?

Click **Connect Stripe** in the warning banner and then follow the setup instructions above starting from Step 3.  
  

[IMAGE 8: img08.png alt='']

Can I use the same Stripe Express account for multiple publications?

No, each publication requires its own dedicated Stripe Express account. You cannot link the same account across multiple publications.

What if my country isn’t supported by Stripe for payouts?

Stripe has restrictions on certain countries and currencies. [Check Stripe’s global availability](https://stripe.com/global) and contact Stripe support for more information on your eligibility.

Can I disconnect my Stripe Express account later?

Yes. You can remove your Stripe Express account by clicking **Delete Stripe Express Account** from your Payment Accounts page. However, you must have a connected Stripe Express Account to withdraw earnings from the Ad Network or paid recommendations.  
  

[IMAGE 9: img09.png alt='']

Why am I getting a ‘full service agreement’ error when I attempt to withdraw funds?

Stripe has restrictions on certain countries and currencies under their ‘full agreement’ terms, and you may see an error ‘Stripe::InvalidRequestError: Funds can't be sent to accounts located in [country code] when the account is under the 'full' service agreement. To learn more, [refer to Stripe's documentation](https://stripe.com/docs/connect/service-agreement-types).  
  
To resolve this, follow these instructions:

1. From the left panel dashboard in beehiiv, click **Settings >** [**Payment accounts**](https://app.beehiiv.com/settings/publication/payment_accounts).
2. Click on the **Delete Stripe Express Account** button. This will disconnect your express stripe account from your publication.  
     

   [IMAGE 10: img10.png alt='']
3. Once your account is disconnected, click on the **Get Started** button under **Connect Stripe Account**.
4. Select your country.
5. If available, select **Create new account**. Otherwise, select **continue** after selecting your country.