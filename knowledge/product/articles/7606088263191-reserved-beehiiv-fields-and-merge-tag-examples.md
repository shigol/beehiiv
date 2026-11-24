# Reserved beehiiv fields and merge tag examples
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/7606088263191-Reserved-beehiiv-fields-and-merge-tag-examples
- Section: Newsletter > Email List Management
- Updated: 2026-10-30 | Images: 0 | Video: no
- One-line summary: Reference tables of reserved field names (not usable as custom fields) with merge tag examples, grouped by subscription, publication/post, referral, podcast, analytics and formatting.

## Key facts
- Reserved fields cannot be created, renamed or edited as custom fields; many work as merge tags in posts, automations and welcome emails. They also can't be used as field names in subscriber imports.
- Subscription group (20 fields) includes email, unsubscribe_url, subscriber_preferences_url, live_url, jwt_token, subscriber_id, subscription_id/uuid, three email hash variants (MD5, SHA1, SHA256), active_subscriber_count, hostname; several are system-use-only (list_unsubscribe_token, opt_in_token, report_abuse_token).
- Publication/post group: address_text, copyright_text (footer), publication_name, partner_url, rss_first_item_title/description.
- Referral Program group (15 fields, rp_*): only relevant if Referral Program enabled (e.g. rp_num_referrals, rp_next_milestone_name, rp_personalized_text, rp_refer_url).
- Podcast group (8 fields, podcast_episode_*/podcast_show_*): for the Podcast episode published automation trigger only; podcasts must be enabled; not available in regular posts (typed into a post, flagged invalid).
- Analytics group: app_version, browser, city, country, device_type, landing_page, latitude, longitude, os, os_version, platform, referrer, referring_domain, region, user_agent, utm_campaign/content/medium/source/term; open_tracking_pixel is system only.
- Formatting suffixes: _currency_x (supported: AUD, BRL, CAD, EUR, GBP, INR, MXN, NZD, USD) and _no_cents; date suffixes _dmy, _mdy, _ymd (plus _dashed, _dotted variants), _full; _round0 to _round3; standalone birthday_full_md and current_date_* tags.

## First-post relevance
- None directly; relevant only once a creator personalizes content with merge tags in a post or welcome email.

## Insight lines
(none)
