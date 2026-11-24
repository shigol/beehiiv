# Controlling newsletter visibility settings
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/43128969835543-Controlling-newsletter-visibility-settings
Category: Newsletter > Section: Adding Content to Posts
Updated: 2026-10-01T14:02:58Z  Images: 2

> This article covers the Visual Editor, beehiiv's post editing experience. Starting August 3, 2026, all newly created beehiiv workspaces launch directly into the Visual Editor by default. Workspace admins can also switch an existing workspace over to the new experience. Still using the legacy post editor? See [Using the legacy post editor](https://beehiivhelp.zendesk.com/hc/en-us/articles/42447301793815) for the Write and Style tab navigation instead.

Every block you add to a post in the Visual Editor, whether that's an image, a button, a column layout, an audio embed, or a plain text block, has its own **Visibility** settings. These let you control where a block appears (web, email, or both) and who sees it (based on subscriber type, paid tier, referral count, or more advanced targeting rules), all without creating separate versions of the same post.

This guide covers how to open visibility settings, what each option controls, and a few common ways to use them.

---

## How to open newsletter visibility settings

You can set visibility on a single block, or apply it once to a whole group of blocks at the same time.  

[IMAGE 1: img01.png alt='']

### For a single block

1. Select the block you want to adjust.
2. Hover over the left edge of the block to bring up the **6 dots menu**.
3. Click the **6 dots menu**, then select **Visibility**.

### For multiple blocks at once

1. Highlight the blocks you want to group together.
2. Click the **6 dots menu**, then select **Group to section**.
3. Click the **6 dots menu** next to the new section, then select **Visibility**. The settings you choose apply to every block inside that section at once.

Grouping blocks first is the faster way to apply the same visibility rule to several blocks, rather than repeating the same settings block by block. Visibility sits alongside a block or section's other settings in this same menu, like **Custom styles** and **Anchor**.

---

## What each newsletter visibility option controls

[IMAGE 2: img02.png alt='']

From the Visibility panel, you can toggle:

* **Show on website** and **Show in email**, independently, so a block can appear in one context but not the other.
* **Show to anonymous viewers on web**, for logged-out visitors browsing your publication website.
* **Show to free subscribers**.
* **Show to all paid subscribers**, or expand **Show to specific tiers** to limit the block to particular paid tiers. For more on setting up tiers, read 'How to set up and use paid subscription tiers.'
* **Show to subscribers with a certain referral count**, for gating a block behind a referral milestone.
* **Dynamic content conditions**, for more advanced targeting based on subscriber data like custom fields, tags, or behavior (Pro and Enterprise plans).

---

## Basic newsletter visibility vs. dynamic content conditions

> Dynamic content conditions are available on Pro and Enterprise plans.

The same Visibility panel gives you two different ways to gate a block, and it helps to know which one you're using:

* The toggles described above (subscriber type, tier, referral count, and the web/email switches) are **basic visibility settings**. They apply immediately and don't require any setup beyond turning them on.
* **Dynamic content conditions** let you build more advanced, reusable targeting rules using subscriber data such as custom fields, subscriber tags, or acquisition and behavior data, and apply them to a block. For the full walkthrough, including how to build and preview conditions, read [Using dynamic content in your newsletter](https://beehiivhelp.zendesk.com/hc/en-us/articles/37679600724375).

> Dynamic content conditions rely on subscriber data, so by default a block using them doesn't display to anonymous web visitors. To control visibility for logged-out visitors instead, use the basic **Show to anonymous viewers on web** toggle in the main Visibility panel.

---

## Common ways to use newsletter block visibility

* Show a block only on your publication website, and hide it from the email version (or the reverse), using the **Show on website** and **Show in email** toggles.
* Make a block, like a special offer or a bonus section, available only to paid subscribers by toggling **Show to all paid subscribers** or limiting it to **specific tiers**.
* Reward engaged readers by gating a block behind **Show to subscribers with a certain referral count**.
* Hide a block from logged-out visitors browsing your site by turning off **Show to anonymous viewers on web**.

### Example: showing a teaser in email with the full post on web

A common way to use block visibility is to send subscribers a short teaser in their inbox, then reveal the full post only on your website. This encourages email subscribers to click through and read on web, while keeping the email itself short.

1. At the top of your post, write your teaser content: a short intro, excerpt, or hook. Leave this block's **Show in email** toggle on, so it appears in the inbox.
2. Below the teaser, add the rest of your post content as usual.
3. Highlight all of the blocks that make up the full content you want to reserve for web only, then group them into a section (**6 dots menu > Group to section**).
4. Open the new section's **6 dots menu > Visibility**, and turn **Show in email** off while leaving **Show on website** on. This applies to every block inside the section at once, so you don't need to repeat the setting block by block.
5. Add a **Button** block near your teaser, linked to the web version of your post, so subscribers have a clear way to click through and keep reading.
6. Use **Preview** to check both the **Email** and **Web** views before sending. Confirm that subscribers only see the teaser in their inbox, while the full content appears when they view the post on your website.

### Example: showing an upgrade prompt only to free subscribers

Rather than gating content behind a paid tier, you can flip the same toggles to target free subscribers specifically, useful for upsell CTAs that paying subscribers don't need to see.

1. Add the block you want free subscribers to see, like a CTA promoting your paid tier or a highlighted benefit of upgrading.
2. Open the block's **6 dots menu > Visibility** (or group multiple blocks into a section first if you're building out a larger upsell area).
3. Toggle **Show to free subscribers** on, and leave **Show to all paid subscribers** off. This keeps the block visible only to subscribers who haven't upgraded yet.
4. Use **Preview** to switch between subscriber tiers and confirm the block appears when previewing as a free subscriber, and disappears when previewing as a paid subscriber.

### Example: keeping content heavy blocks out of the email to manage size

Email clients like Gmail can clip an email if its HTML exceeds 102 KB, cutting off content partway through. If a post includes several large images, embeds, or other heavy blocks, you can keep them on the web version only, so the email stays within a safe size while readers can still access everything on your website.

1. Identify the blocks adding the most weight to your email, such as large image galleries or embeds, that you still want available to readers.
2. If there's more than one, group them into a section (**6 dots menu > Group to section**).
3. Open the block or section's **6 dots menu > Visibility**, and turn off **Show in email** while leaving **Show on website** on.
4. Preview the **Email** view to confirm your send stays lean, and check the **Web** view to confirm the full content still appears there.

---

## Frequently asked questions about newsletter visibility settings

Does block visibility work the same way for every block type?

Yes. The Visibility panel is accessed the same way (**6 dots menu > Visibility**) and offers the same options regardless of which block you're editing, whether that's text, an image, a button, a columns layout, or an embed like audio or a podcast episode.

Can I combine multiple visibility options on the same block?

Yes. You can combine the web/email toggles with a subscriber-based option (like a specific tier or referral count), and you can layer on dynamic content conditions for more advanced targeting on top of the basic settings.

Do I need to set visibility on every block individually?

Not if several blocks should share the same rule. Group them into a section first (**6 dots menu > Group to section**), then set Visibility once on the section. Every block inside it picks up the same setting. Set visibility on an individual block instead when only that one block needs its own rule.

Where can I see which blocks or sections in my post have visibility settings applied?

Check each block or section individually through its own **6 dots menu > Visibility**. For dynamic content conditions specifically, the post's **Overview** tab lists any conditions applied across the post.