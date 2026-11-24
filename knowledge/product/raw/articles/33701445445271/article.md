# Adding signup flows in Advanced Website Builder
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/33701445445271-Adding-signup-flows-in-Advanced-Website-Builder
Category: Website Builder > Section: Growth & Conversion Tools (Advanced Website Builder)
Updated: 2026-11-23T16:45:22Z  Images: 21

> This article covers the Advanced Website Builder, which is continuously evolving based
> on customer feedback. Some details seen here may differ from what you see
> in-app.

Every beehiiv publication can create custom signup flows that guide new subscribers through a series of steps after they click to subscribe. You can assign a unique signup flow to any subscribe form on your beehiiv website, giving you full control over the experience readers have when joining your newsletter.  Signup flows let you define what subscribers see after they sign up, such as modals, survey pages, or redirects to external URLs.

Each signup flow can include multiple steps, with flexible options for the type of content or destination shown at each stage, including modals, internal pages, and redirecting to external URLs.

In this article, we'll walk through the different step types available in the signup flow editor, how to create a flow in your account, and how to assign it to a subscribe form on your site.

> Having trouble with your signup flow set up? Read [Troubleshooting signup flows in Advanced Website Builder](https://beehiivhelp.zendesk.com/hc/en-us/articles/42180160539031) for some helpful step-by-step instructions to get your signup flow operating smoothly.

To get to the Advanced Website Builder, go to **Website > Overview**, then select **Edit website** or **Edit website in Advanced builder**, depending on what your Overview shows.

> Every plan can use one signup flow. Using multiple signup flows requires a paid, non-trial plan.

---

## Signup flow step types

You can build a signup flow using any combination of the following step types. Each step shapes the experience subscribers have as they complete the signup process.

* **Open Modal**: Display a login, sign-up, or recommendations modal to new subscribers.
* **Redirect to Page – Dynamic Pages**: Send subscribers to a dynamic page on your beehiiv website, such as a survey.
* **Redirect to Page – Custom Pages**: Send subscribers to a custom page you've created in the Advanced builder.
* **Redirect to URL**: Enter an external URL to send subscribers to. (External URLs can only be used as the final step in a signup flow.)

> While you can create subscribe forms and attach a signup flow directly in
> the Advanced Website Builder,
> [embedded subscribe forms](https://www.beehiiv.com/support/article/12977090590487-creating-an-embedded-subscribe-form)
> placed on external sites do not support signup flows.

---

## How to create a signup flow in the Advanced Website Builder

1. From the left panel, go to **Website > Overview**, then select **Edit website in Advanced builder**.
2. In the Advanced builder, click the **Settings icon** in the left-hand panel, then select **Site settings**. In the left panel, under **Features**, click [**Signup Flows**](https://app.beehiiv.com/website_builder_v2/settings/signup_flows). Any existing signup flows will be listed here.
3. On the Signup flows page, click the **+ Add signup flow** button.  
     

   [IMAGE 1: img01.png alt='']
4. In the signup flow editor, you'll see your flow already includes a starting trigger: **Signed up**. This means the flow will activate whenever someone subscribes to your publication. Click **+ Add step** below the trigger.   
     

   [IMAGE 2: img02.png alt='']

   > In the Advanced Website Builder, advancing between steps requires user interaction. If a subscriber closes their browser or navigates away before completing all steps, the flow will not automatically resume when they return.
5. A menu will appear with the following action types to choose from: **Open Modal**, **Redirect to Page**, **Redirect to URL**, or **Redirect to Upgrade page** (only available if you have [paid subscriptions](https://www.beehiiv.com/support/article/23080261008279-how-to-set-up-and-use-paid-subscription-tiers) and an [Upgrade page](https://www.beehiiv.com/support/article/35997629652247-featuring-subscription-upgrades-and-pricing-on-your-site) enabled on your site).  
     

   [IMAGE 3: img03.png alt='']
6. Select an action type and configure the step.  
     
   For **Open Modal**: Click **Select modal**.   
     

   [IMAGE 4: img04.png alt='']

     
   Choose from: **Login modal**, **Signup modal,** or **Show recommendations modal**. Click **Select modal** to confirm.   
     

   [IMAGE 5: img05.png alt='']

     
   For **Redirect to Page**: Click **Select page**.  
     

   [IMAGE 6: img06.png alt='']

     
   Choose a [page type](https://www.beehiiv.com/support/article/33699539470615-using-pages-in-the-website-builder) then click **Select page**:

* **Custom page**: A fully custom page you created from scratch.
* **Default page**: A core page included with your template (e.g., Homepage, Subscribe, Tags).
* **Dynamic page**: A page that updates automatically based on your content (e.g., an author page or survey page).  
    

  [IMAGE 7: img07.png alt='']

    
  If you select a survey page from the dynamic page options, use the **Survey form** dropdown on the right to choose the specific survey to display. Only [surveys you’ve already created](https://www.beehiiv.com/support/article/21900901004311-how-to-create-and-use-beehiiv-surveys) will appear as options.   
    

  [IMAGE 8: img08.png alt='']

    
  For **Redirect to URL**: Click **Set a link**.   
    

  [IMAGE 9: img09.png alt='']

    
  Enter the full external URL (including https://) on the right. This will be the final step in the flow.  
    

  [IMAGE 10: img10.png alt='']

  > External redirects open in a new browser tab by default. If you prefer subscribers to be redirected in the same tab, you can enable this in the signup flow editor's right panel (this option appears only when you have an external redirect step selected).

  For **Redirect to Upgrade page**: Once selected, the Upgrade page is added automatically. No further configuration is needed for this step.  
    

  [IMAGE 11: img11.png alt='']

7. Click the **+** **icon** beneath each step to continue adding steps until your flow is complete.
8. Review the optional settings available in the editor:

* **On finish, redirect back to starting page toggle**: When enabled, subscribers are returned to the page they originally subscribed from once they reach the end of the flow.

> The redirect back to starting page option is only available for internal
> beehiiv pages. It will not appear if your final step uses
> **Redirect to URL**.

* **Set as default**: Applies the signup flow to all subscribe forms across your site. Any new subscribe form you add will automatically use this flow unless you manually assign a different one. This option is available in the right side panel, unless you are interacting with elements in your flow.   
    

  [IMAGE 12: img12.png alt='']
* **Show site navigation**: Controls whether your site's navbar and footer are visible on pages displayed during the signup flow. This option is available in the right side panel, unless you are interacting with certain elements in your flow.  
    

  [IMAGE 13: img13.png alt='']

9. To rename your flow, click on the **edit icon** next to the name at the top.   
     

   [IMAGE 14: img14.png alt='']
10. To remove a step, click the **trashcan icon** on the step.   
      

    [IMAGE 15: img15.png alt='']

      
    Then, confirm by clicking **Delete** in the popup.  
      

    [IMAGE 16: img16.png alt='']
11. When your flow is ready, click **Save** in the top right corner  
      

    [IMAGE 17: img17.png alt='']

---

## How to assign a signup flow to a subscribe form

Each subscribe form on your website must have a signup flow assigned to guide subscribers through the appropriate steps. Your default signup flow will automatically apply to all subscribe forms unless you manually assign a different one to a specific form.

> This applies only to subscribe forms added directly in the Advanced Website Builder.
> [Subscribe
> forms embedded on external websites](https://www.beehiiv.com/support/article/12977090590487-creating-an-embedded-subscribe-form)
> do not support signup flows.

1. In the Advanced builder, navigate to the page containing the subscribe form you want to update, then click on the form to select it.  
     

   [IMAGE 18: img18.png alt='']
2. In the left panel, confirm you're editing the **Subscribe Form** container, then locate the **Signup Flow** field in the right panel.  
     

   [IMAGE 19: img19.png alt='']
3. Click the dropdown to select an existing signup flow, or click **Create a signup flow** to build a new one.  
     

   [IMAGE 20: img20.png alt='']
4. After assigning your desired flow, be sure to publish your page to make the changes live.

---

## Auto log in setting for returning subscribers in a signup flow

Navigate to your signup flows page by selecting **Website > Builder > Settings icon > Site settings >** [**Signup Flows**](https://app.beehiiv.com/website_builder_v2/settings/signup_flows) (under **Features**). On this page, you'll find an **Auto log in** option below your list of signup flows.

When **Enable auto log in** is turned on, returning subscribers who submit a signup form on your site are automatically logged into their account so they can keep reading, without an extra login step. This is enabled by default.

[IMAGE 21: img21.png alt='']

> This setting applies to subscribers who already have an account and resubmit a signup form. It's a helpful pairing with a[content gate](https://beehiivhelp.zendesk.com/hc/en-us/articles/38217744316823), since it lets returning subscribers get back into gated content immediately instead of re-authenticating.

---