# How to personalize a post using merge tags
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/25846316892055-How-to-personalize-a-post-using-merge-tags
- Section: Newsletter > Adding Content to Posts
- Updated: 2026-09-22 | Images: 1 (1 read) | Video: no
- One-line summary: Merge tags ({{field | fallback}}) insert subscriber or publication data into posts, subjects, buttons, automation and welcome emails from custom or reserved fields.

## Key facts
- Article covers the Visual Editor; from August 3, 2026 all newly created workspaces launch directly into the Visual Editor by default; admins can switch existing workspaces; a legacy editor article (Write and Style tabs) exists.
- Merge tags are replaced at send time with custom field or reserved field values.
- Case-sensitive: {{First Name}} and {{first name}} are different fields.
- Usable in: email body text, headings, buttons, subject lines, automation emails, welcome emails.
- Insert by typing {{ (dropdown of tags) or / then Merge tags under Data.
- Reserved fields always available; custom fields appear only if created (and must exist/be populated beforehand).
- Fallback syntax: {{first name | Reader}}; without fallback renders empty ("Welcome,!").
- Web version: logged-out visitors see only fallback values.
- Examples: {{active_subscriber_count}}, {{rp_refer_url}}, {{current_date_full_md}}, {{publication_name}}.
- Name merge tags render only in context; use post preview and simulate a subscriber to test.

## What the images add
- img01: the {{ dropdown lists referral-related reserved tags first (rp_num_referrals, rp_num_referrals_until_next_milestone, rp_display_with_milestone_styles, rp_next_milestone_name, rp_personalized_text, rp_referral_hub_url, etc.) in a scrollable list; the typed "{{" is highlighted in red; text does not say the list is long or starts with referral tags.

## First-post relevance
- Optional personalization; not required to publish.
- Requires prior custom field setup, plus fallback and preview-simulation steps, adding effort for a new user.
- Confirms new workspaces default to the Visual Editor (from Aug 3, 2026), so legacy-editor guidance may not match new users' UI.

## Insight lines
- New workspaces created from Aug 3, 2026 start in the Visual Editor by default, so new users see a different editor than legacy docs describe | create | no-exp | https://beehiivhelp.zendesk.com/hc/en-us/articles/25846316892055-How-to-personalize-a-post-using-merge-tags | med
