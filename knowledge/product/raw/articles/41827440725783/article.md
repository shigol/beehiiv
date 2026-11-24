# Newsletter lists: Sending multiple newsletters from one publication
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/41827440725783-Newsletter-lists-Sending-multiple-newsletters-from-one-publication
Category: Getting Started > Section: Setting Up Your Publication
Updated: 2026-10-01T14:02:19Z  Images: 8

> paid plans

Newsletter Lists let you run multiple distinct newsletters, like a daily briefing, a weekly deep dive, and a product update, inside a single beehiiv publication.

Instead of spinning up a separate publication for each newsletter, or stretching custom fields and segments to act as makeshift lists, you can create real lists that subscribers can join and leave individually, and send each post to just the subscribers on the list it belongs to.

[IMAGE 1: img01.png alt='']

---

## Quick tips to get you started

* **A newsletter list lives inside one publication**: All of your lists share the same subscriber base, sender reputation, and billing. A subscriber on three of your lists still counts as one subscriber on your plan.
* **Lists are subscriber-facing**: The name and description you give a list are shown to readers in the preference center, so write them with your audience in mind.
* **One post goes to one list**: Each post is either sent to everyone (Global) or scoped to a single newsletter list. You can still narrow further with segments inside that list.

---

## Newsletter lists vs. multiple publications

If you publish more than one newsletter, you generally have two options in beehiiv.

### Use newsletter lists when

* Your newsletters belong to the same brand and audience (for example, a news outlet with several topic newsletters).
* You want one combined subscriber list, one set of analytics, and a single bill, but don't need separate websites and teams.
* You want readers to opt in and out of individual newsletters without leaving your publication entirely.

### Use separate publications when

