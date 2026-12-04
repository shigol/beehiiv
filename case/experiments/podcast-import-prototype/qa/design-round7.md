# Podcast import: fresh live design review, round 7

4 December 2026. Independent AI design and UX review. This is a fresh review of the [published prototype](https://beehiiv-podcast-import.evgeny-shigol.chatgpt.site/), not a continuation of the prior approval. The user explicitly requested a skeptical walkthrough and identified the progress header as aesthetically inadequate.

## Initial disposition

**Do not carry forward the prior design approval.** Four concrete defects were reproduced in the published experience, including two local overlaps that document-level horizontal-overflow tests miss. The current stepper also needs a deliberate visual revision in response to the user's feedback. None of these findings requires inventing a new feature or redesigning the entire product.

## What was actually inspected

A new, independent Chrome tab was opened on the published URL through CUA. Unlike round 6, the browser surface was available. The reviewer interacted with the actual page, viewed screenshots and read DOM-backed focus and element geometry. The parent's browser tab was not used.

Directly exercised: automatic name search; choosing a show; asynchronous source checking; Questions; Continue to Review; opening and dismissing mobile navigation; connected-show destination rows; redirect-check failure presentation. Explicit viewports were 320 × 800,780 × 900 and900 × 900, in addition to the normal 1440px desktop viewport. The temporary viewport override was reset after the pass.

The happy, complete and redirect-error fixtures were used. This does not claim independent execution or visual inspection of all 25 fixtures. Adjacent source/error strings and the original six PRD wireframes supplied additional context; source inspection does not substitute for rendering every conditional state.

A separate unauthenticated attempt to retrieve the live JavaScript for a byte-level comparison returned 401. Authenticated browser rendering worked. Therefore this report does not assert a live/local source-hash match while the parent is editing local files. Findings are tied to the published behavior observed in this pass. Screenshots were inspected in the live tool output; the measurements below preserve the decisive evidence without implying separately saved screenshot files.

## Reproduced defects

### High: show title is covered by actions at the tablet breakpoint edge

**Reproduction:** open the redirect-error fixture and set 780px width. The full sidebar remains visible. The show header keeps its desktop horizontal arrangement until 760px, leaving too little width for title/metadata beside the fixed-width action group.

**Observed:** The Weekly Build breaks into awkward fragments, and the New episode action covers part of the title. The title's DOM rectangle runs from x 369 to 442.48; the action group begins at x 414.45. That is approximately 28px of horizontal overlap. The entire document still reports a 780px scroll width, so a simple “no overflow” assertion passes despite the visible defect.

At 900px the same header is readable, with a two-line title and no observed overlap. The problem occurs before the existing mobile breakpoint.

**Repair:** stack identity above actions when the available content column becomes narrow, for example with a suitable intermediate breakpoint or a container query. Keep the title, subtitle and lock explanation intact. Do not solve this by clipping the title or reducing it to tiny text.

**Recheck:** 761/780/900px, both pending and connected show headers, including the added overflow control. Verify local rectangles as well as the actual image.

### High: source-check completion loses keyboard orientation

**Reproduction:** happy fixture → type Wee → choose The Weekly Build → This is my show → wait for the automatic source check to reach Questions.

**Observed:** while checking, the confirmation action becomes disabled and focus falls to BODY. When Questions appears, focus remains on BODY. This was confirmed both in the accessibility state and by reading `document.activeElement`. Clicking Continue afterward correctly focuses the Review heading, so this defect is specific to the asynchronous selection/check transition.

**Likely mechanism:** the current focus decision depends on whether focus is still in the workflow when the async result arrives. Disabling/replacing the old confirmation action already removed that evidence.

**Repair:** retain a logical pending focus destination for an explicitly initiated selection check. On completion or failure, focus the resulting heading or relevant recovery control if the user has not deliberately moved elsewhere. Do not steal focus from a user who chose another workspace area during the request.

**Recheck:** keyboard-only show selection through successful resolution and a recoverable eligibility error; also deliberately move focus elsewhere while checking and confirm the result does not pull it back unexpectedly.

### High: mobile navigation lets focus move behind the open panel

**Reproduction at 320px:** open navigation; focus is correctly placed on the first sidebar control. From the final Ask beehiiv action, Tab proceeds to Close navigation, then Notifications, then the breadcrumb Dashboard button.

**Observed:** the sidebar remains open, covering x 0–232 and y 64–800. The focused breadcrumb button sits at x 18–32 and y 74–92, entirely behind that panel. Escape does close the panel and return focus correctly, but that does not prevent this forward-tab occlusion.

This closes a gap in the earlier source-only acceptance: an accessible initial focus and Escape handler are necessary, but do not by themselves make an overlay usable.

**Repair:** either close this nonmodal disclosure when focus moves outside the sidebar/toggle and on an outside click, or implement a consistent modal drawer with the appropriate background/focus treatment. Do not leave hidden page controls in the user's active tab path beneath the open navigation.

**Recheck:** Tab and Shift+Tab through both ends of the navigation, outside click, Escape, and a background update while open. Focus must remain visible.

### Medium: Apple Podcasts still touches Sync at 320px

The 390px fix from round 6 is insufficient at the narrower supported width.

**Reproduction:** complete fixture at 320px; scroll to the podcast destinations.

**Observed:** the Apple Podcasts text extends from x 114 to 214.55 while its Sync button begins at x 212. The text therefore overlaps/touches the button by about 2.55px. The screenshot visibly shows the final letters meeting the button edge. Again, document scroll width is 320px, so no-horizontal-overflow testing misses the issue.

**Repair:** remove the narrow `white-space:nowrap` constraint from the platform name so Apple Podcasts may wrap naturally when necessary, or stack the action at the smallest breakpoint. Keep the compact Sync label and full accessible platform name. Do not shrink or distort the authentic logo.

**Recheck:** 320 and390px with all six rows, checking the text bounds and a visible gap before each action. The longer Apple Podcasts name is the useful limiting case.

## Progress-header visual revision

The user's criticism is supported by the full-page view. The current 680px header distributes three small number/label groups across the entire card. Large empty gaps make the groups feel disconnected; the labels are weak compared with the bold question below; completed steps look too similar to untouched steps. A functional step count does not resolve this visual hierarchy.

Recommended direction:

- A compact left-aligned group within the card's 28px content inset, without `space-between` stretching.
- Concrete labels: **Find show**, **Show details**, **Review**.
- Approximately 14px desktop labels, 22px number/check circles, 8px circle-to-label gap and 20–24px between groups. Short connectors are optional; avoid another broad decorative track.
- Completed steps: a subdued completed mark. Current: dark circle with white numeral and an ink semibold label. Upcoming: outlined circle and readable muted label.
- Preserve the subtle separator below the progress group. Do not introduce a new green/pink palette merely to make it more noticeable.
- At 320px, adapt spacing and labels together. A compact 12px label treatment can be acceptable; do not recreate three widely stretched columns or allow clipping.

These are proposed reconstruction values, not measured production tokens. The revised header needs a full-page desktop and narrow screenshot review, not approval from its isolated crop. The large generic page subtitle remains optional repetition, but should not distract from fixing the actual progress hierarchy.

## What held up during this fresh pass

- The core journey remains inside the workspace and uses a clear current-task card.
- Review facts use copy, chart and video meanings rather than marking every future action/limitation as completed success.
- The pending redirect state preserves four distinct actions, and failed verification is explicitly distinguished from a missing redirect.
- Real platform marks remain visible and recognizable; the mobile issue is row spacing, not asset authenticity.
- Parent/sidebar structure is readable at 900px; the discovered header defect is at a narrower intermediate width.
- Opening mobile navigation focuses its first control, and Escape returns to the trigger. Those repaired parts work; the remaining issue is forward focus leaving the open panel.
- Direct Continue from Questions to Review moves focus to the new heading. The asynchronous preflight path needs the corresponding handling.

These observations are limited to the directly exercised states. They are not a renewed blanket approval.

## Required closure

Fix the four reproduced defects and revise the requested progress header. Reinspect the repaired build in the browser at the actual failing widths and interactions, record which build was checked, then run final QA. The new review must distinguish repaired local behavior from the still-published version until redeployment is verified. Broaden testing only where changes or newly discovered risks justify it.

## Bottom line

The live pass found meaningful defects after the prior approval: local title/button overlap, hidden keyboard focus, async focus loss and a remaining narrow-row collision. The user's request for a stronger visual progress header is also valid. Approval is withheld until these specific issues are repaired and rechecked.


## Local repair recheck — 2026-12-04

This is a fresh browser review of `http://127.0.0.1:4318/`, after the defects above were repaired. It does not assert that the published site already contains these changes. AI design review only; no beehiiv employee or human committee endorsement.

Actual coverage: desktop initial Find and detected-ads Questions; Questions and Review at 320×800; redirect-check-unavailable at 780×900; connected show and forward keyboard navigation at 320×800; deletion confirmation at 780×900 and 320×800. Full-page screenshots were visually inspected through the browser tool; this reviewer did not save separate screenshot files. Temporary viewport overrides were reset afterward.

### Closed findings

| Finding | Actual recheck | Disposition |
| --- | --- | --- |
| Asynchronous source-check focus loss | Selected The Weekly Build and activated This is my show. Focus moved to the checking status, then to About your podcast after the result. | Closed for the exercised happy path. |
| Mobile drawer hides outward keyboard focus | At 320px, opened navigation, moved from its final Ask beehiiv control to Close navigation, then pressed Tab to Notifications. The drawer closed at that outward focus transition. | Closed for the reproduced forward-Tab case. |
| Tablet title/action collision | At 780px, the source show title and metadata use the identity row; New episode, Edit details and the overflow action sit on the next row. The full title is visible and no longer covered. | Closed at the originally failing width. |
| Apple Podcasts/Sync collision | At 320px, Apple Podcasts wraps into two lines with visible separation from the Sync action; all six displayed platform marks and actions remain intact. | Closed at the originally failing width. |

### Visual and content changes reviewed

The new compact stepper is a meaningful improvement in the full page. Find show, Show details and Review form one coherent left-aligned group; short connectors no longer create large empty spans; completed marks, the dark current step and outlined upcoming step are distinguishable. At 320px the labels and circles remain inside the card. The small mobile progress text is secondary to the explicit question heading and was readable in the inspected rendering; this is not a universal legibility certification.

The ads question now presents three clean, consistently spaced rows with short labels. Dynamic ads carries a Suggested marker and a checked control. Definitions live behind named information buttons; the dynamic explanation was opened, inspected and dismissed with Escape. Review preserves ownership confirmation, the planned audio copy, retained analytics and video limitations without generic green success checks. The genuine Buzzsprout mark was visible beside the selected host in the show summary and redirect instructions.

The compact deletion confirmation identifies the show and host, states that imported episodes and setup progress are removed, and separately says originals stay on the old host. At both widths its actions are visible. Keep podcast receives initial focus; Escape closes the dialog and returns focus to the visible More podcast options trigger. The demo-only statement remains explicit. No final destructive action was performed in this design review.

The 780px redirect page is longer because actions stack below their explanatory rows, but it preserves their sequence and reads cleanly. The connected 320px page distinguishes the redirect-found result from the remaining optional platform connections. No new blocking visual or content defect was found in these inspected states.

### Reviewed local source receipt

- `dist/app.js` SHA-256: `6b6de65f801e5fe6dfdb24e2dedb0bd7e4a24a9c7b021e6902287d6959778fb7`
- `dist/prototype.css` SHA-256: `f9e1043e056d03a5241ce1fce3f476534fb429677816a3f4d15c5df0ceeaae93`
- `dist/index.html` SHA-256: `1a606e4fd348dac70dc22286a10a2ce238a353b11244efdfcb12bf7b3dcb8817`

## Final scoped disposition

The four reproduced round-7 defects are closed in the local recheck, and the requested compact stepper, ad choices, official host marks and compact deletion dialog are approved for this prototype iteration within the inspected states and widths. Proceed to the separate final functional QA and then verify the deployed revision. This approval is not a claim of pixel-perfect production parity, exhaustive accessibility, all-scenario retesting, or actual account integration.

## Bottom line

The revised local build resolves the concrete failures discovered in the fresh live review and improves the visual hierarchy materially. No blocker remains from this scoped design pass; deployment verification remains separate.

### Final host-label addition

The last header change was reloaded and visually reviewed at 780×900: the original Buzzsprout mark sits inline before the host name, with no title or action collision. Both host images on the page loaded successfully at 18×18 CSS px; viewport and document width were both 780px. This small addition does not change the scoped disposition above.

- Final `dist/app.js` SHA-256: `6b6de65f801e5fe6dfdb24e2dedb0bd7e4a24a9c7b021e6902287d6959778fb7`
- Final `dist/prototype.css` SHA-256: `f9e1043e056d03a5241ce1fce3f476534fb429677816a3f4d15c5df0ceeaae93`
- Final `dist/index.html` SHA-256: `1a606e4fd348dac70dc22286a10a2ce238a353b11244efdfcb12bf7b3dcb8817`
