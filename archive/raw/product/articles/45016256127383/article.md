# Connecting your Webflow site to beehiiv
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/45016256127383-Connecting-your-Webflow-site-to-beehiiv
Category: Integrations & API > Section: Native Integrations
Updated: 2026-11-13T21:20:56Z  Images: 0

Your website and your newsletter work best when they feed each other. If your site is built in Webflow, there are two ways to start collecting subscribers in beehiiv:

* **Option 1:** Add a beehiiv embedded subscribe form to your Webflow page.
* **Option 2:** Keep your existing Webflow form and send each submission to beehiiv with an automation tool like Make.

---

## Watch and learn: Integrating your Webflow Site with beehiiv

---

## Quick tips to get you started

* **Option 1 is the quickest setup**: It needs no automation tool and no API key.
* **Option 2 is best if you already use Webflow**: Use Option 2 if you already have a Webflow form that you’d rather not replace.
* **Embedded subscribe forms are for external sites like Webflow**: If you build your site with the beehiiv Website Builder, use a [subscribe form built in the Website Builder](https://www.beehiiv.com/support/article/33831754065047-adding-subscribe-forms-in-advanced-website-builder) instead.

---

## Option 1: Add a beehiiv embedded subscribe form to Webflow

### Create your form

1. From the left panel in beehiiv, go to **Subscribers > Subscribe forms**, then click **Create new form**.
2. By default, the form pulls in your publication title and description. You can edit or turn off the **Title** and **Subtitle** on the **Content** tab.
3. To help the form blend into your site, click the **Style** tab, open the **Background** section, and turn on **Transparent background**.
4. For a smaller form, stay on the **Style** tab, open **Embed**, click **Layout**, and choose **Slim**. A Slim form shows only the email field and the submit button.
5. Click **Save changes**, then click **Get embed code** and copy the code.

> The **Slim** layout does not support additional fields. If you need one, choose the **Regular** layout.

For all the layout, trigger, and styling choices, see [Creating an embedded subscribe form](https://www.beehiiv.com/support/article/12977090590487-creating-an-embedded-subscribe-form).

### Add the form to Webflow

1. In the Webflow Designer, click the **plus icon** to add an element.
2. Search for **code**, select **Code Embed**, and drag it onto your page where you want the form to appear.
3. Paste your beehiiv embed code into the window that opens, then click **Save & Close**.
4. **Publish** your Webflow site, then open the live version to see the form.

> The form may not display in the Webflow preview. Check it on your published site.

### Track where your signups came from (optional)

If you want to know which source a subscriber originally came from, such as a Meta ad or another social platform, add beehiiv’s attribution tracking script to your Webflow site. The script carries UTM parameters over to beehiiv when someone signs up.

1. In beehiiv, open your form and click **Get embed code**. In the embed code window, copy the **Attribution tracking** script.
2. In your Webflow dashboard, open your site’s **Settings**.
3. In the left menu, select **Custom code**.
4. Paste the attribution tracking script into the **Head code** field, then click **Save**.
5. **Publish** your site so the change goes live.

Once the script is live, signups from your Webflow form carry their UTM details into beehiiv. To learn where acquisition data appears in your account, see [Understanding subscriber attribution from your website](https://www.beehiiv.com/support/article/42701649665559-understanding-subscriber-attribution-from-your-website).

---

## Option 2: Send Webflow form submissions to beehiiv with Make

If your Webflow site already has its own form, you can connect it to beehiiv through the beehiiv API. This walkthrough uses Make, but any automation tool that works with Webflow and beehiiv will do. For example, you can use the [Zapier template for Webflow form submissions](https://zapier.com/templates/details/4d8c05a4fdd17ce68dd27d8cacd2dbb67e8ad333fc08e52166fbbd451421b769).

### Before you start

You’ll need:

* A Make account and a Webflow site with a form on it.
* A beehiiv API key. Only a workspace Owner or Admin can create one. Follow [How to access your Publication ID or API keys](https://www.beehiiv.com/support/article/13091918395799-how-to-access-your-publication-id-or-api-keys) to create it, and copy it when it’s shown, because it only appears once.

### Set up the Make scenario

1. In Make, open the **Templates** section and search for **beehiiv**.
2. Select [Create new beehiiv subscribers from new Webflow form submissions](https://www.make.com/templates/16630-create-new-beehiiv-subscribers-from-new-webflow-form-submissions), then click **Start guided setup**.
3. For the Webflow step, create a webhook with your Webflow site. Select the site you want to connect, choose the **Form submission** trigger, then click **Save and continue**.
4. For the beehiiv step, create a connection using your beehiiv API key.
5. The email address is already mapped by default. Click **Continue**.
6. Submit a test entry on your Webflow form to confirm the connection works.

### Add extra form fields

By default, only the email address is sent to beehiiv. To pass along another field from your Webflow form, such as a name, map it to a beehiiv custom field.

1. In Make, open your scenario and go to the **Custom fields** section of the beehiiv module.
2. Click **plus**, then type the field name (for example, **name**).
3. Map the matching value from your Webflow form into that field.
4. Click **Save**, then **Save** again at the bottom of the scenario.

> If the custom field doesn’t exist yet in beehiiv, create it first. See [Using custom fields with your subscribers](https://www.beehiiv.com/support/article/7712894720023-using-custom-fields-with-your-subscribers).

### Turn the scenario on

When you’re done making changes, use the toggle at the top of the scenario to set it to **Active**. From then on, new Webflow form submissions are sent to beehiiv.

---

## Troubleshooting connecting your Webflow site to beehiiv

### My embedded form isn’t showing on my Webflow site

* Confirm you published your Webflow site after adding the Code Embed.
* Check that the full embed code was pasted. You can copy it again from your form in beehiiv by clicking **Get embed code**.

### My popup or slide-in form appears more than once

The embed script is probably on the page more than once. Make sure the script appears only once per page.

### Submissions from my Webflow form aren’t reaching beehiiv

* Check that the scenario toggle in Make is set to **Active**.
* Run another test submission, using an email address that isn’t already in your audience.

For more embedded form troubleshooting, see [Creating an embedded subscribe form](https://www.beehiiv.com/support/article/12977090590487-creating-an-embedded-subscribe-form). If you’re still stuck, select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).

---