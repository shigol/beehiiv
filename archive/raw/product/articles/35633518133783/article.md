# Custom domains and branded links examples & FAQ
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/35633518133783-Custom-domains-and-branded-links-examples-FAQ
Category: Getting Started > Section: Custom Domains
Updated: 2026-10-23T03:34:49Z  Images: 1

> paid plans

Custom domains and branded links each play a key role in personalizing your beehiiv publication and improving email deliverability. Before diving into the FAQ, here's a quick look at what each component looks like in practice.

---

## What custom domains and branded links look like in practice

Every beehiiv publication has three domain-based components you can customize: a **web domain**, an **email domain**, and a **branded link domain**. Here's what each one looks like with and without a custom domain.

**Web domain**

This is the URL where your newsletter website lives. By default it looks like yourpublication.beehiiv.com. With a custom domain, it becomes something like newsletter.yournewsletter.com.

**Email domain**

This is the address your newsletters are sent from. By default it looks like yourpublication@mail.beehiiv.com. With a custom domain, it becomes something like hello@yournewsletter.com.

**Branded link domain**

This is the domain used in the links inside your emails. When a reader clicks a link, it passes through this domain before redirecting to the destination as that's how beehiiv tracks clicks. By default it looks like link.mail.beehiiv.com/ls/click?.... With a custom domain, it becomes something like link.yournewsletter.com/ls/click?....

**What a complete setup looks like**

If you own yournewsletter.com and want everything fully branded, you might configure it like this:

* **Web domain:** newsletter.yournewsletter.com — where your site lives
* **Redirect domain:** yournewsletter.com — so the root domain redirects to your newsletter
* **Email domain:** yournewsletter.com — so emails come from hello@yournewsletter.com
* **Branded link domain:** link.yournewsletter.com — so tracked links in your emails look like yours

All four can come from the same root domain, they just use different subdomains.

---

## Frequently asked questions about custom domains

Do I have to use a custom domain?

