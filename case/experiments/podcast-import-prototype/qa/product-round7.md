# Product round 7: fresh critical source audit

Reviewed 4 December 2026 by an independent AI product lens. Read the complete current `dist/app.js` and `dist/model.js`, with the six PRD steps and error variations in `../podcast-import-flow.html`. Earlier approvals are historical, not evidence for this pass. This reviewer did not operate the browser; root owns the live browser and the separate QA reviewer owns scenario execution.

**Disposition at audit: repair the three specific findings below, then recheck the changed source.** No new claim of complete visual fidelity, production readiness or hosted verification is made.

## Findings

| ID | Priority | Observed source / consequence | Exact repair and acceptance |
|---|---|---|---|
| PM7-01 | P2 | `render()` saves only `selectionStart` for the search field and restores `setSelectionRange(caret, caret)`. If a person selects text to replace while the automatic search is pending, the next render collapses their range. Typing then inserts rather than replacing the intended selection. This affects correcting a show name or RSS without any new user action. | Preserve `selectionStart`, `selectionEnd` and `selectionDirection` across same-field renders. Keep the existing IME guard. Browser check: select all or part of `weekly` during pending search; after results arrive the same range remains selected, and replacement text replaces it. Source establishes the collapsed-range defect; browser reproduction is requested separately. |
| PM7-02 | P2 content | The Free-plan notice says “Your existing listeners now count” directly after a 5,000-**downloads** allowance. It equates people with the billed unit. The source wireframe contains the same ambiguity, but fidelity does not justify repeating it. | Replace that sentence with “Downloads from your existing audience count toward this limit.” Preserve the after-redirect placement, Free-only condition and fixture qualification in plan details. Do not change the allowance or claim it is a current verified price. |
| PM7-03 | P2 content | Notifications' empty state says “Close the import window while it runs”. The main import is now inline, and closing the browser actually pauses the simulation. It directs the person to an obsolete control/presentation and can imply the wrong background behavior. | Use “Return to Podcasts during an import to see its completion update here.” Keep the adjacent no-email/local-preview qualifier. The named Podcasts route exists and sets the hidden-workflow state needed by the completion notification. |

## Rechecked behaviors without a new defect

- **Identity and ownership:** search results distinguish the two named shows by host/count and cover. Picking a result is separate from This is my show; imported content requires the final explicit Import action with the rights statement. This is user attestation, not authentication or proof of ownership. No production ownership-verification service is implied.
- **Back and source changes:** Back preserves the selected show and answers. Reconfirming the same selected identity preserves manually chosen ads/premium answers. Editing a query clears selection and eligibility acknowledgement; choosing another result resets source-dependent answers. Old request IDs cannot resolve a new selection.
- **Cancel and parent navigation:** Cancel hides the inline flow without starting an import. Podcasts/Shows preserve its migration phase; Resume restores it. Closing during an active import leaves local ticks running while the tab stays open. Reload uses validated local state. View-only list/menu state is deliberately not persisted, as documented.
- **Copy and exclusions:** review distinguishes copied audio from retained analytics/video; the video row is conditional. Three unsupported AAC episodes remain excluded with recovery before commitment. All-unsupported review offers a different RSS instead of an Import zero action. No batch exists before the final Import event.
- **Recovery:** failed feed fixtures remain blocked until the host/feed is repaired through demo controls; retry does not pretend to repair the remote host. Unknown redirect support retains its warning and explicit bypass. Capacity upgrade returns to questions without starting a copy. Duplicate opens the selected existing record without creating another copy.
- **Interrupted import:** copied episode IDs survive retry; the outstanding set is counted separately from preflight exclusions. Import callbacks are tied to their batch, including after delete/restart.
- **Redirect:** settings acknowledgement and verified detection remain separate events. Waiting under 24 hours is neutral; detection error and wrong destination do not become successful verification. Publishing and app connection entry points unlock only after verified expected-feed detection. App-account connection and actual publishing remain explicit downstream boundaries.
- **Deletion:** selected show/batch/import-or-show guards remain. Confirmation uses stable wording while copying may progress; Keep is initially focused. Reset preserves the plan and invalidates old request/check/batch generations, clears UI timers and returns to new search. The confirmation and docs constrain the action to the local prototype, not an external deletion.
- **Honest feedback:** manual checks retain disabled pending action, result toast and time. Platform marks are not connection indicators. Import completion does not assert that every app/listener has updated. No emails, accounts, billing or real hosting changes are claimed to have happened.

These statements describe inspected source behavior, not independent browser pass results. The automatic-search replacement defect is material even though the earlier model suite passed: DOM selection is outside that model.

## Source snapshot

