# How to migrate from Kit to beehiiv
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/22435253930519-How-to-migrate-from-Kit-to-beehiiv
Category: Getting Started > Section: Migrating to beehiiv
Updated: 2026-09-22T23:08:32Z  Images: 6

This guide walks you through the full migration from Kit to beehiiv in two parts: exporting and importing your subscriber list, and bringing over your newsletter content.

Free subscriber migration is straightforward with a CSV export and import. Paid subscribers and newsletter archives take a bit more planning, so we've outlined the best approach for each below.

If you'd rather not handle it yourself, [beehiiv's Experts Directory](https://www.beehiiv.com/experts?tag=migration) offers migration specialists who can manage the whole process for you.

---

## Export your subscribers from Kit

1. Log into your [Kit account](https://app.kit.com/users/login).
2. Go to **Subscribers.**
3. Click the Status button and select 'Confirmed' to export your active subscriber list.
4. Click the checkbox at the top of the subscriber list to select all the subscribers on the current page. To select all subscribers in your account, click the Select all option.
5. Click the icon that looks like three dots (⋮), then Export.
6. Click **Bulk Actions** > **Export**.
7. A modal will pop up to confirm that your export file is now processing and letting you know that you will receive an email when the export is complete. Click **Done**.

[IMAGE 1: img01.png alt='']

  
Depending on how many subscribers you're exporting, it may take several minutes to receive the export email.

8. When completed, you can download the CSV two ways:

**Email**: Check the email of the account owner to retrieve the download link to the exported CSV file. 

**In the app**: Click the Notifications tab in the bottom left hand corner of the screen and then select the Download link on the Notifications panel that appears on the right hand side of the screen.  

[IMAGE 2: img02.png alt='']

[IMAGE 3: img03.png alt='']

  
By default, exports include **tags**, **UTM parameters**, and **subscriber locations** (city, state, and country). You'll see this data contained in additional columns within your exported CSV file.

---

## Import your subscribers to beehiiv

1. In beehiiv, go to **Settings >** [**Subscribers Import**](https://app.beehiiv.com/settings/publication/subscribers_import), then click the **Import Subscribers** button.   
     

   [IMAGE 4: img04.png alt='']
2. You’ll be prompted to choose an import method. Select **Upload a CSV** file, then choose your file. Once uploaded, click **Next**.  

   [IMAGE 5: img05.png alt='']
3. Under Advanced Configuration (Optional), you can apply tags to all subscribers in the CSV. You’ll also be able to map any tags from your CSV in the next step. When ready, click **Confirm subscribers import.**
4. A confirmation will appear asking you to verify that all contacts in the import have knowingly opted in to receive emails from you. Click the **Import** button to proceed.
5. Next, you’ll start mapping out the fields. Match the columns from your CSV file to fields in beehiiv. For any fields that don’t already exist, you can create new ones under the Custom Field column by selecting Create new custom field. Tags can be assigned to the Subscriber Tags option. When done making your selections, click on the **Import** button.

[IMAGE 6: img06.png alt='']

6. After processing, you’ll see how many subscribers were successfully imported.
7. If some were rejected, refer to the [FAQs in our guide, How to import free subscribers and map custom field or tags](https://beehiivhelp.zendesk.com/hc/en-us/articles/4412705350679) for common reasons and troubleshooting steps.
8. To view the subscribers from your newly imported list in your account, go to [**Subscribers**](https://app.beehiiv.com/subscribers?_gl=1*1d6n8s2*_gcl_au*MTkyODY5NDg2LjE3ODgzNjEwMDQuMTI5NjMxMjkxNi4xNzg4MzgzNzA2LjE3ODgzODQ5NjYuNDEyODU0OTMwLjE3ODgzNjEwMDQuMTc4ODM4NDk2Ng..*FPAU*NDIyNTA5MjI2LjE3ODM0MzA2MDA.*_ga*MjA3OTU0NzQ2Ny4xNzg4Mzg0NzIz*_ga_E6Y4WLQ2EC*czE3ODgzODQ3MjMkbzEkZzEkdDE3ODgzODQ5NjYkajMwJGwwJGg0MTE1MTM2OTA.) from the left panel in your dashboard.
9. To view [custom fields](https://www.beehiiv.com/support/article/13062438079895-how-to-edit-custom-fields-in-subscriber-profiles) for a specific subscriber, click their email address, then scroll to the Custom Fields section on the left side of the subscriber profile.

> By default, beehiiv assigns the import date as each subscriber’s subscription date. If you’d like to retain their original signup dates from Kit, complete your import first by mapping “created\_at” custom field to a date/time custom field, then visit the Help page to contact our Support team and request that those dates be added manually.

---

## Migrating paid subscribers

If your paid subscriptions are managed through Kit + Stripe Express, there is not a way to migrate over paid subscriptions to beehiiv. This is because Kit does not expose the customer profile, payment method data, or subscription details required to securely transfer paid subscribers to another platform.

With this limitation in mind, there are two recommended approaches:

### Option 1: Ask paid subscribers to re-subscribe on beehiiv

Cancel or refund existing Kit subscriptions, then email your paid subscribers with:

* A link to your [beehiiv Upgrade page](https://beehiivhelp.zendesk.com/hc/en-us/articles/35997629652247), or
* A [discount offer link](https://beehiivhelp.zendesk.com/hc/en-us/articles/28625118674711) to encourage re-subscription.

### Option 2: Grant complimentary access

Give existing paid subscribers [complimentary access](https://beehiivhelp.zendesk.com/hc/en-us/articles/28625118674711) in beehiiv for the remainder of their current billing period. Then email them to notify:

* Their paid access will continue until their current period ends.
* They’ll need to re-subscribe via beehiiv to continue access moving forward.

### Canceling subscriptions in Kit

With either option, active paid subscriptions in Kit can be canceled by deleting the associated subscription product. When the product is deleted, Kit automatically emails subscribers at the end of their billing cycle letting them know that the product is no longer available and they will not be charged again once a subscription product is deleted.

Kit does not currently support pro-rated refunds or bulk refunds. Any refund must be issued individually. Follow Kit’s instructions here: [How to refund a purchase](https://help.kit.com/en/articles/4833813-how-to-refund-a-purchase)**.**

### If you use a Standard Stripe account with Kit

If your Kit setup uses an external Standard Stripe account and your Customers tab contains full subscription and payment details, **then you can migrate paid subscriptions to beehiiv.**

In this case, follow the standard paid migration guide: [How to import paid subscribers](https://beehiivhelp.zendesk.com/hc/en-us/articles/12231121444759).

---

## Newsletter content migration

Before moving your content into beehiiv, set up your template and styling so your imported posts look the way you want from the start.

### Create your default template in beehiiv

Before migrating your content, it’s best to create a newsletter template in beehiiv with your preferred styling. When setting up the template, select **Set as default post style** so those design choices automatically apply to all imported posts.

After migration, styling can only be adjusted on a post-by-post basis.

beehiiv offers several pre-built templates you can use as a starting point. For step-by-step instructions on creating templates and setting a default post style, see: [Creating and using newsletter templates](https://beehiivhelp.zendesk.com/hc/en-us/articles/30974963947031).

To import your newsletter archive from Kit, navigate to **Settings >** [**Content Import**](https://app.beehiiv.com/content_import/new)and select the **Kit** option. You'll need your newsletter site URL from Kit.

If you have paywalled content on your website on Kit, you'll need to temporarily set your posts to public before completing the content import and then manually add the paywalls post by post in beehiiv.Read [our guide on how to add a paywall to a post](https://beehiivhelp.zendesk.com/hc/en-us/articles/9363839870743) in beehiiv.

---

## Hire a beehiiv Expert

For hands-on help with your migration from Kit to beehiiv, you can work with a specialist from the [beehiiv Experts Directory](https://www.beehiiv.com/experts?tag=migration). These trusted partners offer professional migration services to help ensure a smooth transition to your new platform.

---