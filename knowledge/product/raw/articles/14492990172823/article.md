# How to use a custom domain for your publication
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/14492990172823-How-to-use-a-custom-domain-for-your-publication
Category: Getting Started > Section: Custom Domains
Updated: 2026-10-23T03:34:49Z  Images: 6

> paid plans

Every beehiiv publication comes with a [built-in beehiiv subdomain](https://beehiivhelp.zendesk.com/hc/en-us/articles/12999491162391), so your newsletter has a home on the web from day one. A custom domain is optional, but it lets you use your own URL (like [www.yoursite.com](http://www.yoursite.com)) and send from your own email address, which gives your publication a more professional, recognizable presence.

This guide covers what a custom domain does and how to start setting one up.

---

## What a custom domain gives you

One custom domain can do up to 4 jobs for your publication:

* **Web domain:** where your publication's website lives (for example, www.yoursite.com or newsletter.yoursite.com).
* **Website redirect:** sends visitors from your root domain (yoursite.com) to your website.
* **Email domain:** the domain your newsletters are sent from (for example, hello@email.yoursite.com).
* **Branded link:** the domain used for tracked links in your emails, so links match your brand.

For examples of each, see [Custom domains and branded links examples & FAQ](https://beehiivhelp.zendesk.com/hc/en-us/articles/35633518133783).

---

## Before you start

* **Custom domains are available on paid plans**: If you don't see the option to set one up, check your plan.
* **Use a subdomain when you can**: A subdomain (like www.yoursite.com or newsletter.yoursite.com) is simpler to verify and secure than a root domain. If your root domain already runs another website, such as your company site, always use a subdomain so that site keeps working.
* **Send email from a subdomain**: Sending from a subdomain (like email.yoursite.com) protects your main domain's reputation and can improve deliverability.
* **Moving an existing site to beehiiv?**: Use your current domain to keep its SEO value. Connecting it to beehiiv replaces your current website, and old page addresses won't carry over on their own, so plan to [set up redirects](https://beehiivhelp.zendesk.com/hc/en-us/articles/35125612289303) once you're connected.
* **Moving from another email platform?**: Keep the same email domain or subdomain you send from today. Staying consistent protects your sender reputation. Your domain will still go through [Smart Warming](https://beehiivhelp.zendesk.com/hc/en-us/articles/14976017431319) on beehiiv.

> beehiiv can't detect DNS records set to **Proxied**. In Cloudflare, set the **Proxy status** of each beehiiv record to **DNS only**. Proxying isn't recommended for beehiiv domains because it can interfere with verification.

---

## Start your custom domain setup

1. Click **Settings** in the bottom left corner of your dashboard, then click [**Domains**](https://app.beehiiv.com/settings/publication/domain) > **Set up custom domain**.  

   [IMAGE 1: img01.png alt='']
2. Choose what you want to set up, then click **Next**:  
     
   **Host my website**: use your domain for your publication's website, with an optional redirect.  
   **Send my newsletters**: send emails from your domain, with a branded link.  
   **Set up both**: connect a website domain and a sending domain in one setup. We recommend this for most publications.  

   [IMAGE 2: img02.png alt='']
3. If you're setting up a website, enter your domain in **Web domain or subdomain** (for example, www.yoursite.com).
4. Turn on **Website redirect (optional)** if visitors to your root domain should land on your beehiiv site. Leave it off if your root domain serves another website.
5. Click **Next**.  

   [IMAGE 3: img03.png alt='']
6. If you're setting up email, enter your domain in **Email domain or subdomain** (for example, email.yoursite.com). Then enter your **Sending address**, the part before the @ that subscribers see your emails come from (like hello or newsletter). Click **Next**.  

   [IMAGE 4: img04.png alt='']

> Your sender name isn't set in this step. To change it, go to **Settings**, then **Email**, then **Email sending details**.

---

## Choose how to add your DNS records

After you enter your domain details, beehiiv asks **How do you want to set it up?** Your choice here decides which guide to follow next.

### Option 1: Automatically set it up for me

Sign in to your domain provider, and beehiiv's setup partner, Entri, adds the records for you. This is the quickest option if your provider is supported, and it skips the domain ownership step.  

[IMAGE 5: img05.png alt='']

**Next step:** [How to set up a custom domain automatically](https://beehiivhelp.zendesk.com/hc/en-us/articles/44453212205207).

### Supported domain providers for Entri Setup

The domain providers are listed alphabetically in the columns below. For the most up-to-date information about supported domain providers, please see [Entri’s supported providers list](https://developers.entri.com/provider-list).

123-Reg

Alibaba Cloud

Amazon Route53

Aruba IT

Arsys

Bluehost

Cloudflare

Crazy Domains

Domain.com

DigitalOcean

Dnsimple

DreamHostp

Dynadot

Enom

Fasthosts

Gandhi

GoDaddy

GreenGeeks

Hetzner

Hosting.com

Hover

Hostgator

Hostinger

Hostpoint

IONOS

Inmotion Hosting

Linode

LocaWeb

Name.com

NameBright

Namecheap

NameSilo

Network Solutions

One.com

OpenSrs

Porkbun

Register.com

Register.it

Registro

Shopify

Siteground

Spaceship

Squarespace

Web.com

Wix

Wordpress.com

Xneelo

### Option 2: I'll add the records myself

beehiiv shows you each DNS record to copy into your domain provider's settings, starting with a record that verifies you own the domain. Choose this if your provider isn't supported, you'd rather add records by hand, or someone else manages your DNS.  

[IMAGE 6: img06.png alt='']

**Next step:** [How to add your custom domain DNS records manually.](https://beehiivhelp.zendesk.com/hc/en-us/articles/44462073512471) It includes walkthroughs for Cloudflare, GoDaddy, and Namecheap, but the steps will be similar for any provider.

> beehiiv will never ask you to change your nameservers.

---

## After setup

Verification usually takes a few hours but can take up to 72 hours. Your website often goes **Live** before your email sending address and branded link, so wait until all of them show **Live** on the **Domains** page before you send from your new domain.

### Update your branded link record

Partway through setup, your branded link may show **Needs attention**. This is expected: beehiiv asks you to replace the value of one branded link record. For the steps, refer to [How to use a branded link for your publication](https://beehiivhelp.zendesk.com/hc/en-us/articles/29885524124183).

### Add a DMARC record (required)

Every publication sending from a custom domain needs a DMARC record. On the **Domains** page, click **Create a DMARC record** in the banner, then follow [Setting up DMARC for a custom domain: How to create a record and authenticate](https://beehiivhelp.zendesk.com/hc/en-us/articles/13650078276375).

### Manage your domain

To view your records, share setup instructions, add a redirect, add another domain, or disconnect, see [How to manage your custom domain](https://www.beehiiv.com/support/article/35628786038679-how-to-view-and-save-your-custom-domain-dns-records).

> Once your website is **Live**, make sure your site is published. Your /subscribe, /upgrade, and other pages depend on a published website to display correctly.

---

## What happens to your beehiiv subdomain

When your custom domain is live as your web domain, your beehiiv subdomain (for example, yourpublication.beehiiv.com) automatically redirects visitors to your custom domain. The redirect keeps the full URL path, so existing links to your posts keep working.

> This redirect only applies to your website. To your beehiiv subdomain itself, see [Changing the name, email username, or web URL of your publications](https://www.beehiiv.com/support/article/18203673055767-changing-the-name-email-username-or-web-url-of-your-publications).

---