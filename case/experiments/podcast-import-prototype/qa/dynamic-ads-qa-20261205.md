# Dynamic ad-break flow QA — final placeholder revision

5 December 2026. Dedicated Chrome tab against `http://127.0.0.1:4318/`. This reviewer authored the state model and its regression tests. The interface was implemented by the parent agent, so browser observations are separate from interface implementation, while model testing is not wholly independent.

**Disposition: final local placeholder flow passes the changed-path review.** No runtime files were changed during this QA pass. Hosted release verification and design approval remain separate gates.

## Final shipped scope

The user's explicit requirement replaces the earlier upload UI with a blank gray placeholder for the current process. Screenshot inspection confirmed the gray area contains only Current upload process and Unchanged. The manual stage has exactly three buttons: Back, Skip, Continue. DOM inspection found zero inputs, textareas or selects in this stage. No CSV downloader, format checker or file chooser is present.

Continue is a prototype boundary: it simulates successful completion of the existing upload process by setting placeholder metadata and advancing. It does not upload or validate a real sheet. Production integration must retain the existing upload process and gate Continue on that process's success. The state-model metadata guard is retained for that integration.

## Browser observations on the final revision

- Dynamic ads defaults to automatic placement with manual opt-out unchecked; the direct review path includes the 24-hour placement line.
- Manual opt-out opens Bring over your ad breaks with the gray unchanged-process placeholder.
- Back returns to Show details and preserves the checked opt-out.
- Unticking the opt-out restores direct automatic Review navigation.
- Skip advances to Review with the automatic-placement line. Back returns to the placeholder.
- Continue from the placeholder advances to manual Review, omitting the automatic-placement line. Reload preserves that manual Review state and summary.
- The three-button placeholder layout was visually inspected in the full workspace. No unexpected form control remains in the manual stage.
- Captured warning/error console log was empty.

## Earlier same-day observations still relevant to unchanged behavior

Before replacement of the upload UI, an automatic import of the alternate 48-episode show displayed a concrete ready-by date/time that survived reload unchanged. Advancing 24 simulated hours produced a single ad-breaks-ready notification explicitly described as a simulation placeholder with no email sent; reloading preserved it without duplication. Changing source cleared the manual choice and updated the episode count to 48. The placeholder change does not alter that model behavior; these observations were not repeated as if they were new evidence.

## Tests and superseded evidence

The final test suite is **52 model tests**, including manual metadata gating, Back preservation, Skip fallback, clearing on opt-out/dynamic deselection or source changes, interrupted import completion, persistent 24-hour detection, notification idempotence and legacy-save handling.

Earlier CSV parser tests, format-checker observations and actual file-selection attempts concern an abandoned same-day UI. They do not describe the final shipped placeholder and must not be presented as current feature coverage. The Chrome extension's file-upload permission limitation is therefore irrelevant to this revision; no file selection is required for the placeholder flow.

No real episode audio was analyzed, marker sheet uploaded, provider settings changed or email sent. This is a fictional local prototype.

The Impeccable detector ran on the initial dynamic-ad UI before the final placeholder clarification and returned no findings. That intermediate scan is not a claim about the final revision; the final placeholder was visually and behaviorally rechecked as recorded above.
