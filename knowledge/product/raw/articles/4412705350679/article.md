# How to import free subscribers and map custom fields or tags
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/4412705350679-How-to-import-free-subscribers-and-map-custom-fields-or-tags
Category: Getting Started > Section: Migrating to beehiiv
Updated: 2026-10-01T13:59:58Z  Images: 16

In this article, we cover how to import free subscribers into beehiiv with a CSV file or a pasted list of emails. We also cover how to map CSV columns to custom fields or subscriber tags, onboard imported subscribers with automations, tags, and newsletter lists, and what to do when an import would take you over your plan's subscriber limit.

---

## Before you start

For easier mapping, make your CSV headers match the names of the [subscriber tags](https://beehiivhelp.zendesk.com/hc/en-us/articles/22044432486295) and [custom fields](https://beehiivhelp.zendesk.com/hc/en-us/articles/7712894720023) you use in beehiiv. Delete any columns you don't plan to import. For formatting requirements, see [Common concerns with importing a CSV file into beehiiv](https://beehiivhelp.zendesk.com/hc/en-us/articles/12234932545047).

The import flow has four steps: **Upload subscriber list**, **Map fields**, **Onboard subscribers (optional)**, and **Review & confirm**. Use **Back** and **Next** at the top right to move between steps.

---

## Step 1: Upload your subscriber list

You can start an import from **Subscribers** or from **Settings**.

1. Go to **Subscribers** and click **Import subscribers**.  

   [IMAGE 1: img01.png alt='']
2. Pick an import method:
   * **Upload a CSV:** Click **Choose File** and select your file. beehiiv shows how many rows and columns it found, along with a preview of the first few rows. If you want a formatted starting point, click **Download template** under **Not sure how to format your file?**  
     **[IMAGE 2: img02.png alt='']**
   * **Paste emails:** Type or paste email addresses separated by commas. Each address shows up as its own entry, and you can remove one by clicking the **x** next to it. Pasted emails skip the Map fields step.  

     [IMAGE 3: img03.png alt='']
3. Add your emails, then click **Next**.

---

## Step 2: Map your fields

If you uploaded a CSV, the **Map your fields** step lists each column from your file with a preview of its data.

1. **Choose which columns to import.** Check the box under **Import?** for every column you want to bring in. Unchecked columns are skipped.  

   [IMAGE 4: img04.png alt='']
2. **Set the Field type for each column:**  
   **[IMAGE 5: img05.png alt='']**
   * **Email address:** The column that holds your subscribers' emails. You need one to continue.
   * **Custom field:** A value stored for each subscriber, like first name or join date.
   * **Subscriber tag:** A label you can filter by, like 'Friends and family' or 'Affiliates'.
3. **Pick a custom field for each custom field column.** Use the **Custom field** dropdown to choose an existing field, or click **Create new custom field**.   

   [IMAGE 6: img06.png alt='']

     
   For a new field, enter a **Name**, choose a **Data type**, and click **Save custom field**. You can also click a **Quick field**, like **Full name** or **Company**. The new field is selected for that column automatically.  

   [IMAGE 7: img07.png alt='']
4. **Check the Preview panel** on the right. It shows how one subscriber's data will be imported, including their custom field values.  

   [IMAGE 8: img08.png alt='']
5. **Decide whether to overwrite existing custom field data.** When this is on, values in your file replace the data existing subscribers already have. When it's off, existing values stay, and only empty fields are filled in.   

   [IMAGE 9: img09.png alt='']

   > The **Overwrite existing custom field data** toggle only appears when at least one column is mapped to a custom field, and it's on by default. It controls what happens to custom field data for subscribers who are already on your list:  
   >   
   > **On:** The values in your file replace existing custom field values. A blank cell in your file **deletes** that subscriber's current value.  
   > **Off:** Existing custom field values stay as they are, and blank cells change nothing. Your file only fills in fields that are currently empty.  
   >   
   > New subscribers get every value from your file either way, since there's no existing data to overwrite. Your choice shows on the **Review & confirm** step as either 'existing data overwritten' or 'existing data kept.'

   > Leave the toggle on when you're using an import to update custom field data in bulk. Turn it off if your file has blank or outdated custom field columns, so you don't wipe out data you want to keep.
6. Click **Next** to move on to the next step.

[IMAGE 10: img10.png alt='']

> If your file has a lot of columns, scroll right to see all of them. beehiiv may also prefill mapping choices from your last import, so check each column before you continue.

### Things to consider when mapping subscriber tags

* Subscriber tags can't be overwritten by an import. If an existing subscriber already has tags, those tags stay, and any new tags from your file are added.
* If a subscriber has more than one tag, put them in the tag column with no unescaped commas.

### Things to consider when mapping custom fields

* Some field names are reserved by beehiiv and can't be imported as custom fields. See [Reserved beehiiv fields and merge tag examples](https://beehiivhelp.zendesk.com/hc/en-us/articles/7606088263191) for the full list. To import one of these columns, rename it in your CSV first (for example, change **city** to **imported\_city**).
* Custom fields are case-sensitive. For more, see [Using custom fields with your subscribers](https://beehiivhelp.zendesk.com/hc/en-us/articles/7712894720023).

---

## Step 3: Onboard your subscribers (optional)

This step lets you set options that apply to everyone in the import. You can use any of them, all of them, or none.

### Enroll in an automation

* Check the box next to an automation to enroll this import in it. You can select more than one.
* If this is your first import, you'll see a pre-built **Welcome email automation** marked **Draft**. It's ready for you to review, but it doesn't send until you publish it.
* Click an automation's name to open it in the builder. You can edit the email and other details there, then click **Publish**.
* Click **Create new automation** to build one from scratch without leaving the import.

[IMAGE 11: img11.png alt='']

> Subscribers are only enrolled in automations that are live. If you select a draft, you'll see the message 'This automation is not live. Publish it to enroll these subscribers into the flow.' Automations are available on paid plans, so you'll be prompted to upgrade if you try to publish one on the free plan. For more, read [How to create automation workflows for your subscribers](https://beehiivhelp.zendesk.com/hc/en-us/articles/18743686099991).

### Tag the whole batch

Use the **Subscriber tags** dropdown to search for an existing tag or create a new one. The tag is applied to everyone in this import, which makes these subscribers easy to find or segment later.  

[IMAGE 12: img12.png alt='']

### Subscribe to newsletter lists

> Newsletter lists are available on Pro and Enterprise plans.

Newsletter lists let you run more than one newsletter inside a single publication, like a daily briefing and a weekly deep dive. Subscribers can join or leave each list on its own.

Use **Newsletter lists** to choose one or more lists. Everyone in this import is subscribed to the lists you pick. To add a list that doesn't exist yet, click **Create a newsletter list**.  

[IMAGE 13: img13.png alt='']

> A subscriber who's on several of your lists still counts once toward your plan's subscriber limit. List names and descriptions are shown to subscribers in their preference center, so pick lists whose names match what these readers signed up for.

For setup and management, see [Newsletter lists: Sending multiple newsletters from one publication](https://beehiivhelp.zendesk.com/hc/en-us/articles/41827440725783).

Click **Next** when you're done.

---

## Step 4: Review and confirm your import

The **Review & confirm** step shows:

* **Automation warnings** for any selected automation that isn't live yet. Click **Publish automation** to publish it from here.
* **Your subscriber count:** How many subscribers are ready to import, whether you're within your plan limit, and how much room you'll have left after the import.
* **Your selections:** **Field mapping**, **Automation**, **Subscriber tag**, and **Newsletter list**. Click the edit icon on any row to go back and change it.

[IMAGE 14: img14.png alt='']

Click **Start import**.

A confirmation window lists the statements you agree to by importing:

* Everyone you're importing knowingly consented and opted in to your newsletter.
* Making a false claim about this violates beehiiv's **ToS** and **Privacy Policy** and can lead to immediate termination of service.

Click **I agree** to start the import, or **Cancel** to go back to **Review & confirm**.

**Current limitation:** Partial imports aren't supported, so beehiiv won't import part of a list to fill your remaining space. If you don't want to upgrade, go to **Settings >** [**Subscribers import**](https://app.beehiiv.com/settings/publication/subscribers_import) and scroll down to **Historical imports**, then delete the on hold import by clicking on the **trashcan** icon. Then trim your CSV to the subscribers you want to keep, and import the smaller file.  
  

[IMAGE 15: img15.png alt='']

> The subscriber count on **Review & confirm** shows how much room your plan has left. Use it to decide how many subscribers to keep in your trimmed list. To avoid holds later, you can also turn on **Auto-upgrade my plan tier when I reach my subscriber limit** under **Settings >** [**Billing & Plan**](https://app.staginghiiv.com/settings/workspace/billing_and_plan).

---

## How to check your import status

Go to **Settings >** [**Subscribers import**](https://app.beehiiv.com/settings/publication/subscribers_import) and scroll down to **Historical imports**. Each import shows:

* **Date imported** and **File name**
* **Import status:** **Queued**, **Processing**, **Completed**, **Failed**, or **On hold**
* **Uploaded:** The total number of subscribers in your file or pasted list
* **Accepted:** Subscribers who were added or updated
* **Rejected:** Emails that were filtered out

While an import is processing, the **Accepted** and **Rejected** counts keep updating until it finishes. Large imports can take a while.

[IMAGE 16: img16.png alt='']

### If your import is on hold

An import shows **On hold** when it would go over your plan's subscriber limit and you chose to import without upgrading. Subscribers from that import aren't added to your list until you upgrade your plan. For upgrade steps, see [How to change your beehiiv plan type and plan tier](https://beehiivhelp.zendesk.com/hc/en-us/articles/13092031997847).

Once an import is completed, your new subscribers appear on the **Subscribers** page. To see a subscriber's imported custom fields, open their profile.

> If fewer subscribers were accepted than you expected, see [Common concerns with importing a CSV file into beehiiv](https://beehiivhelp.zendesk.com/hc/en-us/articles/12234932545047).

---

## Frequently asked questions about importing free subscribers

Why were only some of the emails in my CSV imported?

beehiiv automatically filters out duplicate, invalid, and inactive emails to keep your list clean. These show under **Rejected** in **Historical imports**. For the full list of reasons, and how to find which contacts weren't imported, see [Common concerns with importing a CSV file into beehiiv](https://beehiivhelp.zendesk.com/hc/en-us/articles/12234932545047).

Why was my CSV rejected?

The most common causes are a missing or unsupported email header, blank cells in the email column, or a file that wasn't saved in CSV format. Your email column header must be **email**, **email address**, or **emailaddress**. For more, see the CSV best practices section of [Common concerns with importing a CSV file into beehiiv](https://beehiivhelp.zendesk.com/hc/en-us/articles/12234932545047).

Where can I check the status of my import?

Go to **Settings >** [**Subscribers import**](https://app.beehiiv.com/settings/publication/subscribers_import) and scroll to **Historical imports**. Each import shows its status and how many subscribers were uploaded, accepted, and rejected.

Why is my import on hold?

An import is placed on hold when it would take you over your plan's subscriber limit and you chose to import without upgrading. The whole import stays on hold until you upgrade your plan, including subscribers who would fit within your current limit. For upgrade steps, see [How to change your beehiiv plan type and plan tier](https://beehiivhelp.zendesk.com/hc/en-us/articles/13092031997847).

Can I import only part of my list if it's over my plan limit?

Not at this time. beehiiv doesn't import part of a list to fill your remaining space. Instead, delete the on hold import, trim your CSV to the subscribers you want to keep, and import the smaller file. The **Review & confirm** step shows how much room your plan has left, so you can size your trimmed list.

Why do I have to agree to statements before importing?

Before an import starts, you confirm that everyone on your list knowingly consented and opted in to your newsletter. Importing contacts who didn't opt in violates beehiiv's ToS and Privacy Policy and can lead to termination of service. Only import subscribers who agreed to hear from you.

My custom fields didn't import. What should I do?

First, check that the column was checked under **Import?** and mapped to a custom field in the **Map fields** step. Then check whether the column name is a reserved field, and rename it in your CSV if it is (for example, change **city** to **imported\_city**). See [Reserved beehiiv fields and merge tag examples](https://beehiivhelp.zendesk.com/hc/en-us/articles/7606088263191) for the full list.

Can I use an import to update custom fields for existing subscribers?

Yes. Import a CSV with the updated values and leave **Overwrite existing custom field data** on. Your file's values replace what existing subscribers have now.

Why did an import erase some of my subscribers' custom field data?

When **Overwrite existing custom field data** is on, a blank cell in your file deletes that subscriber's existing value. To keep existing data and only fill in empty fields, turn the toggle off before you continue from **Map fields**.

Why weren't my imported subscribers added to my automation?

Subscribers are only enrolled in automations that are live. If a selected automation was still a draft, **Review & confirm** shows a warning with a **Publish automation** link. Publish the automation before you click **Start import**.

Can I add imported subscribers to a newsletter list?

Yes, if your plan includes newsletter lists (Pro and Enterprise). In the **Onboard subscribers** step, choose one or more lists under **Newsletter lists**. For more, see [Newsletter lists: Sending multiple newsletters from one publication](https://beehiivhelp.zendesk.com/hc/en-us/articles/41827440725783).