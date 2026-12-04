# UX product review, round 5: revision 2

Date: 4 December 2026. Independent AI product-review lens. This is a new review of the uncommitted revision-2 implementation. Earlier approval does not approve this revision.

**Final source-level decision: revision 2 approved for product semantics and the defined prototype scope after the repairs below. No actionable source-level PM finding remains.** Browser QA still owns interaction and visual verification of the repaired branches. No runtime files were edited by this reviewer. Do not claim every error screen has been visually inspected from the five supplied normal-flow captures.

## Evidence

Read the current `dist/app.js`, relevant `dist/model.js` transitions and all model changes against the committed baseline. Compared them with the six-step PRD ledger in round 4. Opened all five supplied revision-2 screenshots individually: live search, questions, review, progress, and pending redirect. The captures confirm the neutral review icons, shorter copy, pinned show, four redirect rows, show-header actions, and disabled publishing. They do not show excluded/zero-eligible, error, unknown-host, or connected outcomes.

Independently ran `node --test qa/model.test.mjs`: **26 passed, zero failed**. These tests cover the established state invariants; at this review snapshot they do not include a dedicated automatic-search or IME regression.

Source SHA-256 at inspection:

- `dist/app.js`: `ead2351d68209fcad9a341c091df83123e363144669c4d2c7d4f0f5231984e0a`
- `dist/model.js`: `1c695e35b71725599723c58a69db365acf21688a49ac09e47e2849d781ec8b0f`

## Round-4 issues rechecked

| Issue | Revision-2 evidence | Disposition |
|---|---|---|
| UX4-01, misleading checks on review | Copy, chart and video icons; retained rows muted; same in new review screenshot | Closed. |
| UX4-02, unknown-host CTA hierarchy | Copy note is the button; Import anyway is a secondary text action | Closed in source. |
| UX4-03, excluded reason/recovery hidden | Inline AAC and convert-to-MP3/add-later warning before Import | Closed for partially eligible feeds. Zero-eligible variation needs distinct wording below. |
| UX4-04, missing fourth redirect row | Copy RSS, open host, guide, check are separate numbered rows | Closed in source and pending-redirect screenshot. Unknown-host row body needs alignment below. |
| UX4-05, Free-plan notice missing | Conditional on redirect found and Free; See plans opens allowances | Closed in source. Allowances remain documented fixtures, not verified current pricing. |
| UX4-06, header/banner do not change | Old-host versus now-on-beehiiv header; Redirect found banner after verification | Closed in source. New app-step description reintroduces a separate overclaim below. |
| UX4-07, completed rows not collapsed/apps not current | Import and redirect concise after verification; apps current, 0 of 9 | Closed in source. |
| UX4-08, Edit details absent | Header action opens a clear existing-flow boundary | Closed in source and pending-redirect screenshot. |
| UX4-09, blocked feed replacement absent | Copy note, Paste a different RSS, Try again | Closed in source. Three actions are justified here because they recover through different routes. |
| UX4-10, RSS help too generic | Buzzsprout Directories → RSS Feed stated; other hosts honestly generic | Closed within the documented fixture boundary. No fabricated external deep link. |

## Remaining actionable findings

| ID / priority | Trigger and problem | Exact repair / acceptance |
|---|---|---|
| UX5-01, P2 | **all-unsupported** review says convert and add later, while zero eligible episodes prevents importing a show. The same guidance is reasonable for 3 excluded of312 but contradictory for312 of312. | Zero-eligible branch: **No supported episodes to import.** “Convert the AAC files to MP3 and update your source feed before importing.” Keep the excluded-file inspection and disabled Import. Avoid duplicating that instruction in a second alert. Partial exclusions keep their existing add-later copy. |
| UX5-02, P2 | After redirect, app-step helper says “Your show already plays there through the redirect.” This asserts availability in all listed apps, including YouTube, although no app state was checked; the banner correctly warns that refresh takes time. | “0 of 9 connected. Apps can follow your redirect without an account connection.” Retain optional Sync/Set up actions; no invented distribution success. |
| UX5-03, P2 | Buzzsprout retention now says “at least three weeks” without saying from which event. Earlier wording anchored it to redirect. | “Keep Buzzsprout active for at least three weeks **after the redirect**. Confirm your listings have updated before closing it.” |
| UX5-04, P2 | For an unknown host, row3 is Ask your host about redirects / Copy note, but its body says Paste your RSS and confirm the redirect. This instructs an unsupported step before the capability is known. | Unknown-host body: “Ask whether they support a permanent RSS redirect.” Known-host guide body can remain “Paste your new RSS and confirm the redirect.” |
| UX5-05, P2 content refinement | Capacity error still spends its entire body explaining the example account and simulated upgrade. That is precisely the implementation narration the user asked to remove from the main flow. | Title: **Make room for another show.** Body: “Your plan has no room for another show.” Action: **View upgrade**. Keep fictional allowances, no-charge statement and Simulate upgrade label in the upgrade dialog/controls. |
| UX5-06, P2 verification required | Input events with `isComposing` are ignored, but no compositionstart guard cancels or defers a previously scheduled lookup. A pending debounce/result can dispatch a render while the user composes with an IME; render replaces the input using the last committed query. | QA should type at least3 characters, start composition before the pending250/550ms callback, and verify that the composition text/caret survive. Pause search/render effects during composition or defer result rendering until compositionend. This is a code-path risk, not a browser-reproduced defect in this review. |

