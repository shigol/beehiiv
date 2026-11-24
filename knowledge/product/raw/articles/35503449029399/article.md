# Frequently asked questions about posts
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/35503449029399-Frequently-asked-questions-about-posts
Category: Newsletter > Section: Writing & Publishing
Updated: 2026-11-02T17:17:07Z  Images: 7

When writing, editing, or publishing posts in beehiiv, a few common questions can come up. We’ve compiled answers to help you quickly troubleshoot and move forward with confidence.

Can I duplicate a post?

Yes, you can duplicate any post, whether it's a draft or already published. Duplicated posts keep the original's style, formatting, and audience settings, and appear in your Posts list as a new draft with a number added to the title like so: (1).      
To duplicate a post:

1. Go to **Posts** from the left sidebar.
2. Find the post you want to duplicate.
3. Click the **3 dots menu** for the post and select **Duplicate post**.

[IMAGE 1: img01.png alt='']

> From the 3 dots menu for each published post you can: view post details, edit, duplicate, or share the post, save it as a template, copy the post URL, access a gift link to paid content (for paid plans), and archive or delete the post.

How will I know if my email/post is too large to send smoothly?

While working in the [Compose tab of the Post Builder](https://www.beehiiv.com/support/article/31326914767639), you'll see an **email size icon** at the top of the screen. This indicator shows how close your email is to the size threshold for Gmail clipping (which occurs at 102KB).  
  
If your email approaches or exceeds this limit, you may see a warning to help you reduce the size before publishing.

[IMAGE 2: img02.png alt='']

For tips on keeping your email under the limit, see our guide: [Ways to manage email weight and avoid Gmail clipping](https://www.beehiiv.com/support/article/4413255394583).

Why does my formatting change when I forward an email?

Email formatting can shift when forwarded due to differences in:

* Email clients (e.g. Gmail vs. Outlook).
* Devices (desktop vs. mobile).
* Browsers or added content.

These differences can affect how rich content (like images, media blocks, or styled text) is rendered. This is a common email behavior and not specific to beehiiv. For more information, check out: [Reasons why images may not load for some subscribers](https://www.beehiiv.com/support/article/13092274099735).

Why do some of my embed links appear blank?

When you paste a full URL into a post, beehiiv tries to generate a native embed preview using metadata from the linked page.

Here is an example:

[IMAGE 3: img03.png alt='image2.png']

In some cases, however, the embed may appear blank, with missing fields like the title, description, or image. This happens when the website you're linking to does not make its page data available for embeds. Some websites and site builders restrict access to metadata, which prevents beehiiv from generating a full preview.

If the embed appears blank or missing key info (like a title, image, or description), it's usually because:

* The linked website restricts access to metadata, or
* You're using a link shortener (like Bitly or Linkly), which obscures the source.

Like in this example:

[IMAGE 4: img04.png alt='image1.png']

> beehiiv does not support external link shorteners or trackers like Bitly or Linkly. These services can block or obscure the data needed to generate embed previews.

If your embed appears blank, you can manually edit the fields. Just click into the embed preview and add your own title, description, or image as needed.

Can I add my own custom privacy policy?

Not yet. Every publication includes a default beehiiv privacy policy, shown at the bottom of published posts. At this time, custom privacy policies aren’t supported, but this is on our roadmap.

All post privacy links point to: <https://www.beehiiv.com/privacy>.  
  

[IMAGE 5: img05.png alt='']

Why am I getting a CORS error when embedding a form in a post?

If you're seeing a CORS (Cross-Origin Resource Sharing) error after embedding a custom form directly into a beehiiv post, it's likely due to browser security restrictions that prevent requests to external APIs from unapproved sources.

**This usually happens when:**

* You're embedding a third-party or self-hosted form that submits data directly to an API.
* The form attempts to send data from the post's frontend (in the browser) to a backend service (like the beehiiv API) without proper authorization or CORS configuration.

[IMAGE 6: img06.png alt='']

### What causes the error

Modern browsers block cross-origin requests unless explicitly allowed by the server receiving the request. The [beehiiv API](https://developers.beehiiv.com/welcome/getting-started) enforces CORS policies to protect your data and prevent unauthorized access. If your form tries to send data directly to the beehiiv API using client-side JavaScript, the request will be blocked, and your API key would be exposed in the process, which is a security risk.

### How to resolve it

To prevent CORS issues follow these guidelines:

* Avoid sending requests directly to the beehiiv API from the browser.
* Instead, route the form submission through your own backend server, which acts as a secure proxy.
* Use your server to store and use your API key safely.
* Configure CORS on your server to allow requests from your frontend or domain.

This setup keeps your API key private and avoids browser-level CORS restrictions.

Can I make updates to my posts in bulk?

Yes. From the [Posts page](https://app.beehiiv.com/posts), select the posts you wish to take an action on, then use the **Bulk actions** dropdown to make the following updates on your selected posts:

* Add or remove tags.
* Add or remove authors or guest authors.
* Archive or Unarchive posts.
* Show or hide posts from your website.
* Delete posts.

[IMAGE 7: img07.png alt='']

Can I update SEO metadata for multiple posts at once?

Not currently. SEO metadata, including meta titles, descriptions, and Open Graph fields, must be edited individually for each post. To update a post's SEO settings, open the post, navigate to the Web tab, and scroll to the SEO Settings section. To make other bulk updates across multiple posts, go to Posts from the left panel, select the posts you want to update, and use the Bulk Actions dropdown. Bulk actions support adding or removing tags, adding or removing authors, archiving, and showing or hiding posts from your website.