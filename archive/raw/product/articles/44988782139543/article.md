# Adding custom HTML sections in the Website Builder
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/44988782139543-Adding-custom-HTML-sections-in-the-Website-Builder
Category: Website Builder > Section: Website Builder
Updated: 2026-11-23T16:44:42Z  Images: 23

> paid plans

Sometimes one part of your page needs something the visual builder doesn’t offer, like an embed, a row of stats, or a layout built around your brand. A custom HTML section lets you add your own code, or have beehiiv AI write it for you, as a single section on a page you’ve already built. This article covers how to add, edit, move, hide, and delete a custom HTML section on desktop and mobile.

To get to the Website Builder, go to **Website Builder > Overview**, then select **Edit website**. Steps are shown for both desktop and mobile where available. Select the Desktop or Mobile tab to see the steps for your device.

---

## What to know before you start

* Each custom HTML section can be up to 100 KB. If yours is too large, you’ll see a message to let you know. Shorten your code and try again.
* A section is a piece of a page, not a whole document, so leave out the <html>, <head>, and <body> tags.
* Since your code runs alongside the rest of your page, keep your styles limited to your own section. Avoid styles that apply globally (like resetting \*, body, or html) and styles that depend on the full browser window (like 100vh or position: fixed), as they can affect more than just this section.

> Custom code generally exists outside the realm of beehiiv support and what we can assist with directly. This means we cannot assist with the maintenance or troubleshooting of your custom HTML. If you need help with the section tools themselves, select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).

---

## Custom HTML section vs custom HTML page

A custom HTML section adds code to one spot on an existing page. A custom HTML page is an entire page built from your own code.

|  |  |  |
| --- | --- | --- |
|  | **Custom HTML section** | **Custom HTML page** |
| What it is | One section on a page you build in the visual builder | A full page built from your own code |
| Size limit | 100 KB per section | 512 KB per page |
| Where to add it | **Pages > the page you’re editing** | **Pages > + New > Custom HTML** |

