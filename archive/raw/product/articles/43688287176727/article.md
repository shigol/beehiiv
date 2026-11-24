# Adding a custom HTML page in the Website Builder
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/43688287176727-Adding-a-custom-HTML-page-in-the-Website-Builder
Category: Website Builder > Section: Website Builder
Updated: 2026-11-23T16:57:39Z  Images: 4

Sometimes you need more control over how a page looks or works than the visual builder alone can offer, whether that's a unique landing page design or an embed that isn't otherwise supported. A custom HTML page lets you build a page entirely from your own code, giving you full creative control when you need it. This article walks through how to create one and what to keep in mind along the way.

[IMAGE 1: img01.png alt='']

To get to the Website Builder, go to **Website > Overview** and select **Edit website**. If you see two edit buttons because you also have an Advanced Website Builder design, select the one that says just **Edit website**.

---

## What is a custom HTML page

A custom HTML page is a page type where you write or paste your own HTML instead of using the visual, block-based builder. It's meant for situations that call for something fully custom, since it gives you complete control over the page's structure and design.

> Once you create a page as a custom HTML page, it can't be converted back into a regular visual builder page later, so it's worth using this option only when you specifically need full HTML control.

---

## Create a custom HTML page

Custom HTML pages count toward your plan's custom page limit:

|  |  |
| --- | --- |
| **Plan** | **Custom pages** |
| **Free** | 1 |
| **Lite** | 10 |
| **Pro** | Unlimited |
| **Enterprise** | Unlimited |

To compare plans, visit the [Pricing page](https://www.beehiiv.com/pricing). Follow the steps below to learn how to create a custom HTML page.

1. In the Website Builder, click **Pages** in the left panel. Then click **+ New**.  

   [IMAGE 2: img02.png alt='']
2. Under **Custom pages**, select **Custom HTML**.  

   [IMAGE 3: img03.png alt='']
3. Enter a **Title** for your page.
4. Enter a **Path**. This sets the web address where your page will live (for example, yoursite.com/your-path).
5. In the **HTML** field, write or paste your HTML code.  

   [IMAGE 4: img04.png alt='']
6. Click **Add page**.

Your new page appears in your Pages list, just like any other page on your site.

---

## What to know before you start

A custom HTML page doesn't include your site's navbar or footer, since it's designed to render exactly as your code specifies. If you want visitors to be able to navigate back to the rest of your site, be sure to include that in your HTML.

Since your code runs alongside the rest of your site, avoid styles that apply globally (like resetting all headings, body, or html elements), as they could affect more than just this page.

> Custom code and third-party integrations generally exist outside the realm of beehiiv support and what we can assist with directly. This means we cannot assist with the maintenance or troubleshooting of your custom HTML.

If you're looking for a way to add custom HTML to a single section of an existing page, rather than build a whole page from scratch, see [Using HTML in Advanced Website Builder](https://www.beehiiv.com/support/article/40444576905111-using-html-in-advanced-website-builder) for that option instead.

---

## Frequently asked questions about custom HTML pages

Can I convert an existing visual builder page into a custom HTML page, or vice versa?

No. A page is set as either a visual builder page or a custom HTML page when it's created, and it can't be switched afterward. If you want a custom HTML version, create a new custom HTML page instead.

Can I add my own navbar or footer to a custom HTML page?

Your site's navbar and footer don't appear automatically on a custom HTML page. If you'd like navigation elements or a footer on that page, you'll need to include them in your own HTML code.

Can beehiiv support help me write or troubleshoot my HTML?

Custom code and third-party integrations generally exist outside the realm of beehiiv support and what we can assist with directly. This means we cannot assist with the maintenance or troubleshooting of custom code.

Is there a limit to how much HTML I can add?

Yes. Custom HTML pages have a limit of 512 KB (512,000 bytes) of content.

Do custom HTML pages count toward my custom page limit?

Yes. Custom HTML pages and visual builder custom pages share the same limit, which depends on your [beehiiv plan](https://www.beehiiv.com/pricing).