No. Every beehiiv publication comes with a [built-in subdomain](https://www.beehiiv.com/support/article/12999491162391-understanding-domains-in-beehiiv#h_01HBV5BWSHQFANGDC7AE68PM0D-your-built-in-beehiiv-subdomain) (e.g., newsletter.beehiiv.com). A custom domain simply lets you use your own URL (e.g., newsletter.yoursite.com) to provide a more personalized experience and improve brand credibility.

How many custom domains can I use?

You can verify multiple custom domains in your account, but each publication can have only one active custom domain. That domain can then be configured as a web domain, email domain, redirect domain, and/or branded links. [Refer to this article for a step-by-step domain setup guide.](https://www.beehiiv.com/support/article/14492990172823-how-to-use-a-custom-domain-for-your-publication)

Can I use different sending email addresses for my different publications?

Yes, you can use different sending addresses for different publications. However, each publication can only have one custom domain and email configured with it.  
  
While one domain can be used across publications, this isn’t recommended as deliverability on one may impact others. Instead, we suggest using different subdomains (e.g., news.yoursite.com, updates.yoursite.com) for each publication.

Can I use the same custom domain for both my beehiiv site and my external website?

No, a single domain can’t point to two different websites at once. If you're already using your root domain (like yoursite.com) for a personal or company website, we recommend setting up a subdomain to use with beehiiv instead.  
  
The most common scenario is to simply [create a subdomain like newsletter.yoursite.com](https://www.beehiiv.com/support/article/14492990172823), and use that as your beehiiv web domain. This allows you to keep your main site intact while hosting your newsletter on a dedicated URL, and ensures there’s no conflict with DNS or IP routing.

Can I remove or delete a custom domain?

Yes, please refer to [this article for instructions on how to remove a custom domain](https://www.beehiiv.com/support/article/28253481111703-how-to-remove-a-custom-domain) from your beehiiv account.

Why did my domain get removed when I didn’t remove it?

Web, web redirect, and branded link domains all require an SSL certificate to work properly. These are frequently renewed to keep the security of your domain and website current.   
  
When the providers of our SSL certificates alert us that they’ve been unable to renew a certificate for more than 7 days, we remove those domains within our system. This often occurs to the domain owner removing DNS records linking a domain in beehiiv. If your domain has been removed, you can reconfigure the domain at any time using the normal domain set up flow.

Can I change the email username or beehiiv subdomain for my website?

Yes, you can update your email username or web URL at any time, whether you’re using a custom domain or a beehiiv subdomain.

* **If you’re using a beehiiv subdomain** (e.g., yourpublication.beehiiv.com): Follow the steps in our guide on [changing your publication name, email username, or web URL](https://www.beehiiv.com/support/article/18203673055767-changing-the-name-email-username-or-web-url-of-your-publications).
* **If you’re using a custom domain** (e.g., yoursite.com): See our guide on [updating your email username for a custom domain](https://www.beehiiv.com/support/article/35625000354583).

> Updating your **email username or web URL** automatically updates the other, since these fields are linked. This change will also update your publication’s URL and may affect any existing links or backlinks.

## Setup and troubleshooting

Do I need a redirect to ensure traffic to the root of my custom domain gets to the www subdomain?

Not always. Many web hosts already redirect your root domain to the www version automatically, so you’ll want to check this beforehand.  
  
But if you'd like to ensure both your root domain (yoursite.com) and subdomain (www.yoursite.com) point to your beehiiv site, you can configure one as the web domain and the other as the redirect when you [set up your custom domain](https://www.beehiiv.com/support/article/14492990172823-how-to-use-a-custom-domain-for-your-publication).

Why am I seeing an 'overwrite' error message during my setup?
> Connecting this domain will overwrite your existing website on another provider.  
>   
> The domain you entered has existing website hosting records, such as a CNAME or A record. By connecting this domain you will overwrite the existing website and disable it. This error can appear when certain DNS providers place temporary parking records on the domain, a measure that they take when a domain isn’t actively hosting a website.

If you run into an overwrite error, you’ll want to ensure the custom domain you're adding is available for use with your beehiiv site. If it's currently used for another website, it's best to set up a subdomain (like, newsletter or blog). For example, using ‘blog’ would create a URL like blog.yourwebsite.com. This way, your beehiiv site will be hosted on the subdomain without affecting your existing website.

Additionally, if you're repurposing an old website for beehiiv, clicking **Finish Setup** will overwrite your records if you used the Entri Setup to configure your domain. When using the Manual Setup, make sure to remove any old website DNS records before adding the new ones.

Why won’t it accept the URL I entered for my domain?

If a domain URL field shows red and asks you to ‘Please enter a valid URL’ you’ll want to ensure there are no extra characters or spaces before or after the domain URL you entered. This can cause the system to not recognize the URL as valid. Double-check the URL to confirm it is correct and properly formatted.

Why am I suddenly on Entri verification when I selected Manual?

If you're encountering this issue, it’s best to remove your domain and start the process again. Please refer to [this article for instructions on how to remove a custom domain](https://www.beehiiv.com/support/article/28253481111703-how-to-remove-a-custom-domain) from your beehiiv account.

Why am I seeing an error that says my email DNS records aren’t present or haven’t fully propagated?

This usually means your custom domain DNS records haven’t finished verifying yet.   
Here’s what to check:

* **Confirm your DNS setup:** Make sure all DNS records shown in beehiiv are correctly added in your domain provider’s DNS settings.
* **Allow time for propagation:** DNS updates can take time to go live. Depending on your provider, it may take up to 72 hours for all records to fully propagate. You can try refreshing your browser in both beehiiv and your DNS provider to see updated results.
* **If you’re using Cloudflare:** Check your Proxy Status for each record. If it’s set to Proxied, beehiiv won’t be able to detect the records because proxying hides their values. In this scenario, it’s best to edit the records in Cloudflare to disable proxying, or change the Proxy Status to **DNS Only** to complete verification.

> Proxying is not recommended for beehiiv domains, as it can interfere with authentication and verification. However, if you must keep proxying enabled for other reasons (such as custom redirect rules or Cloudflare Workers), please go to the [Help page](http://app.beehiiv.com/help) in your account and submit a support ticket for assistance.

Why does it say I have ‘Successfully set up 4 domains!’?

You’ll see this message at the top of your screen once all 4 domain types have been successfully configured during your [custom domain setup](https://www.beehiiv.com/support/article/14492990172823):

* Web domain
* Redirect domain
* Email domain
* Branded link domain

Your web domain and redirect domain are used to host your publication, while your email and branded link domains share the same subdomain. The branded link domain, however, requires one additional CNAME record to complete setup.  
  

[IMAGE 1: img01.png alt='']

Why is my custom domain website page going to a 404?

A 404 error means the page isn’t currently live. To make a page visible on your site, be sure it’s [enabled before publishing](https://www.beehiiv.com/support/article/33509520853399-how-to-use-the-website-builder#h_01K1KVMKZXQCD7EDD29RDG9CJQ-how-to-enable-or-disable-pages).

Additionally, you can [set up a 404 redirect](https://www.beehiiv.com/support/article/35125612289303-website-redirect-options) to guide visitors to a helpful destination, like your homepage or another active page instead of seeing a 404 error.

## Common questions about branded links

Why do I see the message ‘Your branded links verification is in progress’?

This message means your branded links setup isn’t fully verified yet. Until verification is complete, links in your outgoing emails may not work as expected.

To finish setup, click **Branded Links Configuration** in the banner. This will take you to the [Domains page](https://app.beehiiv.com/settings/publication/domain) in your account, where you can complete the remaining steps.

What does ‘Disable click tracking for this post’ mean?

You’ll see this option when your branded links configuration is incomplete. Disabling click tracking ensures your links still work, but it also means you won’t see any click data in the [Performance tab](https://www.beehiiv.com/support/article/24862562076183) or Post Analytics report.

If you send an email with click tracking disabled, you’ll see this message afterward: ‘Click tracking disabled for this post. Click tracking was disabled for this post, so analytics data for this post may be incomplete.’  
  
To ensure you can properly track email click tracking for your future posts, we recommend completing the branded links configuration.

If I finish setting up branded links after disabling click tracking, will past email analytics update?

No, click activity can’t be tracked retroactively. Once your branded links setup is complete, all future posts will include click tracking automatically.