# Live prototype QA, round 3

4 December 2026. Independent interface testing in a dedicated Chrome tab against `https://beehiiv-podcast-import.evgeny-shigol.chatgpt.site/`. The tester did not implement or repair the interface or styles. At the implementation owner's explicit request, this agent implemented the new cancellation event in the pure state model and its tests. The model was also originally authored by the same agent, which limits the independence of its model-test review.

**Gate: repaired local interactions pass; final assets, design checkpoint, publication and live retest remain.** All 25 named scenario routes were exercised on the published v2 build. The repaired v3 interactions were then retested on localhost. That coverage does not establish that every possible interaction sequence was tested. The previous local QA approval is not a final approval for the new published revision.

## Defects found on the live site

| Finding | Reproduction and observed result | Status |
|---|---|---|
| Search update destroys the selected text range | Type weekly, select all before debounce completes: range 0–6. After results arrive the range becomes 0–0. Typing b gives bweekly rather than replacing the query with b. | Fixed locally: range remains 0–6 and b replaces the query. Live repair retest pending. The PM reviewer supplied the source lead; QA reproduced it independently. |
| Retry loses keyboard focus | At 214 of 312, activate Retry 98 remaining episodes. The retry starts and removes the focused button, but focus falls to the page body instead of a meaningful progress heading. | Fixed locally: keyboard retry focuses the Importing your episodes heading. Live repair retest pending. |
| Apple Podcasts collides with Sync at 320 px | Label has client width 90, scroll width 101 and nowrap. It starts at x=114 while the button starts at x=212, allowing text to extend into the button. Full-page image visibly shows the collision. | Fixed locally: normal wrapping, client and scroll width both 90; full-page image shows separation. Live repair retest pending. |
| Correct redirect result removes the active control and loses focus | In the first repaired local build, Save demo redirect with the exact target reached Redirect found but left focus on BODY because the host/check controls disappeared. | Reported in the second fix cycle and repaired. Repeating the exact sequence now focuses `#content`; live repair retest pending. |

The Sites owner editing toolbar also overlapped the page footer and intercepted a Scenarios click. Its own Hide toolbar control removed that obstruction. This is authenticated hosting chrome, not prototype DOM behavior; it is recorded separately rather than being mislabeled as a broken application button. The resulting small Show toolbar control was left available.

## Published scenario coverage

Each row represents actual UI interaction on the live origin. Recovery that changes a fictional server condition used the explicit Scenarios controls; no real provider feed was contacted.

| Scenario | Observed path |
|---|---|
| happy | Reload during pending automatic search returned results. Navigating to Shows while resolving kept the list visible; Resume restored questions. Imported 312 after navigation/reload with a helper dialog open during completion; completion did not close that dialog or steal its focus. |
| audio | Missing advertising answer blocked continuation; None allowed a 48-episode copy. Publishing remained locked. |
| undetected | Missing advertising answer blocked continuation; None allowed 312 copied episodes. |
| premium | Advertising was still required. None allowed 312 copied episodes. |
| baked | Clearing the preset blocked Next. Selecting baked-in and dynamic together worked. Navigating to Shows during copying kept the list visible; completion produced a View show card. |
| feed-block | Copied 312 and displayed the linked website Podcast Feed block message. |
| capacity | Cancel returned focus to View upgrade and kept Free. Simulated upgrade reached questions; 312 copied on Lite. |
| duplicate | Selected The Weekly Builder. Open your show retained Libsyn and 48 existing episodes, with publication locked. Copy RSS put that show's exact target in the clipboard. |
| unknown-host | Acknowledgement reached questions. Going Back and selecting the alternate feed required a fresh acknowledgement. |
| youtube | Specific error appeared; simulated resolution returned automatic results. |
| no-results | No-result error appeared; simulated resolution returned automatic results. |
| missing | Address error appeared; simulated recovery returned to questions. |
| unavailable | Retry repeated the unavailable error; simulated recovery returned to questions. |
| blocked | Access error included note, different-RSS and retry actions; retry remained blocked until simulated recovery. |
| private | Private-feed error with alternate-feed action; simulated recovery returned to questions. |
| locked | Migration-lock error and retry/help; retry remained blocked until simulated recovery. |
| empty | Empty-feed error; simulated recovery restored episodes and returned to questions. |
| unsupported | Inspected three AAC episode details; copied 309 and kept excluded episodes separate. |
| all-unsupported | No supported episodes screen offered Use a different RSS. It cleared and focused the query. Repeating the source and simulating format recovery enabled Import 312. |
| interrupted | Stopped at 214, preserved failure and count through reload, then copied the remaining 98. The retry-focus defect above was observed. |
| redirect-waiting | Reload during a pending check resolved to waiting. A repeated check gave explicit feedback. Wrong host-form target was rejected and focused; exact target enabled publishing after verification. |
| redirect-overdue | Repeated check reported still missing and stayed locked; exact target recovered. |
| redirect-error | Repeated check reported failure, distinct from missing. Simulated check recovery followed by exact target unlocked. |
| wrong-target | Repeated check reported a different feed and stayed locked; corrected target unlocked. |
| complete | Connected fixture showed enabled publishing and platform controls; all six platform image assets loaded. |

## Additional race, keyboard and persistence checks

