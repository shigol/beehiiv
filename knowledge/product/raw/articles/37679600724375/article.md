# Using dynamic content in your newsletter
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/37679600724375-Using-dynamic-content-in-your-newsletter
Category: Newsletter > Section: Adding Content to Posts
Updated: 2026-10-01T14:01:42Z  Images: 15

> paid plans

> This article covers the Visual Editor, beehiiv's post editing experience. Starting August 3, 2026, all newly created beehiiv workspaces launch directly into the Visual Editor by default. Workspace admins can also switch an existing workspace over to the new experience. Still using the legacy post editor? See [Using the legacy post editor](https://beehiivhelp.zendesk.com/hc/en-us/articles/42447301793815) for the Write and Style tab navigation instead.

Not every subscriber needs to see the same thing. Dynamic content lets you show or hide specific blocks based on who's reading, whether that's a paid tier, a custom field, a past action, or where they signed up from, all within a single post, automation email, welcome email, opt-in email, or even on the web.

Instead of sending the same message to everyone, you can use subscriber data like behavior, location, custom fields, or past actions to control which content appears to whom. This makes your emails feel more relevant and intentional, helping drive stronger engagement through tailored messaging, recommendations, and offers, without building separate versions of the same post for different audiences.

This article covers how to apply dynamic content to a post, preview how it appears for different subscribers, and answers to common questions about using the feature.

