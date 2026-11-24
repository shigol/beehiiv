# Troubleshooting editor issues in Advanced Website Builder
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/42124191055767-Troubleshooting-editor-issues-in-Advanced-Website-Builder
Category: Website Builder > Section: Builder Tools (Advanced Website Builder)
Updated: 2026-11-23T16:45:05Z  Images: 0

> This article covers the Advanced Website Builder, which is continuously evolving based on customer feedback. Some details seen here may differ from what you see in-app

Every once in a while, the Advanced builder editor might hiccup: a page won't load, something looks a little off, or a button you need is greyed out. It happens, and it's almost never anything serious. This guide walks through the most common issues and the quick fixes that get you back to building in no time.

To get to the Advanced Website Builder, go to **Website > Overview**, then select **Edit website** or **Edit website in Advanced builder**, depending on what your Overview shows.

---

## Editor not loading or displaying correctly

If the Advanced builder editor fails to load, appears blank, or displays incorrectly, try the following steps in order:

1. **Clear your browser cache and cookies**: Cached data can interfere with how the editor loads. After clearing, refresh the page and reopen the builder.
2. **Disable browser extensions temporarily**: Ad blockers, privacy tools, or content filters can interfere with page loading. Disable extensions one at a time and test the editor after each to identify the culprit.
3. **Try a different browser**: The Advanced builder works best in browsers like Chrome, Firefox, Safari, or Edge. If you're experiencing issues, switch browsers to see if the problem persists.
4. **Check your internet connection**: A slow or unstable connection can prevent the editor from loading properly. Test your connection speed or switch networks if possible.
5. **Try an incognito or private browsing window**: This eliminates conflicts with extensions or cached settings. If the editor loads correctly in incognito mode, the issue is likely related to your browser profile.
6. **Check the browser console for errors:** Right-click anywhere on the page, select **Inspect**, then open the **Console** tab. Error messages there can point to what's blocking the page from loading. If you see errors, please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).

---

## Greyed-out or disabled buttons

If buttons like **Publish**, **Save**, or element controls appear greyed out and cannot be clicked:

1. **Ensure all required fields are completed**:  Some actions require specific settings to be configured first. For example, publishing requires at least one page to be enabled and changes to be saved.
2. **Check page or element status**: If editing a page, confirm it's enabled (not disabled). On the **Pages** tab in the left icons menu, enabled pages appear in black text, while disabled pages appear in grey text.
3. **Wait for autosave to complete**: The editor autosaves as you work. If a save is in progress, some buttons may be temporarily disabled. Look for the **Saved** indicator in the top navbar.
4. **Refresh the editor**:  Sometimes the editor state needs a reset. Click on the **beehiiv** icon in the top left corner, select **Exit website builder**, then reopen the builder from your dashboard (**Website > Overview**, then **Edit website** or **Edit website in Advanced builder**).
5. **Check if another team member is editing**: If someone else on your team is currently editing a page, you won't be able to edit that page until they finish.

---

## Undoing changes or restoring to a previous version

View and restore previous versions of your entire site or individual pages using the Advanced builder's version history feature.

**To undo recent changes quickly:**

Undo a previous action by clicking the **Undo** button in the top navbar. This is especially useful if you need to revert smaller changes that don't warrant using the version history tool.

**To restore to an earlier version:**

1. Click on the **version history** icon in the top navbar.
2. Choose **Site-wide version history** or **Current page's version history**.
3. Review the list of saved versions by timestamp. The center canvas shows a read-only preview of the selected version.
4. Select the version you want to restore, confirm the preview looks good, then click on **Restore**.
5. Click on **Preview draft site** to review your changes before going live. When everything looks good, click **Publish to live site**, then visit your website URL to confirm the updates.

> You can also access version history for individual pages by going to **Pages** in the left icons menu, clicking on the **3 dots menu** next to the page name, and selecting **Version history**.

For detailed instructions, see [Viewing version history in Advanced Website Builder](https://beehiivhelp.zendesk.com/hc/en-us/articles/35382777485079).

---

## Pages returning 404 errors or not displaying

If you're encountering a 404 error or an unexpected redirect on your website, it's best to first confirm that the page has been both enabled and published. Disabled pages appear greyed out in the Pages list.

1. Open the **Pages** tab from the left icons menu.

Enabled pages are shown in black text, whereas disabled pages appear in gray text. Pages with unpublished updates that are still in a draft state will show a yellow indicator next to the name. To enable or disable a page, click the 3 dots menu next to the page name and select Enable or Disable from the dropdown menu.

3. After enabling a page, you must publish it for the change to take effect. Click on **Publish** in the top navbar, select the pages you want to publish, and click on **Publish to live site**.

> To make a page accessible on your live site, it must be enabled before you publish. Otherwise, visiting a disabled page returns a 404 error. For a safety net, [set up a 404 redirect](https://beehiivhelp.zendesk.com/hc/en-us/articles/35125612289303) to send visitors to a helpful place like your homepage instead.

---

## Dynamic pages or custom HTML not displaying as expected

If a specific page type isn't showing the content you expect, rather than the editor itself failing to load, the issue is usually with how that page or block is configured, not a general editor problem.

**Dynamic pages** (Post, Tag, Author, Survey, and Product pages) pull content automatically from your publication. If one appears empty, see the ‘Understanding dynamic pages’ section of [Customizing your site in Advanced Website Builder](https://beehiivhelp.zendesk.com/hc/en-us/articles/29745846234647) to confirm the underlying content (published posts, assigned tags or authors, and so on) exists, and [Replacing placeholder content in Advanced Website Builder](https://beehiivhelp.zendesk.com/hc/en-us/articles/34055524289687) if you're seeing template placeholder text instead of your own.

**Custom HTML blocks** that don't render as expected, especially interactive or script-based embeds, are covered in [Using HTML in Advanced Website Builder](https://beehiivhelp.zendesk.com/hc/en-us/articles/40444576905111), including what's supported, structural requirements, and a troubleshooting FAQ.

> Interactive HTML elements often don't execute inside the editor canvas itself. Use **Preview** or check the live page before assuming something is broken.

---