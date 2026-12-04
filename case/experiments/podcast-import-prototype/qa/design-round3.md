# Podcast import prototype: design review, round 3

Review date: 4 December 2026. Reviewer: independent AI Head of Design lens. This is a simulated committee perspective, not an endorsement by a beehiiv employee or a human design panel.

## Scope and decision

**Approve the visual direction and the inspected desktop, 390 px and 320 px states for this functional prototype.** No unresolved blocking content or visual defect was found in the supplied images after the source repairs below. The later 320 px footer captures establish readable, visible primary controls; the parent also reports a successful keyboard transition. Design review is complete. Final functional QA must run after this approval.

This is bounded design approval. It is not a pixel-perfect claim, an accessibility certification, or a claim that every scenario has been visually inspected. The current application controls appearance; the new PRD controls the import behavior. The show-page information architecture and application shell remain adaptations.

## Evidence inspected

This reviewer opened every image listed here individually using the local image viewer. Image dimensions are file measurements; they do not establish CSS pixels, browser zoom or device-pixel ratio. The parent separately reported a 1440 by 1000 desktop viewport, 650 px modal and narrow layouts with no horizontal document overflow.

| Screenshot | Image pixels | Observed result |
|---|---:|---|
| [01 Find](screenshots/01-find-desktop.jpg) | 1440 × 1000 | White centered dialog, pale footer and clear dark action; source-show metadata readable. Inspected in round 2. |
| [02 Questions](screenshots/02-questions-desktop.jpg) | 1440 × 1000 | Pink selection and uncertain detection copy are clear. Inspected in round 2. |
| [03 Review](screenshots/03-review-desktop.jpg) | 1440 × 1000 | Corrected video limitation is visible; source format and imported format are distinguished. Inspected in round 2. |
| [04 Show before redirect](screenshots/04-show-desktop.jpg) | 1440 × 2151 | Import completed, redirect still required, publishing and app connections visibly locked. One RSS copy field, one host action and one guide link. Imported rows say Audio. |
| [05 Connected desktop](screenshots/05-connected-desktop.jpg) | 1440 × 1801 | Redirect found, publishing unlocked, optional app connection actions available. Copy qualifies app update timing. |
| [06 Connected mobile](screenshots/06-connected-mobile.jpg) | 390 × 2601 | Single-column checklist, details and episodes; text wraps without visible horizontal clipping. |
| [07 Questions mobile](screenshots/07-questions-mobile.jpg) | 390 × 844 | Advertising options stack; title, selections, supporting text and Continue footer all fit and are readable. |
| [08 Questions narrow](screenshots/08-questions-320.jpg) | 320 × 751 | Legible wrapping and vertically stacked advertising choices. Visible violet close-control focus. Footer below captured area; later capture 11 establishes visibility. |
| [09 Review narrow](screenshots/09-review-320.jpg) | 320 × 751 | Review rows, selected show and continuity explanation wrap within dialog. Footer below captured area; later capture 12 establishes visibility. |
| [10 Partial failure](screenshots/10-partial-failure.jpg) | 1440 × 1000 | Amber recoverable warning, 214 completed out of 312, 98 remaining, explicit retry action and no-duplicate reassurance. Footer and close action visible. |
| [11 Questions narrow footer](screenshots/11-questions-320-footer.jpg) | 320 × 751 | Scrolled footer visible; Continue has a complete violet focus ring, Back and selected None are readable. |
| [12 Review narrow footer](screenshots/12-review-320-footer.jpg) | 320 × 751 | Import 312 episodes and focused Back fit together. Video limitation and ownership notice remain readable above them. |

The parent supplied screenshots; this reviewer did not operate a browser. Interaction statements attributed below to the parent are not independent interaction validation.

## Rechecked repairs

