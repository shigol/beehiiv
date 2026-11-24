# SEO settings for your website
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/37100791400727-SEO-settings-for-your-website
Category: Website Builder > Section: Settings
Updated: 2026-11-17T15:35:38Z  Images: 8

Search engine optimization (SEO) settings help control how your website appears in search results and on social platforms. In beehiiv, you can manage discoverability, metadata, and social previews from your website settings, no external tools required. These settings apply to your whole website, whether your live design uses the Website Builder or the Advanced Website Builder.

This article explains where to find your SEO settings and how to configure them to improve search visibility, social sharing, and indexing, then wraps up with FAQs.

---

## Where to access your website SEO settings

1. From the left panel, go to **Website > Settings**.
2. Your site settings will open on the **General** page. From the left panel, click **SEO & sharing**.  

   [IMAGE 1: img01.png alt='']

---

## Control whether your site is discoverable on the web

At the top of your SEO settings, you’ll see the **Discoverable on the web** toggle. This global option is enabled by default and allows search engines and AI crawlers to index your site.

Keeping this on is recommended if you’re optimizing for growth and visibility, including indexing for search engines and large language models (LLMs).

If you’d prefer to block crawlers entirely, you can toggle this option off.  

[IMAGE 2: img02.png alt='']

---

## Choose your post schema type

Below the Discoverable on the web toggle, you'll find **Post schema type**. This controls the schema.org markup search engines use to understand what kind of content your posts are, which can affect how they're categorized and displayed in search results.

To set it:

1. Open the **Post schema type** dropdown.  

   [IMAGE 3: img03.png alt='']
2. Choose the option that fits your content:
   * **Article (Default)**: General-purpose schema, works for most publications.
   * **News Article**: Recommended if you run a news site, can improve visibility in Google News.
   * **Blog Post**: Best suited for blog-style content.
3. Your selection saves automatically.

This setting controls the default schema type applied to every post on your site. If a specific post needs a different type, or you want to add other schema types like FAQ, Recipe, or Event to that post, use the **AEO settings** section found in that post's Web tab instead. Read [Custom structured data (JSON-LD) for your posts](https://beehiivhelp.zendesk.com/hc/en-us/articles/42869197607703) for the full list of supported types and how the per-post override works alongside this setting.

---

## Override discoverability for an individual page

The Discoverable on the web toggle at the top of your SEO settings applies to your entire site, but you can also control it on a per-page basis. If either the site-wide or page-specific settings have the toggle turned **OFF**, discoverability will be turned off for that page.

This means:

* If the global toggle is **ON** but you turn discoverability **OFF** for a specific page, that page will not be indexed even while the rest of your site remains discoverable.
* If the global toggle is **OFF** but you turn discoverability **ON** for a specific page, that page will still be excluded as a page can opt into discoverability being turned off independently, but cannot opt out of a global setting.

To configure discoverability for an individual page, use either of these paths:

To configure discoverability for an individual page, open **Page settings** either way:

* **From the Settings icon**: Click **Settings > Page settings**,choose the page from the list on the left, and look under **Search engine indexing**.  

  [IMAGE 4: img04.png alt='']
* **From the Pages menu**: Click the **3 dots menu** next to the page you want to adjust and select **Settings**. This opens the same Page settings modal without leaving the builder.  

  [IMAGE 5: img05.png alt='']

Either path opens the modal directly in your current editing session, so you can flip between pages without navigating away.

> If a page on your site is not appearing in search results despite the global discoverability setting being on, check whether that page has discoverability turned off at the page level. Page-level settings are independent of the global toggle and are easy to miss.

---

## Additional control with Cloudflare AI Crawl Control

Pro and Enterprise plan users with a custom domain have even greater control over discoverability. AI Crawl Control lets you decide which bots can access your beehiiv website, so you stay in control of how your content is used.  
  
