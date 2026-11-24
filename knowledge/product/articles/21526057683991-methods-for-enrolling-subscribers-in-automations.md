# Methods for enrolling subscribers in automations
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/21526057683991-Methods-for-enrolling-subscribers-in-automations
- Section: Automations > Getting Started with Automations
- Updated: 2026-11-17 | Images: 12 (not read, text-only pass) | Video: no
- One-line summary: Covers enrolling subscribers into automations via Segment action trigger, bulk-adding a segment with a Manual trigger, the Enroll in Automation action, and linking subscribe forms.

## Key facts
- Plan: paid plans.
- Segment action trigger: Audience > Automations > new automation > trigger "Segment action" > Properties panel: Enters or Exits a segment; segment must be active and dynamic. Optional + Add condition (custom fields, tags, subscription/acquisition/engagement data); multiple triggers allowed via +.
- Every automation needs at least one trigger and one action to publish; Publish greyed out if trigger not activated, actions not configured, or required fields missing. Publish (top right) then confirm popup; status changes Draft to Live.
- Segment trigger enrolls only subscribers who newly enter/exit after activation; existing segment members are not enrolled; not real-time (updates at segment recalculation); first use requires manual enrollment of existing members.
- Bulk enroll: build/run segment, create automation with Manual trigger and publish, then in the segment click arrow next to Quick export > Add to automations > pick automation. Enrollment is immediate and bypasses triggers/conditions.
- Enroll in Automation action (under Flow control): pick via Select Automations dropdown; dropdown lists Draft, Live, Inactive but only Live accept subscribers. Bypasses target trigger conditions; re-entry conditions still apply. Trigger shows as "Enrolled via automation".
- Native subscribe form blocks in Website Builder can be linked to a Manual-trigger automation; embedded subscribe forms are not supported.

## First-post relevance
- None directly; subscriber-journey automation (e.g. welcome series) and paid-plan gated.

## Insight lines
- Automations are paid-plan gated and need trigger + action before Publish enables | onboarding | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/21526057683991-Methods-for-enrolling-subscribers-in-automations | med
