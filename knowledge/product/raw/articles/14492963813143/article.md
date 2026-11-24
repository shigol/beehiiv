# How to import previous content into beehiiv
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/14492963813143-How-to-import-previous-content-into-beehiiv
Category: Getting Started > Section: Migrating to beehiiv
Updated: 2026-10-09T18:15:28Z  Images: 4

Migrating your newsletter content to beehiiv involves exporting it from your previous platform and importing it into beehiiv. For many platforms, simply copying and pasting content from your previous provider into new beehiiv posts will suffice.

This guide covers the use of our content import tool which currently supports Substack, WordPress, Ghost, and Mailchimp. If you’re looking to migrate subscribers instead of newsletter content, check out our article on [importing subscribers](https://www.beehiiv.com/support/article/4412705350679).

For platform-specific instructions, refer to our dedicated articles for [Active Campaign](https://www.beehiiv.com/support/article/22431660290199-how-to-migrate-from-active-campaign-to-beehiiv), [Campaign Monitor](https://www.beehiiv.com/support/article/22375195690519-how-to-migrate-from-campaign-monitor-to-beehiiv), [Kit (ConvertKit](https://www.beehiiv.com/support/article/22435253930519-how-to-migrate-from-convertkit-to-beehiiv)), [Hubspot](https://www.beehiiv.com/support/article/22434188471831-how-to-migrate-from-hubspot-to-beehiiv), [Klaviyo](https://www.beehiiv.com/support/article/22432257759255-how-to-migrate-from-klaviyo-to-beehiiv), [Mailchimp](https://www.beehiiv.com/support/article/19592149829399-how-to-migrate-from-mailchimp-to-beehiiv), [MailerLite](https://www.beehiiv.com/support/article/22433810156311-how-to-migrate-from-mailerlite-to-beehiiv), and [Substack](https://www.beehiiv.com/support/article/14966988360215-how-to-migrate-from-substack-to-beehiiv). For those migrating from platforms not listed here, you’ll need to contact support for assistance.

While our support team is happy to assist with beehiiv's functionality, we are unable to provide support for third-party tools or services. For help exporting content, please contact your previous platform.   
  
**For beehiiv-related support**: if you are on a paid plan or a free trial, you can submit a ticket to our support team from the [Help page](https://app.beehiiv.com/help). Regardless of your plan, you can get help 24/7 from our beehiiv Agent in your account. To open the beehiiv Agent, click **Ask beehiiv** in the left panel in your account, or press **⌘J** (Mac) or **Ctrl+J** (Windows).

---

## How to complete your first content import

These steps cover importing content as part of your beehiiv onboarding. Depending on your selections during onboarding, you may not see this option on your dashboard. If you prefer to explore the app first, or if the option isn't available to you, jump to [*How to import previous newsletter content*](#h_01JNRSVYRTS661CPPGTAFF4VRX) below.

1. When prompted in your account dashboard, click **Import content and list**.   
     

   [IMAGE 1: img01.png alt='']

   > Your experience and the exact options available to you may vary based on the responses you gave earlier while onboarding. You can import subscribers at any time by going to **Settings >** [**Content Import**](https://app.beehiiv.com/settings/publication/content_import) **> Start Import**.
2. In the **Content Location** section, click the dropdown arrow under **Import From** and select your platform. Choose from **Substack, WordPress, Mailchimp, Ghost,** or **Other**. Click **Next** to continue, then follow the platform-specific prompts.  
     

   [IMAGE 2: img02.png alt='']
3. Once you’ve completed your content import, you can move on to [importing your subscriber list](https://beehiivhelp.zendesk.com/hc/en-us/articles/4412705350679).

---

## How to import previous newsletter content

1. Log in to your beehiiv account, then click the **Settings** icon in the bottom left corner.
2. Your publication settings will open. Select **Content Import** from the left panel**,** then click the **Start Import** button.  
     

   [IMAGE 3: img03.png alt='']
3. In the **Content Location** section, click the dropdown arrow under **Import From** and select your platform. Choose from **Substack, WordPress, Mailchimp, Ghost,** or **Other**.  
   Click **Next** to continue, then follow the platform-specific prompts.  
     

   [IMAGE 4: img04.png alt='']

     
   **For platform-specific instructions:** Follow the prompts or refer to our dedicated articles for migrating content from [**Substack**](https://www.beehiiv.com/support/article/14966988360215-how-to-migrate-from-substack-to-beehiiv) and [**Mailchimp**](https://www.beehiiv.com/support/article/19592149829399-How-to-migrate-from-Mailchimp-to-beehiiv).  
     
   **For the Other option:** We are in the process of expanding our migration resources. If your platform isn’t listed, you’ll need to contact support for assistance.

   > When entering your URL, the importer will have already added the protocol (e.g. https://), so be sure to enter only the domain (e.g. example.com) — do not include the protocol (e.g. https://) yourself. [Learn more about using domains in beehiiv here.](https://www.beehiiv.com/support/article/12999491162391-understanding-domains-in-beehiiv)

   **If you selected WordPress**, confirm your feed is set up correctly before proceeding. The importer retrieves your content from yourdomain.com/feed automatically — you do not need to locate or enter this URL yourself.   
     
   Go to **Settings > Reading** in your WordPress admin panel. Under **For each post in a feed, include**, select **Full text** and save it. If your feed outputs summaries or excerpts instead, imported posts will be truncated or arrive empty.   
     
   Most WordPress setups work without additional changes. However, a few configurations can cause issues:

* **FeedBurner or other feed redirect plugins:** If a plugin redirects your /feed URL to a third-party service, the importer will not be able to validate your feed. Disable the redirect before importing.
* **Custom RSS plugins:** Plugins that restructure your feed's XML or output a non-standard format may cause partial imports or failures. If you use a custom RSS plugin, test your import with it disabled.
* **Yoast SEO:** Generally compatible. Yoast modifies feed metadata but preserves the core feed structure in most configurations.

Once your newsletter content is imported, you can access it anytime by navigating to [**Posts**](https://app.beehiiv.com/posts) in your beehiiv account.

### Looking for additional help?

If you are on a paid plan or a free trial, you can submit a ticket to our support team from the [**Help page**](https://app.beehiiv.com/help).   
  
Regardless of your plan, you can get help 24/7 from our beehiiv Agent in your account. To open the beehiiv Agent, click **Ask beehiiv** in the left panel in your account, or press **⌘J** (Mac) or **Ctrl+J** (Windows).  
  
All beehiiv accounts also have access to our internal service partner who can assist you and your team. If you’re interested, [fill out our services form to get started](https://beehiiv.typeform.com/to/rMGNYx5G).

---

## Frequently asked questions about migrating to beehiiv

Will my open rate be affected when I migrate to beehiiv?

Transitioning from another email platform to beehiiv shouldn't negatively affect deliverability or inbox placement, resulting in minimal changes to your open rate.

What email platforms do you have supporting migration documentation for?

Currently, we provide help articles on migrating or importing from these platforms:

* [How to migrate from Active Campaign to beehiiv](https://www.beehiiv.com/support/article/22431660290199-how-to-migrate-from-active-campaign-to-beehiiv)
* [How to migrate from Campaign Monitor to beehiiv](https://www.beehiiv.com/support/article/22375195690519-how-to-migrate-from-campaign-monitor-to-beehiiv)
* [How to migrate from Kit to beehiiv](https://www.beehiiv.com/support/article/22435253930519-how-to-migrate-from-convertkit-to-beehiiv)
* [How to migrate from HubSpot to beehiiv](https://www.beehiiv.com/support/article/22434188471831-how-to-migrate-from-hubspot-to-beehiiv)
* [How to migrate from Klaviyo to beehiiv](https://www.beehiiv.com/support/article/22432257759255-how-to-migrate-from-klaviyo-to-beehiiv)
* [How to migrate from Mailchimp to beehiiv](https://www.beehiiv.com/support/article/19592149829399-how-to-migrate-from-mailchimp-to-beehiiv)
* [How to migrate from MailerLite to beehiiv](https://www.beehiiv.com/support/article/22433810156311-how-to-migrate-from-mailerlite-to-beehiiv)
* [How to migrate from Substack to beehiiv](https://www.beehiiv.com/support/article/14966988360215-how-to-migrate-from-substack-to-beehiiv)
What is the migration process if I'm coming from a platform that isn't listed?

If you're migrating from a platform not mentioned above, we do not offer a direct integration for importing your newsletter content at this time. We are actively working to expand our migration documentation.

For users migrating from other email platforms, the process involves manually copying and pasting post content from your previous provider to new beehiiv posts. Fortunately, our editor is robust and maintains styles well, simplifying the process significantly.

Do I have to contact beehiiv support if I’m migrating from a platform that isn’t listed?

Not at all, you can manually migrate your content by copying and pasting posts from your previous provider into new beehiiv posts. Our editor is user-friendly and preserves formatting and styles, making the process quick and easy.

Why are my imported WordPress posts empty or incomplete?

This is usually caused by your WordPress RSS feed being set to output summaries or excerpts instead of full post content. To fix this, log in to your WordPress admin panel and go to **Settings > Reading**. Under **For each post in a feed, include**, select **Full text** and save, then retry your import.  
  
If your posts are still incomplete after updating that setting, a plugin may be interfering with your feed. See the WordPress guidance in [**How to import previous newsletter content**](#h_01JNRSVYRTS661CPPGTAFF4VRX) above for more detail.