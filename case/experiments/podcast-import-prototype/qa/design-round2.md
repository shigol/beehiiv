# Podcast import prototype: design review, round 2

Review date: 4 December 2026. Perspective: Head of Design, simulated by an independent AI reviewer. Scope: current `dist/app.js`, `dist/prototype.css`, entry markup and selected model contracts, checked against the current product images inspected in [round 1](design-round1.md). No browser interaction was performed by this reviewer. The initial source pass preceded browser startup; three supplied desktop screenshots were subsequently inspected individually, as recorded below.

**Decision: provisionally approve the visual implementation direction for browser review. Do not treat this as final design approval.** The implementation uses the correct application palette and component hierarchy. Content and focus defects were found. Rendered desktop and narrow-layout comparison remains necessary after the repairs.

## What the source implementation establishes

| Area | Inspected implementation | Assessment |
|---|---|---|
| Palette | Shared library colors; white dialog, pale footer, dark action, pink selection, violet progress | Consistent with the captured product patterns. The storyboard's green report theme was not reused. |
| Modal | 650 px maximum width, 10 px radius, 28 px body inset, 20 px centered title | Within the reconstructed targets from round 1. These numbers are implementation choices, not proven production dimensions. |
| Typography | Shared system font, 14 px controls, 16 px intro, muted supporting text | Plausible hierarchy. Exact beehiiv application font remains unverified. |
| Selection | Native pink checkboxes or radios, pink selected border and pale pink fill, separate violet focus | Preserves selection and focus as different states. The shared pink has previously checked contrast against the selected surface; no new whole-page certification is implied. |
| Decision sequence | Three step positions for find, questions and review | Correctly replaces the old eight-question progression. Import and redirect are separate task states. |
| Show identity | Cover, title, author, host and episode count | Provides useful disambiguation between the similarly named fixtures. |
| Ad questions | Baked-in and dynamic can both be selected, with None exclusive | Resolves the round-1 concern about a single-choice ad control. Detection wording is explicitly uncertain. |
| Review | Importable count, excluded count, original-host continuity and unsupported details action | Makes the actual copy decision inspectable. Video wording required a correction, recorded below. |
| Redirect | Separate idle, checking, waiting, overdue, failed-check and wrong-target strings | Distinctions requested in round 1 are represented in code. Actual transition behavior requires QA. |
| Completion | “New requests to your old feed point to beehiiv. Podcast apps may take time to update.” | Correctly bounds what a successful redirect check establishes. |
| Accessibility foundations | Named native dialogs, legends, labels, progress semantics, focus rings and reduced-motion CSS | Useful implementation evidence. Dialog focus transitions and narrow reflow still need repair or validation. |

## Findings requiring action

### High: closing the wizard can lose focus

`render()` replaces all of `#app` before calling `wizard.close()`. This removes the opener that native dialog focus restoration would normally use. The previous active control may also be the wizard's Close button, which has no equivalent visible action after dismissal. The fallback logic only focuses a replacement when it finds one.

The asynchronous import completion path dispatches with `focus:false`. It can close an actively focused wizard and render the show page without focusing a meaningful destination. A visual page transition alone does not establish keyboard orientation.

**Fix:** retain a logical return action or destination, then focus the newly rendered corresponding control after explicit dismissal. Use `#content` as a fallback. When a background event closes a wizard that currently contains focus, move focus to the new page heading or content even if ordinary progress updates avoid focus changes. Do not steal focus when the user had already closed the wizard and is working elsewhere.

**Browser acceptance:** open and close with both the close control and Escape; close during import and reopen; let an open import finish. In every case focus remains visible or moves to a meaningful announced destination. Tab must not unexpectedly restart at the document's top.

### High: the premium-plan tier is overstated

The plan-details dialog says the PRD puts both premium episodes and dynamic advertising on Lite. The PRD explicitly names Lite for dynamic ads, but describes premium content as requiring a paid plan without establishing that exact tier. “Available on Lite” also appears as the combined notice title.

**Fix:** separate the conditions. Describe the PRD's dynamic-ad Lite assumption as such. Refer to premium content as requiring the supported paid plan until the exact entitlement is verified. A simulation disclaimer does not make an incorrectly attributed PRD statement accurate.

**Acceptance:** premium-only, dynamic-only and combined cases contain no stronger plan claim than their evidence supports. Import remains distinct from enabling a paid capability.

### Medium: the narrow ad-choice row has no wrap or stack rule

`.choice-options` stays a flex row, and all three advertising labels retain padding, a gap and native controls. The 320 px layout leaves roughly 256 px inside the modal body. The combined minimum widths are likely to exceed that space. The implementation has no narrower breakpoint for this row.

**Fix:** wrap or stack the three ad choices at a small viewport, preserving the yes/no group's readable arrangement. Do not shrink labels or native controls to fit.

**Acceptance:** at 320 px and 390 px, all labels, native controls and focus outlines remain visible, with no horizontal overflow. Verify the review footer with a long episode-count CTA and long host name as well. This is a code-identified risk, not a claimed browser observation.

