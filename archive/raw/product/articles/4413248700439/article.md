# Using HTML in beehiiv posts
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/4413248700439-Using-HTML-in-beehiiv-posts
Category: Newsletter > Section: Design & Formatting
Updated: 2026-10-01T13:59:59Z  Images: 2

> paid plans

You can enhance your beehiiv posts with custom HTML by using the HTML Snippet option in the post editor. This gives you extensive control over your newsletter's customization, with some limitations.

> Since custom HTML allows you to import content created outside of the beehiiv ecosystem, beehiiv cannot guarantee that it will function or appear as expected. It's important to thoroughly test your custom HTML to ensure it works correctly.

---

## Limits to custom HTML

In order to help protect your post, beehiiv takes some safety precautions with your custom HTML snippets. Keep these in mind while creating your custom HTML and while troubleshooting any issues.

* Some elements such as <script> and <style> elements will not be saved, but most basic HTML elements are supported.
* Invalid HTML elements will not be saved.
* Incomplete HTML elements may be autocompleted. For example, if you forget a closing tag, beehiiv will attempt to fix this for you.
* If you have a Figma file for your email, it’s currently not possible to import the HTML/CSS directly from the file. However, if you have the HTML for your email, you can add the template code using the instructions below.

> At this time, iframes cannot be embedded in emails, including beehiiv Subscribe forms. This is a limitation with email and is not specific to beehiiv. If you embed iframe code in your post, the html block won’t render in the email version of your post, only to published web posts.

---

## How to access and use the custom HTML snippet option

1. From the left panel dashboard, click **Start writing**, or open a post that you would like to edit.
2. Type **/** to access the **post editor**. Under Premium, select **HTML Snippet.**   
     

   [IMAGE 1: img01.png alt='']
3. Enter your HTML in the box. Make sure to click **Preview** to ensure that your code is behaving and looks as you expect. **Remember, it is your responsibility to thoroughly test your code**. You can also click the **trash can icon** to remove your HTML snippet from your post.   
     

   [IMAGE 2: img02.png alt='']

---

## Troubleshooting common HTML error messages

When adding your HTML snippet to a beehiiv post, you may encounter the following errors. These tips can help you troubleshoot issues related to creating both email and web versions of your newsletter. Simply click on the error to reveal the troubleshooting tips.

Some elements are not compatible with email

Email clients are more restrictive with HTML elements compared to web browsers. Elements like <iframe>, <audio>, <video>, <source>, and <track> will automatically be hidden in the email version of your post, triggering this error.

Some elements are not compatible with web

When constructing an email version of your post, it can be helpful to customize the post with information specific to a subscriber. To help support this, beehiiv allows you to use specific macros to insert information about your subscribers, but these **macros are only supported in the email version of your post and will not appear in the web version**.

* {{subscriber\_id}}  A unique identifier for each subscriber.
* {{subscriber\_email\_hash}} MD5 hash of the user’s email.
This block will not be saved

This error occurs when your **custom HTML snippet contains both web-only and email-only elements**. To avoid errors, beehiiv does not save snippets that include incompatible elements for both platforms.