For more info, read [How to control which AI crawlers access your content](https://beehiivhelp.zendesk.com/hc/en-us/articles/41416948596119).

---

## Adjust your site’s metadata

Metadata helps search engines understand and display your website in search results.  
  
You can customize:

* **Meta title:** Defaults to your publication name. We recommend keeping this under 70 characters.
* **Meta description:** Defaults to your publication description. We recommend keeping this under 156 characters.
* **Search engine result preview:** Shows how your meta title and description may appear in Google search results.

[IMAGE 6: img06.png alt='']

---

## Verify and customize how your site appears on X and Facebook

You can control how your site looks when shared on X (Twitter), Facebook, Bluesky, and other platforms.

The **X** settings remain separate and include a **Username** field for your handle.

The **Open Graph (Facebook, Bluesky, etc.)** settings apply to Facebook, Bluesky, and any other platform that reads Open Graph tags. Available fields:

* **Image:** The image shown when your site is shared.
* **Title:** The headline displayed in the social preview.
* **Description:** The supporting text is shown beneath the title.
* **Preview:** A live preview showing how your site will appear on X or Facebook. Use the preview to verify your metadata is configured correctly before external crawlers or social platforms fetch it.

[IMAGE 7: img07.png alt='']

---

## Site map overview

Every site created with the beehiiv Website Builder includes an automatically generated site map (.xml file). Site maps help search engines crawl your site more efficiently by providing a structured list of your pages. No setup is required, your site map is created and maintained automatically; simply click the **copy icon** to use or save it.

[IMAGE 8: img08.png alt='']

---

## SEO metadata vs. footer social links

The SEO settings on this page control how your site appears in search results and when shared as a link on social platforms. They are separate from the social media icon links that appear in your newsletter footer and on your website.

To add or update your footer social links (Facebook, X, Instagram, LinkedIn, and others), go to **Website > Builder > Settings icon > Site settings >** [**Socials**](https://app.beehiiv.com/website_builder_v2/settings/socials).

---

## Frequently asked questions about website SEO

How long does it take for SEO changes to appear in search results?

SEO updates don't appear instantly. Search engines need time to recrawl and reindex your site after changes are made. This can take anywhere from a few days to several weeks, depending on the search engine and your site's activity.

Do I need to submit my sitemap manually?

No. beehiiv automatically generates a sitemap for every website built with the Website Builder. Search engines can discover it on their own, though submitting it manually via tools like [Google Search Console](https://www.beehiiv.com/support/article/14493016904983-google-search-console-ownership-verification-and-indexing-setup-for-seo) can help speed up indexing.

Will turning off 'Discoverable on the web' hide my site completely?

Turning this option off prevents search engines and AI crawlers from indexing your site, but it does not password-protect or restrict direct access. Anyone with the direct URL can still view your site.

Can I set different SEO titles and descriptions for individual pages?

Yes. Page-level settings override your site-wide SEO defaults, and you can reach them from either the **Settings icon > Page settings** or the **Pages panel > 3 dots menu > Settings** — both open the same Page settings modal for that page.

Can I use a different schema type for just one post?

Yes, if you are on a Pro or Enterprise plan, you have access to more detailed AEO settings. Post schema type on this page sets your site-wide default. To override it for a single post, or to add other schema types like FAQ, Recipe, or Event to that post, use the AEO settings section in that post's **Web** tab. See [Custom structured data (JSON-LD) for your posts](https://beehiivhelp.zendesk.com/hc/en-us/articles/42869197607703) for details.

Does changing my SEO settings affect email deliverability?

SEO settings don't directly impact email sending or inbox placement. However, improving your website's SEO can help drive higher-quality organic traffic and subscriber growth over time, which can indirectly support deliverability by attracting more engaged readers.

Will SEO changes affect existing links or subscribers?

No. Updating SEO metadata does not change your URLs, subscriber data, or site structure. It only updates how your site is described and previewed by search engines and social platforms.

How do I verify that my Open Graph and Twitter metadata are configured correctly?

Use the built-in **Preview** in each section (under **X** and under **Open Graph**) to see exactly how your title, description, and image will appear when your site is shared. The preview reflects your saved settings and is the fastest way to confirm your metadata looks right before social platforms or external crawlers read it.

If the preview looks correct but a shared link on a social platform still shows old metadata, the platform may have cached a previous version of your page. Cache refresh timelines vary by platform and are outside beehiiv's control.

> The metadata configured here controls how your site appears in search results and social link previews. It is separate from the social media links that appear in your newsletter footer and website. To manage those, go to **Website > Settings >** [**Socials**](https://app.beehiiv.com/website_builder_v2/settings/socials).