## Error content and action audit

An error should say what happened once, what the person can do next, and offer the appropriate action. Most existing messages already meet that rule; additional rewriting is optional unless identified above. Retain amber for recoverable conditions rather than turning each one into a catastrophic red banner.

| State | Short recommended title/body | Actions and assessment |
|---|---|---|
| Duplicate | **This show is already on beehiiv.** “Open your existing show to avoid duplicate episodes.” | Open your show. Existing copy is longer but follows the PRD; this is optional shortening. Preserve identity, no new import, no invented redirect success. |
| Capacity | **Make room for another show.** “Your plan has no room for another show.” | View upgrade. Repair UX5-05. |
| Unknown host | **Check redirect support.** “Without a redirect, listeners stay on your old host. Ask your host before importing.” | Primary Copy note, secondary Import anyway. Current meaning and hierarchy are correct; title shortening optional. |
| YouTube | **YouTube links don’t work here.** “Paste the public RSS from your podcast host.” | Where’s my RSS? Current copy is concise. |
| No match | **We couldn’t find that show.** “Try its exact name, or paste your public RSS.” | Where’s my RSS? Current copy is concise; editable query remains the main recovery. |
| Feed missing | **We can’t find this RSS.** “Check the address with your host.” | Where’s my RSS? Current copy works; shorter title optional. |
| Host unavailable | **Your host isn’t answering.** “Try again in a few minutes. Your show is unchanged.” | Try again. Do not simulate success merely because Retry was clicked. |
| Host blocking | **Your host is blocking us.** “Ask your host to allow access to your public RSS.” | Copy note, Paste a different RSS, Try again. Current wording is clear; “importer” can be omitted from this short body because the note explains the request. |
| Private feed | **This RSS is private.** “Paste your show’s public RSS.” | Paste a different RSS; public-RSS help. Current copy is concise. |
| Migration lock | **Your RSS is locked.** “Unlock migration at your host, then try again.” | Try again; How to unlock my RSS. Help retains the possible delay after saving. Current copy also acceptable. |
| Empty feed | **This RSS has no episodes.** “Check that this is your show’s RSS.” | Paste a different RSS. Current copy acceptable. |
| No advertising answer | **Choose an advertising option.** “Select an ad type, or None.” | The field choices themselves are the recovery; no extra fake action button. Optional: append “Both can apply” to the normal helper so supported mixed ads remain discoverable. |
| Some unsupported episodes | **[N] episodes can’t come over.** “They’re AAC. Convert them to MP3 and add them later.” | See which episodes. Current new inline warning is appropriate. |
| All unsupported | Use UX5-01 branch, not the partial-exclusion text | Import disabled; inspect files. Source repair is modeled through controls; do not offer a fake successful refresh. |
| Partial failure | **Import stopped.** “[copied] episodes are safe. Retry the remaining [N] without duplicating them.” | Retry [N] episodes. Current copy preserves the essential facts; removing “remaining” from the button is optional because body already says it. |
| Redirect waiting | **Not found yet.** “If you just saved it, give your host time to update.” | Check again. Neutral status and24-hour next-step hint are correct. |
| Redirect overdue | **Still not found after24 hours.** “Check the destination at [host], then try again.” | Check again and Get help. Current semantics correct. |
| Check unavailable | **We couldn’t check your redirect.** “Try again. A failed check doesn’t mean your redirect is missing.” | Check again and Get help. Preserve the distinction even if shortened. |
| Wrong destination | **Your RSS points to a different feed.** “Replace its destination with your beehiiv RSS.” | Check again, Get help; expected RSS stays visible above. Current copy is concise and actionable. |
| Wrong pasted demo target | **Paste the exact beehiiv RSS shown on your show page.** | Focus returns to the input; same text can remain. Preserve the visible demo label in this simulated host dialog. |
| Clipboard unavailable | **Copy this text.** “Select the text and copy it with your keyboard.” | Selectable textarea. Existing explanation can be shortened but recovery works in code. Never show Copied on failure. |

