# How to use a branded link for your publication
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/29885524124183-How-to-use-a-branded-link-for-your-publication
Category: Getting Started > Section: Custom Domains
Updated: 2026-10-23T03:34:49Z  Images: 13

> paid plans

> beehiiv is actively improving the custom domain setup experience. Some steps or screens may appear slightly different in your account as updates roll out.

Branded links are customized links associated with your brand or domain, these links are sent within an email using the same custom email domain. Using branded links strengthens your sender reputation with mailbox providers and builds subscriber trust by keeping your links consistent with your brand.

---

## How branded links work

By default, beehiiv routes email links through shared domains (such as bhclick.com or link.mail.beehiiv.com). With a branded link, your publication instead uses a unique tracking domain tied to your custom domain. When subscribers hover over or click a link in a live email, they’ll see this branded version before being redirected to the final destination.

A custom branded link may look something like this:

```
elink3gd.mail.yourbrand.com
```

### Important details about branded links

* **Subdomain is system-generated.** The portion before your domain (e.g., elink3gd in the example above) is automatically assigned and can’t be customized.
* **Test emails do not show branded links.** Because test emails don’t track clicks, branded links won’t appear in test sends. To see how your branded links look, send a live post.

### Who has access to branded links

Branded links are available to anyone using a custom email domain. If you're setting up a custom email domain for the first time, follow the directions in [this article to set up the branded link](https://www.beehiiv.com/support/article/14492990172823-how-to-use-a-custom-domain-for-your-publication) with the rest of your domain.

If you already have a custom email domain, this article will guide you through adding a branded link using the Entri or Manual setup process.

### What to expect

Setting up a branded link involves two steps:

1. **Set up and verify your branded link** using Entri or Manual setup.
2. **Update a record** within your domain provider account.

---

## Entri Setup: How to use a branded link for your email domain

If you initially used Entri to set up your custom domain, follow these steps for setting up a branded link using your email domain. Click on the steps in the interactive image to explore them, or follow the written instructions below.

## Step 1: Verify with Entri

1. Click on **Settings** in the bottom left corner of your dashboard.
2. Your publication settings will open. If you have access to multiple publications, select the desired publication in the top left corner. Click on **Domains** in the left panel.
3. On the right side under your **Verified email domain**, you’ll see a badge that says **Branded Link Setup Available** for email. Click on the badge to start your setup.  
     

   [IMAGE 1: img01.png alt='']
4. If you used the guided Entri Setup to configure your custom domain, you will be redirected to use Entri again. A popup will appear to confirm your choice to continue to use Entri. Click **Continue**.  
     
   **[IMAGE 2: img02.png alt='12']**

> By selecting **Continue**, you agree to Entri's Terms of Service
> and Privacy
> Policy.

5. You may be prompted to log in to your domain provider or provide additional information to verify your account. The examples pictured in this article’s screenshots are using a Cloudflare domain.  
     
   **[IMAGE 3: img03.png alt='13']**
6. Once verified, click **Authorize with [your provider name]** (e.g., *Authorize with Cloudflare*) to allow Entri to create your DNS records.  
     
   Some providers may not require verification codes. You can continue without this step if not prompted.  
     
   **[IMAGE 4: img04.png alt='5']**
7. Entri will automatically retrieve your domain information and configure all required DNS records. Once setup is complete, you’ll see a confirmation message that your **[custom domain] is now configured**. Click **Done** to return to the Domains page.  
     
   **[IMAGE 5: img05.png alt='8']**

## Step 2: Configure your branded link

8. Back on the Domains page, you may see a badge labeled **Entri Verification in Progress** while the system completes setup.   
     

   [IMAGE 6: img06.png alt='']
9. Once your Entri verification finishes, the branded links badge will update to say **Action Required**. There will also be a banner at the top of the page, indicating that you need to complete your branded link setup.   
     
   Click the **Action Required** badge (or the link in the banner, if visible) to continue.
10. Branded links setup is in two parts, the first of which you’ve already completed. In the popup, click on the **Verify with Entri** button to continue your setup.   
      

    [IMAGE 7: img07.png alt='']
11. A confirmation popup will appear. Click **Continue**.   
      
    **[IMAGE 8: img08.png alt='12']**

> The examples pictured in this article’s screenshots are using a Cloudflare
> domain.

12. You may be prompted to log in to your domain provider or provide additional information to verify your domain provider account. Some providers may not require verification codes.  
      
    **[IMAGE 9: img09.png alt='13']**
13. Entri will update your DNS record for branded links. When the update is complete, click **Done** to return to the Domains page.  
      
    **[IMAGE 10: img10.png alt='14']**
14. After returning to the Domains page, you may still see the setup banner briefly while verification finalizes. The banner will disappear once your branded link configuration is complete.  
      
    Once verified, the in progress badge will be gone and your email domain will show as **Live.**

---

## Manual Setup: How to use a branded link for your email domain

If you initially configured your custom domain using the Manual Setup, follow these steps for setting up a branded link using your email domain. Click on the steps in the interactive image to explore them, or follow the written instructions below.

## Step 1: Add DNS record

1. Click on **Settings** in the bottom left corner of your dashboard.
2. Your publication settings will open. If you have access to multiple publications, select the desired publication in the top left corner. Click on **Domains** in the left panel.
3. On the right side under your **Verified email domain**, you’ll see a badge that says **Branded Link Setup Available** for email. Click on the badge to start your setup.  
     

   [IMAGE 11: img11.png alt='']

> Log in to your domain provider in a separate browser tab, this will make
> it easier to copy and paste records directly from beehiiv.

4. Setting up a branded link is a two-part process. To begin, copy both branded link records shown (each with **Type**, **Name**, and **Value**) and add them to your DNS provider.  
     
   After adding them, click **Verify**. If the setup is correct, you’ll proceed to step 2.  
     
   **[IMAGE 12: img12.png alt='15']**
5. If you return to the Domains page before proceeding to step 2, you may see a **Configuring Email** badge; this simply means beehiiv is still processing your branded link setup.  
     
   Once ready, the badge will update to **Action Required**, and a banner at the top of the page will prompt you to continue.  
     
   Click the **Action Required** badge (or the banner link, if visible).

## Step 2: Update the DNS record

6. Copy the **Value** listed for the final CNAME record and paste it into your provider’s DNS settings. Click **Verify** to complete this step.

> Only update the Value of the CNAME record here.

[IMAGE 13: img13.png alt='']

7. You’ll return to the Domains page. You may see a **Configuring DNS** badge while the update finalizes. Once complete, the **Branded Links** badge will show **Live**.

---