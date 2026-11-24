# Using branches in automation workflows
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/16681550513047-Using-branches-in-automation-workflows
- Section: Automations > Actions & Triggers
- Updated: 2026-11-11 | Images: 8 (not read, text-only pass) | Video: no
- One-line summary: Explains True/false, Multi-split and Random cohort branches in automations and how to set each up.

## Key facts
- Tagged "paid plans". Three branch types; all paths reconnect automatically at a shared exit point; "Exit automation" node ends a path early.
- True/false: 2 paths, condition-based, False path is fallback; simple if/else.
- Multi-split: up to 5 paths, first match wins, "All others" fallback always present; Pro and Enterprise only; reorder by drag-and-drop.
- Random cohort: 2-5 paths (2 by default), percentages must total 100%, "Split evenly" button, lock icon to fix a path's percentage; for tests, rollouts, control groups.
- Path: Audience > Automations > open workflow > "+" icon > choose from Flow control actions > Properties panel on right > "+ Add condition" / "+ Add path" / "+ Add another path".
- Branches can be combined and nested; empty paths pass straight through to the reconnection point.
- Examples: different welcome emails by how someone subscribed, then shared nurture sequence; personalized onboarding flows.

## First-post relevance
- None directly. Mentions branching post-signup/welcome flows, relevant only to automated onboarding emails.

## Insight lines
- Random cohort branch supports control groups for post-signup flows (feature exists for onboarding tests) | onboarding | experienced | https://beehiivhelp.zendesk.com/hc/en-us/articles/16681550513047-Using-branches-in-automation-workflows | low
