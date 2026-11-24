# How to create publication-specific API keys
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/44358444460695-How-to-create-publication-specific-API-keys
Category: Integrations & API > Section: API
Updated: 2026-10-19T16:12:24Z  Images: 8

By default, an API key can access every publication in your workspace. With publication-specific API keys, you can limit a key to one or more publications, so each tool or integration only reaches the publications it needs. This is useful when you run several publications and want to keep their API access separate.

> Looking for the basics of API keys and Publication IDs? Read [How to access your Publication ID or API keys](https://beehiivhelp.zendesk.com/hc/en-us/articles/13091918395799).

---

## How publication-specific API keys work

When you create or edit an API key, you choose which publications it can access:

* **All publications**: The key can access every publication in your workspace. This is the default.
* **Limited to**: The key can only access the publications you select. You can select one publication or several.

A publication-specific key behaves differently from an unrestricted key in a few ways:

* A request to a publication outside the key’s access returns a **404 Not Found** response, the same response you would get for a publication that doesn’t exist.
* If your integration requests your list of publications, it only sees the publications the key can access.
* Data deletion requests apply to your entire workspace, so those endpoints return a **403 Forbidden** response when used with a publication-specific key.

For technical details, see [Create an API Key in the beehiiv developer docs](https://developers.beehiiv.com/docs/v2/bktd9a7mxo67n-create-an-api-key).

---

## Create a publication-specific API key

You must be a workspace Owner or Admin to create API keys, and your account must be [verified with Stripe](https://beehiivhelp.zendesk.com/hc/en-us/articles/12889886149655) before you can generate them.

1. From the left panel Dashboard, scroll down and click **Settings**. Scroll to **Workspace Settings** and select **API**. In the **API keys** section, click **Create New API Key**.  

   [IMAGE 1: img01.png alt='']
2. In the **New API key** modal, enter a **Name**. Choose a name that identifies how the key will be used, such as the tool or integration it’s for.  

   [IMAGE 2: img02.png alt='']
3. Click the **Publications** field and select each publication you want the key to access. The field changes to **Limited to**, and each publication you select appears as a tag. To remove one, click the **X** on its tag.   

   [IMAGE 3: img03.png alt='']

   > If you leave the **Publications** field empty, the key can access every publication in the workspace.
4. Click **Create new key**.  

   [IMAGE 4: img04.png alt='']
5. Your new API key will appear in a modal. Click **Copy**, store the key somewhere secure, then click **I’ve saved the key**.  

   [IMAGE 5: img05.png alt='']

> This is the only time you will see the full API key. It can’t be retrieved after you leave the page.

Your new key now appears in the **API keys** list. The publications it can access are listed under the key’s name, or **All publications** if it has no limits.  

[IMAGE 6: img06.png alt='']

---

## Edit which publications a key can access

1. Go to **Settings**, then **Workspace Settings**, then **API**.
2. To the right of the key, click the **3-dots icon** and select **Edit**.  

   [IMAGE 7: img07.png alt='']
3. In the **Update API key** modal, update the **Name** or the **Publications** the key can access. Click **Update key**.  

   [IMAGE 8: img08.png alt='']

To remove a key you no longer need, click the **3-dots icon** next to it and select **Delete**.

---

## Frequently asked questions about publication-specific API keys

Who can create or edit API keys?

Only workspace Owners and Admins can access the API page. Members and Contributors can't. For a full breakdown of permissions, read [Workspace user roles and permissions overview](https://www.beehiiv.com/support/article/27753463738263-workspace-user-roles-and-permissions-overview).

Can one key access more than one publication, but not all of them?

Yes. Select as many publications as you need in the **Publications** field. The key can only access the publications you select.

Why am I getting a 404 Not Found error when I use my API key?

If your key is limited to specific publications, requests to any other publication return a 404 Not Found response. Check that:

* The Publication ID in your request is correct. You can find it in the **Publication ID** section of the API page.
* The publication appears under the key's name in the API keys list. If the publication is missing, edit the key and add it.
Can I view my API key again after creating it?

No. The full key is only shown once, when you create it. If you've lost a key, create a new one and delete the old one if you no longer need it.