- `dist/app.js`: SHA-256 `cbd5c7abced547b6a257d0603b2e1b4e2fc8c02358ebf980ff673d684d1b570d`
- `dist/model.js`: SHA-256 `1e785814dca49820eeac2621e493b7fc5f5a76f2c2cea9ddfc356ffe8dd8560e`

Relevant app locations at audit: search selection capture line 168, restoration line 186, plan notice in `showPage()` line 156, and notifications empty state line 270.

## Independent browser reproduction received

The QA reviewer reproduced PM7-01 on the current live page: type `weekly`, select all with Meta+A (range 0–6), wait for results, then the range becomes 0–0; typing `b` produces `bweekly`. This is QA's browser evidence, not browser operation by this product reviewer. Preserve the full selection range and direction and retest after the repair is deployed.

## Version 3 source recheck

Read the changed app/model source after the initial round-7 audit. PM7-01 is repaired in source by preserving start, end and selection direction; PM7-02 now correctly names downloads; PM7-03 now points to the real Podcasts route. Current-build browser confirmation remains owned by QA.

The new subscription question introduced **PM7-04 (P2)**: “Any subscriber-only episodes?” is broader than the `premium` field and its downstream paid-plan advice. Free-member episodes are also subscriber-only. Retain the paid distinction with **“Any paid subscriber-only episodes?”** This is a semantic correction, not a request to restore the longer layout. At the time of this recheck the owner has agreed to repair it; final closure must inspect the actual changed string.

### Explicit user overrides and new behavior

- **Static RSS help:** the parent relayed the user's explicit request that the RSS help text not be clickable. The short static helper deliberately supersedes the PRD's contextual help links. Do not reopen that as a source-fidelity defect. The header Help still exposes the bounded RSS guidance.
- **Cancel and pause redirect checks:** the user explicitly requested cancellation/restart. `CANCEL_REDIRECT` now invalidates a pending check, sets `redirectPaused` and returns to idle. The renderer says Checks paused and offers Check again; explicit CHECK clears the pause. Advancing time cannot restart a canceled check or add a new overdue reminder. Saved pause state is validated and legacy saves default to unpaused. This deliberately overrides the PRD's uninterrupted minute polling. Publishing remains locked until a new valid result confirms the expected feed.
- **Ad definitions in tooltips:** the existing mixed baked/dynamic semantics and exclusive No ads option remain. Definitions are attached to separately focusable info buttons, with hover, click and keyboard dismissal handling. Suggested appears only while the dynamic choice is still an unconfirmed suggestion. This reviewer inspected the markup and handlers; actual touch/keyboard/hover behavior remains a browser check.
- **Deletion:** the compact confirmation still identifies the selected show and retained originals, explicitly labels browser-only demo data, and initially focuses Keep. The destructive action still resets local setup with the same plan/token protection. Shorter Delete podcast / Discard import labels do not imply live external deletion because the consequence and demo boundary stay beside them.

The separate [QA v3 receipt](qa-v3.md) records 37 passing model tests, including cancellation token invalidation, paused reload/elapsed time, explicit restart and bounded/legacy flags. It expressly says that this behavior was added after its original live scenario pass; that earlier pass is not proof of the new UI. No new non-content model defect was found in this source recheck.

Version-3 source snapshot at recheck:

- `dist/app.js`: SHA-256 `6c06fe50230891f4fc9b4352b612c8b6713771adef3ee5a44a1e255932bf4a45`
- `dist/model.js`: SHA-256 `655c8e6354e16f0f8b4c6554d9af47ab89e84b86f56f9c7eb4f06ed61fb15a81`

## Final version-3 source disposition

PM7-04 is now repaired in source: **Any paid subscriber-only episodes?** preserves the intended premium meaning. PM7-01 through PM7-03 remain repaired. **Approve the changed source within this local prototype's documented scope; no actionable product-source finding remains from this pass.** This is not approval of an uninspected deployment or a claim that the original live browser pass covered newly added cancellation/tooltips. Use the independent current QA receipt for those results.

Updated the prototype implementation guide and CLAUDE instructions with the cancel/pause/restart event contract, paused persistence, full text-selection preservation, paid-content meaning, tooltip access, compact deletion and the user's static-RSS-help override. Added a reference and bounded reuse note to the shared library's CLAUDE instructions; no shared runtime file was changed.

Final source hashes at this disposition:

- `dist/app.js`: SHA-256 `70cf7235283c34cf2a61dcfaff44dfbfcb3a370725cef9453311f8e86e0b410f`
- `dist/model.js`: SHA-256 `655c8e6354e16f0f8b4c6554d9af47ab89e84b86f56f9c7eb4f06ed61fb15a81`