* Your newsletters are truly distinct brands with separate audiences, websites, and teams.
* You need fully separate sending domains and settings for each newsletter.
* You want to have a [community for each newsletter](https://beehiivhelp.zendesk.com/hc/en-us/articles/42005346689175) (as you are limited to one community per publication).

> Lists mean that when a reader uses one-click Unsubscribe on a list-specific send, they're removed only from that newsletter, not from your entire publication, unless it was their last remaining list.

---

## How to create a newsletter list

From the left panel dashboard, go to **Subscribers >** [**Newsletter lists**](https://app.beehiiv.com/newsletter_lists), then click on **+ New newsletter list**. A guided setup walks you through naming the list, choosing who's on it, and connecting the places people sign up.

### Step 1: Add your newsletter list details

[IMAGE 2: img02.png alt='']

1. Add your **Logo** (optional). This replaces your publication logo for this list in particular. You can upload a new graphic, or use one from your [media library](https://www.beehiiv.com/support/article/38353759606295-using-the-media-library-for-your-website-and-posts).
2. Enter a **Name** for the newsletter list. Subscribers will see this name in the recommendation network, and eventually in their preference center.
3. Add a **Description** with details about your list and what your subscribers can expect.
4. Decide whether to turn on **Auto-subscribe new signups to this newsletter**. When on, anyone who subscribes to your full publication is automatically added to this list.
5. Click on **Next** to move to the next step.

> Auto-subscribe applies to people who sign up for the whole publication. It does not force the list onto someone who is signing up for a different, specific newsletter.

### Step 2: Choose your subscribers

[IMAGE 3: img03.png alt='']

Decide who should be on the list to start. You can always add more people later.

* **All subscribers**: add everyone currently in your publication. This is a good choice for a flagship or ‘master’ newsletter.
* **Some subscribers**: migrate subscribers who have a specific [custom field](https://beehiivhelp.zendesk.com/hc/en-us/articles/7712894720023) or [subscriber tag](https://beehiivhelp.zendesk.com/hc/en-us/articles/22044432486295), or upload a CSV of the people you want to add for a manual option.
* **None, I’ll add subscribers manually**: create the list empty and add people later.

Once you’ve decided, click on **Next** to continue.

> f you've been using a custom field or tag as a stand-in for a newsletter list, for example a True/False custom field you've been using in a preference or segment to sort subscribers, choosing it here is the cleanest way to move those readers onto a real list.

### Step 3: Import existing subscribers (‘Some subscribers’ option only)

If you chose **Some subscribers** in the last step, you’ll be asked to decide which custom field or subscriber tag you wish to import the subscribers from.   
  

[IMAGE 4: img04.png alt='']

1. Select between **Custom field**, **Subscriber tag**, or **Upload manually**.
2. If you selected **Custom field** or **Subscriber tag**, choose the corresponding field or tag name.

   > For Custom fields, you can only choose fields with a true/false data type. Only subscribers where the field value is true will be added to the list.
3. (Optional) **Sync subscriptions with this custom field/subscriber tag during transition**: Toggling this on will sync the subscriptions to any changes to the custom field or subscriber tag. This helps prevent subscriber gaps when migrating to the newsletter list, and is a temporary option.    
     
   Once toggled on, decide how long you’re going to sync subscriptions. Use the **dropdown menu** to select how long you’ll sync your custom field or subscriber tag.   
     

   [IMAGE 5: img05.png alt='']

### Step 4: Review connected entry points and finish import

If you migrated subscribers from an existing custom field or tag, beehiiv finds the places that still reference that source and offers to point them at your new list instead, so new signups land on the list automatically.

[IMAGE 6: img06.png alt='']

beehiiv can update these for you automatically. You’ll be asked to review the following that are connected to your account:

* Subscribe forms.
* Automations.
* Subscriber preferences.
* Segments.

You'll need to update these yourself:

* Any external integrations, for example API calls, Zapier, or a CMS plugin, that add subscribers using the old custom field or tag.  
    
  You will be asked to check a box to confirm that you understand external integrations must be updated manually.

[IMAGE 7: img07.png alt='']

When you’re done, click on **Finish import** to complete your setup.

---

## Tips for a smooth migration

If you're moving readers onto lists from an existing setup, like a custom field, a tag, or several separate publications, these practices help you switch over without surprises.

* **Start with a baseline list**: Create a catch-all list (for example, ‘Announcements’ or your main newsletter) and turn on auto-subscribe. That way every new and existing subscriber lands on at least one list, and you have a channel for cross-newsletter announcements that still uses list-level unsubscribes.
* **Move your entry points and your sends together**: When you migrate off a custom field or tag, switch your subscribe forms, automations, preferences, and the audience on your posts at the same time. Migrating your signup points but continuing to send from the old custom field creates a confusing gap for readers.
* **Update anything outside beehiiv before the transition window ends**: During a migration, beehiiv can keep your old custom field or tag and the new list in sync for a limited time, so subscribes and unsubscribes keep flowing while you switch over. You can configure how long that sync window is, between 7 and 90 days, to fit the size of your migration.   
    
  Before the window closes, update any external systems that still write to the old field, such as API calls, Zapier workflows, and CMS or WordPress plugins, so they add people to the newsletter list instead.
* **Make sure no one falls through the cracks**: A subscriber added through the API without a list specified, when you have no auto-subscribe list set up, will only receive publication-wide sends, not list-specific ones. Keeping a default auto-subscribe list (see the first tip) prevents this.

---

## Sending a post to a newsletter list

Once you have a list, you choose its audience while building a post.

1. Create or open a post and go to the **Audience** page of the post flow.
2. Use the **dropdown** under Email audience to select the list you’d like to send to.   
     

   [IMAGE 8: img08.png alt='']
3. When you select a list, the recipient count and any segment filters automatically scope to that list's subscribers rather than your entire publication.
4. Finish building and send or schedule your post as usual.

> A post can belong to only one newsletter list. The footer preferences link and the one-click Unsubscribe in that email are automatically set to the list, so readers manage the right newsletter.

On your Posts page, each post shows a badge for its newsletter list, and you can filter the list of posts by newsletter to find everything in a given track.

---

## How subscribers manage their newsletters

Newsletter lists give readers real control over what they receive, which protects your deliverability by keeping people subscribed to what they actually want.

### One-click unsubscribe

* When a reader uses one-click Unsubscribe on a list-specific post, they're removed from that newsletter list only.
* When a reader unsubscribes from their last remaining list, it's treated the same as unsubscribing from the entire publication.

> In the subscriber preference center, the full opt-out is labeled **Unsubscribe from all communications** to make it clear it's separate from leaving a single newsletter.

---

## Using newsletter lists across beehiiv

Newsletter lists plug into the rest of your beehiiv toolkit.

### Subscribe forms

On a subscribe form, you can tie the form to one or more newsletter lists so new signups join the right list automatically. When a form offers more than one list, readers see checkboxes to pick which newsletters they want. When only one list is linked, the choice is made for them, and no extra selection appears.

### Automations

When building automations, newsletter lists are available as:

* **Triggers**: start a workflow when someone is subscribed to or unsubscribed from a newsletter.
* **Conditions**: branch based on whether a subscriber is on a particular list.
* **Actions**: subscribe or unsubscribe the subscriber from a list.

### Segments

Within segments, you can use a subscribed-to-newsletter attribute condition to build audiences based on list membership. You can also bulk-add the members of a segment to a newsletter list.

### Templates

You can assign a newsletter list to a post template, so any post you create from that template is automatically scoped to that list. This is a helpful guardrail when different editors or teams each work from their own template; they start on the right audience without having to set it every time.

### Subscriber profiles

Open any subscriber from your Subscribers page to see the newsletter lists they're on, along with a history of when they joined and left each one. From here you can manually subscribe or unsubscribe them from individual lists. A subscriber's tier (free or paid) and overall status stay at the publication level and don't change based on which lists they're on. You can also filter your subscriber list by newsletter to see who's on each one.

### Recommendations

When you offer a recommendation through the beehiiv Recommendations network, you can choose a newsletter list to add referred readers to, so people arrive on the right newsletter from the start.

### API

Newsletter lists are available through the beehiiv API, so you can create and manage lists, add or remove subscribers, and assign posts to a list from your own tools. See the [beehiiv developer documentation](https://developers.beehiiv.com) for details.

---

## Managing your newsletter lists

Go to **Subscribers >** [**Newsletter lists**](https://app.beehiiv.com/newsletter_lists) at any time to see all of your lists with their subscriber and post counts. Open a list to manage it across tabs for Subscribers, Posts, Automations, Segments, Email preferences, and Subscribe forms. To change a list's details, open it and choose **Edit newsletter list**. You can also archive a list you're no longer using.

> Creating, editing, and archiving newsletter lists requires admin-level workspace access. Members can read but not manage lists. See [Workspace user roles and permissions overview](https://beehiivhelp.zendesk.com/hc/en-us/articles/27753463738263) for more on roles.

---

## Measuring your newsletter lists

You can break your reporting down by newsletter list to see how each one performs.

* **Filter your reports by list**: In your Posts report and [Managing your subscribers on beehiiv](https://beehiivhelp.zendesk.com/hc/en-us/articles/12428610562327) report, filter by newsletter list to see post performance and subscriber growth for one newsletter list instead of your whole publication.
* **Export list membership**: Subscriber exports include each subscriber's newsletter list memberships, and you can export the full membership of any single list from its detail page.
* **Target by list in segments and automations**: Use a subscribed-to-newsletter condition to build audiences or branch workflows on list membership (see Automations and Segments above).
* **Filter by list-level engagement**: In segments and automations, filter on how subscribers engage with a specific newsletter list, for example their last open or click on that list, so you can build per-newsletter re-engagement audiences and flows (like "hasn't opened the Daily Briefing in 90 days"). This is distinct from list membership: it's about how someone interacts with a given newsletter's emails, not just whether they're subscribed.

> Newsletter list IDs flow through event exports and email event data, so you can join list-level activity into your own reporting. See the [beehiiv developer documentation](https://developers.beehiiv.com) for details.

---

## Frequently asked questions about newsletter lists

What's the difference between a publication and a newsletter list?

Your publication is your overall brand on beehiiv. It has its own website, workspace, and subscriber base. A newsletter list is a specific newsletter that lives inside that publication.

For example, a news outlet might be a single publication, with separate newsletter lists for its morning briefing, its weekend long read, and its breaking-news alerts. Readers belong to the publication, and they can be on any combination of its newsletter lists.

What's the difference between a newsletter list and a segment?

A segment is a saved filter for targeting or excluding groups of subscribers when you send a post, but it has no subscription of its own. Subscribers can't opt in or out of a segment, and a one-click unsubscribe from a segment-based send removes them from your whole publication.

A newsletter list does everything a segment does for targeting, and adds a real subscription that readers control: they can join or leave an individual list without leaving your publication, each list has its own name, description, and logo for the preference center, and each list gets its own subscriber and post views so it's easier to manage.

In short, use a segment to slice your audience for a single send, and a newsletter list when you want an ongoing newsletter people can subscribe to and unsubscribe from on its own.

Can a subscriber be on more than one newsletter list?

Yes. A subscriber can be on as many of your newsletter lists as they like, and they still count once toward your plan.

Can I send one post to multiple newsletter lists?

Not directly. Each post goes either to everyone (Global) or to a single newsletter list. If you want one send to reach readers across several lists, send to everyone (Global) and use a segment to narrow the audience.

Keep in mind that a segment-based send is treated as a publication-level send, so its unsubscribe link removes readers from the whole publication rather than from a single list.

If someone unsubscribes from one newsletter list, do they leave all of them?

It depends on how they do it. If a reader turns a list off in the preference center, they're removed from that newsletter's emails only. They stay on your publication and any other lists, and they keep access to any web or gated posts. That holds true even if they switch off every list: they simply stop receiving emails while remaining a subscriber.

If instead a reader uses one-click unsubscribe on a list-specific post, they're removed from that list, and if it was their last remaining list, that's treated the same as unsubscribing from the entire publication. For readers who want to leave everything in one step, the preference center has a separate **Unsubscribe from all communications** option.

Can subscribers choose which newsletters to join when they sign up?

Yes, when you set it up that way. If you link a subscribe form to more than one newsletter list, readers see checkboxes and pick the newsletters they want. If a form is linked to just one list, signups join that list automatically with no extra step. Either way, readers can always adjust their newsletters later in the preference center.

Can I set a default newsletter list on a template?

Yes. You can assign a newsletter list to a post template so that any post created from that template is automatically scoped to that list. This is a useful guardrail when multiple editors or teams each publish to a different newsletter. They start from the right audience without having to remember to set it each time.

Will I be billed multiple times for a subscriber on several lists?

No. Because every list lives inside one publication, a subscriber is counted once toward your plan no matter how many of your newsletter lists they're on. Avoiding duplicate billing for the same reader is one of the main advantages of lists over running separate publications.

Do I have to move off custom fields and subscriber tags right away? What about segments?

Newsletter lists are designed as a structured replacement for 'pseudo lists' built from custom fields and subscriber tags within segments. They're completely optional to migrate to, and you can move over gradually while keeping both approaches working during the transition.

Segments continue working alongside newsletter lists, both as a targeting option to scope your recipients within a list (for example, a 'Most engaged subscribers' segment within a newsletter list) or as a way to filter a segment using conditions related to newsletter list subscription status.

Does assigning an existing post to a list resend it?

No. Adding an existing post to a newsletter list is for organization only. It groups the post under that list and doesn't resend the email to anyone.

Is it okay to send to a segment that spans more than one newsletter list?

Yes. A send like that is treated as a publication-level send, covered by each reader's general subscription to your publication, similar to a publication-wide announcement.

As a best practice, scope a post to a specific list whenever the content belongs to that newsletter, and save Global or segment-based sends for things relevant across your whole audience. Just remember the unsubscribe link on those sends is publication-level.

What happens to a subscriber's lists if they pause, downgrade, or cancel a paid subscription?

It depends on the action. If a paid subscriber pauses their subscription, their newsletter list memberships pause along with it. If they downgrade to free, their list memberships stay exactly as they were. If they fully unsubscribe, they're removed from all of your newsletter lists.

Which plans include newsletter lists?

Newsletter lists are rolling out to Pro and Enterprise plans and are currently available to select publishers. If you don't see them in your account yet and you'd like access, reach out to your account team or beehiiv support.