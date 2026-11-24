# Using the Send API and Create post endpoint
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/36759164012439-Using-the-Send-API-and-Create-post-endpoint
Category: Integrations & API > Section: API
Updated: 2026-10-01T14:01:37Z  Images: 6

> paid plans

The Create post endpoint allows you to generate beehiiv posts programmatically using the same building blocks available inside the beehiiv UI. This guide explains the core concepts you’ll need to understand before making calls to the Send API, including setup requirements, content options, styling rules, and examples.

For full technical specifications, refer to our [developer documentation](https://developers.beehiiv.com/welcome/getting-started).

---

## How the beehiiv Send API works

Our Send API uses the [Create post endpoint](https://developers.beehiiv.com/api-reference/posts/create) to mirror the structure of the beehiiv Post Builder. Instead of sending raw HTML emails, your API request triggers the same widgets and blocks used when composing a post in the UI.

This approach ensures API-generated emails can still use:

* Ad Network placements
* Buttons
* HTML snippets
* Image blocks
* Polls
* And all other supported content blocks

> The beehiiv email structure is fixed. Although you can add custom HTML and
> CSS, you cannot replace the or standard footer elements required for CAN-SPAM/GDPR
> compliance. Additionally, we do not currently offer the ability to send 100%
> custom HTML email.

### Email template constraints

Every beehiiv post, whether created manually or via API, uses fixed HTML content, including:

* Email <head> (not editable)
* Required footer (not removable)

However, you *can* add custom CSS or HTML to each [template](https://www.beehiiv.com/support/article/30974963947031-getting-started-with-the-post-builder-creating-newsletter-templates) from the Post Builder via:

* **Style > Advanced > Email Header > Code**
* **Style > Advanced > Email Footer > Custom**

Refer to these articles for more information on [using the Style panel](https://www.beehiiv.com/support/article/31258673154455-post-customization-options-in-the-style-panel) and [customizing your newsletter footer.](https://www.beehiiv.com/support/article/6049111808279-how-to-customize-your-newsletter-footer)

---

## Setup requirements and testing

You can test your API calls via the command-line tester built into [beehiiv’s API reference](https://developers.beehiiv.com/welcome/getting-started) or with external API testing tools such as [Postman](https://www.postman.com/), [Insomnia](https://insomnia.rest/), etc.

**Credentials you’ll need**:

* Your [publication ID](https://www.beehiiv.com/support/article/13091918395799-how-to-access-your-publication-id-or-api-keys)
* Auth type: Bearer token
* Token
* POST: https://api.beehiiv.com/v2/publications/[:publication\_Id]/posts

**Minimum request objects**:

* title
* blocks or body\_content

> The above minimum request objects will create a post that publishes immediately with your default template to all free subscribers. Starting August 6, 2026, this behavior requires explicitly passing "status": "confirmed" in your request. For a full list of request objects available, see our [API reference](https://developers.beehiiv.com/api-reference/posts/create#request).

---

## Upcoming change: default status will switch to draft on 8/6/26

**What's changing:** Starting **August 6, 2026**, a Create post API call made without a status parameter will default to draft instead of publishing automatically. This update is designed to prevent accidental publishes.

**Are you affected?** If your API calls already pass "status": "confirmed" explicitly, nothing changes for you. If any of your calls omit status, you'll need to add it before August 6, 2026 to keep those posts publishing (or sending at their scheduled time) automatically:

json

{

  "status": "confirmed"

}

> This also affects scheduled posts. Currently, if status is omitted and scheduled\_at is provided, the post is published at the scheduled time. Once the default changes, an omitted status will result in a draft regardless of any scheduled\_at value, so scheduled sends that rely on the omitted-status default will also need status: "confirmed" added.

You may already notice an X-Beehiiv-Deprecation response header on Send API calls that don't include status. This header is an early, automated reminder of this change and doesn't indicate an error with your request.

---

## Post body content and templates

The Create post endpoint allows you to populate the body of a post via two different requests (only one must be chosen):

1. [**Using blocks**](https://developers.beehiiv.com/api-reference/posts/create#request.body.blocks)**:** A series of widgets identical to what’s available in the beehiiv UI.
2. [**Using body\_content**](https://developers.beehiiv.com/api-reference/posts/create#request.body.body_content)**:** The entire body of the email is populated by custom HTML.

[IMAGE 1: img01.png alt='']

**Additional block notes:**

* Not every UI block is available yet, please refer to our [developer docs](https://developers.beehiiv.com/api-reference/posts/create#request.body.blocks) for the supported list.
* It is not possible to inject feature blocks (ads, polls, etc.) into the HTML of a body\_content request.
* To use your own custom HTML, we recommend using the blocks request and mixing beehiiv’s blocks with your HTML via the [html](https://developers.beehiiv.com/api-reference/posts/create#request.body.blocks) block request. This will preserve the ability to blend the benefits of our feature blocks with your custom HTML in any order required.

### Style: templates

The [post\_template\_id](https://developers.beehiiv.com/api-reference/posts/create#request.body.post_template_id) request allows you to merge the style of an existing template in your beehiiv publication with the content of your incoming Create post call (blocks / body\_content).

> For the template requested, incoming content will be placed after any pre-existing
> content. This structure allows you to use an image block as the header of
> your newsletter rather than the email header option. Because of this, it
> is often ideal to create an ‘empty’ version of your designed template for
> use specifically with your API queries.

### Where to find a post template ID

Post template IDs can be accessed from your beehiiv dashboard.

1. Go to **Start writing >** [**My templates**](https://app.beehiiv.com/posts/template-library?tab=my_templates)**.**
2. Click the **3 dots icon** for a template and select **Edit template**.
3. In the URL for the template, you'll find the template ID listed after /posts/.  
     

   [IMAGE 2: img02.png alt='']

---

## Adding dynamic content via the API

Dynamic content lets you show different content to different subscribers within a single post. In the beehiiv UI, this is configured using condition sets under **Visibility settings** in the **Post Builder**. The Send API exposes the same capability, allowing you to apply those same condition sets programmatically to individual blocks in your request.

### How dynamic content via API works

Each block in a blocks request can include a visibility\_settings object. This object controls both audience targeting (who sees the block based on subscription status, web vs. email, and more) and dynamic content conditions.

The fields covered in this section, condition\_set\_ids and condition\_set\_operator, are the dynamic content portion of visibility\_settings. Additional fields such as show\_on\_web, show\_on\_email, show\_to\_free\_subscribers, show\_to\_paid\_subscribers, and referral-based conditions are also available within the same object. For the full list, refer to the [API reference for visibility\_settings](https://developers.beehiiv.com/api-reference/posts/create#request.body.blocks.paragraph.visibility_settings.condition_set_ids).

### Step 1: Create your condition sets in the Post Builder

Condition sets must be created in the beehiiv UI before they can be referenced in the API. You cannot define new condition sets through the API directly.

1. Open any post in the Post Builder.
2. Select a content block and open **Visibility settings**.
3. Define the conditions for your condition set and save it.
4. Make sure the condition set is active. Deactivated condition sets will be rejected with an error when referenced in an API request.

For a full walkthrough of condition sets and dynamic content, see [Using dynamic content in your newsletter](https://beehiivhelp.zendesk.com/hc/en-us/articles/37679600724375).

### Step 2: Fetch your condition set IDs

Your API request references condition sets by their IDs. To retrieve them, call the [List condition sets endpoint](https://developers.beehiiv.com/api-reference/condition-sets/list) (GET /publications/{publicationId}/condition\_sets). This returns all active condition sets for your publication and supports filtering by purpose (for example, dynamic\_content) to narrow results. Note the IDs for the condition sets you want to use.

### Step 3: Include visibility settings in your blocks request

Add a visibility\_settings object to any block you want to show conditionally. Set condition\_set\_ids to an array of the condition set IDs you want to apply, and set condition\_set\_operator to "and" (subscriber must match all conditions) or "or" (subscriber must match at least one condition). If condition\_set\_operator is omitted, it defaults to "or".

Blocks without a visibility\_settings object are shown to all subscribers as normal.

---

## Working with custom HTML and CSS

As a fixed system, any custom HTML being used will need to utilize existing CSS classes from our email header or be added to the email header of your template. We recommend keeping HTML structures as simple as possible to minimize conflicts with our existing assets.

### Adding custom CSS rules

Additional **CSS classes** required for your custom HTML can be placed in the [Style panel](https://www.beehiiv.com/support/article/31258673154455-post-customization-options-in-the-style-panel) of your template. Open the post template and access the Style panel on the right.

Go to: **Advanced > Email Header > Code > Header custom css.**  
  

[IMAGE 3: img03.png alt='']

### Using beehiiv’s HTML as a foundation for custom code

It’s best practice to recreate your layout in the beehiiv UI and then export the post HTML to use as the basis of your custom code. This keeps your HTML/CSS aligned with beehiiv’s fixed email structure and preserves mobile responsiveness.

To view the CSS classes available for custom HTML:

1. Recreate a post and then save it.
2. Go to your [**Posts**](https://app.beehiiv.com/posts) list, and click the post to view it.
3. From the post page, click the **Edit post** dropdown arrow.
4. Select **Download HTML**.

The downloaded file provides a reliable foundation for writing custom HTML that stays compatible with beehiiv’s structure.

[IMAGE 4: img04.png alt='']

---

## Sample testing workflows

For posts utilizing both blocks and custom HTML, use this process:

1. **Design a sample post using the beehiiv UI** including all of the blocks you’ll be using in your posts. This captures all the design defaults that will be used in your posts.
2. **Export the raw HTML** from the post and use this as your baseline for custom code ([see steps above](#h_01KBK1BG2JMPD5KHHQ52VPAE1E)).
3. **Convert the post to a template**, **empty the contents** (except for what you want the post to start with before your API-added content), and take note of the post\_template\_id.
4. **Use your chosen test environment** to configure your API call’s headers and body (in JSON format) with the request objects you need.

> A list of request objects can be found in our
> [developer docs](https://developers.beehiiv.com/api-reference/posts/create).

### Sample request using blocks (including HTML snippet)

To include custom HTML, use the HTML Snippet block in the beehiiv Post Builder. For your code to be valid inside JSON, make sure all HTML [is properly backslash-escaped](https://developer.mozilla.org/en-US/docs/Glossary/Escape_character).

**Request body example:**

```
{
    "title": "Create Post blocks example",
    "post_template_id": "post_template_572158ea-76d0-429a-9a31-39280e0c601b",
    "blocks": [
        {
            "type": "heading",
            "level": "1",
            "text": "This is a heading block"
        },
        {
            "type": "html",
            "html": "<table class=\"mob-w-full\" width=\"100%\"><tr><td class=\"mob-stack\" width=\"50%\" align=\"center\" style=\"background:#2D2D2D; padding:20px 0; color:#FFFFFF;\">  Column One Content</td><td class=\"mob-stack\" width=\"50%\" align=\"center\" style=\"background:#2D2D2D; padding:20px 0; color:#FFFFFF;\">Column Two Content</td></tr></table>"
        },
        {
            "type": "paragraph",
            "plaintext": "This is a paragraph."
        }
    ],
    "status": "draft"
}
```

**Output:**

**[IMAGE 5: img05.png alt='']**

### Sample request using body\_content

In most cases, a simple table structure will suffice to ensure that styling can be added as desired. If no styling is inlined on your HTML, elements will inherit styling from your template:

**Table input example:**

|  |  |
| --- | --- |
| Custom HTML:    <table>  <tbody>  <tr>  <td>  <h1>Welcome to beehiiv!</h1>  <p>This content was created by using the <i>body\_content</i> parameter in the Create Post API.</p>  </td>  </tr>  </tbody>  </table> | Request body:    {      "title": "Create Post body\_content example",      "post\_template\_id": "572158ea-76d0-429a-9a31-39280e0c601b",      "body\_content": "<table>\n\t<tbody>\n\t\t<tr>\n\t\t\t<td style=\"padding-left: 20px; padding-right: 20px; background: #AEE2DB; \">\n\t\t\t\t<h1>Welcome to beehiiv!</h1>\n\t\t\t\t<p>This content was created by using the <i>body\_content</i> parameter in the Create Post API.</p>\n\t\t\t</td>\n\t\t</tr>\n\t</tbody>\n</table>",      "status": "draft"  } |

**Output:**

[IMAGE 6: img06.png alt='']