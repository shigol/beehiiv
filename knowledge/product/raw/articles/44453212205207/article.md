# How to set up a custom domain automatically
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/44453212205207-How-to-set-up-a-custom-domain-automatically
Category: Getting Started > Section: Custom Domains
Updated: 2026-10-23T03:34:49Z  Images: 0

> paid plans

When you choose **Automatically set it up for me** during custom domain setup, beehiiv connects to your domain provider and adds your DNS records for you. You sign in to your provider, approve the changes, and beehiiv handles the rest. beehiiv’s setup partner, Entri, makes the connection.

This article picks up after you’ve entered your domain details. If you haven’t started setup yet, begin with [How to use a custom domain for your publication](https://beehiivhelp.zendesk.com/hc/en-us/articles/14492990172823).

> beehiiv is actively improving the custom domain setup experience. Some screens may look slightly different in your account.

---

## Before you start

* **Have your domain provider login ready.** You’ll sign in to the account where your domain’s DNS is managed, such as Cloudflare, GoDaddy, or Namecheap. Signing in to that account in another browser tab first speeds things up.
* **Check that your provider is supported.** beehiiv detects your provider when you enter your domain. If automatic setup isn’t available, follow How to add your custom domain DNS records manually instead.
* **No ownership step on this path.** Because you sign in to your provider directly, you don’t need to add a separate record to prove you own the domain.

---

## Follow along: how to set up a custom domain automatically

Want to see the steps in action? The interactive walkthrough below shows the automatic setup process from start to finish, using a Cloudflare domain as the example. Click through each step to see how beehiiv connects to your domain provider and adds your records for you.

> beehiiv can’t detect DNS records set to **Proxied**. If verification stalls, check that each beehiiv record’s **Proxy status** in Cloudflare is set to **DNS only**.

If you use a different provider, you can still use this walkthrough as a guide. The steps in beehiiv are the same for every supported provider. Only your provider’s own screens will look different, such as where you sign in and the button you click to approve the records (for example, Cloudflare uses **Authorize**).

---

## Connect your domain provider

1. On the **How do you want to set it up?** step, select **Automatically set it up for me**, then click **Next**.
2. A window opens to connect your domain to beehiiv. If it doesn’t, click **Auto configure** on the records screen.
3. Click **Continue with [your provider]** (for example, **Continue with Cloudflare**). Sign in if you’re asked to. Your provider’s screens may look different from beehiiv’s.
4. Your provider shows the DNS records that will be added for your domain. Review them, then approve the changes. In Cloudflare, for example, click **Authorize**. This is a one-time approval for these records only.
5. When you see **Your domain is now connected to beehiiv**, click **Back to beehiiv**.

> If automatic setup doesn’t finish, beehiiv tells you and lets you continue with manual setup instead. Your progress isn’t lost. Follow How to add your custom domain DNS records manually to add any remaining records yourself.

---

## Check your domain status

Go to **Settings**, then **Domains**, to track your progress under **Your custom domain**.

* **Verifying...** means beehiiv is checking your records. This usually takes a few hours, and beehiiv keeps checking for up to 72 hours.
* **Live** means that part of your domain is connected.

Your website often goes **Live** before your email sending address. Wait until your email sending address shows **Live** before you send from your new domain.

---

## Update your branded link record

Partway through setup, your branded link may show **Needs attention**, with a message that the branded link record needs to be replaced. This is an expected second step, not an error.

1. On the **Email sending address** card, click **Replace record**.
2. Under **Branded link**, find the record marked **Needs attention**. beehiiv shows its old value crossed out and the new value to use.
3. At your domain provider, update that one record’s value to the new value. Leave the other branded link record as it is.
4. Back in beehiiv, click **Verify updated record**.

Your branded link shows **Verifying...**, then updates to **Live**. When setup is complete, your email sending address shows **Live** with **Branded link live** underneath.

---

## Add a DMARC record (required)

Every publication sending from a custom domain needs a DMARC record. On the **Domains** page, click **Create a DMARC record** in the banner, then follow [Setting up DMARC for a custom domain: How to create a record and authenticate](https://beehiivhelp.zendesk.com/hc/en-us/articles/13650078276375).

---