# How to migrate from Substack to beehiiv
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/14966988360215-How-to-migrate-from-Substack-to-beehiiv
Category: Getting Started > Section: Migrating to beehiiv
Updated: 2026-09-22T23:08:30Z  Images: 50

In order to successfully migrate from Substack to beehiiv, you'll need to do a few things:

* Migrate your newsletter content.
* Migrate your subscribers.
* Migrate your podcast (if applicable).

Simply click the sections below to reveal the instructions for each.

---

## Free content migration

How to migrate your free Substack content into beehiiv

### Create your default template in beehiiv

Before migrating your content, it's best to create a newsletter template in beehiiv with your preferred styling. When setting up the template, select **Set as default post style** so those design choices automatically apply to all imported posts.

After migration, styling can only be adjusted on a post-by-post basis.

beehiiv offers several pre-built templates you can use as a starting point. For step-by-step instructions on creating templates and setting a default post style, see: [Getting started with the Post Builder: Creating newsletter templates](https://www.beehiiv.com/support/article/30974963947031-getting-started-with-the-post-builder-creating-newsletter-templates).

### Import your free Substack content

1. Copy your Substack publication URL. In Substack, go to **Settings > Website** to copy your publication URL. Alternatively, you can copy the URL directly from your browser's address bar while viewing your Substack homepage.  
     

   [IMAGE 1: img01.png alt='']
2. Open the Content Import tool in beehiiv. From your beehiiv account, go to [**Settings > Content Import**](https://app.beehiiv.com/settings/publication/content_import) and click the **Start Import** button.  
     

   [IMAGE 2: img02.png alt='']
3. Select your import source. Choose **Substack** and click **Next** in the top-right corner.  
     

   [IMAGE 3: img03.png alt='']
4. Select **Free content**, then click **Next.**  
     

   [IMAGE 4: img04.png alt='']
5. Paste your Substack publication URL into the field, then click **Finish import.**  
     

   [IMAGE 5: img05.png alt='']

### Monitor your import progress

6. Wait for your posts to migrate. Migration usually takes 5-10 minutes, depending on the number of posts. During this time, your import status will display as **Pending** or **Processing** on your [Historical Imports table](https://app.beehiiv.com/settings/publication/content_import).  
     

   [IMAGE 6: img06.png alt='']
7. Refresh your browser to check progress. Once the import is complete, the status will show **Complete**, along with the number of posts successfully created.  
     

   [IMAGE 7: img07.png alt='']

## Free and paid content migration

How to migrate both paid and free Substack content into beehiiv

### Create your default template in beehiiv

Before migrating your content, it's best to create a newsletter template in beehiiv with your preferred styling. When setting up the template, select **Set as default post style** so those design choices automatically apply to all imported posts.

After migration, styling can only be adjusted on a post-by-post basis.

beehiiv offers several pre-built templates you can use as a starting point. For step-by-step instructions on creating templates and setting a default post style, see: [Getting started with the Post Builder: Creating newsletter templates](https://www.beehiiv.com/support/article/30974963947031-getting-started-with-the-post-builder-creating-newsletter-templates).

If you have not connected a Stripe account to beehiiv and created at least one paid tier yet to manage your paid subscription offering, this will need to be done before importing paid posts from Substack. Without doing this, all paywalled content will be fully visible on the imported posts to non paid subscribers.

Details on how to connect a Stripe account for a paid subscription offering and how to set up paid tiers are included in our guide, [How to set up and use paid subscription tiers](https://www.beehiiv.com/support/article/23080261008279-how-to-set-up-and-use-paid-subscription-tiers).

### Export your content from Substack

1. From your [Substack account](https://substack.com/sign-in), go to **Dashboard > Settings > Import/Export**. Click the **New export** button.
2. Once the export file is ready, click the **download icon** to save it.   
     

   [IMAGE 8: img08.png alt='']

   > By default, Safari may automatically unpack zipped files after download. To prevent this, go to **Safari > Settings > General** and make sure **Open "safe" files after downloading** is **unchecked**. This ensures your paid content remains in a zipped format, which is required for upload to beehiiv.  
   >   
   >
   > [IMAGE 9: img09.png alt='']

### Import your Substack content into beehiiv

3. In beehiiv, go to [**Settings > Content Import**](https://app.beehiiv.com/settings/publication/content_import). Click the **Start Import** button.   
     

   [IMAGE 10: img10.png alt='']
4. Select **Substack** and click **Next** in the top-right corner.  
     

   [IMAGE 11: img11.png alt='']
5. Select **Free content** and **Paywalled content**, then click **Next** again.  
     

   [IMAGE 12: img12.png alt='']
6. Under **Free content**, paste your **Substack publication URL** into the field. Then, under **Paywalled content**, click **Select File** and upload your Substack export zip file.  
     

   [IMAGE 13: img13.png alt='']
7. After your Substack URL is validated and your file uploads successfully, click **Finish import** in the top-right corner.  
     

   [IMAGE 14: img14.png alt='']

---

### Monitor your progress

Migration typically takes 5-10 minutes, depending on the number of posts. During this time, you'll see a **Pending** or **Processing** message in the [Historical Imports table](https://app.beehiiv.com/settings/publication/content_import).  
  

[IMAGE 15: img15.png alt='']

  
Refresh your browser to check progress. Once complete, the status will update to **Complete** with the total number of posts migrated.  
  

[IMAGE 16: img16.png alt='']

---

### Review your imported content

After migration, your imported posts will appear under [**Posts**](https://app.beehiiv.com/posts) in your beehiiv dashboard. You can also view live versions of your posts on your beehiiv website.

**Example:** Below is a paid Substack post that's been migrated into beehiiv.  
  

[IMAGE 17: img17.png alt='']

---

### Notes on paywalls

* When paid posts are imported from Substack, the exact paywall placement is not carried over. No portion of the post will be visible to free readers by default.
* To display a preview or partial content in beehiiv, you'll need to manually [add a Paywall block to the post](https://www.beehiiv.com/support/article/14966988360215) and click **Update web** in the top-right corner.
* Imported paywalls display without tier benefits and use default language ('Subscribe to Default') unless customized.

To customize the copy and appearance of your paywall, follow the steps in: [How to add and use paywalls for paid subscriptions](https://www.beehiiv.com/support/article/9363839870743-how-to-add-and-use-paywalls-for-paid-subscriptions).

## Substack subscriber migration

How to migrate free Substack subscribers
If you'd like to retain certain data fields (like for unique segmentation in beehiiv), review [Optional: Structuring advanced data fields](#h_01HKB94PHNPX5RZZNRHYWA61G9) before moving on to the next steps.

1. Log in to your [Substack account](https://substack.com/sign-in) and go to **Subscribers.** Access the dropdown menu on the right and select to **Export** a CSV list of all your subscribers.  
     

   [IMAGE 18: img18.png alt='']
2. In beehiiv, go to [**Settings > Subscribers Import**](https://app.beehiiv.com/settings/publication/subscribers_import) and click the **New Subscribers Import** button.   
     

   [IMAGE 19: img19.png alt='']
3. You'll be prompted to choose an import method. Select **Upload a CSV file**, then choose your file. Once uploaded, click **Next**.  
     

   [IMAGE 20: img20.png alt='']
4. Under **Advanced Configuration (Optional)**, you can [apply tags to all subscribers](https://www.beehiiv.com/support/article/22044432486295-how-to-create-and-use-subscriber-tags) in the CSV. You'll also be able to map any tags from your CSV in the next step.  
     
   When ready, click **Confirm subscribers import**.
5. A confirmation will appear asking you to verify that all contacts in the import have knowingly opted in to receive emails from you. Click the **Import** button to proceed.
6. Next, you'll start mapping out the fields. Match the columns from your CSV file to fields in beehiiv. For any fields that don't already exist, you can create new ones under the **Custom Field** column by selecting **Create new custom field**.  
     

   [IMAGE 21: img21.png alt='']
7. Review your results. After processing, you'll see how many subscribers were successfully imported.  
     
   If some were rejected, refer to [the FAQs in this article](https://www.beehiiv.com/support/article/4412705350679-how-to-import-free-subscribers-and-map-custom-fields-or-tags#h_01JECCMBXJ9WM1GBY5XEPKFDEF-frequently-asked-questions-about-importing-subscribers) for common reasons and troubleshooting steps.
8. To view the subscribers from your newly imported list in your account, go to **Audience >** [**Subscribers**](https://app.beehiiv.com/subscribers).  
     
   To [view custom fields](https://www.beehiiv.com/support/article/13062438079895-how-to-edit-custom-fields-in-subscriber-profiles) for a specific subscriber, click their **email address**, then scroll to the **Custom Fields** section on the left side of the [subscriber profile](https://www.beehiiv.com/support/article/13062438079895-how-to-edit-custom-fields-in-subscriber-profiles).  
     

   [IMAGE 22: img22.png alt='']

## Optional: Structuring Advanced data fields

How to cleanup your list for import

In beehiiv, publishers are able to [create custom segments](https://www.beehiiv.com/support/article/9366426644503) using a wide range of unique data points and custom fields. Some of these fields exist in Substack but need to be reformatted in Microsoft Excel or Google Sheets to import properly.

#### Recommended fields to import from Substack

* Email
* Name
* Start date
* Subscriber country
* Subscriber source (free)
* Activity

### Prepare your file

1. Open your downloaded CSV list of subscribers in **Google Sheets** or **Microsoft Excel**.

> For best results, convert the file to a native Google Sheets format or save it as an Excel (.xlsx) file to unlock full formula functionality.

2. Remove all unnecessary columns, keeping only the recommended fields listed above.  
   Then, rename the columns as follows:

|  |  |
| --- | --- |
| **Substack Export Name** | **beehiiv Import Name** |
| Start date | subscription\_date |
| Subscriber country | subscriber\_country |
| Subscription source (free) | utm\_source |
| Activity | Substack Activity Rating |

> 'Country' is a [reserved beehiiv field](https://beehiivhelp.zendesk.com/hc/en-us/articles/7606088263191) that cannot be used during your import. For the best experience, rename the 'country' field in your CSV to 'subscriber\_country' (or a similar column name) prior to importing.

### Split subscriber names

3. In your spreadsheet, use formulas to split subscriber names into first and last names.

* This allows you to personalize emails using [merge tags](https://www.beehiiv.com/support/article/25846316892055-how-to-personalize-a-post-using-merge-tags) such as Hi {{subscriber.first\_name}} instead of Hi Jennifer Smith.
* You can follow the methods [outlined in this tutorial](https://zebrabi.com/how-to-separate-first-and-last-names-in-excel/).

After splitting names:

* Ensure the data is saved as values (not formulas).
* In Excel, copy and paste as values.
* In Google Sheets, use the [Power Tools extension](https://workspace.google.com/u/3/marketplace/app/power_tools/1058867473888).

### Import and map your subscribers

4. Once your file is cleaned and formatted, follow the steps in [Substack subscriber migration](#h_01HKB94PHNSQH1E1NZN15KJ9MC) to import your list and map your custom fields.

> After import, use your custom field data to [create segments](https://www.beehiiv.com/support/article/9366426644503-How-do-I-create-segments) for tracking engagement or sending targeted campaigns.

### (Optional) Segment to exclude inactive subscribers

5. If you've included the **Substack Activity Rating** custom field, we recommend excluding subscribers with an activity rating of 0 for your first 2-4 weeks of sending.

* A rating of 0 means the subscriber hasn't opened previous emails sent from Substack.
* Excluding them initially helps protect deliverability while your audience transitions.

Create a segment with these conditions: Active subscribers with an Activity Rating of 0 in a Free tier.  
  

[IMAGE 23: img23.png alt='']

  
To exclude that segment from one of your post sends, select it under **Excluded segments** on the **Audience page** of the post editor.  
  

[IMAGE 24: img24.png alt='']

> By default, the subscription date in beehiiv will display as the date you import your subscribers. If you'd like to retain their original signup dates from Substack, complete your import first, then visit the [Help page](https://app.beehiiv.com/help) to contact our Support team and request that those dates be added manually.

## Paid subscriber mapping

Mirroring your paid Substack subscriber details

Before you begin mapping your paid subscribers from Substack to beehiiv, please note the following:

* **Connect your Stripe account to beehiiv:** When setting up your account, Stripe should automatically detect your existing Substack-connected account and offer to pre-fill your business information. This new Stripe account will host the paid subscriptions recreated from your Substack-connected Stripe account.
* Step-by-step instructions for [creating a new Stripe account through beehiiv are available here](https://www.beehiiv.com/support/article/12643795789335-how-to-set-up-a-stripe-account-for-paid-subscriptions).
* **Set up paid tiers in beehiiv:** Your paid subscription tiers must already exist before migration. [Follow this guide for details on creating pricing tiers](https://www.beehiiv.com/support/article/23080261008279-how-to-set-up-and-use-multiple-paid-subscription-tiers), and be sure your beehiiv tiers mirror your Substack tiers.

---

### How to map your paid Substack subscribers

1. In beehiiv, go to [**Settings > Subscribers Import**](https://app.beehiiv.com/settings/publication/subscribers_import). Under **Import paid subscriptions from Stripe**, click **Start a New Migration.**  
     

   [IMAGE 25: img25.png alt='']
2. On the next screen, click **Start a New Migration** again to confirm.  
     

   [IMAGE 26: img26.png alt='']
3. In a separate browser tab, log in to your [Stripe account](https://dashboard.stripe.com/login). From the dropdown in the upper-left corner, select your **Substack-connected Stripe account**, then click **Customers** in the left-hand menu.
4. On the **Customers** page, click **Copy › Copy all customers**.  
     

   [IMAGE 27: img27.png alt='']
5. Navigate back to the beehiiv tab and copy the **beehiiv Stripe account ID** under step 2.   
     

   [IMAGE 28: img28.png alt='']
6. Return back to Stripe, paste the beehiiv Stripe account ID into the **Account ID** field, and click **Continue**.
7. Paste your beehiiv account ID into the **Account ID** field and click **Continue**.  
     

   [IMAGE 29: img29.png alt='']
8. Click **Confirm request** to start the transfer.  
     

   [IMAGE 30: img30.png alt='']
9. In your beehiiv-connected Stripe account (the recipient), navigate back to **Customers** and click **Accept** to approve the customer data transfer.  
     

   [IMAGE 31: img31.png alt='']
10. A notification will appear confirming that the transfer has started. Although Stripe notes it may take up to three days, most transfers complete within 5-15 minutes, depending on the size of your customer list.  
      

    [IMAGE 32: img32.png alt='']
11. Once the transfer is complete, refresh your Stripe window to view the migrated customers.   
      
    You'll now see the customer profiles and payment details successfully copied into your beehiiv-connected Stripe account.  
      

    [IMAGE 33: img33.png alt='']

> For additional details regarding migrating PAN data in Stripe, [refer to this resource from Stripe](https://docs.stripe.com/payments/account/data-migrations/pan-copy-self-serve).

12. Next, the paid subscriptions will need to be recreated. Navigate back to your beehiiv tab and click the **I've completed these steps** button.  
      

    [IMAGE 34: img34.png alt='']
13. In Stripe, switch back to your Substack-connected Stripe account from the dropdown in the upper-left corner of the screen.  
      

    [IMAGE 35: img35.png alt='']
14. Go to **Settings > Business**, then copy your Substack-connected Stripe account ID.
15. Return to your **beehiiv tab** and paste the Substack account ID into the required field.  
      

    [IMAGE 36: img36.png alt='']
16. Back in Stripe, navigate to [**Developers > API keys**](https://dashboard.stripe.com/apikeys). Make sure that you're still in your Substack-connected Stripe account.  
      

    [IMAGE 37: img37.png alt='']
17. Click **Create restricted key**.    
      

    [IMAGE 38: img38.png alt='']
18. When prompted, select **Providing this key to another website**, then click **Continue** at the bottom of the screen.  
      

    [IMAGE 39: img39.png alt='']
19. In the form that appears:

* Enter **beehiiv** in the **Name** field.
* Enter **beehiiv.com** in the **URL** field.
* Click **Create restricted key**.

20. Complete the verification steps required by Stripe to finalize the API key creation.  
      

    [IMAGE 40: img40.png alt='']
21. After creating the restricted API key, copy the key and click **Done**.

> Save your API key in a secure place. Once the window is closed, the key cannot be retrieved and you'll need to create a new one if lost.

[IMAGE 41: img41.png alt='']

22. Return to your beehiiv tab, paste the API key into the **Restricted API key** field, and click **Continue** in the bottom-right corner.  
      

    [IMAGE 42: img42.png alt='']
23. On the **Select products and map to beehiiv tiers** page, map your existing paid subscription tiers from Substack to your tiers in beehiiv.  
      
    You can also map legacy price points to existing tiers or create new tiers to preserve older pricing for existing subscribers.  
      

    [IMAGE 43: img43.png alt='']

    24. Select the checkbox for each tier or price point you want to migrate.   
          
        The dropdown list will show any paid subscription tiers you already have in beehiiv, choose the one you want to map to.  
          

        [IMAGE 44: img44.png alt='']
    25. For any subscription products that don't yet have a beehiiv price point (such as legacy or discounted tiers):
        * You can assign them to an existing beehiiv tier using the **Map to beehiiv tier** dropdown, or
        * Click **Create new tier** to make a separate tier.
        * In both cases, subscribers retain their current Substack pricing.
    26. When finished mapping, click **Continue** at the bottom of the screen.  
          

        [IMAGE 45: img45.png alt='']
    27. Depending on how many subscription products you have, generating the migration preview may take 2-10 minutes. If the page doesn't update, refresh your browser window.
    28. Once the preview is ready, you'll see a table listing all mapped paid subscriptions.
        * We recommend clicking **Download CSV** for record-keeping and reviewing your mappings before proceeding.
        * When ready, click **Start import**.  
            

          [IMAGE 46: img46.png alt='']
    29. A progress bar will appear while the migration is processing.   
          

        [IMAGE 47: img47.png alt='']
    30. When the migration completes, you'll see a confirmation page showing which subscription products were successfully mapped to beehiiv.  
          
        To view migrated subscribers with a paid tier, click **View audience** and select **All tiers** from the dropdown filter.  
          

        [IMAGE 48: img48.png alt='']

> After migrating, you must either **pause or cancel paid subscriptions in your Substack account** to prevent double billing. If you don't, subscribers will be charged twice — once by Substack and once by beehiiv.
>
> Most publishers choose to pause subscriptions indefinitely, since the change is immediate and doesn't require Substack's assistance.
>
> If you prefer to fully cancel your Substack account or paid subscriptions instead of pausing them, contact [Substack Support](https://substack.com/contact) directly. Be sure to confirm that **no refunds** are issued during this process.
>
> **To pause subscriptions indefinitely:**
>
> 1. In Substack, go to **Dashboard › Settings › Payments**.
> 2. Click **Pause subscription billing**.
> 3. In the popup, select **Pause indefinitely**.  
>      
>
>    [IMAGE 49: img49.png alt='']

To reduce payment failures after migrating, we recommend setting up revenue recovery notifications in Stripe:

1. In your Stripe dashboard, go to **Revenue recovery > Emails**.
2. Toggle on **Send emails when card payments fail**.
3. Toggle on **Send emails about expiring cards**.  
     

   [IMAGE 50: img50.png alt='']

Both toggles are off by default when a new Stripe account is created. Enabling them prompts Stripe to notify subscribers directly when their payment fails or their card is about to expire, giving them a chance to update their payment method.

Once your paid subscribers are fully migrated and billing is paused in Substack, your transition to beehiiv's paid tiers is complete. Your audience, payments, and subscriber data are now fully managed in one place — ready for you to grow, monetize, and engage your community on beehiiv.

## How to migrate comped, gifted, and iOS paid subscriptions

How to migrate comped/gifted/iOS paid subscriptions

Because subscribers that have paid access via Complimentary Access, Gifted Subscriptions, and iOS subscriptions are not present in Stripe, they will need to be granted Complimentary access in beehiiv to continue to receive paid content.

After the Complimentary gift is created for the period you want to grant access for (ex: 14 days, 1 month, 1 year, lifetime, etc.) you can either apply the Complimentary access subscriber by subscriber from their subscriber profiles or [in bulk using our Segments feature](https://www.beehiiv.com/support/article/9366426644503-creating-and-using-segments-in-beehiiv). Both approaches are detailed in our guide, [How to create a complimentary gift](https://www.beehiiv.com/support/article/28625118674711-how-to-customize-paid-subscriptions#h_01JFDB7F7F76W2KKG6NJDCFSAV-how-to-create-a-complimentary-gift).

To determine how much longer someone has paid access for, we recommend using the **Expiration date** column from your Substack subscriber export file. That export file can be downloaded under the **Subscribers** tab. Access the dropdown menu on the right and select to Export a CSV list of all your subscribers.

For iOS subscribers, you'll specifically need to do a separate export by filtering under **Type > is > iOS Subscription**.

When creating the Complimentary gift periods, you can get as specific as the exact amount of days someone has access remaining for, or group subscribers according to period to save time in applying the Complimentary access.

> **For example:** Everyone that expires in May gets enough months of access for them to expire in June, or all Gift/iOS/Comp subscribers get 1 year of complimentary access.

---

### Informing iOS/Apple App Store paid subscribers of changes

Because iOS based paid subscriptions are hosted in the Apple App Store and not Stripe, and those subscriptions can't be cancelled on the admin side in Substack, iOS paid subscribers will need to be alerted to cancel their paid subscriptions in the App Store.

There are a few different ways to send an outreach to these subscribers:

1. Include a message about the change in your regular newsletter send from Substack.
2. Create a segment of iOS based subscribers in beehiiv and send them a targeted email via beehiiv.

To create a segment of iOS based subscribers in beehiiv, go to the **Subscribers** tab in Substack and filter for **Type > is > iOS subscription** and click the **Save Changes** button. After doing this, you can select the **3 dots menu** next to Display and select **Export**.

If you go to [**Subscribers > Segments**](https://app.beehiiv.com/segments) in beehiiv, you can create a Manual Segment using that iOS Subscribers CSV export. After the segment is created, you can create a post where the iOS segment is selected under the [Audience tab for Email](https://www.beehiiv.com/support/article/13064033042199-options-on-the-audience-page-of-the-post-flow) while the checkboxes for the other subscriber tiers are unchecked. This should be an 'Email only' post so there's not a version of it showing on your website.

In the communication, we recommend including a discount offer link to sign back up for a paid subscription in beehiiv. Because iOS based subscriptions take an additional 30% on top of the 10% Substack take rate, anywhere from a 20%–33% discount would be enticing to those subscribers to upgrade again.

A discount link for this purpose can be created under **Monetize > Subscriptions > Paid Tiers** as detailed in our guide, [How to add a discount to a paid subscription](https://www.beehiiv.com/support/article/28625118674711-how-to-customize-paid-subscriptions#h_01JFDB7F7FZ3FD6SWN6KZZN3DV-how-to-add-a-discount-to-a-paid-subscription).

> Once someone upgrades to a paid subscription via the discount link, whatever comped access they have will immediately end and the paid subscription will become active. Because of this, you may want to encourage them to wait to upgrade via the discount link until they reach the end of their iOS period they've already paid for.

Some sample language to use when reaching out to iOS based subscribers is included below for reference:

> *"You were an app-based subscriber on Substack, which means you were paying Apple for your subscription, which was taking a cut before paying me. Substack had automatically set these subscriptions at a higher price than my usual offering so that writers like me weren't losing money to Apple's fees. Unfortunately, this is not a Stripe based subscription that I can seamlessly migrate. However, your subscription will be comped for the period that you paid for, so you will receive the paid and free content as usual.*
>
> *To ensure you don't continue to be billed via Apple, you will need to cancel your paid subscription through Apple (*[*here's a guide*](https://support.substack.com/hc/en-us/articles/4531432030996-How-do-I-pay-for-a-subscription-on-the-Substack-iOS-App)*) and sign up again for a paid subscription through my website. Apple/Substack does not allow publishers to manage these App Store based subscriptions unfortunately. To make the transition easier for you, I'm offering 30 percent off for app-based Substack subscribers with the discount link included below. I recommend redeeming this offer towards the end of the period you've most recently paid for via Apple, as doing so will immediately replace the existing subscription you have."*

## Migrating a podcast from Substack to beehiiv

Importing your show to beehiiv

If you have an existing podcast on Substack, you can import your episode archive to beehiiv and publish future episodes through beehiiv. This should not be done until you are done publishing podcast episodes via Substack.

Details on how to import your episode archive to beehiiv are included in the below guide:

[Importing your podcast to beehiiv](https://www.beehiiv.com/support/article/39460221594647-importing-your-podcast-to-beehiiv)

---

### Redirect your RSS feed

After importing your show to beehiiv, you'll need to redirect your show RSS feed to your new beehiiv RSS feed in order for existing subscribers to your show to see new episode uploads in their podcast listening platform of choice and maintain their listen history for the show.

> The redirect should not be set up until your show has finished importing all past episodes to beehiiv.

1. In beehiiv, go to **Podcasts** and click on your show. Click the **Copy** button next to your RSS feed URL under the **"Redirect your previous host to beehiiv"** section.
2. In Substack, go to **Dashboard > Settings > Podcasts**.
3. Scroll to the bottom of the page under the **"Danger Zone"** section and click the red **"Redirect RSS feed"** button.
4. Paste your beehiiv RSS feed URL into the **"New RSS feed URL"** field and click the red **"Redirect to this URL"** button.

## Known limitations and additional tips

Current list of limitations

While the migration tools are designed to make moving from Substack to beehiiv as smooth as possible, there are a few limitations to be aware of. These are mostly due to differences between the two platforms and how certain content types are structured.

**Current limitations include:**

* Video type posts will not be migrated.
* Podcast type posts will not be migrated.
* Previous paywall placements will not be migrated (paid posts will be totally gated to non-paid subscribers).
* Photo gallery elements will not be migrated.
* Comments will not be migrated.
* Category structures will not be migrated.
* Code blocks will migrate as plain text and will need to be recreated using the HTML Snippet option in the post editor.

> While audio and video posts are not currently migrated through the content importer, you can recreate them in beehiiv using the steps in this guide: [Ways to migrate audio and video posts from Substack to beehiiv](https://www.beehiiv.com/support/article/35448935420951-ways-to-migrate-audio-and-video-posts-from-substack-to-beehiiv).


Additional tips after migrating content and subscribers
If your Substack publication uses a custom domain, you can mirror that setup in beehiiv so that all backlinks and web traffic to past posts redirect to your new beehiiv site.

* Because beehiiv uses the same "/p/" post URL structure as Substack (e.g., news.beehiiv.com/p/name-of-post), you don't need to configure redirects manually.
* We've partnered with Entri, a DNS management service, to make this process seamless, no manual DNS changes are required. Refer to this step-by-step guide: [How to use a custom domain for your publication](https://www.beehiiv.com/support/article/14492990172823-how-to-use-a-custom-domain-for-your-publication).
* If you previously used the Recommendations feature in Substack, we recommend [Setting up your Top 4 Recommendations](https://www.beehiiv.com/support/article/13091498232855-setting-up-your-top-4-recommendations) in beehiiv to help replicate that as a free subscriber growth channel.
* To help ensure your post content is visible in search results, we also recommend verifying your site ownership with Google Search Console. This improves SEO and web traffic for your beehiiv site. For instructions, refer to [Google Search Console: Ownership verification and indexing setup for SEO](https://www.beehiiv.com/support/article/14493016904983-google-search-console-ownership-verification-and-indexing-setup-for-seo).

Hire a beehiiv Expert
If you prefer hands-on help with your migration from Substack to beehiiv, you can work with a specialist from the [beehiiv Experts Directory](https://www.beehiiv.com/experts?tag=migration). These trusted partners offer professional migration services to help ensure a smooth transition to your new platform.