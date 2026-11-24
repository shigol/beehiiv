# Using the Recommendations widget for a legacy website
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/21215417091991-Using-the-Recommendations-widget-for-a-legacy-website
Category: Website Builder > Section: Legacy Website Builder
Updated: 2026-11-17T15:36:02Z  Images: 16

> These instructions apply to the Legacy Website Builder, which is only available to publications created before July 15, 2025. The Legacy Website Builder is no longer being updated. Please migrate your site to the [Advanced Website Builder](https://www.beehiiv.com/support/article/37899364248983-using-the-1-click-migration-tool-for-a-legacy-site) for the best use of beehiiv.

> If you've migrated your site to the Advanced Website Builder but haven't published it yet, go to **Website > Overview** and click **Open legacy builder** to edit your live Legacy Website Builder site. After you publish your Advanced Website Builder design, the Legacy Website Builder can no longer edit your site.

The Recommendations widget is a powerful tool that offers a seamless way to promote other newsletters and earn revenue from **paid recommendations** via third-party websites.

You can use the widget to capture new subscribers from any online source. When they go through the instant signup process, they’ll be offered the opportunity to subscribe to the additional newsletters that you would earn revenue from recommending subscribers.

You can embed the Recommendations widget on any external site, such as those using Wix or Webflow, to drive traffic and effectively monetize visitors.

We’ll get things started off with some quick tips, followed by explaining how paid recommendations work and then provide information about recommending your own publications for those who own multiple.

## Quick tips to get you started

* **Incoming vs Outgoing paid recommendations:** Paid recommendations operate as a two-sided marketplace. **Incoming paid recommendations** are used to acquire new, verified subscribers, while **Outgoing paid recommendations** are used to promote other newsletters and earn revenue for each verified signup. You can participate in one or both sides of the paid recommendations network, but for optimal success, it’s best to leverage them together.  
    
  ***This article focuses on monetizing your publication.*** Looking to acquire new subscribers with **Incoming paid recommendations**? Check out our guide on [using paid recommendations to grow your audience](https://beehiivhelp.zendesk.com/hc/en-us/articles/14492963616279).
* **Recommendations Page vs Recommendations widget:** Your Recommendations Page is a part of your [signup flow](https://beehiivhelp.zendesk.com/hc/en-us/articles/24980737561367) on the signup page of your beehiiv website. Recommendations widgets are used on external sites instead.
* **Setting up your Recommendations widget:** Paid recommendations that you have applied to and been approved for will appear in your widget once it has been embedded and triggered.
* **Including other recommendations in your widget:** If you would like, you can also add [non-sponsored recommendations](https://beehiivhelp.zendesk.com/hc/en-us/articles/13091498232855) to your widget (including recommending your own publications).
* **Promoting your own publications:** If you have multiple publications, you can use the Recommendations widget to promote them. Please note that only public publications can be recommended. **Private publications will not appear as options in the Recommendations widget.**
* **Publications with subscriber approval:** If your publication [requires subscriber approval](https://beehiivhelp.zendesk.com/hc/en-us/articles/15254765881239), you can still recommend other publications, and they can still recommend you. When others recommend your publication, a note will indicate that subscriber approval is required.
* **beehiiv subscribe forms:** If you are using a trigger that requires the use of a beehiiv subscribe form, [create your subscribe form](https://beehiivhelp.zendesk.com/hc/en-us/articles/12977090590487) before following the instructions on this page.
* **Don’t forget to test your widget:** Be sure to visit the site page to ensure that the widget pops up as you intended.
* **Still have questions?:** We’ve compiled a list of FAQs for both outgoing and incoming recommendations.

---

## How to embed the Recommendations widget

When users engage with the widget on any site, they will undergo the instant signup process to join your beehiiiv newsletter. During this process, they will have the option to subscribe to additional newsletters simultaneously. Any newsletters they choose to join will earn you revenue through recommending subscribers.

1. From the left panel in your account, click **Website**.
2. The Legacy Website Builder will open on the **Styles** tab. Click on the **Settings** tab, then select [**Embed Recommendations Widget**](https://app.beehiiv.com/website_builder/settings/embed_recommendations_widget) from the left panel options.  
     

   [IMAGE 1: img01.png alt='']
3. Choose the type of trigger you would like to use for the widget to pop up and then follow the directions below for that option. The trigger represents the action that causes the widget to appear on an external site.  
     

   [IMAGE 2: img02.png alt='']

**The Recommendations widget can pop up or appear in the following formats:**

* **Email Submission via Subscribe Form:** This option will trigger the widget to pop up upon submission of a beehiiv subscribe form that has been embedded on an external site.
* **On page load:** This option will trigger the widget to pop up when someone lands on a specified URL. This option is perfect if you added an external URL in the After Submission section during your [subscribe form creation.](https://beehiivhelp.zendesk.com/hc/en-us/articles/12977090590487)
* **Manual:** This option will trigger the widget to appear wherever you place it on a specific page of an external site, and is best for users who are using a custom subscribe form on their website and want complete control over when to trigger the widget.

---

## Using the ‘On page load’ trigger

1. Selecting **On page load** triggers the widget to pop up when a user lands on a specified URL. Add the URL you wish your widget to pop up on.  
     

   [IMAGE 3: img03.png alt='']
2. (Optional) If you have more than one page that you’d like this widget to appear on, you can add multiple URLs by clicking on the **+ Add URL** button. If you wish to remove a URL, click the **trashcan icon** next to the URL you want to remove.  
     

   [IMAGE 4: img04.png alt='']
3. Copy the provided script, then navigate to your intended site builder. Paste the script into the <head> tag of the intended site page(s). *Do not copy and paste the examples used in the article.*  
     

   [IMAGE 5: img05.png alt='']

> The exact steps to embed a code snippet will vary by web builder.

### Troubleshooting the ‘On page load’ trigger

If you’ve selected the On page load trigger and the widget doesn't appear as expected, try troubleshooting with these tips:

* Double check that the correct URL was entered into the widget settings in beehiiv.
* Make sure that you clicked on the **Save Widget Settings** button in beehiiv.
* Confirm that the correct script was pasted into the head tag of your website.
* Ensure that you’ve also saved the custom code on your website.
* Try publishing your website again, then refreshing the page.

---

## Using the ‘Email Submission via Subscribe Form’ trigger

Selecting **Email Submission via Subscribe From** triggers the widget to pop up when someone submits a beehiiv subscribe form that has been embedded on an external site.

> After selecting the subscribe form trigger, you’ll be prompted to remove
> the redirect from your subscribe forms if you have one in place. If you still
> wish to redirect your subscribers after the widget has triggered, you’ll
> have the option to do so later.

1. From the left panel in your account, go to **Audience >** [**Subscribe Forms**](https://app.beehiiv.com/subscribe_forms).
2. Navigate to the subscribe form you wish to edit. Click the **3 dots menu** and then select **Edit**.  
     

   [IMAGE 6: img06.png alt='']
3. The Edit Subscribe Form modal will open. Scroll down to find the **After Submission** section, then delete the URL in the field for **Or, redirect to an external page.**  
     

   [IMAGE 7: img07.png alt='']
4. Click **Save** to finalize your changes. You’ll be brought back to the Subscribe Forms page, and receive a quick confirmation message that reads ‘Subscribe form updated successfully!’.  
     

   [IMAGE 8: img08.png alt='']
5. Add the trigger to your intended site builder.
6. Return to your account and go to ****Website > Settings tab >**** [**Embed Recommendations Widget**](https://app.beehiiv.com/website_builder/settings/embed_recommendations_widget) to continue the instructions.
7. From the Trigger Options, select **Email Submission via Subscribe Form**.  
     

   [IMAGE 9: img09.png alt='']
8. (Optional) To limit where the widget appears, check the box next to **Select Subscribe Form**. By default, the widget is displayed on all subscribe forms, but you can choose to show it only when specific forms are submitted.  
     

   [IMAGE 10: img10.png alt='']
9. (Optional) From the dropdown menu, select the **Subscribe Form(s)** where you want the widget to appear. Your selected forms will be listed below with options to edit or remove them.  
     

   [IMAGE 11: img11.png alt='']
10. Copy the provided script, then navigate to your intended site builder. Paste the script into the <head> tag of the intended site page(s). *Do not copy and paste the examples used in the article.*  
      

    [IMAGE 12: img12.png alt='']

> The exact steps to embed a code snippet will vary by web builder.

### Troubleshooting the ‘Email Submission via Subscribe Form’ trigger

If you’ve selected the Email Submission via Subscribe Form trigger and the widget doesn't appear as expected, try troubleshooting with these tips:

* Make sure you’ve removed any redirects from the subscribe forms that you want this widget to appear on — and that you’ve saved those settings in beehiiv.
* Make sure that you clicked on the **Save Widget Settings** button in beehiiv.
* Confirm that the correct script was pasted into the head tag of your website.
* Ensure that you’ve also saved the custom code on your website.
* Try publishing your website again, then refreshing the page.

---

## Using the ‘Manual’ trigger

A Manual widget will appear wherever you place it on a specific page of an external site. This trigger is best for users who are utilizing a custom email form on their website and want complete control over when to trigger the popup widget. There are 2 scripts provided for this trigger.

> Do not reuse the examples in the images.

1. Copy the first script, then navigate to your intended site builder. Paste the script into the <head> tag of the intended site page.  
     

   [IMAGE 13: img13.png alt='']
2. Return to beehiiv. Copy the second script, then navigate to your intended site builder. Paste the second script to run after the website loads.  
     

   [IMAGE 14: img14.png alt='']

> The exact steps to embed a code snippet will vary by web builder.

### Troubleshooting the ‘Manual’ trigger

If you’ve selected the Manual trigger and the widget doesn't appear as expected, try troubleshooting with these tips:

* Make sure that you clicked on the **Save Widget Settings** button in beehiiv.
* Confirm that the correct script was pasted into the head tag of your website.
* Double check that the second code snippet is set up to execute properly.
* Try publishing your website again, then refreshing the page.

---

## Choosing a redirect location and saving your widget

After setting up the trigger type for the widget, you’ll need to configure your desired redirect action, which is what will happen after someone interacts with the widget. Choose from **Close Widget** or **Redirect**.

[IMAGE 15: img15.png alt='']

* **Close Widget:** This option will close the widget after a user interacts with it.
* **Redirect:** To redirect the user, input the URL that they should be taken to after they interact with the widget.

After making your selections, review them all and click on **Save Widget Settings**.   
  

[IMAGE 16: img16.png alt='']

  
  
Finally, be sure to test the widget by visiting the site page to ensure that the widget pops up correctly.