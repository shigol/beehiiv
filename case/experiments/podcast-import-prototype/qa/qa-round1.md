# QA round 1: state model

Date: 4 December 2026.

Status: **model regressions pass; final prototype approval is pending**. The rendered application and the design committee's final approvals were not available for this round.

This is a separate QA pass using adversarial cases. The reviewer also authored the initial model, so these model checks are not an independent code review. The parent owns the interface implementation. The final QA gate must inspect that rendered interface after design review and any repairs.

## Evidence checked

- Read the current podcast-import proposal in `case/experiments/podcast-import-flow.html`.
- Read the repository and component-library instructions.
- Examined the model's events, serialization, preflight precedence, import retries, and redirect timing.
- Added five new regressions before applying fixes. All five failed against the first implementation.
- Re-ran the complete suite after the repairs: **21 tests passed, zero failed**.

A second adversarial pass found that a recovered all-unsupported feed became blocked again after Back and reselecting the same show. A new regression failed before the repair. Recovery now updates both the selected show and its result-list snapshot. The complete suite then passed **22 tests with zero failures**. This is a second fix-and-retest cycle, still at the model layer.

Further integration review added identity-safe navigation to the existing duplicate show, rather than loading the first fixture as a completed new import. The 48-episode alternate show retains its identity and remains waiting for redirect verification. A source audit then found that the application's initial persistence check accepted a show screen with no selected show, which would crash on rendering. The exported `restoreState(raw)` now validates saved state and returns `null` for invalid snapshots. Current and earlier version-1 saves preserve valid progress and receive defaults for newer fields. The latest full suite passes **26 tests with zero failures**, including all 25 scenario round trips and pending-operation restore cases.

Command from the repository root:

```sh
node --test case/experiments/podcast-import-prototype/qa/model.test.mjs
```

## Defects found and repaired

| Finding | Consequence | Repair and retest |
|---|---|---|
| Clearing every ad checkbox emitted `null`, which the model ignored | A previously detected ad type remained selected internally and could allow continuation | Accept an explicit cleared value, retain that deliberate choice on Back, and block Next until an answer is supplied |
| Editing the query retained the previous selected show and checked preflight | The interface could show old confirmation state for a new source | A changed query clears the selection, checked state, destination, and source-specific acknowledgements |
| Reset recycled request and batch identifiers | A delayed old callback could match a new search or import | Keep request tokens monotonic, add a new session generation to batch IDs, and reject a supplied mismatching batch token |
| A supplied wrong redirect destination was ignored when the result said found | A redirect to another show could unlock publication | Compare the supplied target with the expected target feed and show the wrong-target state on mismatch |
| Automatic redirect checks stopped after 24 hours and did not accumulate fractional minutes | The overdue state could stop recovering automatically | Continue checks after the boundary, accumulate elapsed time, and preserve overdue context in derived state |
| Recovering all unsupported formats updated only the selected-show snapshot | Going Back and choosing that same show restored obsolete format errors | Update the matching search-result snapshot as well and recheck the round trip |
| Opening an existing duplicate could load the first fixture as a completed new import | A different show and a false confirmed redirect could be presented | `OPEN_EXISTING` keeps the selected identity, marks the record as existing, and leaves redirect verification pending |
| The original application persistence check accepted an incomplete show-screen snapshot | A JSON-valid saved value with no selected show could crash the page | `restoreState` validates required shapes and operation invariants; malformed saves return `null`, while valid legacy progress resumes |

Each repair has a focused regression in the test suite. Browser behavior has not been inferred from the passing model tests.

## Other covered behavior

- All 25 named scenarios create JSON-safe state. This is initialization coverage, not 25 complete browser walkthroughs.
- Only the first applicable preflight error appears. Duplicate protection outranks capacity, unknown-host acknowledgement, and feed-access errors.
- A simulated plan upgrade or unknown-host acknowledgement does not start an import.
- Ad answers remain required for premium and non-premium shows. Mixed baked-in and dynamic ads are supported.
- The model imports only after an explicit Import event. An interrupted copy keeps the same batch and retries exactly the remaining 98 of 312 episodes.
- Unsupported episodes are excluded before copying. They are not counted as failed imported episodes. Zero supported episodes blocks Import.
- Closing and serializing during import preserves progress. Completion and failure notification records are deduplicated.
- Website feed-block updates occur after import completion.
- Confirming that the user acted at the old host does not unlock publication. A successful detector result is still required.
- Waiting before 24 hours is distinct from overdue, failed checks, and the wrong destination. The reminder is recorded only once.
- Reset clears customer-facing answers, imported episodes, redirect state, and notification records. Internal asynchronous-operation identifiers intentionally advance.

## Async integration contract

The parent should capture the active token when starting an operation and return it with the result:

- `SEARCH_DONE` and `RESOLVE`: `requestId`.
- `REDIRECT_RESULT`: `checkId`, with a target feed when simulating a concrete destination.
- `TICK`: `batchId`.

Result events without tokens are still supported for direct local controls. They do not provide stale-callback protection. The UI must reschedule a pending operation when restoring saved loading or resolving state, or explicitly return it to a retryable state. This model cannot restart browser timers by itself.

Use `restoreState(raw)` when reading storage. It accepts a serialized string or parsed object and returns a normalized valid snapshot or `null`. The caller chooses a fresh scenario when it receives `null`. It never starts a timer or performs a network request.

`targetFeed` is a fictional destination. A result marked found without a target is a simulated detector assertion, not proof of an actual network redirect. There is no network request, real import, payment, publishing operation, or email send in this model.

## Final gate still required

After the design committee approves the rendered implementation, QA should independently exercise keyboard operation, focus return, error recovery, every scenario's entry route, late-result rejection, reload while pending, close and resume, mobile layout, long text, copied content, notification previews, and the full import-to-redirect journey. Any repair should be retested on the changed build before approval.

No final QA approval is issued by this round.