## Repair observed during this review

The first inspected implementation said “Your video stays video” and “Video episodes will keep their video files.” The imported show and first illustrative episode also claimed a video format. This contradicted the PRD and the current video-warning capture.

The parent changed the review copy during this pass. A subsequent source read confirmed: “Video stays on [host] for now” and “Only supported audio is imported.” The show header now says Audio podcast. This resolves the identified review-copy defect at code level. Round 3 must inspect the rendered review and imported-episode list to confirm no remaining screen promises video import. The source show may still correctly report that it contains audio and video; distinguish that source fact from what beehiiv imported.

## Visual departures to inspect before claiming close fidelity

The modal construction follows the source hierarchy, but the surrounding show page is an adaptation. Current capture 09 uses a white bordered show header card and a large white checklist section. The prototype puts its header directly on the canvas and adds a two-column layout with a separate Show details panel. Those can support the new PRD, but are not pixel-matched copies of the existing show page.

Capture 10 uses a pale tab container with a white selected tab. The prototype uses an underlined selected tab and introduces Overview, Episodes and Settings. Capture 09 also shows the publication selector at the top of navigation, whereas the prototype introduces a prominent beehiiv brand block. These are concrete visual departures to resolve or document, not proof that the proposed layout is unusable.

For the stated fidelity aim, restore the show-header card and the observed tab treatment first. Keep any new information architecture explicit as a PRD adaptation. Do not redesign the entire application shell while claiming to reproduce it exactly. Optional promotional banners need not be copied into the functional import prototype.

## Required rendered checks for the next round

1. Compare the find, questions and review dialogs with the source hierarchy at one known desktop viewport. Record the viewport and actual screenshots.
2. Inspect the partial-import review and failure state for stable counts, readable recovery actions and conditional video copy.
3. Inspect the show page before redirect, after a failed check, and after verified redirect. Confirm that the status copy and disabled publishing control agree.
4. Check 320 px and 390 px widths, long titles and long RSS addresses. Inspect modal height and whether the footer remains reachable.
5. Run the focus acceptance paths above, plus an auxiliary dialog opened from the wizard and closed with Escape.
6. After the next design review, run final QA on the resulting implementation. A prior model test or source review does not validate changes made afterward.

## Bottom line

The implementation uses the intended beehiiv visual language and represents the key new task states. The misleading video promise was corrected during this pass. Final approval remains conditional on plan-copy correction, reliable dialog focus, narrow-layout verification and rendered comparison of the adapted show page.

## Desktop screenshot inspection added in this round

Individually opened [find](screenshots/01-find-desktop.jpg), [questions](screenshots/02-questions-desktop.jpg) and [review](screenshots/03-review-desktop.jpg) with the image viewer. Each saved image is 1440 by 1000 pixels. The parent reports a matching 1440 by 1000 browser viewport and a 650 px modal in the DOM. This reviewer verified the files' dimensions, not the browser's zoom or device-pixel ratio.

### Observed results

- All three screens show the intended centered white dialog, dimmed application, dark CTA, pale action footer and separate close control. No clipped heading, footer or primary action is visible at this desktop size.
- The questions screen visibly preserves pink radio and checkbox selection. Dynamic is selected, No is selected for premium, and the suggestion is explicitly uncertain. This matches the revised control model.
- The review screen visibly shows the corrected video limitation. Its source-show summary can still say Audio and video while the review explains that only supported audio is imported.
- Source metadata, primary action and continuity reassurance are readable in the expected order. The 650 px dialog provides adequate room for the reconstructed desktop content.
- The screenshots support structural visual approval of these three desktop states. The compressed images and differently scaled original captures do not establish pixel-level identity or exact typography.

### One additional usability refinement

After search results appear but before a result is selected, the footer still says Find my show. It repeats the previous search instead of communicating the new task. Use a disabled confirmation label such as Select a show until the person chooses a result, then This is my show. Keep the initial Find my show action before results exist. This is a proposed action-label refinement, not an observed beehiiv string.

**Bounded outcome:** the three inspected desktop decision screens pass this round's hierarchy, selection treatment and corrected review-copy check. The show page, error variants, narrow layouts and focus paths are not approved by these images. Finish the remaining repairs, perform round 3 on the revised screenshots and interactions, then run final QA after design approval.


## Round 2 disposition after repairs

The parent repaired the focus, premium-plan attribution and narrow advertising-choice defects. A later source read confirmed explicit focus on the wizard title after phase changes, focus on the main content when an active wizard closes, the supported-paid-plan wording for premium content, and vertically stacked advertising options below 400 px. These are source-verified repairs; the parent's separate browser checks own the interaction evidence.

The remaining screenshots and final source check are recorded in [round 3](design-round3.md). The initial findings above are retained as an audit trail, not a list of still-open blockers. The search-footer label refinement remains optional. The show-page layout departures remain a documented fidelity limitation.

## Bottom line, final round 2 disposition

Round 2 is complete. Its blocking findings were repaired in source and passed to round 3 for bounded rendered review. This review does not certify production accessibility or exact beehiiv visual identity.
