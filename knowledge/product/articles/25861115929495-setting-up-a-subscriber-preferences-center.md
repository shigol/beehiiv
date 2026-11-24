# Setting up a Subscriber Preferences Center
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/25861115929495-Setting-up-a-Subscriber-Preferences-Center
- Section: Newsletter > Email List Management
- Updated: 2026-09-22 | Images: 12 (not read, text-only pass) | Video: no
- One-line summary: How to create subscriber preferences (linked to custom fields), order them, build segments from them, link to the preference center and manage them.

## Key facts
- Path: Subscribers > Preference Center (Preferences tab) > "+ New preference" > form on right > Create. Changes save automatically.
- Uses: newsletter frequency, multiple newsletters, event updates.
- Paid plans on new Website Builder also get pausing and subscriber retention options.
- Form: Name (required, shown in subscriber profile), Description (optional, visible to subscribers), Type (required): Multiple choice (toggle "Allow multiple responses"; options format Checkbox/Numerals/Unstyled; tie custom fields or "New custom field"; pair with List Multi/Single Select custom field), Short response, Dropdown menu, True / false.
- Custom field: choose existing or create new. Visible: on by default; toggle off to hide.
- Per-preference 3-dots menu: Edit, Create segment, Delete. "Configure Preference Center" reorders: new builder Settings > All settings > General > Subscriber Preferences > "Add subscriber preferences"; legacy builder Settings > Static Pages tab.
- Send by preference: Create segment (pick response) > Configure tab > Update segment > in Post Flow Audience page toggle "Include and exclude segments".
- No limit on number of preferences. To see subscriber view, subscribe to your own publication.
- Organization Publications Preference (General settings) lets subscribers sign up to multiple publications.
- Deleting preference keeps custom field; custom field linked to a preference cannot be deleted. Hide: Edit > toggle off Visible > Update.
- Default email footer link "Update your email preferences or unsubscribe here". URL: /subscribe/{{subscriber_id}}/preferences?jwt_token={{jwt_token}}; merge tag {{subscriber_preferences_url}}; editor /button > Preferences preset.
- Segments recalculate every 24 hours by default; recommend manual recalculate before sending. Automations check custom field condition at trigger step only unless condition on every step.

## First-post relevance
- None directly; preference center link exists by default in email footer. Post editor offers /button Preferences preset and merge tag.

## Insight lines
- Preference center is tied to custom fields and segments, adding concept load (preference, custom field, segment) | create | experienced | https://beehiivhelp.zendesk.com/hc/en-us/articles/25861115929495-Setting-up-a-Subscriber-Preferences-Center | low
