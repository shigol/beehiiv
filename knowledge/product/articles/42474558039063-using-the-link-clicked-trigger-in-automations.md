# Using the Link clicked trigger in automations
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/42474558039063-Using-the-Link-clicked-trigger-in-automations
- Section: Automations > Actions & Triggers
- Updated: 2026-10-01 | Images: 5 (not read, text-only pass) | Video: no
- One-line summary: How to configure the Link clicked automation trigger, including click sources and URL matching modes.

## Key facts
- Tagged "paid plans". This trigger: Pro and Enterprise plans only. Automations in general: all paid plans.
- Path: Audience > Automations > create new or open draft > select Link clicked trigger on canvas; Properties panel on right.
- Steps: choose Click source; choose match mode (Exact page or Begins with); enter Link URL; optional + Add condition.
- Click sources: Any email, Any post, Specific post(s), Specific automation email(s), Welcome email, Opt-in email.
- Exact page: ignores UTM/tracking params; recommended for most cases. Begins with: prefix match including query string; entering "http" matches any link.
- Runs every 5 minutes, not immediately. One-time enrollment only (no re-enrollment).
- Trigger set at start of workflow only; can combine with up to two other triggers (OR logic).
- With Specific post(s), a URL not in that post saves but never fires.
- Only Exact page and Begins with; no Contains/Ends with. Cannot distinguish same page with different query values.

## First-post relevance
- None directly.

## Insight lines
