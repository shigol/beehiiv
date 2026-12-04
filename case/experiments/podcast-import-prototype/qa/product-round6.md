# Product review, round 6: embedded workspace

Date: 4 December 2026. Independent AI product-review lens. **Final source-level disposition: approved after the repairs recorded below; no actionable PM source finding remains.** Current-build browser QA remains separate. The user's explicit instruction to keep the flow inside beehiiv's menu, header and footer overrides the PRD's modal presentation. Round5 approval identifies an older source snapshot and does not approve this change.

Read the current `dist/app.js`, `dist/index.html` and responsive navigation styles. Inspected `qa/screenshots/revision-2/08-embedded-find.jpg`. The screenshot confirms a persistent desktop shell and an inline import card; it does not prove navigation, focus or mobile behavior. This reviewer did not operate the browser or edit runtime files.

## Concrete findings

| ID | Priority | Trigger / consequence | Repair and acceptance |
|---|---|---|---|
| PM6-01 | P1 | Podcasts, Shows and the Podcasts breadcrumb dispatch `RESUME`. From questions/review they keep the current import open instead of navigating to its parent; after completion they cannot return from the show to a list. The newly persistent shell offers parent navigation that does the opposite. | Separate the workspace route from the saved migration phase. Podcasts/Shows should open the list, keeping the same draft/job available. Resume should explicitly return to the saved step. Completed-show list entry should open that show without creating or implying another import. |
| PM6-02 | P2 | `render()` still restores action focus only inside the wizard when it is visible. That was compatible with an exclusive modal, but the embedded page permits focus in the persistent shell. A search result or progress tick replaces `#app`, removes the focused shell control, and refuses to restore its replacement. | Restore the actual focused control across both shell and workflow, using a stable identity when actions repeat. During asynchronous phase changes, move focus only when appropriate to the user's active workflow; don't pull it away from workspace navigation. Test search pending while tabbing to header/menu. |
| PM6-03 | P2 | Mobile navigation is stored only as `.mobile-open` on the sidebar. Every lookup/progress render rebuilds the sidebar without that class and the toggle without its expanded state. An unrelated callback closes the user's menu. | Keep menu-open state outside the rebuilt DOM, render matching `aria-expanded`/`aria-controls`, preserve meaningful focus, and close it deliberately on navigation/Escape. Test an open menu during search resolution and import progress. |
| PM6-04 | P2 | The new workspace displays ⌘K and ⌘J shortcut hints, but no corresponding key handlers exist. | Route those keys to the same Search/Ask beehiiv boundary dialogs, or omit the advertised shortcuts. Do not introduce real external actions. |
| PM6-05 | P2 content | Generic boundary copy says “This demo ends here. In beehiiv, this opens New.” or a similar workspace label. Clicking Dashboard during a pending import is not the end of the import, and “opens New” does not explain the destination. | For unrelated shell areas use “This workspace area isn’t included in the import prototype.” Keep the current import intact and return focus to the clicked control. Keep the separate, specific episode-editor handoff copy after a verified redirect. |

The main page and shell can remain rebuilt for this small prototype, but their interaction state must survive those renders. It is not enough that the navigation looks present in a screenshot.

## Content and boundaries to preserve

The inline stepper, concise review, distinct retained-content icons, four redirect rows, explicit progress count and meaningful check feedback can remain. Secondary help, plan, host-setting and exclusion dialogs are still useful focused overlays; they are distinct from the primary flow the user asked to embed.

Now that progress is a page, **Back to podcasts** is a clearer action than Close window. The new “You can leave this page” wording should mean navigation within the preserved local session. The controls/handoff must continue to explain that closing the browser pauses this static simulation. No background-service or sent-email promise should be inferred.

The header's Help still opens RSS help. That is acceptable for this focused prototype but should not be described as the full beehiiv help center. Unimplemented workspace controls must remain clear boundaries. The standalone New button should not claim to create a newsletter, show or episode without choosing and implementing that flow.

Optional polish: the page heading “Import podcast” plus the card's task heading is reasonable hierarchy; the extra sentence “Bring your existing show to beehiiv” adds no decision information and can be removed if the page still feels wordy. This is not an approval blocker.

## Recheck gate

Repair PM6-01 through05, then check the embedded page while shell controls have focus, parent navigation and Resume before/after completion, mobile navigation during pending work, and each advertised shortcut. Use a fresh source receipt and current screenshots. The round5 state-accounting tests do not establish these newly available workspace interactions. Product approval is pending those repairs and their source recheck; browser QA remains separate.

## First repair recheck

PM6-01,03,04 and05 are repaired in source: `workspaceList` separates the parent list from the migration phase and provides a completed-show tile; `menuOpen` survives renders with matching ARIA and Escape handling; the advertised shortcuts open their intended boundary dialogs; workspace text now says that area is outside this prototype and preserves progress.

PM6-02 is partially repaired. Focus restoration now includes visible shell actions, but asynchronous phase changes still force focus into the wizard because dispatch treats any visible wizard as permission to move focus. A pending RESOLVE while the person focuses the shell must preserve their shell position, and import completion must not interrupt unrelated workspace interaction. Capture whether focus belonged to the workflow before the transition; apply workflow-heading focus for asynchronous changes only in that case.

