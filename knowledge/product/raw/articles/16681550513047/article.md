# Using branches in automation workflows
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/16681550513047-Using-branches-in-automation-workflows
Category: Automations > Section: Actions & Triggers
Updated: 2026-11-11T18:20:44Z  Images: 8

> paid plans

Branches let you split subscribers into separate paths within a single automation based on conditions, percentages, or a combination of both. Instead of building multiple automations to handle different subscriber scenarios, you can handle them all within one workflow.

beehiiv offers three branch types: **True/false**, **Multi-split, and** **Random cohort**. Each is suited to different use cases, and all of them share the same reconnection behavior, meaning after each path does its thing, subscribers flow back into a single unified point and the workflow continues together.

This article explains how each branch type works, when to use each one, and how to set them up.

---

## How branches work: Shared behavior

Before diving into each branch type, there are two behaviors that apply to all of them.

### Branches reconnect automatically

When you add any branch to your workflow, all paths automatically reconnect at a shared exit point. This means you can send different subscribers down different paths — different emails, different delays, different actions — and then bring them all back together to continue through the same steps afterward.

For example, you could send different welcome emails based on how someone subscribed, then continue with the same nurture sequence for everyone, all within a single automation.

**[IMAGE 1: img01.png alt='']**

### Exit automation node

If you want a path to end early, rather than reconnect, add an **Exit automation** node to that path. Subscribers who reach an Exit node leave the automation entirely from that point and do not continue to the reconnected steps.

You don't need to add an Exit node to every path, only to paths where you want the journey to end early.

**[IMAGE 2: img02.png alt='']**

---

## Choosing the right branch type for you

Use this handy chart to determine which branch to use, then see the directions for each below.

|  |  |  |  |
| --- | --- | --- | --- |
| **Description** | **True/false** | **Multi-split** | **Random cohort** |
| Number of paths | 2 | Up to 5 | Up to 5 |
| How subscribers are routed | Based on conditions. | Based on conditions, first match wins. | Randomly by percentage. |
| Fallback path | False path. | All others path. | N/A — all subscribers are assigned a path. |
| Best for | Simple if/else logic. | Routing multiple distinct audience segments. | Testing, rollouts, and control groups. |

---

## True/false branch

The True/false branch splits subscribers into two paths based on conditions you define. Subscribers who meet the conditions follow the True path; everyone else follows the False path.

This is the simplest branch type and works well when you have a single condition or set of conditions that cleanly divides your audience into two groups.

**When to use it:** Use a True/false branch when you want to separate engaged from unengaged subscribers, check whether someone has a specific tag or custom field value, or route paid vs. free subscribers differently.

> You can include multiple True/false branches within a single automation, and each branch can contain multiple conditions. This makes it easy to create advanced, adaptive workflows without building separate automations.

### How to add a True/false branch

1. From your account dashboard, go to **Audience >** [**Automations**](https://app.beehiiv.com/automations), then open an existing workflow or create a new one.
2. Click the **+ icon** at the point where you want the split to occur and select **True/false branch** from the Flow control actions.  
     

   [IMAGE 3: img03.png alt='']

3. The **Properties panel** opens on the right. Click **+ Add condition** to define your conditions using the dropdowns and input fields. Add multiple conditions if needed.  
     

   [IMAGE 4: img04.png alt='']
4. When finished, click **Save** or click outside the panel to return to the canvas.
5. Build out the **True path** by clicking the **+ icon** beneath it and adding actions for subscribers who meet your conditions.
6. Build out the **False path** by clicking the **+ icon** beneath it and adding actions for subscribers who don't meet your conditions.  
     

   [IMAGE 5: img05.png alt='']

---

## Multi-split branch

> Multi-split branches are only available on the Pro and Enterprise plans.

A Multi-split branch lets you create up to 5 parallel paths, each with its own conditions. Paths are evaluated in order, and the first path whose conditions a subscriber meets is the one they enter. An **All others** fallback path ensures every subscriber is routed somewhere, even if they don't match any defined path.

**When to use it:** Use a Multi-split branch when your audience needs to be routed into more than two groups based on different attributes, tags, custom fields, referring URLs, or segment membership. It's especially powerful for personalized onboarding flows where different subscriber types need meaningfully different experiences.

> Path order matters. If a subscriber qualifies for more than one path, they'll only enter the first matching one. You can reorder paths via drag-and-drop in the side panel to adjust priority.

### How to add a Multi-split branch

1. In your workflow, click the **+ icon** at the point where you want the split to occur and select **Multi-split branch** from the Flow control actions.  
     

   [IMAGE 6: img06.png alt='']
2. The **Properties panel** opens on the right. Click **+ Add path** to add paths, up to five total.
3. For each path, click **+ Add condition** and define the conditions using the dropdowns and input fields.
4. Reorder paths by dragging them in the side panel if needed. The path at the top is evaluated first.
5. Click **Save** on conditions or click outside the panel to return to the canvas.
6. Build out each path by clicking the **+ icon** beneath it and adding the relevant actions.
7. The **All others** path is always present, you can leave it empty (subscribers will pass straight through to the reconnection point) or add steps to it.

---

## Random cohort branch

A Random cohort branch randomly distributes subscribers across 2-5 paths based on percentages you assign. Unlike True/false and Multi-split branches, subscriber attributes don't determine which path they enter, it's purely random based on the weights you set.

**When to use it:** Use a Random cohort branch for testing different post-signup flows, gradually rolling out a new email sequence to a portion of your audience, or creating a control group to measure the impact of specific automation steps.

> You can lock a path's percentage so it stays fixed while you adjust the others. This is especially useful when you want to maintain a consistent holdout or control group size as you add or remove other paths.

### How to add a Random cohort branch

1. In your workflow, click the **+ icon** at the point where you want the split to occur and select **Random cohort branch** from the Flow control actions.  
     
   **[IMAGE 7: img07.png alt='']**
2. The **Properties panel** opens on the right. You'll start with two paths by default. Click **+ Add another path** to add more, up to five total.
3. Assign a percentage to each path. Percentages must add up to 100%.  
     

   [IMAGE 8: img08.png alt='']
4. Click **Split evenly** to reset all paths to equal distribution at any time.
5. To lock a path's percentage, click the **lock icon** next to it. Locked paths stay fixed while you adjust the others.
6. Click outside the panel to return to the canvas.
7. Build out each path by clicking the **+ icon** beneath it and adding the relevant actions.

---

## FAQs about using branches in automations

Can I use more than one branch type in the same automation?

Yes. You can combine branch types within a single workflow. For example, you might use a **Random cohort** branch to split subscribers for a test, then use a **True/false** branch further down to route based on engagement.

What happens if I leave a path empty in a Multi-split or True/false branch?

Subscribers routed to an empty path pass straight through to the reconnection point without any additional steps being applied.

Can I nest branches inside other branches?

Yes. You can add a branch within a path of another branch. This lets you build more granular logic without creating separate automations.

What's the difference between deleting a branch path and adding an Exit automation node?

Deleting a path removes it entirely. Adding an Exit automation node keeps the path in the workflow but ends the journey for subscribers who enter it — they leave the automation at that point rather than continuing to the reconnected steps.