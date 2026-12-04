# Step 4 refinement and timed mock check

4 December 2026. The user asked for a 10-second manual check that automatically succeeds, canceling back to a fresh attempt. They also rejected the visual separation between step 4 and its status information.

| Before | After | Reason |
| --- | --- | --- |
| Status replaced the step heading | Stable Confirm the redirect heading | Keep the task identifiable across states |
| Action at the far right | Action directly under the same text column | Keep status and recovery together |
| Two-column information block outside step 4 | One concise state paragraph inside the numbered row | Remove the false impression of another section |
| Spinner plus a disabled Checking button | One checking status and an enabled Cancel | Avoid duplicate feedback and keep the recovery clear |
| Manual checks stayed waiting without host simulation | Explicit 10-second mock acceptance | Follow the user's presentation requirement |
| Cancel toast survived a new attempt | New checks clear stale feedback | Do not display contradictory states |

The manual demo deadline is persisted. Reload uses the remaining time. Cancel clears the deadline and invalidates the token, so a new attempt always receives 10 full seconds. Pure scenario polling still represents waiting and failure states. Production verification remains a required implementation boundary.

Parent browser test observed cancellation at 8,460 ms and success 10,082 ms after restart; the first deadline could not finish the second attempt. Design and QA agents independently checked the revised screen and timing paths; see their scoped receipts. Detector output is recorded separately and does not prove visual or behavioral quality by itself.
