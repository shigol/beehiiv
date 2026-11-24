# Using the Link clicked trigger in automations
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/42474558039063-Using-the-Link-clicked-trigger-in-automations
Category: Automations > Section: Actions & Triggers
Updated: 2026-10-01T14:02:48Z  Images: 5

> paid plans

The Link clicked trigger enrolls subscribers in an automation when they click a link in a post or automation email. Use it to follow up on specific interest signals, such as sending a course sequence to anyone who clicks a resource link, or tagging subscribers who click through to your pricing page.

> This specific trigger is available on Pro and Enterprise beehiiv plans. Automations in general are available on all paid beehiiv plans.

---

## Quick tips to get you started

* If you're new to automations, start with [How to create automation workflows for your subscribers](https://beehiivhelp.zendesk.com/hc/en-us/articles/18743686099991) to learn the basics.
* For an overview of all available triggers and actions, see [Automations overview: Triggers, actions, and builder features](https://beehiivhelp.zendesk.com/hc/en-us/articles/13080928484887).
* For most setups, choose the **Exact page** matching option and enter the clean URL of the page as you wrote it in your post.
* If you need to track a specific parameter, you can use **Begins with** and enter the URL + any parameters you’d like to track in order.
* If you’d like to trigger an automation when any link in an email is clicked, select **Begins with** and enter ‘http’ (because every link will start with this).
* The link clicked trigger does not run immediately. Instead, it runs every 5 minutes to trigger the automation for new clicks.
* The link clicked trigger only supports one-time enrollment. Once a subscriber has been enrolled, they will not re-enroll if they click the link again.

---

## How to set up the Link clicked trigger

1. From the left panel dashboard, go to **Audience > Automations**, then create a new automation or open a draft.
2. On the workflow canvas, select the **Link clicked** trigger.   

   [IMAGE 1: img01.png alt='']
3. The **Properties panel** will open on the right. Choose a **Click source** to define which emails the trigger listens to.  

   [IMAGE 2: img02.png alt='']
4. Use the dropdown to choose how the URL should be matched. Choose between **Exact page** or **Begins with**.   

   [IMAGE 3: img03.png alt='']
5. Enter the **Link URL** that activates the trigger.   

   [IMAGE 4: img04.png alt='']
6. Optionally, you can click **+ Add condition** to add additional conditions for the trigger.   
     

   [IMAGE 5: img05.png alt='']
7. When you’re done setting up your trigger, continue [building your automated workflow](https://beehiivhelp.zendesk.com/hc/en-us/articles/18743686099991).

Like all triggers, the Link clicked trigger is set at the start of the workflow and cannot be added later in the flow. You can combine it with up to two other triggers, and multiple triggers act as an OR condition, meaning a subscriber only needs to meet one of them to enter the workflow.

---

## Choosing a click source

The click source defines which emails the trigger listens to:

* **Any email**: any email sent from your publication.
* **Any post**: any post email.
* **Specific post(s)**: only the posts you select.
* **Specific automation email(s)**: only the automation emails you select. This is useful for chaining workflows, for example enrolling subscribers into a new automation when they click a link in a welcome sequence email.
* **Welcome email**: your publication's welcome email.
* **Opt-in email**: your publication's opt-in confirmation email.

> When using **Specific post(s)**, make sure the URL you enter is a link that actually appears in the selected post. If the URL comes from a different post, the trigger saves but will not fire.

---

## Choosing how the URL is matched

The URL matching dropdown offers two options:

### Exact page

Matches the page the link points to and excludes additional parameters such as UTM or tracking parameters.

Enter the clean URL of the page as you wrote it in your post, for example *https://mysite.com/pricing*. The trigger fires whether or not tracking parameters are present on the delivered link.

**When to use it**: This is the right choice for most cases, since it fires reliably on any click to that page.

### Begins with

Matches any clicked link that starts with the URL you enter, including anything in the query string such as UTM parameters.

**When to use it**: Use this for prefix matching, for example entering https://mysite.com/products/ to fire on a click to any product page.

---

## How tracking parameters affect matching

beehiiv adds tracking parameters to the links in your delivered emails, which means the URL a subscriber actually clicks can differ from the URL you typed in the editor.

* In **Exact page** mode, this doesn't matter: added parameters are excluded from matching.
* In **Begins with** mode, enter the URL as you authored it. Avoid pasting a link copied from a delivered email, because copied tracking parameters can prevent the trigger from matching.

> Neither mode can distinguish between two links that go to the same page but carry different query parameter values.

---

## Frequently asked questions about linked click trigger in automations

Does the trigger fire for existing subscribers?

The trigger fires for subscribers who click a matching link, regardless of when they subscribed.

Can I match links using Contains or Ends with?

No. The trigger supports **Exact page** and **Begins with** matching only.