# How to create a custom referral section in a post
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/6915674583703-How-to-create-a-custom-referral-section-in-a-post
Category: Newsletter > Section: Post Engagement & Sharing
Updated: 2026-10-01T14:00:04Z  Images: 14

> paid plans

The [referral program](https://beehiivhelp.zendesk.com/hc/en-us/articles/13090888705943) is a powerful way to organically market to engaged audiences by offering rewards to subscribers who refer others to your newsletter. You can create a custom dynamic referral section to include in your posts with unique referral links, encouraging your subscribers to keep spreading the word.

We’ll start with some quick tips on the program basics, including a few key glossary terms and a list of the custom fields that are reserved for referral program merge tags. Next, you'll find a video tutorial on customizing your referral section/widget along with step-by-step examples of the possibilities available to you.

---

## Quick tips to get you started

* **Set up your referral program:** Before creating a custom referral section in a post, ensure the referral program is set up for your subscribers. [Learn how to set up a referral program on beehiiv.](https://beehiivhelp.zendesk.com/hc/en-us/articles/13090888705943)
* **Use custom fields for personalization:** To fully customize your referral widget with details like your subscriber’s name, make sure custom fields are set up for your subscribers. [Read more about setting up custom fields in this article.](https://beehiivhelp.zendesk.com/hc/en-us/articles/7712894720023)
* **Leverage merge tags:** From your custom fields, you can create merge tags to dynamically add subscriber information to your posts. [Learn how to personalize your posts using merge tags.](https://beehiivhelp.zendesk.com/hc/en-us/articles/25846316892055)
* **Reserved custom fields:** Some custom fields are reserved to be used as merge tags for the referral program (listed below) and other beehiiv tools. [Check the full list of reserved fields.](https://beehiivhelp.zendesk.com/hc/en-us/articles/7606088263191)

---

## Important glossary terms

* **Referrals:** Subscribers who sign up for your newsletter through a referral link associated with your beehiiv publication.
* **Milestones:** The number of referrals required to unlock a specific reward.
* **Rewards:** The gifts your subscribers receive when they reach a milestone.

---

## Merge tags used for referral widget personalization

You can add these referral program merge tags to personalize your referral widget and make it dynamic for your subscribers.

* **{{ rp\_refer\_url }}** Their personal referral link they should share with others.
* **{{ rp\_referral\_hub\_url }}** Their personal link to the referral hub to view their progress and rewards.
* **{{ rp\_num\_referrals }}** Number of referrals.
* **{{ rp\_num\_referrals\_until\_next\_milestone }}** Number of referrals until the next milestone.
* **{{ rp\_next\_milestone\_name }}** Next milestone name.
* **{{rp\_personalized\_text}}** How many referrals they have and how close they are to the next milestone.

**Here’s an example of how these merge tags will appear in the post editor:**  
  

[IMAGE 1: img01.png alt='']

  
**And here’s how the merge tags will render for the subscriber:**

[IMAGE 2: img02.png alt='']

---

## How to create a custom referral section in a post

Creating a custom referral section allows you to engage your subscribers with personalized content and encourage them to refer your newsletter to others.

1. Open a saved post to edit, or click **+ New** in the left panel to create a new post.
2. Type **/ref** to access the post editor, under Premium, select the **Referral Program**.    
     

   [IMAGE 3: img03.png alt='Referral Program in post editor.png']
3. A referral section will appear in your post with default settings. To adjust the look of the button, access the **Style** panel on the right, then open the **Advanced** options and go to **Widgets > Button**.  
     

   [IMAGE 4: img04.png alt='']
4. To add a header above the widget, such as ‘Earn free gifts.’ Enter the header and then highlight the text to select a header size from the dropdown menu (e.g., **H1**).  
     

   [IMAGE 5: img05.png alt='']
5. You can add an emoji for visual interest in your header text. To do this, type **:** to bring up the emoji menu and type a description of the emoji you want. For this example, we used **:gift** to select from the gift emoji options.  
     

   [IMAGE 6: img06.png alt='']
6. Add copy to include a brief description that explains your referral program and the rewards subscribers can earn.  
     

   [IMAGE 7: img07.png alt='']
7. You can also add an image to show the rewards that your subscribers receive. Type **/image** to select an image to add to the post.

> You may need to create custom images (e.g., with Canva or Photoshop) if you want an image that specifically displays your reward tiers.

[IMAGE 8: img08.png alt='']

8. Once added, adjust the image as needed in the post editor.  
     

   [IMAGE 9: img09.png alt='']
9. Make the referral section dynamic by inserting merge tags. Type **{{** on the post canvas to bring up the merge tag options. Use **{{rp\_personalized\_text}}** to show the subscriber’s progress towards the next milestone.  
     

   [IMAGE 10: img10.png alt='']
10. You can also use use **{{ rp\_refer\_url }}** to share their unique referral link. Highlight the referral URL text and click the **link icon** to hyperlink the text.  
      

    [IMAGE 11: img11.png alt='']
11. Paste **{{rp\_refer\_url}}** in as the link address. Click the **check mark icon** to save.   
      

    [IMAGE 12: img12.png alt='']
12. You can group and style the elements of your referral section. Highlight the elements and click the **6 dots menu** on the left, then select **Group to section**. This allows you to modify the section as a single unit.  
      

    [IMAGE 13: img13.png alt='']
13. Also from the **6 dots menu**, you can go to **Visual settings** to adjust design elements such as background colors, text colors, borders, and line spacing.  
      

    [IMAGE 14: img14.png alt='']
14. Before publishing, click **Preview** to see how everything will look and function in your post.

---