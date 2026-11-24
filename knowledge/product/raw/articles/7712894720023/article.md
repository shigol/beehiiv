# Using custom fields with your subscribers
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/7712894720023-Using-custom-fields-with-your-subscribers
Category: Newsletter > Section: Email List Management
Updated: 2026-09-25T17:44:11Z  Images: 6

> If you are importing subscribers and wish to add data with custom fields, please refer to [How to import free subscribers and map custom fields or tags](https://www.beehiiv.com/support/article/4412705350679-how-to-import-free-subscribers-and-map-custom-fields-or-tags) for step-by-step instructions.

One of the best ways to ensure that you’re delivering content that resonates with your audience is to personalize your newsletter with subscriber information. To do this, you can create custom fields to store data about your subscribers and then use [merge tags](https://beehiivhelp.zendesk.com/hc/en-us/articles/25846316892055) to place those custom fields as personalized content.

This can be as simple as starting your newsletter off by greeting subscribers with their first name to more sophisticated implementations.

The following custom field types can be added to store data about your subscribers:

* Text
* Number
* True / False
* Date
* Date & Time
* List (Multi-Select)

To collect custom field data from new subscribers on external websites, you can add those fields directly to an [embedded subscribe form.](https://beehiivhelp.zendesk.com/hc/en-us/articles/12977090590487) This is useful for collecting things like birthdays, locations, or preferences at signup.

> Custom fields, including those used for merge tags, are case-sensitive. For example, if your custom field is ‘First Name,’ using ‘first name’ will not work.

---

## How to create custom fields

1. From the left panel Dashboard, go to [**Subscribers**](https://app.beehiiv.com/subscribers).
2. Your Subscribers dashboard will open on the **All subscribers** page, switch over to the [**Custom fields**](https://app.beehiiv.com/subscribers/custom_fields) page. To add a new one, click on + **Create custom field**.  
     

   [IMAGE 1: img01.png alt='']
3. A modal will appear for you to create your new custom field. Give the new field a **Name** (required) and then choose the **Data Type**; choose from **Text, Number, True/False, Date, Date & Time,** or **List (Multi-Select)**. Click **Save** to finalize your selections.  
     
   Custom fields can be anything you'd like, for example:

* first name
* last name
* favorite color
* birthday
* subscriber rating
* location  
    

  [IMAGE 2: img02.png alt='']

    
  You can also choose a preset option to instantly create a custom field using commonly collected subscriber details like First name, Last name, Full name, or Company.  
    

  [IMAGE 3: img03.png alt='']

  > If you use the preset options, your selections will automatically be saved, without the need to click on the **Save** button. In addition, if you already have a custom field that is a preset option, that option will not be available to you.

4. Once saved, you’ll be taken back to your Subscribers dashboard where the new custom field will be listed.  
     

   [IMAGE 4: img04.png alt='']

---

## Importing custom fields

We've made it easy to import any previous custom fields you have created for your subscribers.

When going through the import process, you'll be able to choose from existing custom fields you've already created, or create new ones on the fly.

[IMAGE 5: img05.png alt='']

This unlocks the ability to import metadata collected on a previous platform, or continue to bulk update additional subscriber data whenever you'd like. For step-by-step instructions, please read [How to import free subscribers and map custom fields or tags](https://www.beehiiv.com/support/article/4412705350679-how-to-import-free-subscribers-and-map-custom-fields-or-tags).

> There are select reserved fields that are not able to be used as custom fields, and you can view them in [our list of reserved fields that can't become custom fields](https://beehiivhelp.zendesk.com/hc/en-us/articles/7606088263191).

---

## How to bulk update custom fields

You can bulk update custom fields for existing subscribers by importing a CSV file. Go to **Settings >** [**Subscribers import**](https://app.beehiiv.com/settings/publication/subscribers_import) and click **Import subscribers**.

In the **Map fields** step, map your columns to custom fields and leave **Overwrite existing custom field data** on. This toggle only appears once at least one column is mapped to a custom field, and it's on by default.

[IMAGE 6: img06.png alt='']

* **On:** Values in your file replace the data existing subscribers already have. A blank cell in your file deletes that subscriber's existing value.
* **Off:** Existing values stay as they are, and only empty fields are filled in.

New subscribers in your file get every value either way.

> Before you click **Start import**, check your file for blank or outdated custom field columns. With the toggle on, those blank cells erase data you may want to keep. For the full import steps, see [How to import free subscribers and map custom fields or tags](https://beehiivhelp.zendesk.com/hc/en-us/articles/4412705350679).

> You can also update custom fields via the [update subscription node](https://www.beehiiv.com/support/article/16681141352343-how-to-use-the-update-subscription-node). You can automate the updates based on user actions, manage subscriber status according to engagement levels, or identify users from specific sources.

---

## Using custom fields as merge tags

Once you've set up custom fields in your account, you can use them to personalize your posts or automation emails. Merge tags allow you to dynamically insert this custom data into your content, like greeting each subscriber by their first name. [For instructions on how to use merge tags to customize your posts, refer to this article.](https://beehiivhelp.zendesk.com/hc/en-us/articles/25846316892055)

---

## Using surveys with custom fields

One of the many beehiiv platform perks is our fully integrated [surveys](https://app.beehiiv.com/forms) that allow you to create custom surveys and collect information about your subscribers.

For example, if you [create a survey](https://beehiivhelp.zendesk.com/hc/en-us/articles/21900901004311) form with the **first\_name** field then it'll set that value as a custom field for each subscriber that fills out the form.

---