The route change also needs an explicit entry-focus destination: Resume and View show change the workspace route without changing the model phase, and their old button disappears during render. Focus the resulting workflow heading or main content after opening it, just as parent navigation already focuses main content. Both remaining cases belong to PM6-02. No additional product meaning defect was found in the repaired boundaries.

## Final source recheck and disposition

All five findings are closed in the inspected source. Dispatch captures `wasInWorkflow` before transition and only moves focus on an asynchronous phase change when the user was interacting with that workflow. The error-focus follow-up also respects that guard. Resume explicitly focuses the new workflow heading or completed-show content. Existing visible-shell focus restoration, persistent menu state, real shortcut handlers and context-aware scope dialogs remain in place.

The additional zero-eligible refinement is appropriate: review now presents one focused unsupported-format warning and **Use a different RSS**, rather than a zero-count copy promise, permission statement and disabled Import0 action. The recovery handler returns through the two prior phases, clears the query/selection and focuses the input. It does not import or create a batch. Partially eligible imports retain their copy count, inline AAC explanation, exclusions inspection and rights statement. That branch was source-inspected, not browser-operated by this reviewer.

Final source snapshot:

- `dist/app.js`: SHA-256 `4138b8f16310d2c50a2bbae2e22caaa101bfc1d699b9e082159402c8af7e8a06`
- `dist/model.js`: SHA-256 `66fdf0f60d937477446576136d35ad64cf115d26c025f1ec5dd5daba24d844eb`
- `dist/index.html`: SHA-256 `d69a88abc63fb8d4495e9aa3861df73f2487731f1584bb279fc13ea19bd0d853`

README, agent instructions, implementation guide and hosted handoff source were updated to describe automatic search after three characters, the explicit inline-workspace override, preserved list/Resume state, meaningful manual-check feedback, genuine bundled destination assets, and the superseded version-1 approvals. All linked local Markdown destinations were checked. All six platform-asset hashes match the existing provenance receipt; asset sourcing/visual inspection remain attributed to that receipt's author. No new deployment or browser-pass claim is made by these documentation edits.

**PM/source disposition: approve the embedded prototype within its documented scope.** This is a new source-level decision, not a reused version-1 gate. Browser QA must still verify the actual focus, navigation, mobile-menu, shortcut, zero-eligible recovery and check-feedback interactions on the served current build. The single embedded screenshot inspected here establishes presentation only. A later runtime change requires the relevant changed-path recheck.


## User-added deletion and motion: final source addendum

Reviewed 4 December 2026. The user's later request adds local deletion/restart and purposeful motion beyond the original PRD. This addendum extends the embedded-workspace gate; it does not imply production deletion or a full new audit of unchanged branches.

**Source disposition: approved within the documented local prototype scope. No actionable PM finding remains in these changed paths.** Completed shows expose Delete podcast; running/interrupted imports expose Discard import on the parent list. Both name the show, explain the local effect, require a destructive confirmation, and initially focus Keep podcast / Keep importing. Cancel preserves the migration. The earlier changing-count confirmation issue is repaired: stable wording remains accurate while background import ticks continue.

`DELETE_PODCAST` accepts only an import/show with a selected record and batch. It clears local setup through RESET, preserves the account plan, and advances request, redirect-check and session generations. Browser reset clears its pending timer, stale toasts and view state and focuses an empty search. New imports receive a new batch. This is a local reset, not a specification for safe production deletion after an RSS redirect; the implementation guide identifies that separate integration requirement.

Motion is limited to selection, phase entry, progress, auxiliary dialogs, mobile navigation and verified success. The source guards added movement for keyboard input and reduced-motion preference. State updates and focus do not depend on animation completion; pending feedback remains separate from a verified result. Narrow Sync labels retain their full accessible action names.

The independent QA agent's [current receipt](qa-v2.md) reports 33 model tests passing, completed-show cancel/confirm followed by a fresh 48-episode import, interrupted 214-episode cancel/discard, and reduced-motion/keyboard checks. Plan preservation and stale callback rejection are model evidence; browser deletion used the Free fixture. This reviewer inspected source and that receipt, not the live browser. The receipt also records the rejected mixed-version tab and successful coherent-build retest; deployment still needs its own smoke test.

Reviewed source SHA-256:

- `dist/app.js`: `cbd5c7abced547b6a257d0603b2e1b4e2fc8c02358ebf980ff673d684d1b570d`
- `dist/model.js`: `1e785814dca49820eeac2621e493b7fc5f5a76f2c2cea9ddfc356ffe8dd8560e`
- `dist/prototype.css`: `a10f33318674a4a4e1de22d7689d8ac28ad9ab97cc29aad39391093e0a33904c`

README, local CLAUDE instructions, implementation guide and hosted handoff source now describe deletion/restart and motion, including local-only effects, the preserved plan, stale-operation invalidation and production requirements. The implementation guide records the current animation durations as implementation facts, not usability evidence or a designer's endorsement. No hosted-release claim is made by these documentation changes.
