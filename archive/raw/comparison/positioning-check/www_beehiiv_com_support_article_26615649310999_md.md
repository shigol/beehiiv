# Raw extract

URL: https://www.beehiiv.com/support/article/26615649310999.md
Fetched: 2026-11-27 17:30 UTC
HTTP: 200
Method: direct fetch, verbatim visible text (scripts/styles stripped)

---

---
title: "Subscriber login FAQs"
updated: 2026-10-12
---
# Subscriber login FAQs
## Who is this article for?
**Audience:** Newsletter Subscribers
One of the perks of having your own publication website is giving subscribers the ability to log in and access your content online. This article covers some frequently asked questions about the login options for your subscribers.
Detailed information about how to set up your subscriber login options depends on which Website Builder you are using.
- Legacy Website Builder: [Publication security settings for a legacy site](https://beehiivhelp.zendesk.com/hc/en-us/articles/14809395228183)
- New Website Builder: [Security settings for your website](https://beehiivhelp.zendesk.com/hc/en-us/articles/33544946516375)
Unsure which Website Builder your publication site uses? [Refer to this quick guide to tell which version you’re using.](https://beehiivhelp.zendesk.com/hc/en-us/articles/34513430065431)
> **Tech Note**
>
> Magic links are not available as a login option for users on the new Website Builder.
---
## Password requirements for your subscribers
When a subscriber sets or resets their password, it must meet the following requirements:
- Between 8 and 100 characters long
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character (for example, !, @, #, or $)
If a subscriber's password is rejected, have them check it against each requirement above. This is the most common reason subscribers report being unable to create a password.
---
## Frequently asked questions about subscriber logins
Why are subscribers being asked to enter a one-time password instead of clicking a magic link in their email?
If your subscribers are being prompted to enter a one-time password (OTP), it's because this login method was automatically enabled for most publications on April 16, 2025. When OTP login is enabled, the magic link option is disabled by default.
You can turn off the OTP login method anytime from the Legacy Website Builder by clicking **Website > Builder (Legacy) > Settings >** [**Security**](https://app.beehiiv.com/website_builder/settings/security), as [outlined in this article](https://www.beehiiv.com/support/article/14809395228183-publication-security-settings#h_01JSD5DFEVAABCSSH0SVHSBF4H-subscriber-log-in-options). New Website Builder sites automatically use OTP and do not have magic links available as a login option.
Why is the OTP login option already enabled, is it better than a magic link?
Magic links often open in embedded browsers within mobile email apps like Gmail or Apple Mail. These sessions don't carry over to the device's main browser, so subscribers aren't truly logged in — and the login ends as soon as the email app is closed.
One-time passwords solve this by allowing subscribers to enter their code directly in their primary browser, which ensures they stay logged in and have uninterrupted access to your content.
If a subscriber clicks an authentication link from a mobile email app and can't access content, advise them to:
1. Copy the link from the email.
2. Open their mobile browser (Safari, Chrome, etc.) directly.
3. Paste the link into the browser's address bar.
This ensures the session is created in their primary browser rather than the email app's embedded viewer, allowing them to stay logged in across browsing sessions.
What happens to my existing subscribers if I enable login authentication on my website?
Existing subscribers are not affected when you enable login authentication. They can continue accessing your content just as they did before. Login authentication only applies when a subscriber attempts to access gated content on your website.
If a subscriber clicks a link from your email newsletter, they'll be automatically authenticated and taken directly to the content with no login required.
Subscribers only need to log in when they're visiting your website directly (for example, by typing your URL into their browser or clicking a bookmark) and trying to access content that requires authentication.
What should a subscriber do if they didn't receive the OTP email?
If a subscriber doesn't receive the one-time password (OTP) email, first confirm that they're subscribed to your publication. If they are, ask them to safelist the sender address **buzz@tx2.beehiiv.com** in their email provider.
After safelisting the address, they should return to the OTP login screen and click **Resend One-Time Password** to generate a new code.
![](https://beehiivhelp.zendesk.com/hc/article_attachments/31673805931031)What should a subscriber do if their one-time password is being rejected as invalid?
If a subscriber receives a one-time password, but it's being rejected as invalid, have them try these steps:
- **Check the code carefully**: OTP codes are case-sensitive and must be entered exactly as received. Make sure there are no extra spaces before or after the code.
- **Use the most recent code**: Each time **Resend One-Time Password** is clicked, a new code is generated, and previous codes become invalid. Only the most recently received code will work.
- **Enter the code within 10 minutes**: One-time passwords expire after a short period. If more than 10 minutes have passed since the email was sent, have them request a new code.
- **Try a different browser or device**: Browser extensions or privacy settings can sometimes interfere with login forms. Have the subscriber try logging in using a private/incognito window or a different browser.
If the problem persists, select **Ask beehiiv** in the left panel of your account, or press **⌘J** (Mac) or **Ctrl+J** (Windows) to ask the agent to connect you to the Support Squad. Or, go to the [**help page**](https://app.beehiiv.com/help) to submit a ticket. What should a subscriber do if they didn't receive the magic link or password email?
First, verify that the subscriber is signed up for your publication by going to [**Subscribers**](https://app.beehiiv.com/subscribers) in your account and searching for their email address. If they haven't signed up, they won't be able to receive a magic link or password email. In this case, they will need to subscribe for your publication before requesting a magic link or setting a password.
The magic link and password emails are sent from our domain: buzz@tx2.beehiiv.com. Have your subscriber check all email folders, including spam/junk, and add our sending domain to their safelist. For detailed instructions on safelisting, visit our blog: [How to Safelist Newsletter Senders on Popular Email Services](https://blog.beehiiv.com/p/safelist-newsletter-senders-popular-email-services?ref=kb).
How do I reset my subscriber's password?
A publication can send a Reset Password email to their subscribers by selecting **Reset Password** from the dropdown in a [subscriber's profile.](https://www.beehiiv.com/support/article/12428610562327-managing-your-subscribers-on-beehiiv)
![](https://beehiivhelp.zendesk.com/hc/article_attachments/26655903626647) What if my subscriber received an email to reset their password but didn't request it?
Your subscriber can simply ignore the email if they did not initiate the password reset. No changes will be made to their account.
What if I don't recognize the publication I received a password reset email from?
If you're receiving a password reset email from a publication you don't recognize, you can click the **Unsubscribe** link in the footer of the email to stop receiving future emails.
> **Important**
>
> If you need to report any content that violates the beehiiv [Terms of Use](https://www.beehiiv.com/tou), please fill out the [**report abuse form**](https://www.beehiiv.com/report_abuse).
Can the magic link in the email come from my custom domain?
Currently, links cannot come from your custom domain. However, we recognize the importance of custom domains for branding and user experience, and we are actively exploring options to make this feature available in the future.
Can I turn off the password options for my publication?
Yes, in the legacy Website Builder, you can disable the password options by navigating to **Website > Builder (Legacy) > Settings >** [**Security**](https://app.beehiiv.com/website_builder/settings/security) and toggling them off. If both [subscriber login options](https://www.beehiiv.com/support/article/14809395228183-publication-security-settings#h_01JSD5DFEVAABCSSH0SVHSBF4H-subscriber-log-in-options) are disabled, users will receive your publication's [magic link](https://www.beehiiv.com/support/article/13091534221079-how-to-use-magic-links-for-cross-newsletter-promotions#h_01J0CTJTG8E2D3XYYKV4VVZYD2-where-to-access-your-publication-s-magic-link) to access their account.
For the new Website Builder, one-time password (OTP) is the default login option. To enable logging in with a password, you can do so by navigating to **Website > Builder > Settings > All settings >** [**Login**](https://app.beehiiv.com/website_builder_v2/settings/login).
