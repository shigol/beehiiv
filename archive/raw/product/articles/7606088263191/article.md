# Reserved beehiiv fields and merge tag examples
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/7606088263191-Reserved-beehiiv-fields-and-merge-tag-examples
Category: Newsletter > Section: Email List Management
Updated: 2026-10-30T13:31:05Z  Images: 0

Certain fields are built into the beehiiv platform to support subscriptions, referrals, analytics, publication details, and other core features. These are considered reserved fields. They can’t be created, renamed, or edited as custom fields — but many of them can be used as merge tags in your posts, automations, and welcome emails.

This guide helps you:

* Identify field names that are reserved in beehiiv and can’t be used during [subscriber imports](https://support.beehiiv.com/hc/en-us/articles/4412705350679-How-to-import-free-subscribers-and-map-custom-fields-or-tags).
* Avoid naming conflicts when [creating or importing custom fields](https://www.beehiiv.com/support/article/7712894720023-using-custom-fields-with-your-subscribers).
* Learn how to [use reserved fields as merge tags](https://www.beehiiv.com/support/article/25846316892055) to personalize your content.

Fields are grouped into expandable tables below. Each table includes the reserved field name, a short description, and a merge tag example (when applicable). Click to expand a section and explore the available fields and examples.

Reserved fields related to subscriptions

These fields store subscriber and subscription-related data. Many are used for authentication, preferences, referrals, and account management. Several are available as merge tags, while others function behind the scenes to support platform features.

## Subscription-based reserved fields

|  |  |  |
| --- | --- | --- |
| **Field Name** | **Description** | **Merge Tag Example** |
| active\_subscriber\_count | Displays the total number of active subscribers for your publication. | Thanks for being our {{active\_subscriber\_count}} subscribers. |
| api\_subscription\_id | The subscription ID used for API-based integrations and custom URL tracking. | https://example.com/signup?id={{api\_subscription\_id}} |
| email | Displays the subscriber's email address. | This message is intended for {{email}}. |
| hostname | Displays your publication's web domain. | All of our content is hosted at {{hostname}}. |
| integration\_connect\_url | Displays a unique URL for connecting third-party integrations. | Connect your account to Discord here: {{integration\_connect\_url}} |
| jwt\_token | Generates a secure authentication token used for login or gated access links. | Upgrade here: https://example.com/upgrade?token={{jwt\_token}} |
| list\_unsubscribe\_token | Token used in email headers to support one-click unsubscribe functionality. | System use only, automatically added to email headers. |
| live\_url | Displays the public web version URL of a published post. | Having trouble viewing this email? Read it online: {{live\_url}} |
| opt\_in\_token | Token used for confirming a subscriber's opt-in status. | System use only, used in confirmation emails. |
| report\_abuse\_token | Token required for reporting abuse or spam related to a message. | System use only, used for abuse reporting links. |
| reward\_promo\_code | Displays a promo code earned through referral rewards. | You've earned a reward! Use this code to access your reward: {{reward\_promo\_code}} |
| subscriber\_email\_hash | MD5-hashed version of the subscriber's email (commonly used for external integrations). | https://example.com/signup?email\_hash={{subscriber\_email\_hash}} |
| subscriber\_email\_hash\_sha1 | SHA1-hashed version of the subscriber's email for secure integrations. | https://example.com/signup?email\_hash={{subscriber\_email\_hash\_sha1}} |
| subscriber\_email\_hash\_sha256 | SHA256-hashed version of the subscriber's email for secure integrations. | https://example.com/signup?email\_hash={{subscriber\_email\_hash\_sha256}} |
| subscriber\_id | Unique internal ID assigned to a subscriber. | https://example.com/signup?id={{subscriber\_id}} |
| subscriber\_preferences\_url | Displays the URL where a subscriber can manage their preferences. | Click here to manage your subscription: {{subscriber\_preferences\_url}} |
| subscriber\_refer\_url | Displays the subscriber's personal referral link. | Share your referral URL: {{subscriber\_refer\_url}} |
| subscriber\_referral\_hub\_url | Displays the subscriber's referral hub URL. | View your referrals here: {{subscriber\_referral\_hub\_url}} |
| subscription\_id | Identifier assigned to a specific subscription record. | https://example.com/signup?id={{subscription\_id}} |
| subscription\_uuid | Universally unique identifier (UUID) for the subscription. | https://example.com/signup?id={{subscription\_uuid}} |
| unsubscribe\_url | Displays the unsubscribe link for the subscriber. | Click here to unsubscribe: {{unsubscribe\_url}} |

Reserved fields related to publications and posts

These fields pull in publication-level or post-level information, such as your publication name, footer details, or RSS content. They're commonly used in templates and automated content blocks.

## Publication or post reserved fields

|  |  |  |
| --- | --- | --- |
| **Field Name** | **Description** | **Merge Tag Example** |
| address\_text | Displays the publication address shown in the email footer. | {{address\_text}} |
| copyright\_text | Displays the copyright line shown in the email footer (based on your publication settings). | {{copyright\_text}} |
| partner\_url | Displays the subscriber's Partner Program referral link. | Sign up for beehiiv using my referral link: {{partner\_url}} |
| publication\_name | Displays your publication name. | Welcome to {{publication\_name}} |
| rss\_first\_item\_description | Displays the description of the first item in the first RSS block included in a post. | Featured article description: {{rss\_first\_item\_description}} |
| rss\_first\_item\_title | Displays the title of the first item in the first RSS block included in a post. | Featured article: {{rss\_first\_item\_title}} |

Reserved fields related to referrals

These fields are only relevant if your publication has the [Referral Program](https://www.beehiiv.com/support/article/13090888705943-referral-program-getting-set-up-sharing-and-monitoring) enabled. They allow you to display referral counts, milestone progress, reward details, and personalized referral links for each subscriber.

## Referral Program reserved fields

|  |  |  |
| --- | --- | --- |
| **Field Name** | **Description** | **Merge Tag Example** |
| rp\_display\_with\_milestone\_styles | Displays the publication's Referral Program with milestone styling. | Check out our Referral Program and all the perks you can earn: {{rp\_display\_with\_milestone\_styles}} |
| rp\_display\_with\_no\_milestone\_styles | Displays the publication's Referral Program without milestone styling. | Check out our Referral Program: {{rp\_display\_with\_no\_milestone\_styles}} |
| rp\_next\_milestone\_image\_styles | Displays the styled image for the subscriber's next referral milestone. | {{rp\_next\_milestone\_image\_styles}} |
| rp\_next\_milestone\_image\_url | Displays the image URL for the subscriber's next referral milestone. | {{rp\_next\_milestone\_image\_url}} |
| rp\_next\_milestone\_name | Displays the name of the subscriber's next referral milestone. | You're close to earning {{rp\_next\_milestone\_name}}! |
| rp\_num\_referrals | Displays the number of referrals the subscriber has earned. | You have {{rp\_num\_referrals}} referrals. |
| rp\_num\_referrals\_until\_next\_milestone | Displays the number of referrals the subscriber needs to reach their next milestone. | You only need {{rp\_num\_referrals\_until\_next\_milestone}} more referrals to reach the next milestone. |
| rp\_personalized\_text | Displays a dynamic, personalized referral progress message summarizing the subscriber's current referral count and distance from their next reward. | Here's your referral summary: {{rp\_personalized\_text}}  Example: You currently have 2 referrals, only 1 away from receiving 50% off. |
| rp\_referral\_hub\_url | Displays the subscriber's referral hub URL. | View your referrals here: {{rp\_referral\_hub\_url}} |
| rp\_referral\_code | Displays the subscriber's referral code. Often used with rp\_referral\_url to identify who is doing the referring. | Your unique referral code is {{rp\_referral\_code}} |
| rp\_refer\_url | Displays the subscriber's referral URL. | Share your referral URL! {{rp\_refer\_url}} |
| rp\_refer\_url\_no\_params | Displays the subscriber's referral URL without tracking parameters. | {{rp\_refer\_url\_no\_params}} |
| rp\_refer\_url\_with\_params | Displays the subscriber's referral URL with tracking parameters. | {{rp\_refer\_url\_with\_params}} |
| rp\_upcoming\_milestones | Displays an HTML block showing upcoming milestones the subscriber has not yet earned, including reward images and referral requirements. | Refer friends and get these great benefits: {{rp\_upcoming\_milestones}}. |

Reserved fields related to podcasts

These fields pull in episode, show, and listening-platform details for a podcast episode. They're designed for use with the [Podcast episode published automation trigger](https://beehiivhelp.zendesk.com/hc/en-us/articles/41636170334231), where the triggering episode's details resolve automatically at send time. Podcasts must be enabled on your publication to use these fields.

| **Field Name** | **Description** | **Merge Tag Example** |
| --- | --- | --- |
| podcast\_episode\_title | Displays the title of the podcast episode. | New episode: {{podcast\_episode\_title}} |
| podcast\_episode\_description | Displays the show notes entered for the episode. | {{podcast\_episode\_description}} |
| podcast\_episode\_artwork | Displays the episode's cover art. If no episode-specific art was uploaded, the show's cover art is used instead. | {{podcast\_episode\_artwork}} |
| podcast\_episode\_publish\_date | Displays the publish date of the episode. | Published on {{podcast\_episode\_publish\_date}} |
| podcast\_episode\_duration | Displays the runtime of the episode. | Runtime: {{podcast\_episode\_duration}} |
| podcast\_episode\_url | Displays a direct link to the episode's page on your beehiiv website. | {{podcast\_episode\_url}} |
| podcast\_show\_name | Displays the name of the show the episode belongs to. | From the show: {{podcast\_show\_name}} |
| podcast\_show\_artwork | Displays the show's cover art. | {{podcast\_show\_artwork}} |

> These fields pull podcast episode and show details into automation emails. They are not available in regular posts, and a podcast merge tag typed into a post is flagged as invalid.

## Podcast reserved fields

Reserved fields related to analytic tracking

These fields capture subscriber acquisition and device data, such as location, browser, UTM parameters, and referral source. They are useful for advanced personalization and campaign analysis.

## Analytic tracking reserved fields

|  |  |  |
| --- | --- | --- |
| **Field Name** | **Description** | **Merge Tag Example** |
| app\_version | Displays the app version used at the time of subscription (if applicable). | {{app\_version}} |
| browser | Displays the subscriber's browser type at time of acquisition. | Joined via {{browser}} |
| city | Displays the subscriber's city at time of acquisition. | Thanks for joining us from {{city}}. |
| country | Displays the subscriber's country at time of acquisition. | Welcome to readers in {{country}}. |
| device\_type | Displays the type of device used at time of acquisition. | {{device\_type}} |
| landing\_page | Displays the landing page URL where the subscriber signed up (if applicable). | {{landing\_page}} |
| latitude | Displays the subscriber's latitude at time of acquisition. | {{latitude}} |
| longitude | Displays the subscriber's longitude at time of acquisition. | {{longitude}} |
| open\_tracking\_pixel | Tracking pixel used internally for open tracking. | System use only, not available in the post editor. |
| os | Displays the subscriber's operating system at time of acquisition. | {{os}} |
| os\_version | Displays the subscriber's operating system version at time of acquisition. | {{os\_version}} |
| platform | Displays the subscriber's platform at time of acquisition. | {{platform}} |
| referrer | Displays the referring URL at time of acquisition (if applicable). | {{referrer}} |
| referring\_domain | Displays the referring domain at time of acquisition (if applicable). | {{referring\_domain}} |
| region | Displays the subscriber's region or state at time of acquisition. | {{region}} |
| user\_agent | Displays the full user agent string collected at time of acquisition. | {{user\_agent}} |
| utm\_campaign | Displays the UTM campaign parameter captured at signup. | {{utm\_campaign}} |
| utm\_content | Displays the UTM content parameter captured at signup. | {{utm\_content}} |
| utm\_medium | Displays the UTM medium parameter captured at signup. | {{utm\_medium}} |
| utm\_source | Displays the UTM source parameter captured at signup. | {{utm\_source}} |
| utm\_term | Displays the UTM term parameter captured at signup. | {{utm\_term}} |

Reserved fields used for suffixes or related to dates, times, or numbers

Some fields below beginning with an underscore (such as \_mdy or \_round2) are formatting suffixes. These must be appended to another merge tag — typically a [custom field](https://www.beehiiv.com/support/article/7712894720023-using-custom-fields-with-your-subscribers) — to change how the value is displayed.

Other fields in this section, such as current\_date\_mdy, are standalone merge tags and do not require another field.

## Formatting reserved fields

|  |  |  |
| --- | --- | --- |
| **Field Name** | **Description** | **Merge Tag Example** |
| \_currency\_x | Formats a number field as currency using the currency code you specify. Replace x with a supported currency code.  Supported codes: AUD, BRL, CAD, EUR, GBP, INR, MXN, NZD, USD. | You will receive {{gift\_amount\_currency\_USD}} |
| \_currency\_x\_no\_cents | Formats a number field as currency without decimals. Replace x with a supported currency code.  Supported codes: AUD, BRL, CAD, EUR, GBP, INR, MXN, NZD, USD. | Your total is {{salary\_amount\_currency\_usd\_no\_cents}} |
| \_dmy | When used with other custom fields, displays a date formatted as dd/mm/yyyy. | Your birthday is coming up on {{birthday\_date\_dmy}}. |
| \_mdy | Formats a date field as mm/dd/yyyy. | Your birthday is coming up on {{birthday\_date\_mdy}}. |
| \_ymd | Formats a date field as yyyy/mm/dd. | Your birthday is coming up on {{birthday\_date\_ymd}}. |
| \_dmy\_dashed | Formats a date field as dd-mm-yyyy. | Your birthday is coming up on {{birthday\_date\_dmy\_dashed}}. |
| \_mdy\_dashed | Formats a date field as mm-dd-yyyy. | Your birthday is coming up on {{birthday\_date\_mdy\_dashed}}. |
| \_ymd\_dashed | Formats a date field as yyyy-mm-dd. | Your birthday is coming up on {{birthday\_date\_ymd\_dashed}}. |
| \_dmy\_dotted | Formats a date field as dd.mm.yyyy. | Your birthday is coming up on {{birthday\_date\_dmy\_dotted}}. |
| \_mdy\_dotted | When used with other custom fields, displays a date formatted as mm.dd.yyyy. | Your birthday is coming up on {{birthday\_date\_mdy\_dotted}}. |
| \_ymd\_dotted | Formats a date field as yyyy-mm-dd. | Your birthday is coming up on {{birthday\_date\_ymd\_dotted}}. |
| \_full | Formats a date field as a full written date (e.g., July 14, 2025). | Your birthday is coming up on {{birthday\_date\_full}}. |
| \_round0 | Rounds a number field to a whole number. | Your score is {{average\_round0}} Ex: 2 |
| \_round1 | Rounds a number field to 1 decimal place. | Your score is {{average\_round1}} Ex: 1.8 |
| \_round2 | Rounds a number field to 2 decimal places. | Your score is {{average\_round2}} Ex: 1.77 |
| \_round3 | Rounds a number field to 3 decimal places. | Your score is {{average\_round3}} Ex: 1.770 |
| birthday\_full\_md | Displays the subscriber's birthday, month and day only (e.g., October 15). | Your birthday is coming up on {{birthday\_full\_md}}. |
| current\_date\_dmy | Inserts today's date formatted as dd/mm/yyyy. | This newsletter was sent on {{current\_date\_dmy}}. |
| current\_date\_mdy | Inserts today's date formatted as mm/dd/yyyy. | This newsletter was sent on {{current\_date\_mdy}}. |
| current\_date\_ymd | Inserts today's date formatted as yyyy-mm-dd. | This newsletter was sent on {{current\_date\_ymd}}. |
| current\_date\_dmy\_dashed | Inserts today's date formatted as dd-mm-yyyy. | This newsletter was sent on {{current\_date\_dmy\_dashed}}. |
| current\_date\_mdy\_dashed | Inserts today's date formatted as mm-dd-yyyy. | This newsletter was sent on {{current\_date\_mdy\_dashed}}. |
| current\_date\_ymd\_dashed | Inserts today's date formatted as yyyy-mm-dd. | This newsletter was sent on {{current\_date\_ymd\_dashed}}. |
| current\_date\_dmy\_dotted | Inserts today's date formatted as dd.mm.yyyy. | This newsletter was sent on {{current\_date\_dmy\_dotted}}. |
| current\_date\_mdy\_dotted | Inserts today's date formatted as mm.dd.yyyy. | This newsletter was sent on {{current\_date\_mdy\_dotted}}. |
| current\_date\_ymd\_dotted | Inserts today's date formatted as yyyy.mm.dd. | This newsletter was sent on {{current\_date\_ymd\_dotted}}. |
| current\_date\_full | Inserts today's date in a full written format (e.g., July 14, 2025). | This newsletter was sent on {{current\_date\_full}}. |
| current\_date\_full\_md | Inserts today's month and day only (e.g., October 15). | The {{current\_date\_full\_md}} edition of my newsletter. |