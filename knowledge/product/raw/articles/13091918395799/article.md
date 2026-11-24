# How to access your Publication ID or API keys
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/13091918395799-How-to-access-your-Publication-ID-or-API-keys
Category: Integrations & API > Section: API
Updated: 2026-10-19T17:03:17Z  Images: 6

Publication IDs and API keys are required for API functions and are available in your account. However, to enable API access and generate Publication IDs and API keys, you must first complete your account verification through [Stripe Identity Verification](https://beehiivhelp.zendesk.com/hc/en-us/articles/12889886149655).

By default, an API key can access every publication in your workspace. On paid plans, you can also limit a key to specific publications. Read [How to create publication-specific API keys](https://beehiivhelp.zendesk.com/hc/en-us/articles/44358444460695) to learn more.

> Looking for Send API? You can find out more about this Pro and Enterprise plan feature by reading our guide for [how to access the beehiiv Send API](https://www.beehiiv.com/support/article/29286794539671-how-to-access-the-beehiiv-send-api).

1. From the left panel Dashboard, scroll down and click **Settings**.
2. Your publication settings will open in the left panel. Scroll down to **Workspace Settings** and select [**API**](https://app.beehiiv.com/settings/workspace/api).

   > You must be a workspace Owner or Admin role to access your API keys.

   [IMAGE 1: img01.png alt='']

### API Keys

3. In the **API Keys** section, you can click **Create New API Key.**

   Additionally, you can access our [Developer Docs](https://developers.beehiiv.com/welcome/getting-started) to create API keys and learn more about their functionality.  
     
   **[IMAGE 2: img02.png alt='']**
4. A modal will appear. Enter a name for the new API key, then click **Create New Key**.  
     

   [IMAGE 3: img03.png alt='']

   > On paid plans, the modal also includes a **Publications** field where you can limit the key to specific publications. If you leave it empty, the key can access every publication in your workspace. See [How to create publication-specific API keys](https://beehiivhelp.zendesk.com/hc/en-us/articles/44358444460695) for more details.
5. You’ll receive a quick success message stating ‘API Key created’. Another modal will open, displaying your new API key.

   > This is the only time you will see this API key, so be sure to copy and store it in a secure location.

   **Copy** the API key. After saving it safely, click **I’ve saved the key**.  
     

   [IMAGE 4: img04.png alt='']
6. Your new API key will now be listed in your account, along with the publications it can access. To the right of any key, click the **3-dots icon** to access **Edit** or **Delete** options as needed. On paid plans, **Edit** also lets you change which publications the key can access.  

   [IMAGE 5: img05.png alt='']

### Publication IDs

7. Scrolling down past API Keys, you’ll find the **Publication ID** section which allows you to locate and copy the unique ID for each of your publications. Click the **arrows icon** to select the publication for which you need the ID.
8. Once selected, you’ll see the Publication ID displayed. Click the **Copy** icon to save the ID for use in your API requests.  

   [IMAGE 6: img06.png alt='']

> The Publication ID is essential for API requests involving specific publications, as it helps the API recognize which publication you're working with. Be sure to use this ID wherever required in your API calls to ensure accurate communication with your selected publication.