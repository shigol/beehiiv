# How to migrate from Ghost to beehiiv
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/36458339256727-How-to-migrate-from-Ghost-to-beehiiv
Category: Getting Started > Section: Migrating to beehiiv
Updated: 2026-09-22T23:08:33Z  Images: 41

In order to successfully migrate from Ghost to beehiiv, you’ll need to do two things:

* Migrate your newsletter content.
* Migrate your subscribers.

Simply click the sections below to reveal the instructions for each.

---

## Content Migration

How to migrate your Ghost content into beehiiv

### Create your default template in beehiiv

Before migrating your content, it’s best to create a newsletter template in beehiiv with your preferred styling. When setting up the template, select **Set as default post style** so those design choices automatically apply to all imported posts.

After migration, styling can only be adjusted on a post-by-post basis.

beehiiv offers several pre-built templates you can use as a starting point. For step-by-step instructions on creating templates and setting a default post style, see: [Getting started with the Post Builder: Creating newsletter templates](https://www.beehiiv.com/support/article/30974963947031-getting-started-with-the-post-builder-creating-newsletter-templates).

### Import your Ghost content

1. Open the Content Import tool.From your beehiiv account, go to [**Settings > Content Import**](https://app.beehiiv.com/settings/publication/content_import) and click the **Start Import** button.  
     

   [IMAGE 1: img01.png alt='']
2. Select your import source. Choose **Ghost** and click **Next** in the top-right corner.  
     

   [IMAGE 2: img02.png alt='']

### Copy your API credentials into beehiiv

3. Retrieve your Ghost Content API key and Content URL. In a separate browser tab, log in to your Ghost account. Go to **Settings > Integrations** and select **Add custom integration**.   
     

   [IMAGE 3: img03.png alt='']
4. Name the integration (e.g., Migration) and click the **Add** button.  
     

   [IMAGE 4: img04.png alt='']
5. Add the API credentials to beehiiv. Copy the Content API key and API URL from Ghost and paste them into the corresponding fields in beehiiv. Click **Save** on the Ghost popup.   
     

   [IMAGE 5: img05.png alt='']

> Starter-level Ghost plans do not allow custom integrations.  
>   
> As a workaround to get your API key, we suggest trying this:
>
> 1. Open the Web version of any published post.
> 2. Right-click, then select **Inspect** (in Chrome) to access your browser developer tools.
> 3. Navigate to the **Elements/HTML** section, then search (CMD/CTRL + F) for **‘data-key’**.
> 4. The value after ‘data-key’ can be used as your **Content API Key**, copy it.
> 5. Lastly, the **API URL** is simply your Ghost homepage (e.g., <https://nighthawk.ghost.io/>).  
>
>    [IMAGE 6: img06.png alt='']

### For paywalled content

6. If you have paywalled content, you will need to temporarily remove paywalls in Ghost to complete the content import. Ghost’s Content API only exposes public content. To import paywalled posts, you must temporarily change their access level to **Public**.  
     
   To bulk-edit:

* Hold **Shift** or **CMD** while selecting multiple paid posts.
* Right-click any or all selected posts.
* Choose **Change access** >**Public** > **Save.**

You can then restore paywalls after the migration by [recreating them in your beehiiv posts](https://www.beehiiv.com/support/article/14966988360215).  
  

[IMAGE 7: img07.png alt='ghostpub.gif']

### Choose whether to import authors and tags

7. If you don’t want to carry over authors and/or content tags from Ghost, toggle those options off. After making your selections, click **Next** in the top-right corner.

### Monitor your import progress

8. Imports typically take 5-15 minutes, depending on the number of posts you are moving over. During this time, your import status will display as **Pending** or **Processing** on your [Historical Imports table](https://app.beehiiv.com/settings/publication/content_import).
9. Refresh your browser to check progress. Once the import is complete, the status will show **Complete**, along with the number of posts successfully created.  
     

   [IMAGE 8: img08.png alt='']

### Review your imported content

10. After migration, your imported posts will appear under [Posts](https://app.beehiiv.com/posts) in your beehiiv dashboard. You can also view live versions of your posts on your beehiiv website.

### Restore paywalls in Ghost (if needed)

11. As a reminder after importing, please be sure to either change access for your paid posts in Ghost back to **Paid-members only**, or hide your site with the **Make site private** setting. This prevents paid content from remaining publicly visible after the content import.

### Notes on paywalls

* When paid posts are imported from Ghost, they are added as free posts to beehiiv and are visible to any visitors on your website until [paywalls are added manually to the posts](https://www.beehiiv.com/support/article/14966988360215). For this reason, we strongly recommend [enabling the Private Publication](https://www.beehiiv.com/support/article/15254236625943) setting in[**General Info**](https://app.beehiiv.com/settings/publication/general) until all paywalls are restored.
* To hide paid content, you’ll need to manually add a Paywall block to the post and click **Update web** in the top-right corner.
* Imported paywalls display without tier benefits and use default language (‘Subscribe to Default’) unless customized.

To customize the copy and appearance of your paywall, follow the steps in: [How to add and use paywalls for paid subscriptions](https://www.beehiiv.com/support/article/9363839870743-how-to-add-and-use-paywalls-for-paid-subscriptions).

## Subscriber Migration

How to migrate free Ghost subscribers

### Export your subscribers from Ghost

1. Log in to your Ghost account and navigate to the **Members** tab.
2. Click **Filter**, then add the condition: **Newsletter subscription > is > Subscribed**, and click **Apply filters**. This ensures only active newsletter subscribers are exported.  
     

   [IMAGE 9: img09.png alt='']
3. Click the **gear icon** and select **Export selected members** from the dropdown list.   
     

   [IMAGE 10: img10.png alt='']

### Import your subscribers into beehiiv

4. In beehiiv, go to [**Settings > Subscribers Import**](https://app.beehiiv.com/settings/publication/subscribers_import), then click the **New Subscribers Import** button.   
     

   [IMAGE 11: img11.png alt='']
5. You’ll be prompted to choose an import method. Select **Upload a CSV file**, then choose your file. Once uploaded, click **Next**.  
     

   [IMAGE 12: img12.png alt='']
6. Under **Advanced Configuration (Optional)**, you can [apply tags to all subscribers](https://www.beehiiv.com/support/article/22044432486295-how-to-create-and-use-subscriber-tags) in the CSV. You’ll also be able to map any tags (referred to as Labels in Ghost) from your CSV in the next step.  
     
   When ready, click **Confirm subscribers import**.
7. A confirmation will appear asking you to verify that all contacts in the import have knowingly opted in to receive emails from you. Click the **Import** button to proceed.
8. Next, you’ll start mapping out the fields. Match the columns from your CSV file to fields in beehiiv. For any fields that don’t already exist, you can create new ones under the **Custom Field** column by selecting **Create new custom field**. Labels can be assigned to the **Subscriber Tags** option.
9. Once your mapping selections are complete, click **Import** at the bottom of the screen.  
     

   [IMAGE 13: img13.png alt='']

### Review your import results

10. After processing, you’ll see how many subscribers were successfully imported.  
      
    If some were rejected, refer to [the FAQs in this article](https://www.beehiiv.com/support/article/4412705350679-how-to-import-free-subscribers-and-map-custom-fields-or-tags#h_01JECCMBXJ9WM1GBY5XEPKFDEF-frequently-asked-questions-about-importing-subscribers) for common reasons and troubleshooting steps.
11. To view the subscribers from your newly imported list in your account, go to **Audience >** [**Subscribers**](https://app.beehiiv.com/subscribers).  
      
    To [view custom fields](https://www.beehiiv.com/support/article/13062438079895-how-to-edit-custom-fields-in-subscriber-profiles) for a specific subscriber, click their **email address**, then scroll to the **Custom Fields** section on the left side of the [subscriber profile](https://www.beehiiv.com/support/article/13062438079895-how-to-edit-custom-fields-in-subscriber-profiles).  
      

    [IMAGE 14: img14.png alt='']

    > By default, beehiiv assigns the import date as each subscriber’s subscription date. If you’d like to retain their original signup dates from Ghost, complete your import first, then visit the [Help page](https://app.beehiiv.com/help) to contact our Support team and request that those dates be added manually.

---

### (Optional) Segment to exclude inactive subscribers

To help protect email deliverability while you transition to beehiiv, we recommend excluding unengaged subscribers from your initial sends (for the first 2-4 weeks). Ideally, you should also choose to remove these subscribers entirely during migration.

Here’s how to identify and exclude them:

1. **Filter your Ghost subscribers and export them.** To identify unengaged subscribers, we recommend creating a filter in your Ghost account for subscribers who signed up over 90 days ago that have opened less than 10% of the emails they’ve received. Export a CSV of your filtered subscribers.  
     

   [IMAGE 15: img15.png alt='']
2. **Create a segment of your Ghost subscribers in beehiiv.** After exporting subscribers identified by those conditions, [create a manual segment in beehiiv](https://www.beehiiv.com/support/article/9366426644503) using the CSV export from Ghost.
3. **Exclude the segment from your posts as needed.** To exclude that segment from one of your post sends, select it under **Excluded segments** on the [**Audience page**](https://beehiivhelp.zendesk.com/hc/en-us/articles/13064033042199) of the post editor.  
     

   [IMAGE 16: img16.png alt='']

---

## How to map your paid Ghost subscribers

1. In beehiiv, go to [**Settings > Subscribers Import**](https://app.beehiiv.com/settings/publication/subscribers_import). Under **Import paid subscriptions from Stripe**, click **Start a New Migration**.  
     

   [IMAGE 17: img17.png alt='']
2. On the next screen, click **Start a New Migration** again to confirm.  
     

   [IMAGE 18: img18.png alt='']
3. In a separate browser tab, log in to your [Stripe account](https://dashboard.stripe.com/login). From the dropdown in the upper-left corner, select your **Ghost-connected Stripe account**, then click **Customers** in the left-hand menu.
4. On the **Customers** page, click **Copy › Copy all customers**.  
     

   [IMAGE 19: img19.png alt='']
5. Navigate back to the beehiiv tab and copy the **beehiiv Stripe account ID**.   
     

   [IMAGE 20: img20.png alt='']
6. Return back to Stripe, paste the beehiiv Stripe account ID into the **Account ID** field, and click **Continue**.
7. Paste your beehiiv account ID into the **Account ID** field and click **Continue**.  
     

   [IMAGE 21: img21.png alt='']
8. Click **Confirm request** to start the transfer.  
     

   [IMAGE 22: img22.png alt='']
9. In your beehiiv-connected Stripe account (the recipient), navigate back to **Customers** and click **Accept** to approve the customer data transfer.  
     

   [IMAGE 23: img23.png alt='']
10. A notification will appear confirming that the transfer has started. Although Stripe notes it may take up to three days, most transfers complete within 5-15 minutes, depending on the size of your customer list.  
      

    [IMAGE 24: img24.png alt='']
11. Once the transfer is complete, refresh your Stripe window to view the migrated customers.   
      
    You’ll now see the customer profiles and payment details successfully copied into your beehiiv-connected Stripe account.  
      

    [IMAGE 25: img25.png alt='']

      
      
    For additional details regarding migrating PAN data in Stripe, [refer to this resource from Stripe](https://docs.stripe.com/payments/account/data-migrations/pan-copy-self-serve).
12. Next, the paid subscriptions will need to be recreated. Navigate back to your beehiiv tab and click the **I’ve completed these steps** button.  
      

    [IMAGE 26: img26.png alt='']
13. In Stripe, switch back to your Ghost-connected Stripe account from the dropdown in the upper-left corner of the screen.  
      

    [IMAGE 27: img27.png alt='']
14. Go to **Settings > Business**, then copy your Ghost-connected Stripe account ID.
15. Return to your **beehiiv tab** and paste the Ghost account ID into the required field.  
      

    [IMAGE 28: img28.png alt='']
16. Back in Stripe, navigate to [**Developers > API keys**](https://dashboard.stripe.com/apikeys). Make sure that you’re still in your Ghost-connected Stripe account.  
      

    [IMAGE 29: img29.png alt='']
17. Click **Create restricted key**.    
      

    [IMAGE 30: img30.png alt='']
18. When prompted, select **Providing this key to another website**, then click **Continue** at the bottom of the screen.  
      

    [IMAGE 31: img31.png alt='']
19. In the form that appears:
    * Enter **beehiiv** in the **Name** field.
    * Enter **beehiiv.com** in the **URL** field.
    * Click **Create restricted key**.
20. Complete the verification steps required by Stripe to finalize the API key creation.  
      

    [IMAGE 32: img32.png alt='']
21. After creating the restricted API key, copy the key and click **Done.**  
      
    **[IMAGE 33: img33.png alt='']**

    > Save your API key in a secure place. Once the window is closed, the key cannot be retrieved and you’ll need to create a new one if lost.
22. Return to your beehiiv tab, paste the API key into the **Restricted API key** field, and click **Continue** in the bottom-right corner.  
      

    [IMAGE 34: img34.png alt='']
23. On the **Select products and map to beehiiv tiers** page, map your existing paid subscription tiers from Ghost to your tiers in beehiiv.  
      
    You can also map legacy price points to existing tiers or create new tiers to preserve older pricing for existing subscribers.  
      

    [IMAGE 35: img35.png alt='']
24. Select the checkbox for each tier or price point you want to migrate.   
      
    The dropdown list will show any paid subscription tiers you already have in beehiiv, choose the one you want to map to.  
      

    [IMAGE 36: img36.png alt='']
25. For any subscription products that don’t yet have a beehiiv price point (such as legacy or discounted tiers):
    * You can assign them to an existing beehiiv tier using the **Map to beehiiv tier** dropdown, or
    * Click **Create new tier** to make a separate tier.
    * In both cases, subscribers retain their current Ghost pricing.  
      You can assign them to an existing beehiiv tier using the **Map to beehiiv tier** dropdown, or
26. When finished mapping, click **Continue** at the bottom of the screen.
27. In both cases, subscribers retain their current Ghost pricing.  
      

    [IMAGE 37: img37.png alt='']
28. Once the preview is ready, you’ll see a table listing all mapped paid subscriptions.
    * We recommend clicking **Download CSV** for record-keeping and reviewing your mappings before proceeding.
    * When ready, click **Start import**.  
        

      [IMAGE 38: img38.png alt='']
29. A progress bar will appear while the migration is processing.   
      

    [IMAGE 39: img39.png alt='']
30. When the migration completes, you’ll see a confirmation page showing which subscription products were successfully mapped to beehiiv.  
      
    To view migrated subscribers with a paid tier, click **View audience** and select **All tiers** from the dropdown filter.  
      

    [IMAGE 40: img40.png alt='']

### Important info about billing post migration

After migrating, you must bulk **pause the subscriptions in your Ghost account** to prevent double billing. If you don’t, subscribers will be charged twice — once by Ghost and once by beehiiv.

Ghost doesn’t offer a bulk pause option, so the subscriptions will need to be paused indefinitely in the Ghost-connected Stripe account.

Most publishers choose to pause subscriptions indefinitely, since the change is immediate and doesn’t require any actions to be completed via the Stripe API.

**To pause subscriptions indefinitely:**

1. In the Ghost-connected Stripe account, go to **Settings › Billing > Subscriptions and Emails**.
2. Under **Pause payment collection for all existing subscriptions**, click the **Set up** button.
3. In the popup, select **Indefinite** for Pause Duration and **Void Invoices** before clicking on the **Pause** button.   
     

   [IMAGE 41: img41.png alt='']

Once your paid subscribers are fully migrated and billing is paused in Ghost, your transition to beehiiv’s paid tiers is complete. Your audience, payments, and subscriber data are now fully managed in one place — ready for you to grow, monetize, and engage your community on beehiiv.

## Known limitations and additional tips

Current list of limitations

While the migration tools are designed to make moving from Ghost to beehiiv as smooth as possible, there are some limitations to be aware of. These are mostly due to differences between the two platforms and how certain content types are structured.

**Current limitations include:**

* Previous paywall placements will not be migrated.
* Comments will not be migrated.
* Internal post links may break or need manual adjustment after migration, especially if the link URLs change structure.
* Blockquotes will migrate, but their visual styling may differ slightly from Ghost.
* Code blocks will not carry over**.** If a post in Ghost contains a code block, it will not be recreated as a code block in the beehiiv editor after import. You'll need to manually re-add the code block and paste the content back in using the beehiiv Post Builder.
Additional tips after migrating content and subscribers

If your Ghost publication uses a custom domain, you can configure that custom domain in beehiiv so that web traffic directs to your new beehiiv site. As a note, beehiiv uses a slightly different post URL structure than Ghost with a /p/ included in any post links (ex: https://www.workspaces.xyz/p/095-jessica-strelioff). Because of this, backlinks to past posts will not work unless bulk 301 redirects are configured to direct to the new post links containing /p/.

* If you have a custom domain to set up, we’ve partnered with Entri, a DNS management service, to make this process seamless. No manual DNS changes are required. Refer to this step-by-step guide: [How to use a custom domain for your publication](https://www.beehiiv.com/support/article/14492990172823-how-to-use-a-custom-domain-for-your-publication).
* If you previously used the Recommendations feature in Ghost, we recommend [Setting up your Top 4 Recommendations](https://www.beehiiv.com/support/article/13091498232855-setting-up-your-top-4-recommendations) in beehiiv to help replicate that as a free subscriber growth channel.
* To help ensure your post content is visible in search results, we also recommend verifying your site ownership with Google Search Console. This improves SEO and web traffic for your beehiiv site. For instructions, refer to [Google Search Console: Ownership verification and indexing setup for SEO](https://www.beehiiv.com/support/article/14493016904983-google-search-console-ownership-verification-and-indexing-setup-for-seo).
Hire a beehiiv Expert

If you prefer hands-on help with your migration from Ghost to beehiiv, you can work with a specialist from the [beehiiv Experts Directory](https://www.beehiiv.com/experts?tag=migration). These trusted partners offer professional migration services to help ensure a smooth transition to your new platform.