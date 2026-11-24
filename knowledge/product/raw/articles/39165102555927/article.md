# Troubleshooting paid subscription issues
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/39165102555927-Troubleshooting-paid-subscription-issues
Category: Monetization > Section: Paid Subscriptions
Updated: 2026-10-09T18:03:16Z  Images: 8

> paid plans

Paid subscriptions on beehiiv are processed through your connected Stripe account. Because beehiiv and Stripe work together to manage billing, access, and subscriber status, most issues fall into a few common patterns. Use this article to identify and resolve the most frequent paid subscription problems.

---

## My Stripe account appears connected, but payments aren't showing up

beehiiv uses two separate types of Stripe accounts, and it's common to have one set up without the other.

* [**A standard personal Stripe account**](https://www.beehiiv.com/support/article/12643795789335) is required for paid subscriptions and digital products.
* [**Stripe Express**](https://www.beehiiv.com/support/article/30065237532823) is used for the Ad Network and paid recommendations.

If you've [set up Stripe for paid recommendations or ads](https://www.beehiiv.com/support/article/30064926230679-using-stripe-with-beehiiv-account-types-explained), that does not automatically connect Stripe for paid subscriptions.

### Where to access your beehiiv account in Stripe

After connecting Stripe to beehiiv for paid subscriptions and/or digital products, a new account will appear in your Stripe dashboard. To access it, log in to Stripe and click your account name in the top left corner, then select the account associated with your paid subscriptions.

[IMAGE 1: img01.png alt='']

If no account is connected in the [**Tiers** tab](https://app.beehiiv.com/monetize/subscriptions/paid_tiers) of your **Subscriptions** area, click **Connect to Stripe** to connect the correct account.

> It is not possible to connect an existing Stripe account that was previously used outside of beehiiv's Stripe setup. You must create a new account through beehiiv's Stripe setup to manage your paid subscriptions. Once your new Stripe account is created, you can migrate your existing paid subscribers using beehiiv's paid subscription migration tool that connects your personal Stripe account, as outlined here: [Setting up a Stripe account for paid subscriptions and digital products](https://www.beehiiv.com/support/article/12643795789335-setting-up-a-stripe-account-for-paid-subscriptions-and-digital-products).

---

## Subscription revenue isn't appearing in my Stripe account

If you're expecting to see subscription revenue in Stripe but can't find it, the most common cause is looking in the wrong Stripe account. When you connect Stripe to beehiiv for paid subscriptions, a new account is created within Stripe — separate from any existing Stripe accounts you may have. To access it, log in to Stripe, click your account name in the top left corner, and select the account associated with your beehiiv paid subscriptions.

If you can confirm you're in the correct Stripe account but revenue is still missing for a specific subscriber, the issue is likely a broken link between their beehiiv and Stripe records. Scroll down in this article and refer to [*A subscriber is active in Stripe but shows as free (or missing) in beehiiv*](#h_01KM3WJ2HMBHP4R6Z7GXTBATMR) for steps to investigate.

---

## I migrated paid subscribers, but I'm still seeing charges from my old account

The beehiiv migration tool copies your active subscriptions from your old Stripe account into the new one connected to beehiiv — but it does not automatically cancel billing in your previous platform or Stripe account.

After migration, you must manually pause or cancel active subscriptions in your old account to avoid charging subscribers twice.

The steps for doing this vary depending on where your subscribers were originally managed:

* [How to migrate from Substack to beehiiv](https://www.beehiiv.com/support/article/14966988360215-how-to-migrate-from-substack-to-beehiiv)
* [How to migrate from Ghost to beehiiv](https://www.beehiiv.com/support/article/36458339256727-how-to-migrate-from-ghost-to-beehiiv)
* [How to migrate from Kit to beehiiv](https://www.beehiiv.com/support/article/22435253930519-how-to-migrate-from-kit-to-beehiiv)
* [Additional migrating to beehiiv guides](https://www.beehiiv.com/support/category/21554103469847-workspace-publication-settings#12220531919767-importing-subscribers-content)

> Migration maintains all existing price points. Subscribers continue paying the
> exact same amount as before.

---

## The upgrade button on a paid post isn't working

If the upgrade button on a paid post appears but clicking it does nothing or redirects back to your homepage, the most common causes are listed below. All three are configuration issues in beehiiv, not in Stripe.

### Paid subscriptions are not enabled

Connecting Stripe to beehiiv and enabling paid subscriptions are two separate steps. If paid subscriptions haven't been enabled, the upgrade button will appear on your posts but the upgrade page won't load correctly.

**To confirm paid subscriptions are enabled:**

1. From the left panel, go to **Subscriptions** and click the [**Tiers**](https://app.beehiiv.com/monetize/subscriptions/paid_tiers) tab.
2. Click the **Settings** section, then confirm the **Enable paid subscriptions** toggle is on. See [How to update your paid subscription settings](https://beehiivhelp.zendesk.com/hc/en-us/articles/41479806239383) for details.

### No active subscription tiers

If paid subscriptions are enabled but no tiers have been created or all tiers have been archived, the upgrade page will load but have nothing to purchase. The button will appear to do nothing.

To confirm you have at least one active tier, go to **Subscriptions >** [**Tiers**](https://app.beehiiv.com/monetize/subscriptions/paid_tiers) and confirm at least one tier is listed and not archived.

### Stripe price or product misconfiguration

If a Stripe price or product associated with one of your tiers has been deleted or archived directly in Stripe, the checkout form may render but the submit button will remain disabled. If you see a Stripe Setup Error on the upgrade page, this is the likely cause.

> Do not delete or archive prices or products directly in Stripe. All pricing changes must be made in beehiiv. Changes made directly in Stripe's Product Catalog will not sync to beehiiv and can break your upgrade flow.

If you've confirmed all three of the above and the button still isn't working, ask the reader to check for a toast error message on the page and try in a private or incognito browser window with extensions disabled.  For further assistance, please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).

---

## Subscribers are failing to complete payment at checkout

A higher-than-expected payment failure rate can be common, especially after migrating from another platform. Your new Stripe account doesn't have the payment history that your previous account had, so expired or at-risk cards are more likely to fail on the first attempt.

In your old Stripe account, expired cards could sometimes still be charged successfully for extended periods of time because of their prior successful payment history. Your new Stripe account doesn't yet have that history, so expired cards will fail on the first payment attempt.

**Common causes of failed or incomplete payments:**

* **Card declines:** The subscriber's bank declined the charge. This is the most common reason and is outside your control.
* **Expired cards:** Cards that previously charged successfully may fail on a new Stripe account before the network updates the card details.
* **3D Secure (3DS) prompts:** Some cards, particularly in Europe, require the subscriber to complete an extra authentication step. If they abandon this step, the payment shows as incomplete in Stripe.
* **Stripe risk blocks:** Stripe may flag and block certain payments based on its own fraud detection rules.

**To reduce payment failures, we recommend setting up revenue recovery notifications in Stripe:**

1. In your Stripe dashboard, go to **Revenue recovery > Emails**.
2. Toggle on **Send emails when card payments fail**.
3. Toggle on **Send emails about expiring cards**.

[IMAGE 2: img02.png alt='']

Both toggles are off by default when a new Stripe account is created. Enabling them prompts Stripe to notify subscribers directly when their payment fails or their card is about to expire, giving them a chance to update their payment method.

For persistent issues with 3D Secure or regional payment methods, contact [Stripe support](https://support.stripe.com/) directly, as these settings are managed within Stripe.

---

## A subscriber is active in Stripe but shows as free (or missing) in beehiiv

Our system links subscriber records between beehiiv and Stripe using email addresses. If those don't match exactly, the paid status won't sync correctly.

**Check these common causes:**

* **Email mismatch:** The email address on the subscriber's Stripe record is different from the one on their beehiiv account. Even a single typo will break the link.
* **Duplicate subscriber records:** The subscriber signed up more than once, and the paid subscription is attached to a different record than the one receiving your emails.
* **Refund or cancellation broke the link:** A manual refund or cancellation in Stripe can sometimes disconnect the beehiiv – Stripe subscriber link.

**To investigate:**

1. From the left panel dashboard, go to[**Subscribers**](https://app.beehiiv.com/subscribers).
2. Search for the subscriber by email address.
3. Check their subscription status and the email address on their profile.
4. In Stripe, open the customer record for that subscriber and confirm the email address and subscription status match.

If the records don't match or the link is broken, please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help). Include the subscriber's beehiiv email address and their Stripe customer or subscription ID.

---

## A subscriber was charged twice, or I need to cancel or refund a paid subscription

Cancellations and refunds for paid subscriptions must be processed directly in your connected Stripe account. Making changes in beehiiv alone — such as turning off a paid tier — does not stop Stripe from billing.

**To cancel or refund a subscription:**

1. Log in to your Stripe dashboard.
2. Search for the subscriber by name or email address.
3. Open their customer profile.
4. Select the active subscription and cancel it, or navigate to the relevant payment and issue a refund.

> Turning off paid subscriptions or disabling a paid tier in beehiiv does not cancel active subscriptions in Stripe. You must cancel each subscription directly in Stripe to stop billing.

### Cancelling a duplicate subscription

If a subscriber ends up with duplicate subscriptions (for example, from clicking the upgrade button more than once), before cancelling in Stripe, confirm which subscription is linked to the subscriber in beehiiv. *Cancelling the wrong subscription will remove their paid access in beehiiv.*

**To see the connected Stripe account in beehiiv:**

1. Go to[**Subscribers**](https://app.beehiiv.com/subscribers), and then click on their email to open the [subscriber’s profile](https://www.beehiiv.com/support/article/25257855415191-key-features-of-the-subscriber-profile-dashboard).
2. The **Stripe Link** is listed under their Unique referral link. Click **Copy** to save it to your clipboard.  
     

   [IMAGE 3: img03.png alt='']
3. Once confirmed, cancel the duplicate in Stripe and issue a refund for any extra charges.

---

## The text on my Stripe checkout page says ‘This product is handled by beehiiv’ — can I change it?

The text that appears on your Stripe checkout page, including the product name, description, and the ‘handled by beehiiv’ line, are controlled by your Stripe product settings, not by beehiiv.

**To update your product name or description in Stripe:**

1. Log in to your Stripe dashboard.
2. Go to your **Product Catalog** and click on the product name (for example, *Live, Laugh, AI - beehiiv Monthly*).  
     

   [IMAGE 4: img04.png alt='']
3. Select **Edit product**.  
     

   [IMAGE 5: img05.png alt='']
4. Update the **Name** and **Description** fields as needed, then click **Update product**.  
     

   [IMAGE 6: img06.png alt='']

> Do not update prices in Stripe. All pricing changes must be made in beehiiv.
> Price changes made directly in Stripe's Product Catalog will not sync to beehiiv
> and will not update a subscriber's paid status.  
>   
> The following checkout elements are standard Stripe fields and cannot be removed
> or customized:
>
> * Billing interval text (for example, $32 billed annually).
> * The Stripe-hosted checkout branding.
> * The link behind the logo in Stripe checkout (this cannot be redirected
>   to a custom URL).

---

## Helpful details about receipts, renewal reminders, and taxes

### Payment confirmation emails

Payment confirmation emails are sent by Stripe automatically. These cannot be disabled through standard settings in either Stripe or beehiiv. If you need payment confirmation emails turned off, please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help). The team can disable them on the backend.

### Renewal reminder emails

beehiiv does not currently send automatic renewal reminder emails before a subscriber's annual or monthly renewal. To set up renewal reminders, enable billing emails in Stripe:

1. In your Stripe dashboard, go to **Settings> Billing > Subscriptions and emails.**
2. Toggle on **Send emails about upcoming renewals** to keep subscribers informed around renewal time.  
     

   [IMAGE 7: img07.png alt='']

### Tax IDs and VAT

If you need to collect subscriber tax IDs at checkout, you can enable this in beehiiv:

1. Go to **Subscriptions > Tiers >** [**Settings**](https://app.beehiiv.com/monetize/subscriptions/paid_tiers?tab=settings).
2. Under **Checkout and subscriber experience**, enable **Collect tax IDs**.

   [IMAGE 8: img08.png alt='']

To automatically apply tax to invoices, complete the Stripe Tax onboarding process within your Stripe account. For more details about your paid subscription settings, read [How to update your paid subscription settings](https://beehiivhelp.zendesk.com/hc/en-us/articles/41479806239383).

---