> Dynamic content controls which blocks are visible to different subscribers. To insert subscriber data, like a name or referral link, directly into your copy, use [merge tags](https://www.beehiiv.com/support/article/25846316892055-how-to-personalize-a-post-using-merge-tags) instead.

---

## How to apply dynamic content to a post

Dynamic content is applied at the block level using **Visibility** settings in the **Post editor**. This means you can control who sees specific sections of a post without creating multiple versions of the same email.

1. Open a post that you want to apply dynamic content to.
2. While on the **Compose** page, locate the block you want to personalize. Click the **6 dots menu** to the left of the block, then select **Visibility**.  
     

   [IMAGE 1: img01.png alt='']
3. From the **Visibility** menu, select **Dynamic content conditions**.   
     

   [IMAGE 2: img02.png alt='']
4. If you’ve previously created dynamic content conditions, search for them or select from the list. To create a new one, click **Create dynamic content condition**.  

   [IMAGE 3: img03.png alt='']
5. In the **Dynamic content conditions builder** that appears, enter a clear, descriptive **Name** for the condition (required). Click **+ Condition** to define a rule, using the search to select the appropriate subscriber data.   
     
   To add more criteria to this same condition, click **+ Condition** again, using the **All (AND)** dropdown to control how multiple criteria within this condition relate to each other. When finished, click **Save**.  

   [IMAGE 4: img04.png alt='']
6. Once saved, you'll receive a confirmation message, and the condition appears in the Dynamic content conditions list for that block with a subscriber count shown beneath its name. Toggle the condition on to apply it to the block.  

   [IMAGE 5: img05.png alt='']

     
   If you apply more than one condition to the same block, use **Meets ANY / ALL conditions** at the top of the panel to control whether subscribers must meet all toggled-on conditions (All) or at least one of them (Any). This is separate from the All (AND) setting inside an individual condition's own builder, which only governs the criteria within that one condition.   

   [IMAGE 6: img06.png alt='']

     
   The panel also includes a **Show to anonymous viewers** toggle, separate from your named conditions, letting you decide whether logged-out web visitors see this block regardless of the subscriber-based conditions applied to it.  

   [IMAGE 7: img07.png alt='']
7. To update a condition, click the **pencil icon** next to the condition name. HHere you can update the name, or condition criteria. If the condition is in use elsewhere, you'll see a message indicating you'll be updating other posts or emails.  

   [IMAGE 8: img08.png alt='']
8. To stop using a condition on a block, toggle it off.  
     
   Once disabled, use the **3 dots menu** to access the options to **Edit** or **Archive** it.  

   [IMAGE 9: img09.png alt='']

---

## How to preview dynamic content in your post

Because dynamic content is subscriber-based and applied at the block level, previewing your post allows you to confirm how different subscribers will see your content before sending.

To get started, open the post you’re working on and click **Preview** in the top-right corner of the Post editor.  
  

[IMAGE 10: img10.png alt='']

### Choose what you’d like to preview

At the top of the Preview page, use the available options to control what you see.  
Choose between:

* **Search tiers and conditions**
* **Search for a specific subscriber**

> These options cannot be used together. Selecting a specific subscriber will override any tiers or conditions you’ve chosen.

[IMAGE 11: img11.png alt='']

### Select different views

Subscriber tiers and dynamic content conditions can be selected together. If you choose a combination that cannot work at the same time, you’ll receive a **Conflicting selection** warning explaining which selections are incompatible.  
  

[IMAGE 12: img12.png alt='']

To preview dynamic content as intended, select the specific conditions applied to your blocks. Alternatively, use the subscriber search to preview the post exactly as one of your readers would receive it  

[IMAGE 13: img13.png alt='']

You can also switch between **Email**, **Web**, **Desktop**, and **Mobile** views to see how your content appears across different formats and devices. To return to the Post editor, click the **X** in the top-right corner of the Preview page.  

[IMAGE 14: img14.png alt='']

### Continue editing or review applied dynamic content

From the Post editor, you can continue moving through the post flow tabs at the top: **Audience**, **Email**, **Web**, and **Review**.

When you’re finished, click the **X** in the top-left corner of the Post Builder to return to the Post page. On the **Overview** tab, you’ll see a list of any dynamic content conditions applied to the post.  

[IMAGE 15: img15.png alt='']

---

## Frequently asked questions about using dynamic content in posts

What types of subscriber data can I use for dynamic content?

You can use a variety of subscriber data when setting up dynamic content, including custom fields, subscriber tags, and acquisition or behavior data. The options available to you will depend on the information you've collected about your audience.

Similar to segments, you can apply many conditions to dynamic content. The current list includes: Email, Tier, Signup date, Free trial, Custom Field, Subscriber tag, Channel, Source, Medium, Campaign, Referring URL, External embed, Referral count, Poll response, and survey response.

> Dynamic content conditions require subscriber data to evaluate. To control visibility for anonymous web visitors who aren't logged in to your site, use the basic Visibility settings (accessed from the same 6 dots menu) rather than dynamic content conditions. Click the **6 dots menu > Visibility**. Toggle on or off the subscriber types you want that block to display for.

Can I apply more than one dynamic content condition to a post?

Yes. Dynamic content is applied at the block level, so you can use multiple conditions across different blocks within the same post to create varied experiences for different subscribers.

What happens if a subscriber doesn't meet any dynamic content conditions?

If a subscriber doesn't meet the conditions for a dynamic content block, that block will not display for them. Make sure your post still makes sense for subscribers who may not see all dynamic sections.

Can I preview dynamic content before sending?

Yes, and it's a best practice to do so. The **Preview** option allows you to view your post using different subscriber tiers, conditions, or specific subscribers, helping you confirm that dynamic content appears as expected. You can also send a Test email choosing a subscriber who meets the specific conditions.

Can I edit or remove dynamic content after it's added?

Yes. You can edit a dynamic content condition at any time by clicking the **pencil icon** next to the condition. To stop using a condition on a block, toggle it off, then use the **3 dots menu** to edit or archive it.

If the email has already been sent, changes will not apply retroactively. However, once a condition is removed and your changes are saved or published, the dynamic content will no longer appear in drafts, automation send steps, or welcome and double opt-in emails.

Can I view dynamic conditions in the post clickmap?

No. Clickmaps don't support content with conditional visibility, so sections using dynamic content conditions won't display accurately in a clickmap view.

What's the difference between dynamic content and merge tags?

Dynamic content and merge tags are two separate personalization features that work differently. Dynamic content controls block-level visibility — it determines whether a section of your post appears at all, based on subscriber data like custom fields, tags, or behavior.

Merge tags insert subscriber or publication data directly into your copy, such as a subscriber's name, referral link, or the current date. Merge tags are case-sensitive, so {{first name}} and {{First Name}} are treated as different fields. Always include a fallback value (e.g., {{first name | Reader}}) to prevent blank renderings if a subscriber's field is empty. For a full guide, see [How to personalize a post using merge tags](https://www.beehiiv.com/support/article/25846316892055-how-to-personalize-a-post-using-merge-tags).

How does dynamic content appear for anonymous web visitors?

By default, a block with dynamic content conditions applied does not display to anonymous web visitors, since dynamic content relies on subscriber data that a logged-out visitor doesn't have.

To change this, use the **Show to anonymous viewers** toggle inside the block's Dynamic content conditions panel (**6 dots menu > Visibility > Dynamic content conditions**). Turning this on will show the block to anonymous visitors regardless of whether they meet any of the block's other conditions.

>  If you're creating a public web post and notice certain blocks aren't appearing when you're logged out or viewing in an incognito window, check the block's Dynamic content conditions panel and turn on **Show to anonymous viewers**.