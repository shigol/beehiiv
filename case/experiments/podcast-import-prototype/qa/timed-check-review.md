# Ten-second redirect demo review

4 December 2026. Scope: the new manual ten-second auto-success requirement, cancellation, reload and the revised inline Step 4. Independent interface review in a dedicated Chrome tab at `http://127.0.0.1:4318/`. The implementation owner wrote this runtime change. The reviewer authored the underlying model earlier and added the regression tests below, so the model review is not wholly independently authored.

**Disposition: local changed behavior approved after one keyboard-focus repair and retest.** Publication and live smoke testing remain with the implementation owner. This receipt does not assert that the hosted site already contains these changes.

## Regression tests

`node --test qa/model.test.mjs`: **43 passed, zero failed**, including six new tests:

- Manual success remains blocked before the exact 10,000 ms deadline, including callbacks with missing timestamps. Completion is idempotent.
- Reload retains the original deadline: halfway through waits only the remainder; an expired saved check can finish immediately.
- Cancellation at 9,999 ms invalidates the old callback. Restart receives ten fresh seconds and rejects the previous check's success.
- Manual mock checks succeed even in waiting/error/wrong-target fixtures; automatic and older saved checks retain their explicit fixture behavior.
- Repeated activation and simulated elapsed time cannot shorten or replace the pending manual deadline.
- Invalid/inconsistent saved deadlines are rejected; reset clears the deadline and invalidates the old response.

Source review confirmed that the browser scheduler uses the remaining wall-clock delay and supplies the callback time. Cancellation clears its deadline and advances the token. UI reset clears the timer and advances its epoch. Early callbacks remain pending and are rescheduled. No runtime files were edited by this reviewer.

## Browser observations and repair

- Manual check stayed pending through reload, observed at 4,624 ms after the original click; Redirect found and enabled New episode were observed at 10,389 ms. These are observation times, not exact timer instrumentation.
- Cancel followed by reload remained canceled and publishing locked 13,212 ms later. A fresh check subsequently succeeded.
- Latest revised Step 4 was still pending and locked after an immediate reload, observed at 632 ms; it was successful when observed at 12,124 ms.
- Found a keyboard defect: Enter on Check redirect removed the trigger and left focus on BODY, making cancellation inconvenient. Reported to the owner. After repair, Enter focuses Cancel; Enter on Cancel returns focus to Start new check. Retested after a fresh navigation.
- After the final toast repair, Cancel → Start new check focuses Cancel and clears the previous cancellation toast (`textContent` empty, visible class absent). The pending operation no longer contradicts a stale canceled message.
- At 320 px, the pending Step 4 title, single explanation, status and Cancel button stack within the same numbered item. Screenshot inspection found no collision. Document and viewport width were both 320 px. The detached follow-up columns are absent.
- Captured warning/error console log was empty. Temporary viewport emulation was cleared.

## Bounds

This is a fictional local simulation, not evidence that a real provider redirect was configured or verified. Ten seconds is the mock delay; background tab throttling can delay when a browser executes its callback. Legacy and automatic scenario checks intentionally preserve their error/waiting outcomes. No provider account, payment, publication or external feed was changed. This pass targets the changed behavior, not a repetition of all 25 unchanged scenario paths from the previous QA receipt.

## Hosted checkpoint

Owner verified release `20261204.4` after native deployment succeeded. Cancel and Start new check worked, stale cancellation feedback was cleared, pending focus was on Cancel, and automatic success was observed 10,059 ms after restart. Publishing unlocked and focus returned to main content. The captured console warning/error log was empty. See the deployment receipt for exact source and deployment IDs.
