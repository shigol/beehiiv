# How to create automation workflows for your subscribers
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/18743686099991-How-to-create-automation-workflows-for-your-subscribers
- Section: Automations > Getting Started with Automations
- Updated: 2026-10-02 | Images: 15 (not read, text-only pass) | Video: yes (builder walkthrough)
- One-line summary: How to build, publish and manage automation workflows (trigger, actions, delays, branches) from scratch or Quick start templates.

## Key facts
- Paid plans. Workflows are also called automated journeys; start with a trigger, then actions, delays, branches.
- Path: Automations (dashboard). First time: "Create your first automation". Otherwise "Create automation" opens Automations Library > New automation, or Quick start templates (three dots > Use template).
- Templates list description and node count. Examples: Complete survey reminder, Discord free/paid invite emails, Lead magnet automation, Paid subscription downgrade retention flow, Paid subscription reminder, Paid upgrade welcome email, Partner moneymaker, Re-engagement (90-day inactivity; 3 emails over 3 days then removes unengaged), Welcome email (with re-entry, allowed after one day).
- Template opens on Workflow tab with trigger inactive; trigger must be activated (required before publishing). Optional trigger conditions via + Add condition (multiple; duplicate/delete; Delete all conditions). More triggers via + to right of first.
- From scratch needs at least one trigger and one action. + under trigger opens actions; some actions (e.g. Send email) must be saved to be complete.
- Pencil icon: automation name (required), description (optional), "Allow re-entry?" (required): No re-entry, Unlimited re-entry, Conditional re-entry (requires Maximum re-entries per subscriber and Cooldown period).
- Publish makes it live; 3 dots menu: Save as template, Duplicate, Delete. Arrow icon top left exits and saves draft. Green "Live" label once published.
- Number of live automations depends on plan and counts across all publications in workspace.
- Status labels: Inactive, Draft, Live, Incomplete (steps missing settings). Only inactive triggers need activation; steps no longer need activation.
- Editing live automation shows "Unpublished changes" badge; Publish asks apply to existing subscribers or only new entrants; or Discard. Check step Activity tab first to avoid stuck subscribers.
- Subscribers who completed the automation do not receive later-added steps.
- Cannot end an automation on subscriber reply (no timeline).
- Manual trigger does not auto-enroll unless linked to a Website Builder subscribe form; otherwise enroll individually or by segment.
- Step tooltip may show "X completed this step and Y completed a previous version".
- Branches (True/false, Multi-split, Random cohort) reconnect at shared exit; Exit automation node ends a path.

## Audit qualification (2026-11-30)
- **Newer captured source (2026-11-27):** Deactivate on a trigger stops new entry. By default existing journeys continue; checking “Remove subscribers who entered this flow through this trigger” removes those entrants immediately. Deactivating the only trigger deactivates the automation; reactivation is supported. This added section qualifies any broad statement that deactivation automatically halts every active journey. The November25 raw article is preserved; evidence is article18743686099991 in [November27 API capture](../../../archive/raw/product/zendesk-api/articles-2026-11-27.json), full body read in this audit.

## First-post relevance
- None directly; welcome-email template relates to new-subscriber experience, not publishing.
- Paid-plan gated and plan-limited live automation count.

## Insight lines
- Automations are paid-plan gated and a template needs trigger activation plus configuration before it goes live, so it is not a one-click path | onboarding | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/18743686099991-How-to-create-automation-workflows-for-your-subscribers | low
