# Welcome email vs. welcome automation: Which should you use?
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/38813477234071-Welcome-email-vs-welcome-automation-Which-should-you-use
Category: Newsletter > Section: Welcome Emails
Updated: 2026-10-23T21:14:48Z  Images: 1

Choosing between a single welcome email and a multi-step welcome automation is one of the first decisions you'll make when setting up your beehiiv account. Both options greet new subscribers, set expectations, and help establish your relationship with readers — but they work differently and are suited to different goals.

This article explains how each option works in beehiiv, along with the key differences, pros and cons, and when to use each approach.

[IMAGE 1: img01.png alt='']

## Two ways to welcome new subscribers

beehiiv offers two ways to welcome new subscribers: a single welcome email or a multi-step welcome automation flow.

* **Welcome email**: A single, standalone [welcome email configured in your publication settings](https://www.beehiiv.com/support/article/12314772394519-setting-up-your-welcome-email). It’s available on all beehiiv plans, including the free plan. When enabled, it is automatically sent to every new subscriber when they sign up (or after confirming their subscription if [double opt in enabled](https://www.beehiiv.com/support/article/13081072798743-how-to-enable-double-opt-in-and-smart-nudge)).
* **Welcome automation flow**: A [multi-step welcome email sequence](https://www.beehiiv.com/support/article/18743686099991-how-to-create-automation-workflows-for-your-subscribers) built using beehiiv Automations, available on all paid plans. A welcome flow typically uses the Signed Up trigger to enroll new subscribers and can include multiple emails, time delays, conditional branches, and other actions to create a more personalized onboarding experience.

> Choose either a welcome email or a welcome automation. If your welcome email
> is enabled and an automation uses the Signed Up trigger, new subscribers
> will receive two welcome messages.

---

## Welcome email: Pros, cons, and use cases

A [welcome email](https://www.beehiiv.com/support/article/12314772394519-setting-up-your-welcome-email) is a single message automatically sent to new subscribers when they sign up. It’s configured once in your publication settings and runs automatically for every new subscriber.

### Pros to using a welcome email

* **Available on all plans**: Every beehiiv account can set up a welcome email. No paid plan is required.
* **Simple set up**: Configure the subject line, preview text, and content in [your publication settings](https://app.beehiiv.com/settings/publication/emails), then toggle it on. Your welcome email will automatically go to every new subscriber.
* **Low maintenance**: Once enabled, the [welcome email](https://www.beehiiv.com/support/article/12314772394519-setting-up-your-welcome-email) runs automatically with no workflow to manage.
* **Personalization options**: You can use [merge tags](https://www.beehiiv.com/support/article/25846316892055-how-to-personalize-a-post-using-merge-tags) and [custom fields](https://www.beehiiv.com/support/article/7712894720023-using-custom-fields-with-your-subscribers) to give your subscribers a bespoke experience, such as greeting subscribers by their first name if it’s captured from a [subscribe form](https://www.beehiiv.com/support/article/33831754065047-how-to-add-subscribe-forms-to-your-website).
* **Built-in performance tracking**: beehiiv provides performance data so you can [monitor how your welcome email performs](https://www.beehiiv.com/support/article/36944615232279-monitoring-the-performance-of-your-welcome-email) over time.

### Cons to using a welcome email

* **Limited to a single email**: You can only send a single welcome message.
* **No conditional logic**: Every subscriber receives the same email. You can’t branch based on behavior, acquisition source, or custom fields.
* **No time delay or sequencing**: You can’t stagger follow-up emails or create a drip-style onboarding experience.

### Common use cases

* **You’re on a free plan**: Automations aren’t available yet, but you still want to welcome new subscribers.
* **Your onboarding needs are simple**: A single email is enough to introduce your publication, set expectations, and encourage readers to safelist your email.
* **You want a quick set up**: You’d like to launch your welcome experience quickly without building and managing an automation workflow.
* **You’re just getting started**: Your publication is new and you want to focus on content before adding more complexity to your onboarding experience.

---

## Welcome automation flow: Pros, cons, and use cases

A welcome automation flow is a [multi-step email sequence](https://www.beehiiv.com/support/article/18743686099991-how-to-create-automation-workflows-for-your-subscribers) created in **Audience >** [**Automations**](https://app.beehiiv.com/automations). It starts with a trigger and continues with a series of actions like sending emails, adding time delays, and branching based on conditions. 

### Pros to using a welcome automation flow

* **Multi-email sequences**: Send a series of emails (beehiiv recommends 3-5) spaced out over days or weeks to gradually onboard subscribers.
* **Conditional logic and branching**: Use True/False branches to tailor the experience based on subscriber attributes, such as survey responses, acquisition source, or subscription tier.
* **Flexible triggers:** In addition to the Signed Up trigger, you can use triggers like Email Submitted, Survey Submitted, or Segment Action to control when subscribers enter the flow.
* **Time delays:** Schedule exactly when each email is sent relative to the trigger event so subscribers receive content at the right pace.
* **Advanced actions:** Beyond sending emails, automations can update subscription details, apply or remove tags, update custom fields, send webhooks, or enroll subscribers in other automations or segments.
* **Performance analytics:** Track how subscribers move through the workflow and monitor the performance of each email in the sequence, including sent, delivered, unique opens, unique clicks, and spam reports.
* **Pre-built templates:** beehiiv includes Quick Start automation templates, including a Welcome email (with re-entry) template, so you don’t have to build from scratch.

### Cons to using a welcome automation flow

* **Paid plan required**: Automations are [available on all paid plans](https://www.beehiiv.com/pricing). They are not included in the free plan.
* **More set up required**: Building an automation involves configuring triggers, emails, delays, and conditions, which requires more upfront effort than sending a single welcome email.
* **Ongoing maintenance**: As your publication evolves, you’ll likely revisit your welcome flow to keep the content relevant and performing well.
* **Completed subscribers won’t receive new steps:** If you add new emails to the automation later, subscribers who already finished the workflow will not receive them.

### Common use cases

* **You have a multi-step onboarding process**: Introduce your publication, highlight your best content, encourage survey responses, or guide subscribers through your ecosystem over several emails.
* **Lead magnet delivery:** Use the **Email Submitted** trigger to deliver a lead magnet immediately after signup, then follow up with additional value in later emails.
* **Promoting paid subscriptions:** Gradually introduce premium content and build trust before pitching an upgrade to a paid tier.
* **Nurturing deeper engagement:** Move subscribers from your welcome sequence into other automations using the **Enroll in Automation** action for ongoing engagement or upsell flows.

---

## Side-by-side comparison chart

|  |  |  |
| --- | --- | --- |
| **Feature** | **Welcome Email** | **Welcome Automation Flow** |
| **Plan availability** | All plans (including Free) | [All paid plans](https://www.beehiiv.com/pricing) |
| **Number of emails** | 1 | Unlimited (3–5 recommended) |
| **Setup location** | Settings > [Emails > Preset Emails](https://app.beehiiv.com/settings/publication/emails) | [Audience > Automations](https://app.beehiiv.com/automations) |
| **Setup complexity** | Low, configure and toggle on. | Moderate, build a workflow with triggers, actions, and delays as needed. |
| **Conditional logic** | No | Yes, True/False branches and trigger conditions. |
| **Time delays** | No | Yes, fully customizable. |
| **Personalization** | Merge tags and custom fields. | Merge tags, custom fields, and conditional branching. |
| **Performance tracking** | Yes | Yes, per-email and per-workflow analytics. |
| **Maintenance** | Minimal | Periodic review recommended. |
| **Pre-built templates** | N/A | Yes, Quick Start templates available in-app. |

---

## Which option should you choose?

**Start with a welcome email** if you're on the free plan, just getting started, or need a simple greeting for new subscribers. It's quick to set up, effective, and requires very little maintenance.

**Move to a welcome automation flow** when you're ready to build a more structured onboarding experience. Automations allow you to send a multi-email series, tailor content based on subscriber behavior or attributes, and gradually guide readers toward deeper engagement with your publication.

> If you transition from a welcome email to a welcome automation flow, remember to disable the welcome email in **Settings >** [**Emails**](https://app.beehiiv.com/settings/publication/emails) to avoid sending duplicate messages to new subscribers.

---