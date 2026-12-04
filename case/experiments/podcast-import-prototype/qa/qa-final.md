# Final QA gate

> Historical v1 receipt only. Superseded by the v2 review after user feedback. Its approval does not apply to the revised inline workspace, automatic search, redirect feedback, or platform assets. See `qa-v2.md` for the current gate status.

Date: 4 December 2026. Gate ran after the approval recorded in `design-round3.md`.

**Approved for the bounded, local-simulation prototype scope.** No unresolved blocking defect was found in the rendered paths exercised below. This is not production approval, a full accessibility certification, or proof that every possible input or browser has been tested.

The QA agent operated a separate Chrome tab against `http://127.0.0.1:4318/` using browser UI controls. The implementation owner did not operate that tab during the pass. This is independent interface testing of the parent's UI implementation. The QA agent also wrote the state model, so model testing is a separate adversarial pass rather than an independently authored code review. These are AI review roles, not human panel endorsements.

## Fix and retest history

The model QA receipt in `qa-round1.md` records five initially failing edge-case regressions, their repairs, and a second failing Back/reselection regression and repair. Later product review identified incorrect duplicate-show navigation; the model and UI now retain the selected existing record. Source QA identified inadequate saved-state validation; `restoreState` now rejects inconsistent snapshots and normalizes valid legacy saves. All **26 model tests pass**.

The design committee completed three review rounds before this functional gate. The final search-action refinement was made after the initial browser pass and was separately reloaded and retested: initial search remains Find my show, unselected results show disabled Select a show, and selection enables This is my show. Escape after proceeding to questions closes the wizard and moves focus to the main content.

## Independently exercised UI paths

| Check | Observed result |
|---|---|
| Duplicate, choosing the alternate show | Open your show displayed The Weekly Builder, Alex Rowan, Libsyn and 48 existing episodes. No new import or notification; publishing remained disabled. |
| Reload of that existing record | The alternate identity, 48 episodes and pending redirect survived reload. |
| Copy RSS | Clipboard contained exactly `https://example.com/beehiiv/weekly-builder.xml`, matching the displayed alternate-show target. |
| Capacity warning, cancel | Cancel left the Free plan unchanged and returned focus to View upgrade. |
| Capacity warning, simulated upgrade | Returned to questions on Lite. No import progress began. The confirmation clearly described the local simulation. |
| Unknown host, acknowledge then select another show | Import anyway reached questions. Going Back and selecting the other feed required the warning acknowledgement again. |
| Three unsupported episodes | Review offered Import 309 episodes and listed the three excluded AAC examples separately. They were not presented as failed imported episodes. |
| Closed import and reload | Closed the 309-episode import, reloaded while pending, then observed completion at 309 and one local completion-notification preview. |
| Zero supported episodes | Import 0 episodes was disabled. Simulate blocker resolved changed the review to 312 importable episodes. Back twice, reselect and Continue retained the recovery. |
| Redirect overdue | Manual check returned to overdue and stayed locked. Advancing another 24 hours still left exactly one reminder notification. |
| Redirect check error | Retry preserved the distinct failed-check message. Simulate blocker resolved followed by another check reached waiting, without unlocking publication. |
| Wrong target | Checking kept the wrong-destination warning and publishing lock. Saving the exact expected target in the demo host form then checking produced Redirect found and enabled New episode. |
| Narrow review at 320 × 700 | Long all-unsupported review wrapped within the dialog. DOM measurement: document width 320, dialog width and scroll width both 282. No horizontal document overflow. |
| Keyboard footer at 320 px | Tab from See unsupported episodes reached Back with a visible focus ring. Its rectangle was within the viewport (top 561, bottom 603, viewport height 700). Disabled Import 0 episodes remained visible beside it. |
| Auxiliary dialog focus | The upgrade dialog focused its title. Cancel restored its original triggering button. |
| Final selection labels and Escape | Disabled Select a show became enabled This is my show after a result was selected. After resolving, Escape closed the wizard and focused `#content`. |
| Console | The testing tab's captured warning/error log was empty at the end of the main pass. |

The Chrome viewport override was restored at the end. The pass used only fictional prototype actions. No podcast host account, billing, newsletter send, episode publication or external app connection was changed.

## Coverage boundaries

The implementation owner separately recorded the discovery/feed error walkthrough, interrupted import at 214 with retry of 98, mixed-ad choices, empty ad-answer validation, malformed host destination, broader mobile states and handoff checks. Those reports supplement this pass; they are not represented above as independently repeated tests. See `browser-error-walkthrough.json`, the design records and model tests for their respective evidence.

Primary clipboard copying worked in Chrome. The denied/unavailable clipboard fallback was source-reviewed but not forced through browser-permission changes. Real 24-hour waiting was simulated through the provided controls. No live RSS, provider API, real payment, email or actual permanent redirect was exercised. A screen reader and browsers other than the owner's browser surface and this Chrome session were not tested.

The model tests cover malformed saved-state rejection and legacy normalization. UI reload was tested with a valid pending import and an existing-show record; arbitrary malformed storage was not injected through browser developer tools in this pass.

## Tested source snapshot

- `dist/app.js`: `0c5de855055dadbe4dffa253473396aef68365f6d93e9d4a7e360b5f0a74a94e`
- `dist/model.js`: `7cfed70b209e90a570d2808de6970d3c18540f8ba974f9e1d1a53e075b286788`
- `dist/prototype.css`: `d0b29a110cfb5beeb2b4a7c832c6be2f4a15c263990655e485942cd0ea9c2585`

Further changes affecting behavior or layout need an appropriate retest. Publishing this tested artifact still requires the owner's deployment and hosted smoke check; this receipt verifies the local build.