- **Video:** the review explicitly leaves video on the original host and says only supported audio is imported. The inspected imported rows and show details report Audio. Source metadata may correctly remain Audio and video.
- **Plans:** current source calls premium content a supported paid-plan capability and separately specifies the PRD's Lite assumption for dynamic ads. The main show-page notice no longer contains the word PRD. Screenshots 04–06 preceded that last wording repair and still show the older phrase; do not use those images as proof of the final string. The developer-facing plan detail explains its evidence boundary.
- **Focus:** `render()` detects when focus leaves an active wizard, focuses the main content on close and the dialog title on phase change, and resets scroll appropriately. Dispatch retains phase-focus handling for an open wizard during async changes. Auxiliary-dialog closure restores a connected opener or a meaningful fallback. The parent reports browser verification of the content fallback; final QA owns the keyboard path results.
- **Narrow layout:** advertising choices stack below 400 px. The 390 px capture includes all primary actions. At 320 px the dialog scrolls rather than compressing labels. Captures 11 and 12 show reachable footers without horizontal clipping. The parent reports native Tab to Continue and Enter to review, followed by Back focus. Final QA should preserve this behavior.
- **Recoverable failure:** prototype-local error notices now use amber tokens. The partial-import image confirms amber rendering, stable completed/remaining counts and a specific recovery action.
- **Host retention:** current source limits the three-week instruction to Buzzsprout and uses host-specific guidance for other hosts. It no longer imposes a universal fixed waiting period.

Source snapshot for this check: `dist/app.js` SHA-256 `089b9b3639fb49e343ed3d54256c715913cf8b19643d9e68a73d70f9044e3fb3`; `dist/prototype.css` SHA-256 `d0b29a110cfb5beeb2b4a7c832c6be2f4a15c263990655e485942cd0ea9c2585`. Later edits need their own appropriate checks.

## Known fidelity limits and non-blocking refinements

The show header sits on the gray canvas rather than in the source's white bordered header card. Tabs use an underline, with Overview, Episodes and Settings replacing the captured tab structure. The navigation adds a prominent beehiiv wordmark above the publication selector. The additional details column and reorganized task checklist support the new experiment, but are reconstructed design decisions. Exact font, spacing and production CSS dimensions are not established by resized raster references. Describe this deliverable as using the beehiiv visual language with proposed PRD behavior, not an exact reproduction of the current application.

The search-footer refinement was subsequently implemented: results show a disabled Select a show action until a result is selected, then This is my show. The final QA agent reloaded and independently verified the changed labels and enablement. See [the final QA receipt](qa-final.md) for the tested source hash; the earlier design snapshot above is preserved as historical evidence.

Full-page screenshots 05 and 06 show a focused Skip to content link over the content and fixed application chrome at a captured scroll offset. That is visible in the saved evidence; it is not enough to establish a runtime layout defect. For clean presentation images, return to the top and focus the main content or heading before capture. Do not remove the working skip link merely to improve screenshots.

## Required QA after this approval

1. Preserve the 320 px footer reachability already shown in captures 11 and 12 and the parent-reported keyboard transition. Recheck if later changes affect dialog layout or focus.
2. Exercise close, Escape, phase progression and async completion with keyboard focus in the active dialog, plus an auxiliary dialog over it. Confirm focus goes to a meaningful visible destination without stealing focus from unrelated work.
3. Run final model and browser checks for partial retry, unsupported counts, reload/resume, wrong-target and failed redirect checks, and unlock only after verification. The partial-failure screenshot validates presentation, not the retry algorithm.
4. Recheck after any runtime fixes made by that final QA. Update approval evidence for materially changed screens; do not reuse earlier results as though they tested later edits.

## Bottom line

The inspected prototype is coherent, legible and consistent with the intended beehiiv modal and selection language. The repaired content accurately separates import from redirect, audio from source video, and free import from paid capabilities. Design review is complete and approved within the inspected scope. Proceed to final QA after this checkpoint. Keep the explicit limits above alongside any fidelity or completeness claim.
