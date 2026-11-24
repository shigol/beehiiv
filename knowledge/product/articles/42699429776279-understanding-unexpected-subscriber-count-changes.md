# Understanding unexpected subscriber count changes
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/42699429776279-Understanding-unexpected-subscriber-count-changes
- Section: Newsletter > Email List Management
- Updated: 2026-10-29 | Images: 0 | Video: no
- One-line summary: Explains how beehiiv counts subscribers by status and troubleshoots unexpected increases, decreases and count mismatches.

## Key facts
- Dashboard counts only status Active; excludes Paused, Pending, Needs Approval, Inactive. Paused still eligible for sends (Active plus Paused). Tier-level pause keeps subscription Active, reclassified free.
- Suppressed subscribers may still show Active (filtered at send time); eligible estimate = Active minus Suppression list tab.
- Deleting is permanent; unsubscribing sets Inactive. Segment-based bulk deletes can take time.
- Segments do not add subscribers. Static segment fixed; dynamic refreshes daily; Recalculate updates immediately.
- Pending = unconfirmed email; occurs with double opt-in, referral or paid recommendation signup; receive no emails (incl. welcome) until confirmed.
- CSV imports remove inactive and duplicate emails; check Settings > Subscribers Import > Historical Imports (uploaded, accepted, rejected).
- Mass unsubscribes: check Automations; segment Subscriber data > Status > Inactive; post Performance tab (bounce, spam complaint, unsubscribe rates).
- Dashboard vs Subscribers Report differ; report uses original Created At date (resubscribe keeps original date).
- Segment vs export counts can differ due to open-rate rounding (try Open rate > 0.5).

## First-post relevance
- Pending status: subscribers added via double opt-in/referral get no emails (including welcome) until confirming, which bears on test or first send reach.

## Insight lines
- Pending (unconfirmed) subscribers receive no emails including welcome sequences, so a first send may reach fewer people than the list shows | publish | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/42699429776279-Understanding-unexpected-subscriber-count-changes | med
