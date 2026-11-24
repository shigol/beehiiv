# How to enable and use RSS
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/9363537272215-How-to-enable-and-use-RSS
Category: Getting Started > Section: Setting Up Your Publication
Updated: 2026-10-01T14:00:05Z  Images: 12

RSS, or Really Simple Syndication, is a web feed format designed to simplify sharing frequently updated content, such as newsletters or blog posts, directly on a website.

**beehiiv offers two different RSS options:**

* **RSS Feed:** Available on all plans, RSS Feed allows you to feature posts from your beehiiv publication on your brand or company website, so readers can view them directly on your site.
* **RSS Ingestion:** Users on the Pro and Enterprise plans can populate newsletter posts with content from their brand or company website using external RSS feeds, keeping subscribers updated with their preferred content.

RSS is ideal for driving more website traffic, curating a content roundup, or repurposing web content for email distribution. Websites on platforms like WordPress or Webflow can use plugins to display posts or pull in RSS feeds directly.  
  
We’ll cover how to use both RSS options and explain how, once external RSS feeds have been added to your account, you can easily include them in your posts.

Running into errors? Read our guide, [Troubleshooting external RSS feed errors](https://beehiivhelp.zendesk.com/hc/en-us/articles/42878216886295) for common issues and how to resolve them.

---

## How to generate an RSS feed for your publication

1. From the left panel dashboard, scroll down and click **Settings**.
2. Your publication settings will open. Navigate to the publication for which you want to create an RSS feed and click [**RSS**](https://app.beehiiv.com/settings/publication/rss).  
     

   [IMAGE 1: img01.png alt='']
3. In the RSS Feed section, click **New RSS Feed.**  
     

   [IMAGE 2: img02.png alt='']
4. A unique RSS Feed URL will be generated for your publication. Copy and use this URL as needed. You can delete and regenerate a new RSS feed at any time, but keep in mind that a new URL will be created each time.

   > All RSS feed URLs will end with .xml, indicating the RSS format.

   [IMAGE 3: img03.png alt='']

---

## How to add an external RSS feed to feature in your posts

> paid plans

RSS Ingestion (also known as RSS to Send) lets you display posts from your other websites within your newsletter by adding an external RSS feed to your publication.

1. Follow steps 1 and 2 above to access your publication's [**RSS settings**](https://app.beehiiv.com/settings/publication/rss), then go to the **RSS Ingestion** section and click the **New External RSS Feed** button.  
     

   [IMAGE 4: img04.png alt='']
2. Enter the External RSS Feed Details. Provide a **name** for the RSS feed and add the **RSS Feed URL** (both required). A summary of your selections and a preview of the content will appear on the right. Click **Continue** to confirm.  
     

   [IMAGE 5: img05.png alt='']
3. Next, a list of **Feed Defaults** will appear for customization. Select the number of articles to show, and then set your default display options for how the feed will look in your post.  
     

   [IMAGE 6: img06.png alt='']

     
     
   Choose the attributes (image, title, publication date, categories, author, description, full article, call-to-action/CTA) that you’ll want included when you use the widget in the post editor. You will also be able to reconfigure these from the widget settings as well.   
     
   A preview will display on the right, showing how your selections will appear. When satisfied, click the **Create RSS Feed** button.
4. A success message will confirm the new external RSS feed has been added, and it will appear in your RSS Ingestion list.  
     

   [IMAGE 7: img07.png alt='']
5. To make changes to an external RSS feed, click the **3-dots** icon next to the feed to **Edit** or **Delete** it.  
     

   [IMAGE 8: img08.png alt='']

---

## How to add an external RSS feed to a post

> paid plans

Once you’ve added an external RSS feed to your account, it can easily be included in your posts.

1. From the left panel dashboard, click **Start writing**, or open an existing post you’d like to edit.
2. The Post Builder will open on the Compose page. Access the post editor by typing /rss and then select **RSS**.  
     

   [IMAGE 9: img09.png alt='']
3. All external RSS feeds in your account will be listed — select one to add it to your post.  
     

   [IMAGE 10: img10.png alt='']
4. The RSS feed will display in your post according to your default display settings.  
     

   [IMAGE 11: img11.png alt='']

     
   Click on the RSS block to access the toolbar above the feed, which contains the following icons:
   * **Refresh** (circular arrows icon): Manually refreshes the feed to retrieve the latest articles.
   * **Select feed** (swap arrow icon): Switch to a different RSS feed.
   * **Delete** (trash icon): Removes the RSS block from your post.
   * **Settings** (sliders icon): Opens a dropdown menu with the following options:
     + **Filter by time window**: Allows you to show the 25 most recent articles within the time window you selected.
     + **Articles to show**: Set the number of articles to show.
     + **Starts from**: Which article in your feed to start from. This allows you to use the same feed across multiple widgets with different starting points, enabling you to insert different items like ads between feed items.
     + **Refresh feed on send:** Toggle this on to automatically pull the latest posts each time the email is sent.
     + **Reorganize content:** Manually reorder featured content using drag and drop.
     + **Layout:**  Choose the layout you want to use:: from column layouts (up to 4 columns), row layouts (image left/text right, text left/image right, or alternating) or headlines (bullet-listed titles).  Additionally, based on the layout, you can choose whether a title is above or below the image, the alignment of text, vertical alignment of images/text, the image width, and if you want dividers between each article.
     + **Attributes:** Choose to show or hide the image, title, publication date, categories, author, description, or full article. Additionally, you can fine tune your design by adjusting the title, date/author, and description font sizes and padding of the text area.
     + **Links:** Enable/disable links on images, titles or whether to display a call-to-action (CTA). Additionally, you can add an underline to linked titles or adjust the CTA's type, button or text-based, the CTA copy, and its alignment.

> Enterprise users can take RSS Ingestion further by
> [combining it with a recurring
> email series](https://www.beehiiv.com/support/article/39017499075351).
> To do so, enable **Refresh feed on send** in the RSS
> block's settings and beehiiv will automatically pull your latest content
> at send
> time, so every edition goes out fresh without any manual updates.

6. (Optional) To add a new RSS feed directly from the post editor, click **Add RSS Feed**. A form will appear on the right where you can enter a **name** and **RSS Feed URL** (both required). Click **Save** to confirm.  
     

   [IMAGE 12: img12.png alt='']

---