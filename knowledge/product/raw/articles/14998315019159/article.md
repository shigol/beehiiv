# Adding and customizing columns in posts
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/14998315019159-Adding-and-customizing-columns-in-posts
Category: Newsletter > Section: Adding Content to Posts
Updated: 2026-10-14T20:09:19Z  Images: 6

> This article covers the Visual Editor, beehiiv's post editing experience. Starting August 3, 2026, all newly created beehiiv workspaces launch directly into the Visual Editor by default. Workspace admins can also switch an existing workspace over to the new experience. Still using the legacy post editor? See [Using the legacy post editor](https://beehiivhelp.zendesk.com/hc/en-us/articles/42447301793815) for the Write and Style tab navigation instead.

Side-by-side layouts help you fit more into a single section of your post without overwhelming the reader, whether that's pairing an image with text, lining up a few short promos, or building a simple comparison. In the post editor, columns are their own block type, and beehiiv handles the responsive layout for you so you don't have to design a separate mobile version.

This guide covers how to add a columns block to your post in the Visual Editor, adjust its layout, and style it to match the rest of your content.

---

## How to add columns to a post in the post editor

1. Open an existing post or click **Start writing** to create a new post.
2. On the [Compose page](https://beehiivhelp.zendesk.com/hc/en-us/articles/31326914767639) of the post editor, decide where you’d like your columns to be placed. Then, type **/** to access the slash menu and select **Columns** under **Page structure**.  

   [IMAGE 1: img01.png alt='']
3. A two-column layout appears by default. Use the floating toolbar below the block to switch between a **2-column** and **3-column** layout, or click the trash icon to delete the block.  

   [IMAGE 2: img02.png alt='']
4. Click into the columns block to open its settings panel, where for each column (Left, Middle, and Right, if using 3 columns) you can:  

   [IMAGE 3: img03.png alt='']

   * Set a specific **width** using the Auto/% field, or leave it on Auto to split space evenly.
   * Click the alignment icon next to the width field to expand three options for **vertical alignment** (top, middle, bottom) for content within that column.
   * Toggle **Stack columns on mobile** on or off for the whole block.

---

## How to customize column styling in the post editor

To further customize the look and behavior of a columns block, click the **6 dots menu** (drag handle) to the left of the block. Click, rather than hover, to open it.

From this menu, you can:

* **Group to section:** Wrap columns into a section for shared styling or layout control.
* **Comment:** Leave internal notes on the post for yourself or @ your [team members](https://beehiivhelp.zendesk.com/hc/en-us/articles/22407818962583).
* **Custom styles:** Adjust spacing, borders, background color, and text color for this block. See **Controlling spacing between columns** below for the Spacings option specifically.
* **Visibility:** Control whether the columns appear for certain subscribers or on email vs. web.
* **Anchor:** Create a linkable anchor for navigation. See [How to add anchors to your post and build a table of contents](https://beehiivhelp.zendesk.com/hc/en-us/articles/19685281911191) for details.
* **Reset text formatting:** Remove custom text styling.
* **Duplicate:** Create a copy of the column layout.
* **Copy to clipboard:** To paste the columns elsewhere in your post.
* **Delete:** Remove the columns entirely.

---

## Controlling spacing between columns in the post editor

Padding and margin are controlled per block through that block's own drag handle, not from a separate global panel. This applies to any block type in the post editor, including a columns block, a section, an image, or text, so the same steps work no matter which block you're spacing.

1. Hover over the left of the section continuing your columns to bring up the **6 dots menu**. Click the **6 dots menu** to open the panel. Select **Custom styles**.  

   [IMAGE 4: img04.png alt='']
2. Then, click on **Spacings**.  

   [IMAGE 5: img05.png alt='']
3. Under **Inner spacing** (padding), set spacing uniformly, or click the individual-sides icon to set top, right, bottom, and left separately, either by typing a pixel value or using the sliders. Under **Outer spacing** (margin), adjust the space around the block the same way.  
     

   [IMAGE 6: img06.png alt='']

There's no global padding control that applies to every column or every image across the whole post at once. Each block's spacing, including images placed inside a column, is set independently through its own **6 dots menu**.

---

## Troubleshooting columns in the post editor

Most column issues come down to how a layout behaves on mobile, since a side-by-side layout that looks right on desktop doesn't always translate directly to a smaller screen. The issues below cover the most common cases and how to work around them.

### Columns appear misaligned or cut off on mobile

If columns look misaligned, overlap each other, or extend off the screen on a mobile device, enable stacking for that columns block. Stacking is the recommended layout for most mobile readers.

1. Click into the columns block to open its settings panel.
2. Toggle on **Stack columns on mobile**.

### The second column disappears on mobile web when stacking is off

When **Stack columns on mobile** is toggled off on a columns block, the second column may not appear at all when a reader views the post in a mobile browser. The email version renders correctly and is unaffected.

This is a known limitation of the web post view for non-stacked column layouts. The workaround below lets email and web readers each receive an appropriate layout:

1. Keep **Stack columns on mobile** toggled off and publish the post. Email subscribers receive the side-by-side layout as intended.
2. After the email has been sent, return to the post editor, toggle on **Stack columns on mobile**, and republish. Mobile web readers will then see a stacked layout.

### Columns are overflowing or enlarging on mobile web when stacking is off

When **Stack columns on mobile** is toggled off, columns may expand past the screen width or scale incorrectly on mobile web rather than staying side by side. The email version is unaffected.

This is the same known limitation as above. Publish first with stacking toggled off so email subscribers receive the side-by-side layout, then toggle it on in the post editor and republish for the web version.

### Images inside columns have unexpected spacing or gaps

If an image inside a columns block shows unexpected padding that shifts the layout, adjust that specific image block's spacing rather than looking for a post-wide image setting:

1. Click the **6 dots menu** on the image block.
2. Select **Custom styles > Spacings**.
3. Under **Inner spacing**, set padding to 0, or adjust individual sides as needed.

---