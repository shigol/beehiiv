# How to personalize a post using merge tags
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/25846316892055-How-to-personalize-a-post-using-merge-tags
Category: Newsletter > Section: Adding Content to Posts
Updated: 2026-09-22T23:09:10Z  Images: 1

> This article covers the Visual Editor, beehiiv's post editing experience. Starting August 3, 2026, all newly created beehiiv workspaces launch directly into the Visual Editor by default. Workspace admins can also switch an existing workspace over to the new experience. Still using the legacy post editor? See [Using the legacy post editor](https://beehiivhelp.zendesk.com/hc/en-us/articles/42447301793815) for the Write and Style tab navigation instead.

A newsletter that greets everyone the same way is a missed opportunity. Merge tags let you swap in subscriber or publication data, like a name, a referral link, or today's date, so each reader sees content that feels written just for them. They work with both [custom fields you create](https://beehiivhelp.zendesk.com/hc/en-us/articles/7712894720023) and [beehiiv's reserved fields](https://beehiivhelp.zendesk.com/hc/en-us/articles/7606088263191), and once you've set one up, personalizing the rest of your content is just a matter of dropping it in.

---

## How merge tags work in beehiiv

When an email is sent, beehiiv replaces each merge tag with the appropriate value pulled from either your custom fields or our reserved fields for the subscriber and publication. If no value exists for a subscriber, you can optionally include a fallback value so the content still reads naturally (more on this below).

**Merge tags are case-sensitive.** For example, {{First Name}} and {{first name}} are treated as different fields, so be sure to match field names exactly.

You can use merge tags in:

* Email body text
* Headings
* Buttons
* Automation emails
* Welcome emails

---

## How to add merge tags to an email

While drafting a post in the editor, you can insert merge tags in two ways:

* Type {{ in the content area to open a dropdown of available merge tags.
* Or type / to access the slash menu and select **Merge tags** under **Data**.

[IMAGE 1: img01.png alt='']

The list of available merge tags will vary by publication:

* [**Reserved fields**](https://www.beehiiv.com/support/article/7606088263191) are always available.
* [**Custom fields**](https://www.beehiiv.com/support/article/7712894720023-using-custom-fields-with-your-subscribers) appear only if they’ve been created in your account.

---

## Using fallback values with merge tags

Fallback values ensure your content never appears blank if a subscriber is missing data. They are used in merge tags like this:

{{custom field name | fallback value}}

For example, if you want to greet your readers by their first name, you could use:

Welcome, {{first name | Reader}}!

* If the subscriber has a first name saved in their [subscriber profile](https://support.beehiiv.com/hc/en-us/articles/25257855415191-Overview-of-the-subscriber-dashboard) (i.e. Claudia), it will display as such in the email.   
  Appears as: **Welcome, Claudia!**
* If the subscriber does not have a first name in their profile, the fallback value ‘Reader’ will show, ensuring that your message remains relevant and meaningful.   
  Appears as: **Welcome, Reader!**
* If you don’t include a fallback, the value will render as empty and your copy may look off.  
  Appears as: **Welcome,!**

> On the web version of your posts, visitors who aren’t logged in will only
> see the fallback value, so it’s best practice to always include one.

---

## Common merge tag examples

### First name

One of the most common [custom fields to create](https://www.beehiiv.com/support/article/7712894720023-using-custom-fields-with-your-subscribers) is first name, which you can use as a merge tag at the start of an email to create a friendly, personal greeting.

**Post copy:**  
Welcome back, {{first name | friend}}!

**Renders as:**

* With name: **Welcome back, Claudia!**
* Without name: **Welcome back, friend!**

---

### Subscriber count

Display your current audience size using a [reserved field for subscribers](https://www.beehiiv.com/support/article/7606088263191).

**Post copy:**  
Thanks for joining, you’re our {{active\_subscriber\_count}} subscriber!

**Renders as:**  
Thanks for joining, you’re our 2,202 subscriber!

---

### Referral Program links

Insert each subscriber’s unique referral URL using a [reserved field for referrals](https://www.beehiiv.com/support/article/7606088263191).

**Post copy:**  
Share your link: {{rp\_refer\_url}}

**Renders as:**  
Share your link: https://beehiiv.com/subscribe?ref=8KJcP

> The URL shown is an example, live URLs will be unique to each subscriber.
> To learn how to get more value from
> your referrals, check out our
> [guide on enhancing your Referral Program](https://www.beehiiv.com/support/article/6915674583703-How-do-I-include-referral-links-outside-of-the-referral-section#h_01J6N7FQX7J6AAVFB1NYEB5GHX-merge-tags-used-for-referral-widget-personalization).

---

### Merge tags in buttons

Merge tags work inside button text as well as body copy.

**Button copy:**  
Click here, {{first name | Reader}}

**Renders as:**

* With a name:**Click here, Claudia**
* Without a name: **Click here, Reader**

---

### Merge tags in subject lines

Merge tags also work inside subject lines.

**Button label:**  
{{first name | Hi friend}}, here’s special offer just for you

**Renders as:**

* With a name: **James, here’s a special offer just for you**
* Without a name using a fallback: **Hi friend, here’s a special offer just for you**

> Name-related merge tags only render in context. Be sure to use the post preview
> and simulate a subscriber to see how they’ll appear for real recipients.

---

### Date merge tags

[Use a reserved field for dates](https://www.beehiiv.com/support/article/7606088263191) to automatically display the current date in your preferred format.

**Post copy:**  
Flash Sale — today only, {{current\_date\_full\_md}}

**Renders as:**  
Flash Sale — today only, Nov 21

---

### Publication name

Pull in your publication’s name dynamically using a [reserved field](https://www.beehiiv.com/support/article/7606088263191).

**Post copy:**  
Welcome to {{publication\_name}}

**Renders as:**  
Welcome to Creator’s Toolbox

---

## Key things to remember when using merge tags

To get the best results when personalizing your content, keep the following guidelines in mind:

* **Merge tags are case-sensitive.** For example, {{First Name}} and {{first name}} are treated as different fields
* **Fallback values prevent awkward blanks.** Include a fallback whenever possible to ensure your copy still reads naturally.
* **Custom fields must exist before they can be used.** [Create and populate custom fields](https://www.beehiiv.com/support/article/7712894720023-using-custom-fields-with-your-subscribers) before inserting them as merge tags.
* **Reserved fields can also be used.** In addition to custom fields, you can use beehiiv’s subscriber-level and publication-level [reserved fields](https://www.beehiiv.com/support/article/7606088263191) as merge tags.
* **Web visitors and logged-out users see fallback values.** Subscriber-specific data isn’t available unless a user is logged in.
* **Use previews to test merge tags.** You’ll need to simulate a subscriber in post previews to see how merge tags render in real scenarios.
* **Merge tags work across beehiiv.** They’re supported in posts, automations, and welcome emails.

---