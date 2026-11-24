# Using Custom link parameters
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/41828787276951-Using-Custom-link-parameters
Category: Getting Started > Section: Setting Up Your Publication
Updated: 2026-11-17T14:18:00Z  Images: 3

> paid plans

Custom link parameters let you automatically append tracking information to the links in your posts and emails, including automation emails. Each parameter you set up pairs a query parameter name with a merge tag, so every qualifying link goes out with subscriber-specific data attached, without you having to edit each link by hand.

This is commonly used to pass identifiers like a subscriber's hashed email or subscription ID to an external system, such as an ad platform, so that clicks can be matched back to the right subscriber.

> This is a different feature from [Using UTM parameter tracking with beehiiv](https://beehiivhelp.zendesk.com/hc/en-us/articles/14492992521367), which automatically tags links with utm\_source, utm\_medium, and utm\_campaign values. Custom link parameters let you define your own parameter names and attach any supported merge tag to them, including subscriber-level data.

---

## How Custom link parameters work

Once enabled, beehiiv scans the links in your posts and emails and appends your configured parameters to any link that qualifies (see the exclusions below). Each parameter is made up of two parts:

1. **Parameter name**: the query string key that will be added to the URL, for example adt\_ei or sid.
2. **Merge tag**: the beehiiv [merge tag](https://beehiivhelp.zendesk.com/hc/en-us/articles/25846316892055) whose value will be inserted for that parameter, for example {{subscriber\_email\_base64}} or {{api\_subscription\_id}}.

For example, a configuration pairing adt\_ei with {{subscriber\_email\_base64}} and sid with {{api\_subscription\_id}} would turn a link like https://example.com/landing into something like https://example.com/landing?adt\_ei=ZXhhbXBsZUBlbWFpbC5jb20&sid=48213.

If a link already has its own query parameters or merge tags, those are preserved. Your custom parameters are added alongside them rather than replacing anything already there.

### Links that don’t get Custom Link Parameters

Custom Link Parameters are not added to links that:

* Are blank or empty.
* Are in opt-in confirmation emails.
* Consist entirely of a merge tag, such as {{rp\_refer\_url}}.
* Don’t use http or https, such as mailto: links.
* Point back to your own publication when viewed on the web.

---

## Setting up Custom link parameters

1. Go to **Settings >** [**General Info**](https://app.beehiiv.com/settings/publication/general) for your publication.
2. Scroll down to the **Custom link parameters** section, and toggle on **Automatic custom link parameters**.   
     
   **[IMAGE 1: img01.png alt='']**
3. Once enabled, click on **+ Add parameter** to add your first parameter.  
     

   [IMAGE 2: img02.png alt='']
4. For each parameter you wish to add, add a **Name** and use the **Value** dropdown to select a value. Choose between [beehiiv reserved fields](https://beehiivhelp.zendesk.com/hc/en-us/articles/7606088263191) and your own [custom fields](https://beehiivhelp.zendesk.com/hc/en-us/articles/7712894720023).   
     

   [IMAGE 3: img03.png alt='']
5. Repeat for each parameter you want appended to your links.
6. Click on the **Save changes** button to finalize.

Once saved, the parameters apply automatically to qualifying links across your posts and emails. You don't need to edit individual links.

---

## Merge tags commonly used with Custom link parameters

Any supported merge tag can be used, but these are the most common for tracking and matching subscribers on external platforms:

|  |  |
| --- | --- |
| **Merge tag** | **What it passes** |
| {{subscriber\_email\_base64}} | The subscriber's email address, Base64-encoded. |
| {{subscriber\_email\_hash}}, {{subscriber\_email\_hash\_sha1}}, {{subscriber\_email\_hash\_sha256}} | Hashed versions of the subscriber's email, useful for matching with ad platforms that require hashed identifiers. |
| {{api\_subscription\_id}} | The subscriber's subscription ID, useful for API-based integrations. |

For the full list of available merge tags, see [Reserved beehiiv fields and merge tag examples](https://beehiivhelp.zendesk.com/hc/en-us/articles/7606088263191).

> If you're passing subscriber data to an ad platform like Meta or Google Ads for match tracking, check that platform's documentation for which identifier format (Base64 or a specific hash) it expects before choosing a merge tag.

---