To build a full page from code instead, read our guide, [Adding a custom HTML page in the Website Builder](https://www.beehiiv.com/support/article/43688287176727-adding-a-custom-html-page-to-your-website).

---

## How to add a custom HTML section

You can build a custom HTML section in two ways. You can write or paste your own code, or you can describe what you want and let beehiiv AI write it for you. Either way, you can preview the section before it goes on your page. On desktop, new sections start at the bottom of the page’s section list. On mobile, you can also add one above or below any existing section. You can drag a section to a new spot at any time on both desktop and mobile experiences.

Desktop

### Desktop

1. In the Website Builder, click **Pages** in the left panel, then select the page you want to edit.
2. Scroll to the bottom of the section list and click **Add custom HTML section**.  

   [IMAGE 1: img01.png alt='']
3. In the **Custom HTML section** window, choose how you’d like to build your section:  

   [IMAGE 2: img02.png alt='']

     
   **Write or paste code:** Click the **Code** tab. The window opens with a starter section (a heading, a line of text, and a button) that you can replace with your own code.  
   **Use beehiiv AI:** In the chat on the right, describe what you want, or start with a suggestion like **Layout**, **Social proof**, or **Grow**. The AI writes the code for you, and you can keep asking it for changes.
4. Click the **Preview** tab to see how your section will look.  

   [IMAGE 3: img03.png alt='']
5. When you’re happy with your work, click on the **Add** button to add it to your site. Your new section appears at the bottom of the page’s section list, above your footer.  

   [IMAGE 4: img04.png alt='']

Mobile

### Mobile

1. In the Website Builder, tap the **Pages** icon (first from the left) in the bottom toolbar. To switch pages, tap the page name at the top of the screen.
2. Scroll to the bottom of the section list and tap **Add custom HTML section**.   

   [IMAGE 5: img05.png alt='']

     
   To place the section somewhere else, tap the 3 dots menu next to any section, then tap **Add custom HTML section above** or **Add custom HTML section below**.  

   [IMAGE 6: img06.png alt='']
3. In the **Custom HTML section** window, use the 3 tabs at the top:  
     
   **Code**: Change the code yourself.  

   [IMAGE 7: img07.png alt='']

     
   **Preview**: See how your changes will look.  

   [IMAGE 8: img08.png alt='']

     
   **beehiiv AI**: Ask beehiiv AI to make the change for you.  

   [IMAGE 9: img09.png alt='']
4. When you’re happy with how your custom section looks, tap **Add**.

---

## How to edit a custom HTML section

You can change a custom HTML section whenever you like, whether that’s fixing a typo, updating a link, or restyling the whole thing. Edit the code yourself, or ask beehiiv AI to make the change for you, and use the preview to check your work before you save. Your changes appear on your page once you save them.

Desktop

### Desktop

1. In the section list, hover over your custom section and click the **pencil icon**.  

   [IMAGE 10: img10.png alt='']
2. The same window opens with the **Code** tab, the **Preview** tab, and the AI chat. Change the code yourself, or ask beehiiv AI to make the change for you.
3. When you’re done editing, click on **Update** to save your changes.  

   [IMAGE 11: img11.png alt='']

Mobile

### Mobile

1. On your page preview, tap the custom HTML section you want to edit. The panel at the bottom changes to show you have your custom HTML section selected. Tap **Edit HTML code** to re-enter the editor.   

   [IMAGE 12: img12.png alt='']
2. In the Custom HTML section window, use the 3 tabs at the top:  
     
   **Code**: Change the code yourself.  

   [IMAGE 13: img13.png alt='']

     
   **Preview**: See how your changes will look.  

   [IMAGE 14: img14.png alt='']

     
   **beehiiv AI**: Ask beehiiv AI to make the change for you.  

   [IMAGE 15: img15.png alt='']
3. Tap **Update** to save your changes, or **Cancel** to close the window without saving.

---

## How to move, hide, or delete a custom HTML section

Once your section is on the page, you can change where it appears, take it off your live page without losing your code, or remove it for good. Hide a section if you might want it back later, and delete it only when you’re sure you’re done with it.

### Move a section

Drag the section using the **6 dots menu** on its left edge. You can place a custom HTML section anywhere between your navbar and footer. Those two stay in a fixed position, so nothing can be dragged above the navbar or below the footer.

### Hide a section

Hiding keeps your code but takes the section off your live page, which is useful if you want to bring it back later.

Desktop

### Desktop

* Hover over the section and click the **eye icon** next to the section. A hidden section’s name turns gray and its icon shows a line through it.  

  [IMAGE 16: img16.png alt='']
* Hover over the section and click the **eye icon** again to show the section.  

  [IMAGE 17: img17.png alt='']

Mobile

### Mobile

* Tap the 3 dots menu next to the section, then tap **Hide section**.  

  [IMAGE 18: img18.png alt='']
* To bring it back, tap the **3 dots menu**, then tap **Show section**.  

  [IMAGE 19: img19.png alt='']

### Delete a section

Deleting removes the section and its code from the page. If you might want the code later, copy it somewhere safe first, or hide the section instead.

Desktop

### Desktop

Hover over the custom section, and click the **trash icon**.   

[IMAGE 20: img20.png alt='']

You’ll be prompted to confirm that you wish to delete the section. Click **Delete** to confirm your choice.

[IMAGE 21: img21.png alt='']

Mobile

### Mobile

Tap the 3 dots menu next to the section, then tap **Delete section**.

[IMAGE 22: img22.png alt='']

You’ll be prompted to confirm that you wish to delete the section. Click **Delete** to confirm your choice.

[IMAGE 23: img23.png alt='']

> Deleting a section cannot be undone.

## Frequently asked questions about custom HTML sections

Which plans include custom HTML sections?

Custom HTML sections are available on [Pro and Enterprise plans](https://www.beehiiv.com/pricing).

How many custom HTML sections can I add to a page?

There's no limit on the number of custom HTML sections per page, but each one can be up to 100 KB.

Do custom HTML sections count toward my custom page limit?

No. Your plan's custom page limit applies to pages, not to sections on a page.

Can I add scripts to a custom HTML section?

Yes. Scripts are allowed in sections. Keep in mind that code from third parties is outside what beehiiv support can help with.

Can I use beehiiv AI to change a section I already added?

Yes. Open the section for editing and use the beehiiv AI chat in the same window as your code.

What's the difference between hiding and deleting a section?

Hiding takes the section off your live page but keeps your code in the editor, so you can show it again anytime. Deleting removes the section and its code.

> Deleting a section cannot be undone.

Can I change the color or background of a custom HTML section from the Pages panel?

No. Section colors and background images aren't available for custom HTML sections, so set colors and backgrounds in your own code.

Can I move my custom HTML section above the navbar or below the footer?

No. The navbar and footer stay in a fixed position on every page. You can place your section anywhere in between.

Can beehiiv support help me write or troubleshoot my HTML?

Custom code and third-party integrations generally exist outside the realm of beehiiv support and what we can assist with directly. This means we cannot assist with the maintenance or troubleshooting of custom code. You can use beehiiv AI in the section window to help you write it.