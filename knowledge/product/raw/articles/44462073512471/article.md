# How to add your custom domain DNS records manually
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/44462073512471-How-to-add-your-custom-domain-DNS-records-manually
Category: Getting Started > Section: Custom Domains
Updated: 2026-10-23T03:34:49Z  Images: 3

> paid plans

When you choose **I'll add the records myself** during custom domain setup, beehiiv shows you each DNS record your domain needs. You copy them into your domain provider's DNS settings, then verify them in beehiiv.

This article picks up after you've entered your domain details. If you haven't started setup yet, begin with [How to use a custom domain for your publication](https://beehiivhelp.zendesk.com/hc/en-us/articles/14492990172823). If you'd rather have beehiiv add the records for you, see How to set up a custom domain automatically.

---

## Follow along: How to set up custom domain DNS records manually

Want to see the steps in action? The interactive walkthroughs below show the manual setup process with 3 popular domain providers. Choose your provider to follow along, clicking through each step as you add your records.

If your provider isn’t listed, you can still use these walkthroughs as a guide. Every DNS provider asks for the same information (a record **Type**, **Name**, and **Value**), but the layout, button names, and field labels will be a little different. For example, some providers call the **Name** field **Host**, or the **Value** field **Target**, **Content**, or **Points to**.

### Cloudflare custom domains

This walkthrough shows how to add your beehiiv records from the **DNS** section of your Cloudflare account. Pay close attention to the **Proxy status** setting: every beehiiv record needs to be set to **DNS only**, or beehiiv won’t be able to detect it.

### GoDaddy custom domains

This walkthrough shows how to add your beehiiv records from the **DNS Records** page of your GoDaddy account. You’ll see how to add each record and use **Add More Records** to enter all of your CNAME records before saving.

### Namecheap custom domains

This walkthrough shows how to add your beehiiv records from the **Advanced DNS** page of your Namecheap account. In the **Host** field, Namecheap needs only the part of the name that comes before your domain, so the walkthrough shows exactly what to enter.

### Other providers

Your provider's DNS settings will look different, but every provider needs the same 3 things for each record: the **Type**, the **Name** (sometimes called **Host**), and the **Value** (sometimes called **Target**, **Content**, or **Points to**).

### Supported domain providers for Entri Setup

If you'd like automatic set up for your domain instead, the supported domain providers are listed alphabetically in the columns below. For the most up-to-date information about supported domain providers, please see [Entri’s supported providers list](https://developers.entri.com/provider-list). For automatic instructions, read [How to set up a custom domain automatically.](https://beehiivhelp.zendesk.com/hc/en-us/articles/44453212205207)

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

---

## Before you start

* **Sign in to your domain provider in another browser tab**: You'll switch between beehiiv and your provider's DNS settings to copy each record.
* **Copy records exactly.** Each record has a **Type**, **Name**, and **Value**: Use the copy icons in beehiiv to avoid typos or extra spaces.
* **Enter only the part before your domain if your provider adds it automatically**: Many providers attach your domain to the **Name** (or **Host**) for you. If beehiiv shows www and your domain is yoursite.com, enter www, not www.yoursite.com.
* **Remove conflicting records first**: If your provider already has an A or CNAME record with the same name (like www), remove it before adding beehiiv's record.
* **Someone else manages your DNS?**: On the records screen, use the instructions menu next to **Auto configure** to copy the instructions, send them by email, or open a prompt for an AI assistant.

> beehiiv will never ask you to change your nameservers.

---

## Step 1: Verify you own your domain

1. On the **How do you want to set it up?** step, select **I'll add the records myself**, then click **Next**.  

   [IMAGE 1: img01.png alt='']
2. Under **Verify you own your domain**, copy the **TXT** record's **Name** and **Value**.  

   [IMAGE 2: img02.png alt='']
3. In your domain provider's DNS settings, add a new **TXT** record with that name and value, then save it.
4. Back in beehiiv, click **Verify ownership**.  

   [IMAGE 3: img03.png alt='']
5. When the status changes to **Verified**, click **Next**.

> DNS changes can take an hour or more, and that's normal. If ownership doesn't verify right away, wait a bit and click **Verify ownership** again.

---

## Step 2: Add your DNS records

beehiiv groups the remaining records by what they connect. You'll see some or all of these, depending on what you're setting up:

* **Web domain:** 1 CNAME record that connects your website.
* **Email domain:** the records for your email sending address. Click the group to expand it.
* **Branded link:** 2 CNAME records for the tracked links in your emails. Click the group to expand it.

For each group:

1. Copy each record's **Type**, **Name**, and **Value** into your provider's DNS settings, and save each one.
2. Back in beehiiv, click **Verify record** on that group.

Each record shows **Not detected** until beehiiv finds it. If you just added a record, give it a few minutes before verifying again. After you click **Verify record**, the button shows a short countdown (**Verify again in…**) before you can check again.

You don't have to stay on this screen. Click **Done for now** and beehiiv keeps checking your records for up to 72 hours. You can track progress or verify again any time from **Settings**, then **Domains**.

---

## Step 3: Update your branded link record

Partway through setup, your branded link may show **Needs attention**, with a message that the branded link record needs to be replaced. This is an expected second step, not an error.

1. On the **Email sending address** card, click **Replace record**.
2. Under **Branded link**, find the record marked **Needs attention**. beehiiv shows its old value crossed out and the new value to use.
3. At your domain provider, edit that one record and replace its value with the new value. Leave the other branded link record as it is.
4. Back in beehiiv, click **Verify updated record**.

---

## Step 4: Confirm everything is live and add DMARC

Verification usually takes a few hours but can take up to 72 hours. Your website often goes **Live** before your email sending address and branded link, so wait until your email sending address shows **Live** before you send from your new domain.

Every publication sending from a custom domain also needs a DMARC record. On the **Domains** page, click **Create a DMARC record** in the banner, then follow [Setting up DMARC for a custom domain: How to create a record and authenticate](https://beehiivhelp.zendesk.com/hc/en-us/articles/13650078276375).

---