# Using HTML in Advanced Website Builder
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/40444576905111-Using-HTML-in-Advanced-Website-Builder
Category: Website Builder > Section: Pages, Blocks & Layout (Advanced Website Builder)
Updated: 2026-11-23T16:45:49Z  Images: 7

> paid plans

> This article covers the Advanced Website Builder, which is continuously evolving based on customer feedback. Some details shown here may differ from what you see in-app.

The Advanced builder supports custom HTML blocks, giving you the flexibility to embed interactive content, third-party widgets, and custom-styled components directly on your site. This article includes a video tutorial that walks you through how to create custom website components using AI in the Advanced builder, plus covers how HTML blocks work, what's supported, and what to keep in mind when working with custom code.

To get to the Advanced Website Builder, go to **Website > Overview**, then select **Edit website** or **Edit website in Advanced builder**, depending on what your Overview shows.

---

## Things you can do with HTML blocks

HTML blocks in the Advanced builder let you go beyond the built-in elements to add truly custom experiences to your site. Some popular use cases include:

* Embedding third-party widgets like social proof tools, social posts, or [video players](https://beehiivhelp.zendesk.com/hc/en-us/articles/35169200789911).
* Adding a stock ticker or live data feed.
* Creating custom-styled sections with Tailwind CSS classes.
* Embedding iFrames from external sources.

Be sure to check out [Very Good Components](https://www.goodcomponents.io/?ref=kb) for inspiration on what’s possible with HTML in the Advanced Website Builder.

> [Embedded subscribe forms](https://www.beehiiv.com/support/article/12977090590487-creating-an-embedded-subscribe-form) are for external sites only and cannot be used in HTML blocks in the Advanced Website Builder. To add a subscribe form to your site, use the [native subscribe form block](https://beehiivhelp.zendesk.com/hc/en-us/articles/33831754065047) instead. No code required.

---

## What's supported in an HTML block

|  |  |  |
| --- | --- | --- |
| **Feature** | **Supported** | **Notes** |
| iFrames | ✓ | Fully supported |
| <video> tag | ✓ | Fully supported |
| Custom Tailwind CSS | ✓ | Scoped to your HTML block |
| Interactive widgets (ticker tape, Senja, X posts, YouTube) | ✓ | Test in Preview to confirm behavior |
| <!DOCTYPE>, <html>, <head>, <body> tags | ✗ | Full document structure not allowed |
| Global CSS resets (\*, body, html) | ✗ | May break page layout |
| Viewport-controlling styles (100vh, position: fixed) | ✗ | May conflict with page structure |

> Because custom HTML allows you to import content created outside of the beehiiv ecosystem, beehiiv cannot guarantee that it will function or appear as expected. Always test your HTML in preview before publishing.

---

## Adding an HTML block to your site

1. From the left panel, go to **Website > Overview**, then select **Edit website in Advanced builder**. The Advanced builder will open with your site on the canvas.
2. Navigate to the page and section where you want to add your custom HTML.
3. Click the **+ icon** in the left panel to open the Elements modal. Under **Advanced blocks**, select **HTML** and drag it onto the canvas.  
     

   [IMAGE 1: img01.png alt='']

### Using AI to configure the HTML

4. With the HTML block selected on the canvas, click on **Configure** in the right design panel to open the code editor.  
     

   [IMAGE 2: img02.png alt='']
5. The HTML modal will open on the AI HTML Block option. Describe what you want to create on the right, and see the preview on the left.   
     

   [IMAGE 3: img03.png alt='']

     
   The AI will ask you questions to ensure you get exactly what you want. As you chat, you’ll be switched over to the **Code tab**, where your custom code will populate.   
     

   [IMAGE 4: img04.png alt='']
6. Return to the preview tab to see your new custom code creation in action. If you like what you see, click on **Save** to return to your canvas, or continue chatting until satisfied.   
     

   [IMAGE 5: img05.png alt='']

     
   To start over, simply click on **Reset**.   
     

   [IMAGE 6: img06.png alt='']

     
   For more on using AI in the Advanced Website Builder, read [Using AI chat in Advanced Website Builder](https://beehiivhelp.zendesk.com/hc/en-us/articles/36309935373591).

### Using your own HTML code

7. If you prefer to code manually, click into the **Code tab**. Enter your code, and when it’s as you prefer, return to the **Preview tab** to test how your code renders.   
     

   [IMAGE 7: img07.png alt='']
8. Once you’re happy with your code snippet, click on **Save** to return to your canvas.

> Always use **Preview** mode to test your HTML before publishing. Interactive elements do not execute inside the editor itself — only in **Preview** and **Live** mode. For more details on using the Advanced Website Builder, see [Customizing your site in the Website Builder.](https://beehiivhelp.zendesk.com/hc/en-us/articles/29745846234647)

---

## Structural requirements to consider

HTML blocks are not full web pages — [they are fragments injected into an existing page](https://beehiivhelp.zendesk.com/hc/en-us/articles/36109458207255). Keep the following requirements in mind when writing your code.

### Use a single container div

Your HTML must begin with a single container <div> that wraps all of your content and styles. This keeps your code scoped and prevents it from affecting other elements on the page.

### No full document structure

Do not include <!DOCTYPE>, <html>, <head>, or <body> tags. These are already part of the page your HTML block lives within, and including them will cause rendering issues.

### Avoid global CSS resets

Styles that target \*, body, or html can override the rest of your site's design. Always scope your styles to your container class to avoid unintended side effects. Similarly, avoid viewport-controlling styles like 100vh or position: fixed, as these may conflict with the overall page structure.

### Adding stylesheets

The HTML block does not support a <head> tag, so you cannot link external stylesheets using the standard document <head> approach. As a workaround, you can add <link> tags directly inside your HTML block.

---

## Character and size limits

The editor has a 50,000 character limit, which applies to the total content in the editor — not to individual HTML blocks. Very large HTML blocks may also experience rendering issues independently of this limit.

> If you're working with a large or complex HTML embed, try splitting it across multiple HTML blocks on your page. This can help avoid rendering issues and makes your code easier to manage.

---

## Frequently asked questions about HTML blocks in the Advanced Website Builder

Can I use iFrames in the Advanced Website Builder?

Yes. iFrames are fully supported in HTML blocks in the Advanced Website Builder. Note that iFrame behavior differs from the legacy builder. If you're [migrating from a legacy site](https://beehiivhelp.zendesk.com/hc/en-us/articles/37899364248983), be sure to test your iFrame embeds in Preview before publishing.

My styles are affecting other parts of the page. How do I fix this?

Scope all of your styles to a unique class on your container <div> and avoid global CSS selectors like \*, body, or p to keep your styles contained to your HTML block only.

How do I add an external stylesheet?

You can include a <link> tag directly inside your HTML block to add an external stylesheet. You don't need to place it inside a <head> tag. The browser will process it regardless of its position in the block.

Can I use Tailwind CSS in HTML blocks?

Yes, custom Tailwind CSS is supported in HTML blocks in the Advanced Website Builder.

My HTML block looks broken in the editor, how do I fix it?

If your HTML block includes interactive elements, it may not render fully in the editor. This is expected behavior. Switch to **Preview** to see how your block will look and behave on the live site.