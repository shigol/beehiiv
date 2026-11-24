# How to migrate from Mailchimp to beehiiv
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/19592149829399-How-to-migrate-from-Mailchimp-to-beehiiv
Category: Getting Started > Section: Migrating to beehiiv
Updated: 2026-09-22T23:08:31Z  Images: 16

In order to successfully migrate from Mailchimp to beehiiv, you’ll need to do two things:

* Migrate your subscribers.
* Migrate your newsletter content.

This guide walks you through each process so you can transition smoothly and continue sending without interruption.

---

## Export your subscribers from Mailchimp

1. Log in to your [Mailchimp account](https://login.mailchimp.com/) and go to **Audience.**  
     

   [IMAGE 1: img01.png alt='']
2. Here, you’ll see all of your contacts. Click on the **Export audience** button. In the pop up that appears, select **Export CSV.**  
     

   [IMAGE 2: img02.png alt='']
3. Mailchimp will display an in-progress notice while the file is being generated.  
     

   [IMAGE 3: img03.png alt='']
4. When the export is ready, go to the **Audience exports** page and click **Download** on the right side of the screen.  
     

   [IMAGE 4: img04.png alt='']

> Export processing time may vary depending on your audience size. Large lists may take several minutes to generate.

---

## Import your subscribers to beehiiv

1. In your beehiiv account, go to [**Settings > Subscribers Import**](https://app.beehiiv.com/settings/publication/subscribers_import) and click the **New Subscribers Import** button.   
     

   [IMAGE 5: img05.png alt='']
2. When prompted to choose an import method, select **Upload a CSV file**, then upload the CSV you exported from Mailchimp. Click **Next** to continue.  
     

   [IMAGE 6: img06.png alt='']
3. Under **Advanced Configuration (Optional)**, you can [apply tags to all subscribers](https://www.beehiiv.com/support/article/22044432486295-how-to-create-and-use-subscriber-tags) in your file. Any tags or custom fields included in your CSV can also be mapped in the next step.  
     
   When ready, click **Confirm subscribers import**.

4. A confirmation will appear asking you to verify that all contacts in the import have knowingly opted in to receive emails from you. Click the **Import** button to proceed.
5. Next, you’ll start mapping out the fields. Match the columns from your CSV file to fields in beehiiv.

* For any fields that don’t already exist, create new ones using **Create new custom field** under the Custom Field column.
* Tags from your CSV can be mapped using the **Subscriber Tags** option  
    

  [IMAGE 7: img07.png alt='']

6. Once your mapping is complete, click **Import** at the bottom of the screen.
7. Review your results. After processing, you’ll see how many subscribers were successfully imported.  
     
   If some were rejected, refer to [the FAQs in this article](https://www.beehiiv.com/support/article/4412705350679-how-to-import-free-subscribers-and-map-custom-fields-or-tags#h_01JECCMBXJ9WM1GBY5XEPKFDEF-frequently-asked-questions-about-importing-subscribers) for common reasons and troubleshooting steps.
8. To view the subscribers from your newly imported list in your account, go to **Audience >** [**Subscribers**](https://app.beehiiv.com/subscribers).  
     
   To [view custom fields](https://www.beehiiv.com/support/article/13062438079895-how-to-edit-custom-fields-in-subscriber-profiles) for an individual subscriber, click their **email address**, then scroll to the **Custom Fields** section on the left side of the [subscriber profile](https://www.beehiiv.com/support/article/13062438079895-how-to-edit-custom-fields-in-subscriber-profiles).  
     

   [IMAGE 8: img08.png alt='']

---

## (Optional) Segment to exclude inactive subscribers

To help protect email deliverability while you transition to beehiiv, we recommend excluding unengaged subscribers from your initial sends (for the first 2-4 weeks). Ideally, you should also choose to remove these subscribers entirely during migration.

Here’s how to identify and exclude them:

1. **Create a segment of your Mailchimp subscribers in beehiiv.** Use your Mailchimp engagement data to identify unengaged subscribers. We recommend [segmenting subscribers](https://www.beehiiv.com/support/article/9366426644503-creating-and-using-segments-in-beehiiv) who have a Mailchimp Contact/Member Rating of 1 or 2**.**  
     

   [IMAGE 9: img09.png alt='']

     
   For more details on how [Mailchimp’s contact ratings work, refer to their documentation](https://mailchimp.com/help/about-contact-ratings/).
2. **Exclude that segment when sending posts.** When publishing a post, go to the [**Audience page**](https://www.beehiiv.com/support/article/13064033042199) of the Post Builder and select the segment under **Excluded segments.**  
     

   [IMAGE 10: img10.png alt='']

> By default, beehiiv assigns the import date as each subscriber’s subscription date. If you’d like to retain their original signup dates from Mailchimp, complete your import first, then visit the [Help page](https://app.beehiiv.com/help) to contact our Support team and request that those dates be added manually.

---

## Migrate your newsletter content from Mailchimp to beehiiv

### Create a default template in beehiiv

Before migrating your content, it’s best to create a newsletter template in beehiiv with your preferred styling. When creating the template, select **Set as default post style** so those design choices automatically apply to your imported posts.

After migration, styling can only be adjusted on a post-by-post basis.

beehiiv offers several pre-built templates you can use as a starting point. For step-by-step instructions on creating templates and setting a default post style, see: [Getting started with the Post Builder: Creating newsletter templates](https://www.beehiiv.com/support/article/30974963947031-getting-started-with-the-post-builder-creating-newsletter-templates).

### Import your Mailchimp content

1. In your beehiiv account, go to [**Settings > Content Import**](https://app.beehiiv.com/settings/publication/content_import) and click the **Start Import** button.   
     

   [IMAGE 11: img11.png alt='']
2. Select your import source. Choose **Mailchimp** and click **Next** in the top-right corner.  
     

   [IMAGE 12: img12.png alt='']
3. Click the **Connect** button to authenticate with your Mailchimp account.   
     

   [IMAGE 13: img13.png alt='']
4. Log in to your Mailchimp account and follow the prompts until you see a success message.  
     

   [IMAGE 14: img14.png alt='']
5. If you have campaign folders in Mailchimp and want to import only specific ones, select them now.
6. Under **Select campaigns to import**, choose:

* **All campaigns** to import all past campaigns, or
* **Customized by campaign folders** to import only selected folders.
* Click **Next** when finished.  
    

  [IMAGE 15: img15.png alt='']

7. Imports typically take 5-15 minutes, depending on the number of posts you are moving over. During this time, your import status will display as **Pending** or **Processing** on your [Historical Imports table](https://app.beehiiv.com/settings/publication/content_import).
8. Refresh your browser to check progress. Once the import is complete, the status will show **Completed**, along with the number of posts successfully created.  
     

   [IMAGE 16: img16.png alt='']
9. After migration, your imported posts will appear under [Posts](https://app.beehiiv.com/posts) in your beehiiv dashboard. You can also view live versions of your posts on your beehiiv website. For details on backdating your imported posts see: [Manually migrating post content to beehiiv](https://www.beehiiv.com/support/article/35440331244823-manually-migrating-post-content-to-beehiiv).

---

## Known limitations and additional tips

While our goal is to make migrating from Mailchimp to beehiiv as smooth as possible, there are a few limitations to be aware of. Our content importers generally work well for most publishers, but complete accuracy isn’t always possible due to how third-party platforms structure and change their systems.

### Current limitations

The Mailchimp importer supports campaigns created with Mailchimp’s New Email Builder (launched in 2022). Campaigns created using the Legacy Email Builder will not be imported.

Our team is continuously improving migration tools, but for now you may need to [manually recreate emails](https://www.beehiiv.com/support/article/35440331244823-manually-migrating-post-content-to-beehiiv) built with the legacy builder.

### Additional tips after migrating content and subscribers

If your Mailchimp publication uses a custom domain for sending email, you can add that custom domain in beehiiv.

* **Custom Domains:** We’ve partnered with Entri, a DNS management service, to make the custom domain configuration process seamless. No manual DNS changes are required. Refer to this step-by-step guide: [How to use a custom domain for your publication](https://www.beehiiv.com/support/article/14492990172823-how-to-use-a-custom-domain-for-your-publication).
* **Subscribe Forms:** If you previously used Mailchimp’s embedded subscribe forms on your website, you can recreate them in beehiiv. For details refer to: [Creating an embedded subscribe form](https://www.beehiiv.com/support/article/12977090590487-creating-an-embedded-subscribe-form).
* **Automations:** Any Mailchimp automation workflows you relied on can be recreated using beehiiv’s Automations feature. You can build workflows from scratch or start with pre-made templates. Start with this guide: [Types of workflows: How to create automations for your subscribers](https://www.beehiiv.com/support/article/18743686099991-types-of-workflows-how-to-create-automations-for-your-subscribers).

### Hire a beehiiv expert

If you prefer hands-on help with your migration from Mailchimp to beehiiv, you can work with a specialist from the [beehiiv Experts Directory](https://www.beehiiv.com/experts?tag=migration). These trusted partners offer professional migration services to help ensure a smooth transition to your new platform.

---