No generic second “something went wrong” layer is needed around these messages. The lookup helper can remain above results; repeating it inside each error is unnecessary. Detailed host notes, conversion lists and plan qualifications belong in their focused dialogs, not in every primary step.

## Genuine recheck limits and next gate

The five new screenshots show a clearer normal path and a substantially closer interpretation of the wireframes. The source audit closes the ten prior structural findings, with the new conditional-copy findings explicitly listed above. The prototype still has truthful boundaries for real search, audio detection, background services, emails, billing and downstream publication.

Before approving revision2, repair UX5-01 through05 and resolve UX5-06 with targeted QA. Inspect at least the unknown-host, capacity, partial/zero-exclusion, interrupted-import, waiting/error/wrong-target, and connected Free/Lite screens at the relevant widths. A sleek normal path is not evidence that those branches fit or read well. Do not reuse the version-1 approval or its screenshots to close this new gate.

## Same-round repair recheck

The parent applied the recommended copy changes and added visible feedback after the user reported that Check now appeared to do nothing. A new source inspection confirms:

- UX5-02 through05 are repaired: qualified app behavior, redirect-anchored retention, capability-appropriate unknown-host instruction, and customer-focused capacity copy.
- UX5-01 is repaired in the main review, but at this recheck its See which dialog still offered add-later wording even when zero episodes are eligible. Apply the same zero-eligible conditional inside that dialog.
- UX5-06 has a compositionstart handler that clears the timer, a composing scheduling guard, and compositionend that records the committed value and resumes scheduling. This addresses the identified source path; QA owns the actual IME interaction.
- Check now now enters a disabled Checking state with a spinner, followed by a state-specific live toast and visible last-check timestamp. The success toast only follows verified `found`; missing, failed, and wrong-target outcomes remain distinct. The timestamp is local display state and does not survive a reload; it is not a durable production verification record.
- The expanded model suite independently reran with **31 passed, zero failed**.

One new source-level reset issue needs closure: the toast element sits outside `#app`, so rerendering a new scenario does not remove it. At this recheck, `reset()` did not clear `toastTimer`, the toast text, or its visible class. A previous “Redirect found. You can now publish” message could remain over a fresh locked scenario for the remainder of its six seconds. Clear the toast and its timer during reset; also reset the composition flag to prevent a discarded composition from pausing a fresh scenario.

Current outstanding list at this checkpoint: **zero-eligible inspection-dialog copy and stale toast/reset cleanup**. Source-level PM closure will follow their recheck. Browser interaction and visual coverage remain separate evidence.

## Final revision-2 PM disposition after corrections

The final source recheck closes both remaining items. The unsupported-episode inspection dialog now branches on zero eligible episodes and instructs the user to update the source before importing. Scenario reset clears the toast timer, visible class and message, resets the composition flag, and invalidates the other pending session state. Form submission is suppressed during composition as well as pausing timed lookup work. The semantic repair for each UX5 finding is present in the source.

Final source reviewed:

- `dist/app.js`: SHA-256 `e32b9626e1d7d5e514cf15db9ffbdcf80134274a481d73567d3c8468156012bc`
- `dist/model.js`: SHA-256 `66fdf0f60d937477446576136d35ad64cf115d26c025f1ec5dd5daba24d844eb`

**Outstanding actionable PM/source list: none.** The optional alternative wording table is not an additional approval blocker; existing concise equivalents are acceptable. The six-step structure, conditional warnings, decision hierarchy, copy-versus-redirect meaning, recovery instructions and post-redirect boundaries are now coherent in this source revision. Manual check feedback is meaningful without treating absence, detector failure or a wrong destination as success.

This approval is new and specific to revision2; it does not reuse version1 approval. It establishes source-level product acceptance, not a claim of pixel-exact reproduction, complete visual inspection of every fixture, or production readiness. Current-build browser QA must still verify the changed Check now feedback, composition preservation, zero-eligible dialog, toast clearing, narrow error layouts and recovery actions. Any failure there reopens the affected gate. The independent31-test model pass above predates only the final DOM/copy cleanup; those two changes did not alter model transitions.
