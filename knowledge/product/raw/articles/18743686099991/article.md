# How to create automation workflows for your subscribers
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/18743686099991-How-to-create-automation-workflows-for-your-subscribers
Category: Automations > Section: Getting Started with Automations
Updated: 2026-10-02T20:34:50Z  Images: 15

> paid plans

Automation workflows — also called *automated journeys* — let you create sequences that are triggered by specific subscriber actions. Each workflow begins with a trigger, then continues with [actions, delays, and branches](https://www.beehiiv.com/support/article/13080928484887) as needed, giving you flexible ways to tailor experiences for your subscribers.

Your account includes a library of [**Quick start templates**](#h_01KCPBBC7F9N54EMKFXZ1DYDVD) for common automation use cases. You can use these templates as-is, customize them, or build workflows entirely from scratch. To get started, you can watch the video tutorial for a walkthrough of the automation builder, or follow the written steps below.

This guide covers how to create and configure automations, work with triggers and actions, use the workflow builder tools, and publish and manage your automations. For a full reference of every available trigger and action, see [Automations overview: Triggers, actions, and builder features](https://www.beehiiv.com/support/article/13080928484887-overview-of-automation-triggers-and-actions).

---

## How to set up a new automation

From your account dashboard, go to [**Automations**](https://app.beehiiv.com/automations).

What you see next depends on whether you’ve created automations before:

### If this is your first automation

Click **Create your first automation**.  
  

[IMAGE 1: img01.png alt='']

### To create an automation from scratch

Click **Create automation** to open your Automations Library, then choose **New automation** to start from scratch.  
  

[IMAGE 2: img02.png alt='']

### To use a pre-built automation template

Scroll down to the **Quick start templates.** Click the **three dots** icon on any template and select **Use template**.

[IMAGE 3: img03.png alt='']

---

### Quick start template options

beehiiv offers pre-built automation templates for popular use cases. Each template includes a short description and the number of nodes (steps).   
Examples include:

* **Complete survey reminder:** Sends a reminder email to users who subscribed but didn’t complete the welcome survey.
* **Discord free subscription invite email**: Sends an email inviting new subscribers to the Discord server connected to your publication.
* **Discord paid subscription upgrade invite email:** Sends an email inviting new paid subscribers to the Discord server connected to your publication.
* **Lead magnet automation:** Used when a subscriber signs up via a specific landing page/form.
* **Paid subscription downgrade retention flow:** A win-back flow for users who downgrade from any paid subscription tier.
* **Paid subscription reminder:** Encourages free subscribers to upgrade to a paid tier.
* **Paid subscription upgrade welcome email:** Sends a welcome email to new paid subscribers.
* **Partner moneymaker:** A plug-and-play email automation that helps you earn beehiiv partner commissions on autopilot.
* **Re-engagement automation flow (90-day inactivity):** Targets subscribers who’ve been inactive for 90+ days. Sends 3 emails over 3 days, then removes unengaged users to maintain deliverability and engagement metrics.
* **Welcome email (with re-entry):** Sends a welcome email to new subscribers, with re-entry allowed after one day.

After selecting a template, your automation will open on the **Workflow** tab with the trigger inactive. You’ll need to activate and customize it before publishing.

---

## Customizing your trigger

When using a template for your automation, the trigger will be inactive by default. Click the trigger to open the **Properties** panel on the right.

From the Properties panel, you can:

* **Activate the trigger** (required before publishing).
* **Add optional trigger conditions** (optional) using + **Add condition.**  
    
  **[IMAGE 4: img04.png alt='']**  
  When adding conditions to a trigger, you can:
* Click **+ Add condition** to begin.
* Add as many conditions to your trigger as you like.
* **Duplicate** or **Delete** individual conditions (option located to the right of the condition).
* Click **Delete all conditions** to remove them all.

[IMAGE 5: img05.png alt='']

After adding conditions, click **Save**, then close the panel or click off the trigger to return to the canvas. If you’d like to add another trigger to your workflow, click the **+** icon to the right of the first trigger on the canvas.

---

## Creating an automation from scratch

When you choose **New automation**, the canvas opens on the **Workflow** tab with all available triggers listed. Every automation requires at least one trigger and one action before it can be published. (See our companion guide for a [complete overview of triggers and actions](https://www.beehiiv.com/support/article/13080928484887-using-automations-overview-of-triggers-and-actions).)

### Choose and configure a trigger

1. **Select a trigger** from the list of options to begin your workflow.  
     

   [IMAGE 6: img06.png alt='']
2. Each trigger has its own settings in the **Properties** panel for you to configure the trigger and add optional conditions. If required, activate the trigger.   
     
   When done, click the **X** on the **Properties** panel or click off the trigger to return to the canvas.

### Build the workflow

3. Click the **+** icon under the trigger to open the list of actions.  
     

   [IMAGE 7: img07.png alt='']
4. You’ll see the list of actions, select one. Each action has its own settings in the Properties panel. Some actions (like **Send email**) must be saved before the step is considered complete.  
     
   Continue adding steps as desired until your workflow is fully built.  
     

   [IMAGE 8: img08.png alt='']

### Set up the re-entry settings and rename it

5. Click the pencil icon at the top of the canvas. Update the automation name (required) and description (optional).   
     

   [IMAGE 9: img09.png alt='']
6. Click the down arrow for the **Allow re-entry?** (required) field and make a selection, then click **Save** in the corner of the popup.   
     

   [IMAGE 10: img10.png alt='']

### Re-entry options:

* **No re-entry:** Subscribers can only enter the automation once.
* **Unlimited re-entry:** Subscribers can enter the automation multiple times when they meet the acceptance criteria.
* **Conditional re-entry:** Subscribers can enter the automation multiple times, provided that they meet the acceptance criteria and additional conditions.
  + If using Conditional re-entry, you must also set the **Maximum re-entries per subscriber** and the **Cooldown period**, which is how long they should wait between each entry.   
      

    [IMAGE 11: img11.png alt='']

### Activate or save the automation

7. Click **Publish** to make your automation live. Subscribers will begin entering the workflow as they meet your trigger and conditions.   
     

   [IMAGE 12: img12.png alt='']

     
   Additionally, you can click the **3 dots menu** to access options for **Save as template, Duplicate**, and **Delete.** Exit the draft using the **arrow icon** in the top left corner, your progress will be saved.  
     

   [IMAGE 13: img13.png alt='']

   > The number of live automations you can run depends on your beehiiv plan, and live automations count across all publications in your workspace. To compare plans, visit the [Pricing page](https://www.beehiiv.com/pricing).
8. Once published, a green **Live** label appears at the top of the page. Your automation is now running! 🎉

---

## Managing changes to a live automation

If your automation shows **Inactive** instead of **Live** or **Draft**, check that the trigger is activated and all action steps are fully configured before publishing.

Once your automation is live, any edits you make will show an **Unpublished changes** badge. When you're ready to apply those changes, click **Publish**. You'll be asked whether the updates should apply to subscribers already in the automation, or only to subscribers entering the workflow going forward. If you're not ready to apply changes, you can discard them instead.

Before editing a live automation, check the **Activity** tab on any step you plan to change to confirm no subscribers are currently waiting there. Modifying a step while subscribers are actively on it can cause them to get stuck in the automation. Once you've confirmed the step is clear, you're safe to make changes.

Keep in mind that only subscribers still in progress or newly entering the automation will move through any steps added after it goes live. Subscribers who already completed the automation will not be affected.

---

## Frequently asked questions about automations

Can I end an automation when a subscriber replies?

Not currently. At this time, automations cannot be triggered to end based on subscriber replies. This functionality is being explored, though we don’t have a timeline to share just yet.

Can I reorder steps after I've built my workflow?

Yes. You can grab any action node on the canvas and drag it to a new position. A placeholder shows you exactly where the node will land when you drop it, making it easy to restructure your workflow without deleting and re-adding steps.

Can I delete multiple steps at once?

Yes. Use bulk actions to select multiple steps and manage them together. Click individual steps to select them, or use Select All to grab everything at once, then delete them in one action. This is especially useful when iterating on complex workflows.

What happens after a branch completes?

All branch types (True/false, Multi-split, and Random cohort) automatically reconnect at a shared exit point once their paths complete. This means subscribers who took different paths during the branch will continue together through the rest of the workflow from a single unified step.  
  
If you want a path to end early rather than reconnect, add an Exit automation node to that path. For full details on branches, see Using branches in automation workflows.

Why aren't subscribers automatically enrolling in my automation?

If your automation uses a Manual trigger, subscribers are not enrolled automatically unless the trigger is linked to a [subscribe form in the Website Builder](https://www.beehiiv.com/support/article/33831754065047-how-to-add-subscribe-forms-to-your-website). In that case, subscribers who submit the form are enrolled automatically. Otherwise, Manual triggers require you to explicitly enroll subscribers — either individually from their profile or in bulk by enrolling a segment. This behavior is different from other trigger types, which automatically enroll subscribers when trigger conditions are met.

Why aren’t existing subscribers moving into a newly-added step in my automation?

Subscribers who already completed the automation — meaning they’ve received the final email available at the time — will not receive new steps added later. Only subscribers still in progress or newly entering will enter additional steps.

Can I save an automation as a template to reuse later?

Yes. You can save your current automation as a template to reuse anytime. Click the **3 dots menu** next to **Publish** in the top right corner and select **Save as template**. You can also duplicate or delete the automation from there.

Will beehiiv be adding more automation templates?

Yes. We’re continuing to expand our template library with new workflows designed for common use cases. New options will be added to the Quick start templates over time.

Why don’t I have to activate the trigger and every step anymore?

We’ve updated the Automations UI so only inactive triggers need to be activated before publishing. Individual steps no longer require activation.

Instead, steps display a status of **Incomplete** if required settings haven’t been configured yet. This helps you quickly identify what still needs attention without manually activating each step.

Why do I have to publish my automation changes?

With the updated Automations experience, changes made to a Live automation are now surfaced explicitly so you can choose to Publish or Discard them.

When you publish changes, you’ll be asked whether those updates should:

* Apply to subscribers already in the automation, or
* Only affect new subscribers entering the workflow.

This gives you more control and visibility over how updates impact your audience. If you’re not ready, simply discard the changes instead of publishing them.

Why do I see different numbers on my workflow steps?

If you add or update steps after an automation is already live, you may encounter a tooltip that says something like:   
*X subscribers completed this step and Y subscribers completed a previous version*   
  
This happens because some subscribers passed through an earlier version of the step before it was updated.

[IMAGE 14: img14.png alt='']

  
To see when the current version of a step was published click on the step and to open the **Properties** panel where you can see the last published date and status. This will also tell you if a step was made inactive.  
  

[IMAGE 15: img15.png alt='']