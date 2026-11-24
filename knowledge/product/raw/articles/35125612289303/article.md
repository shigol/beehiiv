# Website redirect options
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/35125612289303-Website-redirect-options
Category: Website Builder > Section: Settings
Updated: 2026-11-17T15:36:04Z  Images: 18

> paid plans

Redirects guide subscribers and search engines from an old URL to the correct one. They’re important for maintaining SEO authority and ensuring visitors always land on the right page, especially if you’ve updated a page URL or [migrated from the Legacy Website Builder](https://www.beehiiv.com/support/article/34881541755287-how-to-migrate-your-legacy-website-to-the-new-builder-part-1).

Redirects are created automatically when you change page slugs or paths, and you can also build custom redirects, set up wildcard rules, and manage 404 fallbacks. Redirects apply to your whole website, whether your live design uses the Website Builder or the Advanced Website Builder.

The number of redirects you can create depends on your [beehiiv plan](https://www.beehiiv.com/pricing):

|  |  |
| --- | --- |
| **Plan** | **Redirects** |
| **Lite** | 10 |
| **Pro** | Unlimited |
| **Enterprise** | Unlimited |

> Automatic redirects, created when you change a custom page's URL, don't count toward this limit.

In this article, you’ll learn:

* [What the different redirect methods available are.](#h_01K5SS9BXNCCC4QKS1WTA35XFZ)
* [How automatic redirects work when you change page URLs.](#h_01K5SS9BXSTHTV4J0ZA5QDTB3C)
* [How to create and manage manual redirects.](#h_01K5SST38PVYDQ7FREJXSXMJVC)
* [How to set up 404 redirects for a better subscriber experience.](#h_01K5SST38FHH1Q618TXHYGASAX)
* [How to use wildcard patterns and test your redirects.](#h_01K5SSZ6EA6QKJ3H3VGV4Z7KV0)

> Redirects take effect immediately on your published site. Make sure to test your redirect patterns, then update internal links and publish your site before creating your redirect (all explained below).

---

## Types of redirect methods

There are 3 methods to build redirects within beehiiv:

* **Automatic**: Redirects that are automatically created for you when you change a custom page slug. For example, if you update /untitled to /untitled123, the original /untitled URL will automatically redirect to the new one.
* **Manual**: Custom redirects you create from the **Redirects** page in your website settings. They can be simple one-to-one redirects or advanced wildcard patterns.
* **404 redirects**: A 404 is a fallback destination you can set for visitors who land on a missing page. This improves subscriber experience and helps maintain SEO authority.

---

## Changing a custom page URL creates an automatic redirect

When you update the URL of a custom page, a redirect will be automatically created, no extra steps needed. This ensures your existing links continue to work.

> Automatic redirects only apply to custom pages in the Website Builder or the Advanced Website Builder. If you’re migrating from the Legacy Website Builder, you’ll need to rebuild your custom pages first. Once they’re live, redirects will work for any changes you make moving forward.

To change a custom page URL:

1. From the left panel, click on **Website**.
2. Open the [**Website settings**](https://app.beehiiv.com/website_builder_v2/settings).  
     

   [IMAGE 1: img01.png alt='']
3. From the left settings panel, scroll down and select a custom page you want to create a redirect for.

   > Redirects only work for custom pages. You won’t be able to change the URL or create a redirect for default or dynamic pages, so be sure to scroll down past both default and dynamic pages to select a custom page.

   [IMAGE 2: img02.png alt='']
4. Under the Page Settings, update the **Title** and enter a new **URL**.

   > Redirects are automatic upon entering them here. The new URL goes live immediately, and the old URL will automatically redirect to the new one

   [IMAGE 3: img03.png alt='']
5. Once added, your fully updated URL will display below the URL text field for reference.  
     

   [IMAGE 4: img04.png alt='']
6. Afterward, the redirect will be logged in the **Manage redirects** **tab** of your [Redirects dashboard](https://app.beehiiv.com/website_builder_v2/settings/redirects).   
     

   [IMAGE 5: img05.png alt='']

---

## How to use 404 redirects

A 404 redirect lets you set a fallback destination when someone lands on a page that doesn’t exist; for example, if you remove a page, rename a URL, or a subscriber mistypes a link. Setting up a 404 redirect helps prevent dead ends and protects your SEO.

On your publication site, you can choose to have your 404 redirect to your homepage, or set a custom 404 landing page for more control over the subscriber experience.

> If you are receiving a 404 error or your page is redirecting unexpectedly, verify that all of your [pages have been published](https://beehiivhelp.zendesk.com/hc/en-us/articles/34055410040727).

To set up a 404 redirect:

1. From the left panel, click on **Website**.
2. Open the **Website settings**.  
     

   [IMAGE 6: img06.png alt='']
3. From the left panel, click on **Redirects**.   
     

   [IMAGE 7: img07.png alt='']
4. Under **404 Redirect**, enter your preferred redirect URL. Make sure that you enter the full URL, including https://.   
     

   [IMAGE 8: img08.png alt='']
5. Your changes will save automatically. Once added, any visitor who reaches a 404 page will be redirected to your chosen destination.

> If subscribers are reporting that your unsubscribe link leads to a 404 error, this is usually a sign of a domain or publication URL misconfiguration rather than a missing redirect. First, confirm that your custom domain is correctly connected and that your publication's pages are published. If everything looks correct but the error persists, setting up a 404 redirect to your homepage or a relevant landing page will prevent subscribers from hitting a dead end in the meantime. If the underlying issue isn't resolved after checking your domain settings, please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).

---

## Managing redirects from your dashboard

After creation, the Redirects dashboard in your website settings gives you full control to build, edit, enable, disable, or delete any redirect.

To manage redirects:

1. From the left panel, click on **Website**.
2. Open the **Website settings**.  
     

   [IMAGE 9: img09.png alt='']
3. From the left panel, click on **Redirects**.   
     

   [IMAGE 10: img10.png alt='']
4. Your Redirects dashboard will open on the **Manage redirects** **tab** where you can see all the redirects you’ve created.  
     

   [IMAGE 11: img11.png alt='']

     
   Each redirect includes:

* **Old Path**: The original URL before the redirect.
* **New Path**: The new URL the redirect points to.
* **Method**: How the redirect was created (auto, manual, or 404).
* **Type**: Displays the type of redirect. A 301 permanent redirect notifies search engines the page has permanently moved.
* **Created Date**: The date you created the redirect.

---

### Redirect edit options

From the **Manage redirects** **tab**, you can enable or disable a redirect by toggling it on or off.  
  

[IMAGE 12: img12.png alt='']

  
To the right of each toggle, you’ll see options to **Edit** or **Delete** each redirect.   
  
**Edit** a redirect’s path by clicking the **pencil icon**. Once finished, click on **✓ Update redirect** to save changes.  
  

[IMAGE 13: img13.png alt='']

  
**Delete** a redirect by clicking the **trashcan icon**, then confirm again by clicking **Delete**.  
  

[IMAGE 14: img14.png alt='']

> Deleting a redirect is permanent. If you’re unsure, disable it instead for a reversible option.

---

## Building a redirect

From your [Redirects dashboard](https://app.beehiiv.com/website_builder_v2/settings/redirects), you can use the **Build redirect** tab to create new redirects, including simple path-to-path mappings to more complex, dynamic wildcard rules.

To build a redirect:

1. Enter your **old path** and **new path**.
2. Click on **✓ Build redirect** to finalize.  
     

   [IMAGE 15: img15.png alt='']

---

## How simple redirects work

Simple redirects function like automatic ones, but give you more flexibility to customize your redirect strategy.

Here are a few examples of simple redirects:

* Old path: /products/old-item → New path: /products/new-item
* Old path: /old-page → New path: /parent-page/new-page

---

## How wildcard patterns work

Wildcard patterns let you redirect groups of related URLs without creating individual rules for each one. They’re especially useful for date-based URLs or when migrating a blog.

In beehiiv, you can use \* as a placeholder to match any path segment (the text between slashes). Each \* becomes $1, $2, and so on in your new path. You can combine multiple wildcards to capture multiple segments.

Here are a few wildcard examples:

### Single wildcard:

* **Old path**: /blog/\*
* **New path**: /articles/$1
* **Result**: /blog/my-awesome-post → /articles/my-awesome-post

### Multiple wildcards:

* **Old path**: /\*/\*/\*/\*/
* **New path**: /p/$1-$2-$3-$4
* **Result**: /2024/01/15/my-post → /p/2024-01-15-my-post

### Mixed wildcards:

* **Old path**: /docs/\*/guides/\*
* **New path**: /help/$1/$2-guide
* **Result**: /docs/api/guides/authentication → /help/api/authentication-guide

---

## Testing your patterns and redirects

The **Test patterns** **tab** in your [Redirects dashboard](https://app.beehiiv.com/website_builder_v2/settings/redirects) provides a sandbox environment to test and verify that your redirects work as expected, which is especially helpful for wildcard patterns.  
  
To test a redirect:

1. Enter a **test path** in the text field.
2. Click on the **Test** button.  
     

   [IMAGE 16: img16.png alt='']

     
   Your path will be tested against your existing redirects. If no redirects match the test path, you’ll get a message confirming that the visitor would see a 404 error.   
     
   From there, you can:

* Create a new redirect.
* Adjust an existing redirect.
* Configure a specific 404 redirect instead.  
    

  [IMAGE 17: img17.png alt='']

If the redirect does match an existing redirect, you’ll see:

* Which rule it matches.
* The resulting redirect destination.
* Any captured wildcard values (for example, $1 = “my-awesome-post”)

**[IMAGE 18: img18.png alt='']**

---