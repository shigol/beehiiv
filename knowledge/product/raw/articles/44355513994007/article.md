# Getting started with the beehiiv WordPress plugin
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/44355513994007-Getting-started-with-the-beehiiv-WordPress-plugin
Category: Integrations & API > Section: Native Integrations
Updated: 2026-10-19T15:43:02Z  Images: 17

The official beehiiv plugin connects your WordPress site to your beehiiv account so you can create posts in the WordPress block editor and send them to your newsletter subscribers through beehiiv. Write once in WordPress, publish to your site, and queue the same post for delivery as a newsletter, without copying content between platforms.

The plugin works with both versions of WordPress. Which one you have depends on how your site is hosted:

* **WordPress.com**: A hosted service where WordPress manages your hosting, updates, and security for you. To install plugins, you need a WordPress.com plan that supports them. [Get the plugin on WordPress.com](https://wordpress.com/plugins/beehiiv).
* **WordPress.org**: The free, open-source WordPress software that you install with your own hosting provider (often called self-hosted WordPress). You can install any plugin from the WordPress plugin directory. [Get the plugin on WordPress.org](https://wordpress.org/plugins/beehiiv/).

**Not sure which one you have?** If you pay WordPress.com for your site, you’re on WordPress.com. If you pay a separate hosting company, you’re most likely on WordPress.org.

[IMAGE 1: img01.png alt='']

---

## What you can do with the plugin

Once it’s connected, the plugin lets you run your newsletter workflow without leaving WordPress.   
  
You can:

* Create posts in WordPress and publish or schedule them as newsletters through beehiiv.
* Manage newsletter settings directly from the block editor.
* Add a beehiiv newsletter signup form to your website.
* Include sponsored content in your newsletters with the Advertisement block.

---

## Requirements

Before you install the plugin, make sure your site and beehiiv account meet these requirements:

* WordPress 6.8 or later.
* PHP 7.4 or later.
* An active beehiiv account on the [Pro or Enterprise plan](https://www.beehiiv.com/pricing).

> You’ll also need the right WordPress permissions. To install and set up the plugin, you need a role that can install plugins, such as Administrator.

---

## How to set up a post template in beehiiv

The plugin uses a [beehiiv post template](https://beehiivhelp.zendesk.com/hc/en-us/articles/30974963947031) as the starting point for every newsletter it sends, so set one up before you connect. Create a dedicated template for WordPress and leave it empty except for a header logo. Content from WordPress is added below whatever is already in the template.

[IMAGE 2: img02.png alt='']

[IMAGE 3: img03.png alt='']

> For testing, create an internal test segment and select it as the audience in the [post template](https://beehiivhelp.zendesk.com/hc/en-us/articles/30974963947031) so test sends only go to yourself or the internal team.

[IMAGE 4: img04.png alt='']

---

## How to install and connect the plugin

Setup takes a few minutes. You’ll install the plugin, connect it to your beehiiv account, and choose which publication and template to send from.

1. From your WordPress dashboard, go to **Plugins** > **Add New Plugin**, search for **beehiiv**, then click **Install Now** and **Activate**.

   > On self-hosted WordPress (WordPress.org), you can also upload the plugin files to the /wp-content/plugins/beehiiv/ directory and activate the plugin from the **Plugins** screen.

[IMAGE 5: img05.png alt='']

2. Go to **beehiiv** in the WordPress admin sidebar to open the plugin settings.

[IMAGE 6: img06.png alt='']

3. Click **Connect to beehiiv**. You'll be redirected to beehiiv to sign in and authorize the connection. When you return to WordPress, your account will be connected.

[IMAGE 7: img07.png alt='']

[IMAGE 8: img08.png alt='']

4. Select your **Publication** and your **Post template** (choose the empty template you set up earlier).

[IMAGE 9: img09.png alt='']

> When you connect your account, the plugin securely authorizes with beehiiv. When you send a post as a newsletter, the post content and its newsletter settings are sent to beehiiv to create and deliver the email. See the [beehiiv Terms of Use](https://www.beehiiv.com/tou) and [Privacy Policy](https://www.beehiiv.com/privacy) for details.

---

## How to send a WordPress post as a newsletter

Once the plugin is connected, any WordPress post can also go out as a newsletter. You choose this for each post, so nothing is sent unless you turn it on.

1. Create or edit a post in the WordPress block editor.
2. Open the **beehiiv** panel in the editor sidebar.
3. Turn on **Send to newsletter**.
4. Publish or schedule the post as usual. The post is queued for delivery through beehiiv when you publish, or on the scheduled date you choose.

[IMAGE 10: img10.png alt='']

> Don't want to send the full post by email? Enable snippet mode in the Wordpress beehiiv post settings panel to send a teaser with a link to the full post on your website.

[IMAGE 11: img11.png alt='']

---

## Supported blocks

Not every WordPress block has a beehiiv equivalent. When you send a post as a newsletter, the plugin includes the post's featured image and converts the following WordPress blocks into native beehiiv content, which you can edit in beehiiv if needed:

* Heading
* Paragraph
* Image
* List
* Table
* Quote
* Pull quote
* Embed
* Media & Text
* Buttons
* Separator

The editor warns you about any unsupported blocks before you publish, so you can adjust your content before it's sent.

[IMAGE 12: img12.png alt='']

---

## Adding a newsletter signup form to your site

The plugin includes a signup form block you can add to your pages and posts so visitors can subscribe to your publication directly from your WordPress site. The form connects to beehiiv, and new signups are added to your beehiiv audience.

**How to add a signup form block to your WordPress site**: In the block editor, type **/beehiiv** and select the **[block name]** block.

[IMAGE 13: img13.png alt='']

[IMAGE 14: img14.png alt='']

> If you want a signup form on a site that doesn't use this plugin, or on a non-WordPress platform, you can use an embedded subscribe form instead. See [Creating an embedded subscribe form](https://beehiivhelp.zendesk.com/hc/en-us/articles/12977090590487).

---

## Including sponsored content in your newsletters

Use the Advertisement block to include sponsored content in the newsletter version of your post. The Advertisement block is for newsletter content only: it's visible in the editor but does not render on the front end of your website.

1. In beehiiv, accept the ad opportunities you want to run and make sure they’re enabled for the Send API. The plugin sends posts to beehiiv through the Send API, so only ads enabled for it appear in WordPress.

   [IMAGE 15: img15.png alt='']
2. In the WordPress block editor, type **/beehiiv advertisement** to add the **Advertisement** bloc

   [IMAGE 16: img16.png alt='']
3. Select the approved ad you want to include.  

   [IMAGE 17: img17.png alt='']

---

## How the plugin fits with other beehiiv and WordPress workflows

beehiiv connects with WordPress in a few different ways. Here's when to use each:

* **This plugin:** You write in WordPress and want the same post delivered as a beehiiv newsletter.
* **Sending beehiiv posts to WordPress:** You write in beehiiv and want posts pushed to your WordPress site automatically. Refer to [Sending beehiiv posts to an external CMS](https://beehiivhelp.zendesk.com/hc/en-us/articles/37992518472215) for more details.
* **Moving off WordPress:** For a one-time migration of your content into beehiiv, read [How to import previous content into beehiiv](https://beehiivhelp.zendesk.com/hc/en-us/articles/14492963813143).
* **Syndicating with RSS:** To display beehiiv posts on your site, or feature your site's posts inside beehiiv newsletters, see [How to enable and use RSS](https://beehiivhelp.zendesk.com/hc/en-us/articles/9363537272215).

---

## Frequently asked questions about the beehiiv WordPress plugin

Which WordPress blocks are supported in newsletters?

The plugin converts common content blocks, including headings, paragraphs, images, lists, tables, quotes, pull quotes, embeds, media & text, buttons, and separators. The editor will warn you about any unsupported blocks before you publish.

Can I send only a teaser instead of the full post?

Yes. Turn on **Snippet newsletter** in the beehiiv panel in WordPress to send part of your post with a **Read More** button that links to the full post on your website.

To choose where the teaser ends, add a **More** block to your post at that point. Everything above the More block goes in the newsletter, and subscribers click **Read More** to read the rest on your site.

Does the Advertisement block appear on my website?

No. The beehiiv Advertisement block is for newsletter content only. It's visible in the editor but does not render on the front end of your site.

Why don't I see the beehiiv panel in the WordPress editor?

The beehiiv panel appears in the WordPress editor sidebar for posts, and it's only shown to users who can publish posts. If you're editing a different content type or your WordPress role can't publish posts, the panel won't appear.