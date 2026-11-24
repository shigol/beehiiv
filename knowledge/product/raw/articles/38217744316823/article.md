# Adding a content gate or email capture in Advanced Website Builder
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/38217744316823-Adding-a-content-gate-or-email-capture-in-Advanced-Website-Builder
Category: Website Builder > Section: Growth & Conversion Tools (Advanced Website Builder)
Updated: 2026-11-23T16:45:28Z  Images: 16

> This article covers the Advanced Website Builder, which is continuously evolving based on customer feedback. Some details shown here may differ from what you see in-app.

Content gating and email capture popups (sometimes called signup popups or signup modals) help you convert website visitors into subscribers when they read the web version of your newsletter posts.

For popups on your posts, you can choose between:

* **Content Gate:** Requires visitors to subscribe or sign in before they can read your post.
* **Email Capture popup:** Keeps your post readable, but shows a popup encouraging visitors to subscribe or sign in.

Both options are configured from the Post page in the Advanced builder. In this article, you’ll learn how to set either option as the default for your web posts, explore ways to customize the design, and enable or disable them for individual posts and content sections when needed. You’ll also find troubleshooting tips and answers to common questions at the end of the guide.

> This article covers signup and gating options for post pages. To add gating or signup options to your homepage, product pages, or other site pages, use the Advanced Website Builder to add a conversion block (such as a Full gate popup, Inline gate popup, Email capture popup, or Subscribe form) directly to the page canvas. You can also use the Globals tab to customize the built-in Login modal and Signup modal. These site-wide modals that appear when visitors click a Login or Sign Up button anywhere on your site. See [Customizing your site in Advanced Website Builder](https://beehiivhelp.zendesk.com/hc/en-us/articles/29745846234647) for an overview.

To get to the Advanced Website Builder, go to **Website > Overview**, then select **Edit website** or **Edit website in Advanced builder**, depending on what your Overview shows.

---

## Understanding your post capture options

There are 3 possible settings for how visitors access your web posts: Content Gate, Email Popup, or None.

### Content Gate

Visitors must subscribe or sign in to your publication site to read the post content. This option is best when growing your subscriber list is the highest priority.  
  

[IMAGE 1: img01.png alt='']

### Email Capture popup

Your post remains accessible to everyone, but a popup encourages visitors to subscribe or sign in. This option is best when you want to keep content available while still collecting new subscribers.  
  

[IMAGE 2: img02.png alt='']

### None

No gating or popup is applied. Your posts remain fully accessible to anyone with the link. This option works best when you want your content to be available to all without any restrictions.

> The Content Gate and Email Capture popups described in this section require visitors to subscribe or sign in (free or paid). They do not restrict posts to paying subscribers only. To limit a post to paid subscribers, set the **Web Audience** in the post's **Audience** tab in the Post Builder. See [How to add and use paywalls for paid subscriptions](https://www.beehiiv.com/support/article/9363839870743) for details.

---

## How to set up your default content gate or email capture popup

Content gating and email capture are managed from the **Post page** of your website.

1. From the Advanced builder, click the **Pages** icon in the left toolbar, then select **Post**.  
     

   [IMAGE 3: img03.png alt='']

   > The pages available in your Advanced Website Builder depend on the options you [selected during onboarding](https://beehiivhelp.zendesk.com/hc/en-us/articles/29730433807767). If you don’t see the Post page and want to include it, click **+ Add page** to add it to your site.  
   >   
   >
   > [IMAGE 4: img04.png alt='']
2. While on the Post page, click the **Layers** **icon** in the left toolbar.  
     

   [IMAGE 5: img05.png alt='']
3. In the Layers menu, locate the **Popups** section. Open the **3 dots menu** next to the popup you want to configure, choose from **Content Gate** or **Email Capture**, then click **Edit**.  
     

   [IMAGE 6: img06.png alt='']
4. To update the text, click the text box on the canvas and edit the copy.  
     

   [IMAGE 7: img07.png alt='']
5. To update the design, use the design panel on the right. You can customize options such as layout, style, click actions, and more.  
     

   [IMAGE 8: img08.png alt='']

   > Use the search bar at the top of the design panel to quickly find specific settings.  
   >   
   > *[IMAGE 9: img09.png alt='']*
6. (Optional) When editing an **Email Capture popup**, you can also adjust visibility settings including:

* **Percentage scrolled** to show the popup after a visitor has scrolled through a set percentage of the post.
* **Show every** to choose how often returning visitors see the popup.   
    

  [IMAGE 10: img10.png alt='']

7. When finished editing, click **← Back to main editor** to return to the Post page.  
     

   [IMAGE 11: img11.png alt='']
8. Now it’s time to enable it. Open the **3 dots menu** next to the same popup again, then select **Show on posts**.  
     

   [IMAGE 12: img12.png alt='']
9. Once enabled, a green circle appears next to the popup name, indicating it is currently active on your posts. Only one popup option can be enabled at a time.  
     

   [IMAGE 13: img13.png alt='']
10. If you wish to disable your popup, simply return to the **3 dots menu**, then select **Unset from posts**.   
      

    [IMAGE 14: img14.png alt='']

    > You’ll need to [**publish your site changes**](https://beehiivhelp.zendesk.com/hc/en-us/articles/34055410040727) in order to see them live.

---

## How to adjust email capture or content gating for individual posts

After you set a default popup in the Advanced builder, it will apply automatically to new posts. However, you can choose to override it for individual posts as needed from the [Web page of the post creation flow](https://beehiivhelp.zendesk.com/hc/en-us/articles/14493017506583).

1. Open the post in the Post Builder.
2. Go to the **Web** **tab**.
3. Under **Advanced email capture**, choose the experience you want for that specific post:
   * **None**
   * **Gated** (they must sign in first)
   * **Popup** (email capture popup)

[IMAGE 15: img15.png alt='']

---

## How to gate individual content sections within a post

In addition to using a content gate or email capture popup on your website, you can also control who sees specific sections of a post using block-level Visibility settings in the Post Builder.

This lets you show or hide certain blocks based on subscriber type, including:

* Free subscribers.
* Paid subscribers.
* Subscribers who have reached a referral milestone.
* Anonymous web visitors.

**To update block visibility:**

1. While editing a post, hover over the block you want to control.
2. Click the **6 dots menu**, then select **Visibility**.
3. Toggle on or off the subscriber types you want that block to display for.

[IMAGE 16: img16.png alt='image1.png']

This is useful when you want to publish one post, but tailor parts of the content — such as hiding premium sections from free readers or removing promotional blocks for paid subscribers.

---

## Troubleshooting your popup

If your popup isn't appearing on your published posts after completing setup, work through the checks below before contacting support.

### The popup is enabled but not appearing on posts

Confirm both of the following are true:

* The green circle is showing next to your popup in **Advanced builder > Post page > Layers > Popups**, indicating it is set to show on posts.
* You have published your site changes after enabling the popup. Changes made in the Advanced builder do not go live until published.

If both are confirmed and the popup still isn't appearing, check the individual post settings. The per-post setting in the Post Builder overrides the global setting.   
To confirm:

1. Open the post in the Post Builder.
2. Go to the **Web** tab.
3. Under **Advanced email capture**, confirm the setting is not set to **None** — if it is, the global popup will be suppressed for that post regardless of your Advanced builder settings. Select **Popup** or **Gated** to re-enable it.

### The popup appears on some posts but not others

This is expected behavior when individual posts have a different setting selected under **Advanced email capture** in the **Web** tab. Any per-post setting overrides the global default. Review each affected post and update the setting as needed.

---

## FAQs about content gating and email capture

What’s the difference between a content gate and an email capture popup?

A content gate restricts access to your post until a visitor subscribes or signs in to your website. An email capture popup keeps the post readable, but prompts visitors to subscribe while they browse.

Can I use both at the same time?

No. You can only enable one default popup option at a time for your web posts or web pages: Content Gate, Email Capture, or None.

Do I need to publish changes for them to go live?

Yes. Any updates made to the Post page settings (including enabling, disabling, or editing popups) [require publishing](https://beehiivhelp.zendesk.com/hc/en-us/articles/34055410040727) for the changes to be seen on your live site.

Can I turn these settings on or off for a single post?

Yes. You can override the default behavior for individual posts from the post creation flow under [the Web tab](https://beehiivhelp.zendesk.com/hc/en-us/articles/14493017506583).

Is this the same as the legacy Website Builder content gate?

The behavior is similar, but the setup process is different in the Advanced Website Builder. If you’re using the legacy builder, refer to: [How to gate content or set up a popup signup form for a legacy website](https://www.beehiiv.com/support/article/12978517314327-how-to-gate-content-or-set-up-a-popup-signup-form-for-a-legacy-website).

Why don’t I see the Post page in my Advanced Website Builder?

Your available pages depend on what you selected during onboarding. If you don’t see the Post page, click **+ Add page** to view available page options and add it to your site.

When gating individual content sections for a post, can I preview it to see how it appears for each subscriber type?

Yes. You can preview how gated sections appear for different subscriber types using the [Post Builder preview tools](https://beehiivhelp.zendesk.com/hc/en-us/articles/4413249011607). In the preview panel, use the **Search tiers and conditions** option to select the subscriber tier (like Free or Paid) and any visibility conditions you’ve applied to content blocks. This shows how the post layout — including gated or hidden sections — will appear to subscribers in those categories.  
  
If you’ve added dynamic behaviors (like visibility rules), and they’re tied to specific conditions or tiers, you can also use **Search for a specific subscriber** to preview exactly how the post would look for one of your real subscribers. This helps ensure gated or restricted sections behave as expected before publishing.

Why are some individual content gating options available or not available at different times?

Visibility options in beehiiv posts adjust automatically based on the selections you make. This helps prevent conflicting combinations and keeps the available choices relevant to where the content will appear.  
  
For example, if a block is set to not show on the web, the anonymous web visitor option won’t appear. Or, if a block is set to only show to anonymous web visitors, referral-based options won’t appear, since referral milestones only apply to subscribers.

What if I want a signup popup on my homepage or other site pages, not just posts?

The content gate and email capture popup options in this article apply only to your Post page. For other pages, you have two options:

* **Conversion blocks:** Add a conversion block directly to the page canvas in the Advanced Website Builder. Options include Full gate popup, Inline gate popup, Email capture popup, and Subscribe form. See [Customizing your site in Advanced Website Builder](https://beehiivhelp.zendesk.com/hc/en-us/articles/29745846234647) for details.
* **Global Signup modal:** The Globals tab in the Advanced Website Builder includes a built-in Signup modal you can customize and link to from buttons, images, or other click actions on any page. Click the **Globals** icon in the left toolbar, then select the Signup modal to edit its design and behavior.

How do I customize the Login or Signup modal in the Globals tab?

The **Login modal** and **Signup modal** in the Globals tab are site-wide modals that open when a visitor clicks a button or element configured to trigger them (like a **Login** or **Sign Up** button in your navigation). They are separate from the post-level Content Gate and Email Capture popup covered in this article.

To customize either modal:

1. Open the Advanced Website Builder and click the **Globals icon** in the left toolbar.
2. Under **Modals**, select **Login modal** or **Signup modal**.
3. Click the modal on the canvas to select it, then use the design panel on the right to adjust appearance, colors, and layout.
4. Click **Publish** when finished to apply changes to your live site.

If the modal's close button isn't visible, check that the close button color in the design panel isn't set to the same color as the modal background. Publishing your changes and clearing your browser cache can also resolve display issues.

For more on working with global elements, see [Customizing your site in Advanced Website Builder](https://www.beehiiv.com/support/article/29745846234647).

Why do logged-in users still see subscribe forms or signup prompts?

By default, subscribe forms and signup prompts on your beehiiv website are visible to all visitors, including users who are already logged in.

To hide a subscribe form from logged-in users, select the subscribe form element in the Advanced Website Builder, then find the **Visibility** setting in the design panel on the right. Set **Show to** to **Logged Out** to hide it from anyone who is already signed in.

This is a per-element setting, so you'll need to update each subscribe form element individually. Surrounding elements (like a heading above the form) are unaffected and would need their own Visibility setting adjusted if needed.

> Content gates and email capture popups on post pages configured with the default setting already suppress themselves for logged-in subscribers automatically. If you've customized a content gate to target a specific subscriber tier (free or paid), logged-in users may still be gated based on their subscription level.