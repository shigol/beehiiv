# Working on the podcast import prototype

Read the repository instructions, `sites/beehiiv-component-library/CLAUDE.md`, this file, and `docs/IMPLEMENTATION.md` before changing this prototype. The current PRD is `../podcast-import-flow.html`; it outranks the older component-library import demonstration. Read the review files in `qa` before claiming approval.

The user explicitly changed the primary presentation to an inline workspace with the beehiiv menu, header and footer. That instruction overrides the source wireframes' modal presentation. Keep the primary import embedded; focused help, host, plan and exclusion dialogs may remain native dialogs. Version-1 screenshots and approvals, including `qa/qa-final.md`, are historical and do not validate this revision.

## Scope and source of truth

This folder contains the proposed import and redirect experience. The editable application is in `dist`; it is not generated output. Keep the pure state machine in `dist/model.js`, DOM orchestration in `dist/app.js`, and proposal-specific styles in `dist/prototype.css`. `dist/library` is a vendored copy of the canonical component library. Reuse its primitives and tokens. Do not modify copied primitives silently; make a reusable change upstream and update the receipt in `qa/library-source.json`.

Keep a visible prototype label. Use fictional shows and reserved example.com destinations. No live account changes, charges, email sends, host redirects, imports, or publications are authorized by prototype work. A support link opens information only. Plan and host guidance are dated assumptions unless specifically verified. Do not present the three-week Buzzsprout retention guidance as a universal host rule.

Use the genuine bundled platform marks in `dist/assets/platforms` under the provenance/rendering contract in `qa/platform-assets.md`. Preserve their aspect ratios and original colors; do not replace them with initials or generated lookalikes. Their presence is not an account-connection state or endorsement. Show covers remain fictional artwork.

## Required behavior

- No episode copy before the explicit final Import action.
- Import copies content. It does not install a redirect or move every podcast app immediately.
- Duplicate detection and capacity gate the import; premium and dynamic-ad feature entitlements are checked when those features are activated later.
- Keep both premium and advertising questions. Allow mixed baked-in and dynamic ads; None is exclusive. Detection silently preselects Dynamic and never overrides a manual correction. Do not show a detection message or Suggested badge.
- The premium question must retain the paid-subscriber meaning. Ad definitions use separately focusable info tooltips; support pointer, touch and keyboard access and Escape dismissal without changing the selected answer.
- Preserve answers when going Back to the same show. A different source invalidates old checks and acknowledgements.
- Keep preflight exclusions separate from episodes that failed during an import. Zero eligible episodes blocks import. Retry preserves the batch and copied episode IDs.
- Search automatically after at least three trimmed characters and a 250 ms pause; preserve composition, caret and source-selection invalidation. Selecting a result must still precede confirmation.
- Preserve the full search text selection, including range and direction, through async renders. The user explicitly requested static, non-clickable RSS guidance; do not restore a contextual link merely to match the older PRD.
- Podcasts/Shows and the breadcrumb return to the list without discarding migration state. Resume returns to the saved step; View show opens the completed record. Scenario reset is a separate destructive demo control, not navigation.
- Preserve shell focus and mobile-menu state during asynchronous updates. Focus the destination on explicit route changes; do not pull focus out of unrelated workspace controls when background work completes.
- Only a verified redirect to the expected feed unlocks publishing. A user's statement that they saved settings is insufficient. Waiting, failed verification, wrong destination, and overdue waiting are distinct states.
- A manual redirect check must show pending feedback and an explicit result. Keep the spinner, disabled check action, result message and last-check time; scenario reset must clear old feedback.
- The user added Cancel check: invalidate its pending token and pause automatic polling and new overdue reminders. Preserve the pause across reload; only an explicit new check resumes it. Keep Checks paused visible and publishing locked. This overrides uninterrupted polling in the original PRD.
- Notifications are local event previews, not proof of sent or delivered email.
- Existing publishing, distribution, settings, billing, and account connections are downstream boundaries. Make their buttons explain that boundary; never claim they completed.
- The user authorized local Delete podcast / Discard import and restart. Keep confirmation, name the affected show, initially focus Keep, preserve the account plan, and invalidate pending operation tokens. Use stable confirmation wording because progress can advance while the dialog is open. No real remote deletion is included.
- Keep the compact deletion dialog's named identity, removed local episodes/setup, retained source originals and browser-only scope beside the action. Delete podcast / Discard import confirms; Keep podcast / Keep importing cancels.
- Purposeful movement may communicate selection, progression, progress or a result. Honor reduced-motion and keyboard-use guards, keep state/actions immediate, and do not use animation as proof of completion. Browser-test motion separately from model invariants.

## Tests and review

