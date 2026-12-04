# Working on the podcast import prototype

Read the repository instructions, `sites/beehiiv-component-library/CLAUDE.md`, this file, and `docs/IMPLEMENTATION.md` before changing this prototype. The current PRD is `../podcast-import-flow.html`; it outranks the older component-library import demonstration. Read the review files in `qa` before claiming approval.

## Scope and source of truth

This folder contains the proposed import and redirect experience. The editable application is in `dist`; it is not generated output. Keep the pure state machine in `dist/model.js`, DOM orchestration in `dist/app.js`, and proposal-specific styles in `dist/prototype.css`. `dist/library` is a vendored copy of the canonical component library. Reuse its primitives and tokens. Do not modify copied primitives silently; make a reusable change upstream and update the receipt in `qa/library-source.json`.

Keep a visible prototype label. Use fictional shows and reserved example.com destinations. No live account changes, charges, email sends, host redirects, imports, or publications are authorized by prototype work. A support link opens information only. Plan and host guidance are dated assumptions unless specifically verified. Do not present the three-week Buzzsprout retention guidance as a universal host rule.

## Required behavior

- No episode copy before the explicit final Import action.
- Import copies content. It does not install a redirect or move every podcast app immediately.
- Duplicate detection and capacity gate the import; premium and dynamic-ad feature entitlements are checked when those features are activated later.
- Keep both premium and advertising questions. Allow mixed baked-in and dynamic ads; None is exclusive. A detection suggestion never overrides a manual correction.
- Preserve answers when going Back to the same show. A different source invalidates old checks and acknowledgements.
- Keep preflight exclusions separate from episodes that failed during an import. Zero eligible episodes blocks import. Retry preserves the batch and copied episode IDs.
- Closing the import window hides it. It is not destructive cancellation. Scenario reset is a separate demonstration control.
- Only a verified redirect to the expected feed unlocks publishing. A user's statement that they saved settings is insufficient. Waiting, failed verification, wrong destination, and overdue waiting are distinct states.
- Notifications are local event previews, not proof of sent or delivered email.
- Existing publishing, distribution, settings, billing, and account connections are downstream boundaries. Make their buttons explain that boundary; never claim they completed.

## Tests and review

Use `npm test` for model changes. Preserve or add meaningful regressions for changed transitions, async identity, accounting, or recovery. Tokens on async responses must correspond to the operation that started them; scenario reset must invalidate old callbacks. Do not infer browser coverage from passing model tests.

After UI changes, verify the affected path in the browser at desktop and narrow widths. Check keyboard order, dialog focus and Escape, nested-dialog return, live status, errors, reload during pending work, close/resume, clipboard fallback, and the transition to the show page. Record the actual build and inspected artifacts. Keep product, design, and QA review scopes distinct. Analytical committee perspectives are AI review lenses, not real employee approval.

Update README, implementation notes, and review records when behavior or scope changes. Mark proposed decisions and production gaps explicitly. Resolve actionable findings, then ask the relevant reviewer to inspect the repaired behavior; do not declare a whole-product approval from an unrelated earlier receipt.

Publish only the `dist` contents as the static site. GitHub remains the source of truth. Before an authorized push, review the diff, run required checks, pull with rebase as the repository instructs, and push without force. Preserve other contributors' files.
