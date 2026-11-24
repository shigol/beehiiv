# Methods for enrolling subscribers in automations
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/21526057683991-Methods-for-enrolling-subscribers-in-automations
Category: Automations > Section: Getting Started with Automations
Updated: 2026-11-17T15:14:05Z  Images: 12

> paid plans

Automations help you guide readers through personalized journeys by triggering specific sequences based on subscriber behavior. If you’re new to automations, we recommend starting with our main guide on [creating automations for your subscribers](https://www.beehiiv.com/support/article/18743686099991).

This article outlines a few different ways to enroll subscribers into your automation workflows; two using segments, and one that allows you to move subscribers from one workflow to another.

---

## Enrolling subscribers using the Segment action trigger

The **Segment action** trigger lets you enroll subscribers into an automation when they enter or exit a specific segment. This is especially useful when targeting highly engaged readers or re-engaging those who have dropped off.

1. From your account dashboard, go to **Audience >** [**Automations**](https://app.beehiiv.com/automations), then create a new automation.
2. On the workflow canvas, choose **Segment action** from the list of triggers.  
     

   [IMAGE 1: img01.png alt='']
3. Configure your trigger settings using the **Properties** panel on the right. Choose whether the automation should trigger when subscribers **Enters** or **Exits** a segment.  
     
   Select one of your existing segments from the dropdown options. The selected segment **must be an active, dynamic segment** for subscribers to be enrolled in the automation.  
     

   [IMAGE 2: img02.png alt='']
4. (Optional) You can further customize the trigger. Click **+ Add condition**, then refine the trigger logic using custom fields, subscriber tags, or subscription, acquisition, and engagement data.  
     

   [IMAGE 3: img03.png alt='']
5. (Optional) Subscribers can enter the automation through more than one trigger. Click the **+** to the right of your Segment action trigger to add another trigger, if needed.  
     

   [IMAGE 4: img04.png alt='']
6. Add at least one action. Click + below the trigger(s) to add actions to your automation. See our companion guide for a [complete overview of triggers and actions](https://www.beehiiv.com/support/article/13080928484887).  
     

   [IMAGE 5: img05.png alt='']

> Every automation requires at least one trigger and one action before it can be
> published. If the **Publish** button is greyed out, double-check
> that:
>
> * Your trigger is activated.
> * All action steps are fully configured.
> * No required fields are missing.

7. When you’re ready to activate your automation, click the **Publish** button in the top right corner of the canvas.  
     

   [IMAGE 6: img06.png alt='']
8. A popup will ask you to confirm, click the **Publish** button to enable the automation.  
     

   [IMAGE 7: img07.png alt='']
9. Once published, the automation will change from **Draft** to **Live** mode.

[IMAGE 8: img08.png alt='']

### Notes about using the Segment action trigger:

* The trigger **enrolls only subscribers who newly enter or exit the segment** after the automation is active.
* Subscribers who are already in the segment when the automation is created **are not automatically enrolled**.
* Segment entry and exit are not calculated in real time. Updates occur during segment recalculations, which vary by segment type.
* The first time you use a Segment action trigger, you must **manually enroll existing segment subscribers** using the next steps in this article.

---

## Adding a segment of subscribers to a live automation

You can easily enroll an entire segment of subscribers into any automation or by using the Manual trigger,which allows you to bypass other triggers and add subscribers directly. This method is useful when you want to bulk-enroll subscribers into an automation.

1. Go to **Audience >** [**Segments**](https://app.beehiiv.com/segments), and either [create and run a new segment](https://www.beehiiv.com/support/article/9366426644503-creating-and-using-segments-in-beehiiv) or choose an existing one to use. Make sure the segment is complete and accurately reflects the group you want to enroll.
2. Move over to **Audience >** [**Automations**](https://app.beehiiv.com/automations), and create a new automation using the Manual trigger. You can leave the trigger conditions blank or match them to the segment criteria. Add your automation actions (see the above steps). Once configured, publish the automation.
3. Return to [**Segments**](https://app.beehiiv.com/segments) and open the dashboard for the segment you want to use. Click the arrow next to **Quick export**, and select **Add to automations** from the dropdown.  
     

   [IMAGE 9: img09.png alt='']
4. Choose the appropriate automation from the list. All subscribers in the segment will be added to the selected workflow — bypassing any triggers or conditions.

> Due to using a Manual trigger, this enrollment happens immediately after
> selection and does not depend on real-time behavior or segment updates.

---

## Moving subscribers between workflows using the Enroll in Automation action

The **Enroll in Automation** action lets you seamlessly send subscribers from one workflow into another. This is especially helpful for multi-stage journeys — for example, moving subscribers from a welcome series into an educational sequence, upsell flow, or retention automation.

1. From your account dashboard, go to **Audience >** [**Automations**](https://app.beehiiv.com/automations), then either create a new automation, use a template, or open an existing workflow.
2. On the workflow canvas, after selecting your trigger, click the **+** beneath it to open the action list. Under **Flow control**, select **Enroll in Automation**.
3. From the Properties panel on the right, click the **Select Automations** dropdown and choose the automation you want subscribers to move into.  
     

   [IMAGE 10: img10.png alt='']

> The dropdown options includes Draft, Live, and Inactive automations, but
> subscribers can only enter those marked Live. If your target automation isn’t
> live yet, you’ll need to publish or activate it first.

4. (Optional) You can further customize the trigger. Click **+ Add conditions**, then refine the trigger logic using custom fields, subscriber tags, or subscription, acquisition, and engagement data.  
     

   [IMAGE 11: img11.png alt='']
5. Continue adding and customizing actions in your automation. When ready, click **Publish** in the top-right corner, then confirm in the popup. Once published, the workflow moves from **Draft** to **Live**, and subscribers will begin flowing into the next automation according to your setup.

### Visual example of a live automation

In the example below, the trigger connected to the **Enroll in automation** action is receiving subscribers from another workflow. Once activated, you’ll see **Enrolled via automation** as the trigger type — this confirms subscribers are successfully entering from a separate automation.  
  

[IMAGE 12: img12.png alt='']

### Notes about using the Enrolled via automation node:

* Subscribers will move directly into the selected automation, bypassing that workflow’s trigger conditions.
* If you have re-entry conditions specified in a particular workflow, they will still apply.
* You can click the **Enrolled via automation** block at any time and use the Properties panel to open the linked automation.

---

## Linking a subscribe form to an automation using the Manual trigger

Native subscribe form blocks in the Website Builder can be linked directly to an automation, so that any subscriber who submits the form is automatically enrolled in that workflow. This is particularly useful when setting up a custom page or landing page with a subscribe form, where you want both new and existing subscribers to enter a specific automation upon submission.

To set this up, build the automation you want subscribers to enter and use the **Manual trigger**. Then, in the Website Builder, link the subscribe form block to that automation. Subscribers who submit the form will be enrolled automatically, bypassing the need for manual segment enrollment.

For full instructions on linking a subscribe form to an automation, see [Adding subscribe forms in Advanced Website Builder](https://www.beehiiv.com/support/article/33831754065047-how-to-add-subscribe-forms-to-your-website).

> The subscribe form linking feature applies to native [subscribe form blocks in the Website Builder](https://www.beehiiv.com/support/article/33831754065047-how-to-add-subscribe-forms-to-your-website) only. [Embedded subscribe forms](https://www.beehiiv.com/support/article/12977090590487-creating-an-embedded-subscribe-form) are not supported.

---