- Pending search, import and redirect checks survived reload.
- Parent navigation during resolve/import preserved state and did not force the workflow back onto the user. The background-completed list showed View show.
- A helper dialog stayed open with its title focused while the import completed behind it. Closing it returned focus to main content because the old opener had been rerendered.
- After the Lite upgrade, deleting the imported show defaulted to Keep podcast. Cancel preserved it. Confirm returned to an empty focused search and retained Lite through reload.
- At 320 px, mobile navigation Escape returned focus to its trigger. The show More menu Escape closed it and focused its summary trigger. Document width remained 320; the Apple label collision is an internal layout defect despite no horizontal page overflow.
- At 390 px, the zero-supported screen fit without horizontal overflow; native Tab reached Back with a visible focus ring at y=633–675 in an 844 px viewport.
- Captured warning/error console log was empty. Temporary viewport emulation was cleared at the end of this pass.

## New cancellation requirement

The user requested cancellation and restart of a redirect check during this review. `CANCEL_REDIRECT` now acts only while checking: it returns to idle, sets `redirectPaused`, and advances the check token. Explicit CHECK resumes with a fresh token. Elapsed time still advances while paused, but automatic checks and new overdue reminders do not run. Restoring a save validates the boolean and defaults older saves to unpaused.

Four new focused regressions pass: canceled checks reject a late successful response while retaining imported IDs; pause survives 4,320 simulated minutes and JSON restore with no new reminders; an explicit restart rejects the old token and a wrong target but accepts the correct destination; cancel is bounded to pending checks and legacy/invalid saved flags are handled. **37 model tests pass.**

The local UI now passed: Check again → Cancel check displayed Checks paused and focused Check again; reload retained the pause; Advance 24 hours did not restart or add a notification; explicit Check again resumed verification; correcting the simulated host target unlocked publication. This new behavior was not present in the initial live 25-scenario pass and still requires published UI retesting before approval.

## Repaired local build: second pass

The following checks used a fresh Chrome tab at `http://127.0.0.1:4318/`. They must not be described as evidence of the still-published build.

- Input replacement, retry focus and redirect-success focus were retested with the exact reported sequences above.
- Successful source verification focused the pending status and then About your podcast. Missing-feed verification focused its alert. Opening Help during resolution preserved focus in the helper dialog rather than pulling it back to the workflow.
- Mobile navigation stayed open through its allowed Close navigation toggle, then closed when Tab reached Notifications outside the panel. The focused control was visible. Escape behavior remained intact.
- The show title/action rectangles did not overlap at 761, 780 or 900 px. The actions stack below the identity at those limiting widths. Document width matched each viewport.
- New ad help controls opened via keyboard Enter and dismissed on Escape while keeping trigger focus. They did not toggle the associated checkbox. A real emulated touch event on the dynamic help button at 320 px opened the tooltip; its bounds were x=50–275 within the viewport. Tapping outside hid it. Touch emulation was explicitly cleared afterward.
- Delete defaulted to Keep podcast; cancellation returned focus to `#show-menu-trigger`. Confirming Delete podcast and reloading preserved an empty Find state. The visible confirmation copy now matches the new concise button label.
- The console warning/error log was empty. All temporary viewport/touch emulation was cleared. Host-logo additions were still in progress and were intentionally excluded from this local sign-off.

No unresolved functional blocker was found in those repaired local paths. Publication, final assets and the design checkpoint still require closure before final live approval.

### Local release disposition

**Approved for publication of the repaired local interactions**, bounded to the checks above. The implementation owner will perform and record the published smoke test after deployment. This is not an assertion that the currently published v2 contains these repairs. The cache suffix was subsequently bumped to `20261204.3`; this changes asset selection, not the tested behavior. Model tests were rerun at this checkpoint: 37 passed, zero failed.

Source SHA-256 at this local checkpoint (final host-logo additions and any later deployment changes require their own release record):

```text
6b6de65f801e5fe6dfdb24e2dedb0bd7e4a24a9c7b021e6902287d6959778fb7  dist/app.js
655c8e6354e16f0f8b4c6554d9af47ab89e84b86f56f9c7eb4f06ed61fb15a81  dist/model.js
f9e1043e056d03a5241ce1fce3f476534fb429677816a3f4d15c5df0ceeaae93  dist/prototype.css
1a606e4fd348dac70dc22286a10a2ce238a353b11244efdfcb12bf7b3dcb8817  dist/index.html
```

## Limits

This is a fictional browser-only prototype. No live hosting account, permanent provider redirect, payment, actual episode publication, email or app-account connection was changed. The test does not certify screen-reader behavior, all browsers or all network conditions. Text-selection preservation is browser behavior and cannot be inferred from passing pure-model tests. The pending gate must be closed on the repaired published build, with its release identifier recorded.

## Published revision-3 checkpoint

The owner completed the hosted smoke on `app.js?v=20261204.3`, Sites source `65c44ce212ce14e592a61517435380530a592da3`, deployment `appgdep_6b12d6cf4b3c8191b80fe98dddc4d61d`. Both official host marks loaded. Libsyn search → questions/tooltips → 48-episode review/import → cancel → paused reload → restart → waiting → exact-target unlock passed. Verified success focused main content. Delete cancellation and confirmed deletion/reload passed; neutral no-results recovery and fresh results passed. Captured console warnings/errors were empty. See the deployment receipt and hosted screenshots. No unresolved blocker was observed in these exercised paths; the scope limits above remain.
