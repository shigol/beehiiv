# How to create an automation for re-engaging subscribers
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/16666074781975-How-to-create-an-automation-for-re-engaging-subscribers
- Section: Automations > Automation Management
- Updated: 2026-10-01 | Images: 18 (not read, text-only pass) | Video: no
- One-line summary: Walkthrough of the "Re-engagement flow (90-day inactivity)" template to email unengaged subscribers and mark them inactive.

## Key facts
- Tagged "paid plans". Path: Audience > Automations > Quick start templates > "Re-engagement automation flow (90-day inactivity)" > Use template.
- Template opens on Workflow canvas with Unengaged trigger Inactive until you click Activate (then green outline). Trigger default: 90 days without opens or clicks; options: without opens, without clicks, or without opens or clicks; days adjustable. Optional "+ Add condition"; extra triggers create OR conditions. Triggers cannot be added later in the workflow.
- Steps: Send email (pencil icon opens email editor with Write, Details, Style tabs), Time delay (default 3 days; Minutes/Hours/Days), True/false branch (template default condition "Days without opens or clicks is greater than 3"; example uses 7).
- Email details: subject line, preview text, author (or Create Guest Author), Reply-to address (Enterprise only).
- Automation email editor does not auto-save; click Save in top navbar; Preview shows desktop and mobile; preview arrow sends a test email.
- False path (engaged): Update subscription action (status Active/Inactive, custom fields, add/remove tags, conditions). True path (disengaged): repeat delay > email > branch.
- Advice: segment inactive subscribers and bulk delete; deleted subscribers cannot be recovered; export first.
- Limit: up to 73 steps per automation; use "Enroll in automation" to extend.
- Unengaged trigger excludes subscribers who signed up within the window. Opens/clicks cannot be scoped to a specific email or CTA.

## First-post relevance
- None directly (list hygiene for existing audiences).
- Shows a template-first path ("Quick start templates") for building automations.

## Insight lines
- Automation email editor requires manual Save, unlike post editor autosave behaviors elsewhere | create | experienced | https://beehiivhelp.zendesk.com/hc/en-us/articles/16666074781975-How-to-create-an-automation-for-re-engaging-subscribers | low