Use `npm test` for model changes. Preserve or add meaningful regressions for changed transitions, async identity, accounting, or recovery. Tokens on async responses must correspond to the operation that started them; scenario reset must invalidate old callbacks. Do not infer browser coverage from passing model tests.

After UI changes, verify the affected path in the browser at desktop and narrow widths. Check inline workflow and shell focus, parent navigation/resume, mobile-menu state and Escape, advertised shortcuts, secondary-dialog return, live status, errors, reload during pending work, clipboard fallback, and transition to the show page. Record the actual build and inspected artifacts. Keep product, design, and QA review scopes distinct. Analytical committee perspectives are AI review lenses, not real employee approval.

Update README, implementation notes, and review records when behavior or scope changes. Mark proposed decisions and production gaps explicitly. Resolve actionable findings, then ask the relevant reviewer to inspect the repaired behavior; do not declare a whole-product approval from an unrelated earlier receipt.

Publish only the `dist` contents as the static site. GitHub remains the source of truth. Before an authorized push, review the diff, run required checks, pull with rebase as the repository instructs, and push without force. Preserve other contributors' files.

## Manual redirect demo override · 4 December 2026

The user explicitly requested a mock check that succeeds after 10 seconds. Manual Check redirect now records a wall-clock deadline and emits a simulated expected-target success at that deadline. This is a presentation shortcut, not real verification. Automatic scenario polling retains its waiting/error behavior.

Cancel clears the deadline, invalidates the token and pauses polling. Start new check always receives a fresh full 10 seconds. Reload during a pending check preserves its original deadline and waits only the remaining time; no result is accepted before that deadline. Deleting or resetting invalidates the operation. Legacy saves have no timed-demo deadline.

Step 4 keeps a stable Confirm the redirect title. Its status and action are left-aligned within that same numbered row. Pending shows one spinner/status and Cancel, which receives keyboard focus on a manual start. There is no separate two-column future-information section or duplicate disabled checking action.

### Customer reassurance restored

User-specified product copy on 4 December: check every 60 seconds; redirects usually take up to 24 hours; email next steps if still unconfirmed then. Keep this reassurance inside step 4 during idle, checking and waiting. The 10-second acceptance is only a mockup timing shortcut and belongs in developer notes, not customer-facing step copy. Paused checks must say paused. This is the user's proposed service promise, not independently verified host timing. The static prototype still sends no emails; production needs background polling and email delivery.

## Dynamic ads update · 5 December 2026

Follow the revised `../podcast-import-flow.html` and the user's explicit five UI changes. Only Dynamic or mixed Dynamic/Baked shows the blue automatic-placement note and initially unchecked manual opt-out. Preserve the exact three bullets and use the selected show's episode count.

The optional `ad-breaks` phase is step 2b. Back preserves the opt-out and accepted sheet; unchecking removes the step. Continue represents completion of the unchanged upload process. Skip goes to review with automatic placement. Review shows the 24-hour promise only for automatic placement, including Skip. Changing show or disabling Dynamic clears the manual draft.

Automatic placement starts after successful import completion. Persist the deadline 24 hours from that completion and format it in the browser's local time. The email remains a local notification placeholder. Do not hardcode the PRD's example December 6 time or imply an email was sent. Legacy already-imported saves must not retroactively start processing.

The user explicitly requires step 2b to remain a blank grey placeholder labelled Current upload process — unchanged. Do not add template, format-check or upload controls; that production screen is unchanged and outside this design task. Back and Skip work normally. In this prototype only, Continue represents returning from the completed existing upload process and advances to the manual summary. No file is read or uploaded. Production Continue remains gated by completion of its existing process.

## Reset experience · 5 December 2026

The sticky prototype toolbar includes a prominent **Reset experience** button. It immediately starts the default happy flow at Find your podcast, clears demo progress and answers, cancels pending callbacks, clears scenario URL parameters, saves the fresh state and focuses the podcast search. This is a reviewer control for fictional browser data, separate from Delete podcast and Restart this scenario. No confirmation dialog is needed. The public preview allows anyone with its link, as explicitly requested by the user on 5 December.

## External host page placeholder · 7 December 2026

Open Buzzsprout represents the external Buzzsprout redirect settings page, where the creator sets up the redirect. It is not a help article or a recreated host form. The same boundary uses the selected host name and logo for Libsyn. Show a neutral external-page placeholder and Back to beehiiv only. No destination field, validation, Save action, host confirmation or automatic verification is triggered by opening or closing it. The separate Check redirect action retains the user-requested 10-second simulation. The Open the guide action remains separate. This supersedes the earlier simulated host-settings form and its save-triggered check.

Open the guide links directly to the selected host’s official support article in a new tab, without an intermediate beehiiv instructions dialog. Buzzsprout and Libsyn support destinations were text-verified on 7 December 2026. Opening a guide does not change redirect state.
