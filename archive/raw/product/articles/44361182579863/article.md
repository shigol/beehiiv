# How to use unified sending settings
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/44361182579863-How-to-use-unified-sending-settings
Category: Getting Started > Section: Setting Up Your Publication
Updated: 2026-10-19T17:08:33Z  Images: 6

Unified sending settings let you control how your emails are sent from one place. You set your defaults once for your publication, then change them for a newsletter list, a template, or a single post when you need to.

---

## What you can set

You can control the following sending details for your publication, and change any of them for a newsletter list, template, or post. Which settings you see depends on your account setup. For example, the from address only appears if you have multiple sending domains.

* **Sender name**: The name recipients see in their inbox.
* **Reply-to address**: Where replies to your emails go.
* **From address**: The address your emails are sent from. This applies if you have multiple sending domains.
* **Custom email headers**: Extra header values attached to your outgoing emails.
* **UTM settings**: Whether beehiiv automatically tags your links with UTM parameters, and the values it uses.

---

## Understanding inherited and overridden unified sending settings

Your sending settings work in layers. You set your defaults for your publication, and a newsletter list, template, or post can either use those defaults or have its own.

Next to each setting, you’ll see one of two badges:

* **Inherited** means the setting is using the value from the level above it. You haven’t changed it here.
* **Overridden** means you’ve set a different value at this level, so it no longer follows the level above.

Every setting starts as **Inherited**, so you only need to change what’s different.

**Example**:

Say your publication’s sender name is 'Knowledge Base News from [author’s first name].' You also have a newsletter list called Weekly Roundup, and you want those emails to come from 'Weekly Roundup' instead.

1. Open the settings for your Weekly Roundup list.
2. Change the sender name. The badge switches from **Inherited** to **Overridden**.
3. Posts sent to Weekly Roundup now use that sender name.
4. Posts sent to your other lists still use your publication’s sender name.

Every other setting on the Weekly Roundup list, such as the reply-to address, still shows **Inherited**, so it keeps following your publication.

### What happens when you make changes

|  |  |
| --- | --- |
| **If you...** | **Then...** |
| Change a setting for your publication | Everything showing **Inherited** updates automatically. Anything showing **Overridden** stays the same. |
| Change a setting on a newsletter list, template, or post | Only that list, template, or post changes. |
| Reset an overridden setting | It goes back to **Inherited** and follows the level above again. |

---

## Set your publication defaults

Your publication settings are the starting point for every email you send. Anything you set here applies to all of your newsletter lists, templates, and posts unless you change it at one of those levels. Start here, then only make changes elsewhere when something needs to be different.

1. From the left panel, select **Setting >** [**Emails**](https://app.beehiiv.com/settings/publication/emails).
2. In the **Email sending details** section, update your settings.  

   [IMAGE 1: img01.png alt='']

### Sender name

1. Enter your **Brand name**. This is usually your newsletter’s name, but it can be whatever you’d like recipients to see. The options you have for sender names are built from this.  

   [IMAGE 2: img02.png alt='']
2. Under **Sender name**, choose what to show: your brand name, the author’s first name, or the author’s full name.  

   [IMAGE 3: img03.png alt='']
3. (Optional) Select **Lengthen** to combine two parts, such as 'Knowledge Base News from Author’s first name.' Choose a connector between them: **from**, **with**, **by**, **at**, a comma, a colon, or a space. Select **Shorten** to go back to one part.  

   [IMAGE 4: img04.png alt='']

     
     
   The **Preview** box shows how the name will appear in the inbox.

### Reply-to address

Choose the address where you want to receive replies from the **Reply-to address** dropdown. To use a new address, select **Add new**, enter the email address, and select **Confirm**. You’ll need to verify the address before you can choose it.

### Custom email headers

Open the **Custom email headers** section to add extra header values to your outgoing emails. The values can be whatever you need.

1. Click on **+ Add header****[IMAGE 5: img05.png alt='']**
2. In the text fields, enter a **Name** for your header, and the **Value** you’d like to display. Your changes will save automatically.  

   [IMAGE 6: img06.png alt='']

---

## Change settings for a newsletter list, template, or post

Use the same settings at a lower level when only part of your sending should be different.

* **Newsletter list:** Open your newsletter list details. Any post sent to that list uses the list’s settings.
* **Template:** Open the template in the template editor and go to the **Email** section. Any post created from that template starts with the template’s settings.
* **Post:** Open the post and go to the **Email** step. Changes here apply to that post only.

On a single post, you can also add custom headers that only apply to that post, or remove headers the post would otherwise inherit.

To undo a change, select the reset icon next to the setting. The setting goes back to **Inherited**.

---