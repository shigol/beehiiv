# Support and writing review for the component library

Checked on 4 December 2026. Reviewer: an independent AI agent using PM, engineering, and content-design perspectives. This is not an interview with beehiiv staff or a user study.

## What was inspected

Six official support articles were opened. Audience, Review, navigation, dashboard, and command-palette text was read. Compose was inspected selectively: editor version, navigation, styling, toolbar, header controls, and AI distinction. Four linked image attachments were downloaded to temporary files and viewed individually. No authenticated product interaction or end-to-end publishing test was performed by this reviewer. No linked videos were watched. Search results were used for discovery, not to infer visual details.

The companion [writing guide](../../sites/beehiiv-component-library/dist/writing-guide.json) contains proposed rules and examples alongside explicitly identified source labels. It is our working guide for prototypes, not an official beehiiv content standard.

## Findings and implications

### Editor versions must stay separate

The [Compose article](https://www.beehiiv.com/support/article/31326914767639-options-on-the-compose-page-of-the-post-flow), updated 9 October 2026, describes the Visual Editor as the default for new workspaces from 3 August 2026. Element styling opens beside the canvas. Legacy editing instructions remain separately linked. The toolbar image has distinct document and synchronization states, compact icon actions, and thin dividers. Do not present an older split writing-and-styling layout as universal current behavior. Confidence: high for the documentation and visible attachment, unknown for any particular live account.

### Audience choices change the flow

The [Audience article](https://www.beehiiv.com/support/article/13064033042199-options-on-the-audience-page-of-the-post-flow), updated 30 November 2026, says the chosen destination can remove an irrelevant stage. Users can jump directly between stages. Its inspected image uses violet selection treatments, a dark forward action, a narrow icon rail, pale section surfaces, and white inner cards. These are support-image observations with unknown capture date, not measured production tokens. Do not infer that every screen must use pink accents. Confidence: high for the visible attachment and documented behavior, unverified live.

### Scheduling and delivery are separate states

The [Review article](https://www.beehiiv.com/support/article/31813557023255-options-on-the-review-page-of-the-post-flow), updated 9 October 2026, describes a scheduling dialog with immediate and future choices. An empty selected email audience can block publication. At execution, a combined destination can become website-only, whereas an email-only post can return to draft. Prototype status messages must reflect the actual outcome. The inspected scheduling image displays an April 2025 example date; exclude it from current visual-style evidence. Confidence: high for what documentation says, unknown prevalence or current account behavior.

### Navigation headings are not destinations

The [navigation article](https://www.beehiiv.com/support/article/39454763210903-where-to-find-things-in-the-new-side-panel-menu), updated 8 July 2026, groups destinations beneath non-interactive section headings. Creation is available from the sidebar. Reports sit with their relevant product areas. Reconstruct the hierarchy with headings and nested links, then verify exact order in the target account. Confidence: high for documented structure. No navigation image was inspected in this review.

### The dashboard has a definition conflict

The [dashboard article](https://www.beehiiv.com/support/article/18794008882839-account-dashboard-overview), updated 8 July 2026, describes initial emptiness and a shared date range across charts. Its metrics image shows four bordered cards, large values, and compact change indicators. The prose uses delivered emails as the denominator for a metric whose name refers to opens. Preserve that conflict as unresolved; do not copy the formula into a prototype explanation. Confidence: high that the source contains the inconsistency. Neither formula nor UI computation was independently verified.

### Keyboard access accompanies a visible control

The [command-palette article](https://www.beehiiv.com/support/article/41261850462487-using-the-beehiiv-command-palette), updated 22 June 2026, describes a visible search entry point and a keyboard shortcut. It also describes scoped actions and publication switching. Prototype the visible access path and keyboard behavior together. Avoid global shortcuts that fire while a person types in a field. Confidence: high for documented intent. No live shortcut or accessibility test was performed.

## Image inspection receipts

| Attachment | Viewed material | Limit |
|---|---|---|
| [42448198298263](https://beehiivhelp.zendesk.com/hc/article_attachments/42448198298263) | Compose toolbar crop | Capture date unknown. Does not show the whole editor. |
| [42695921822615](https://beehiivhelp.zendesk.com/hc/article_attachments/42695921822615) | Audience form and editor header | Capture date unknown. Lower content is cut off. |
| [31813557020311](https://beehiivhelp.zendesk.com/hc/article_attachments/31813557020311) | Scheduling dialog | Contains an April 2025 example date and pink instructional annotations. Excluded from current styling evidence. |
| [40045704589719](https://beehiivhelp.zendesk.com/hc/article_attachments/40045704589719) | Dashboard metrics row | Capture date unknown. Does not establish the rest of the dashboard. |

The Compose and Audience pages explicitly warn that screenshots or steps may lag releases. An article update date is not an image capture date. None of these attachments alone meets a claim of verified live styling within the last six months. Fresh authenticated captures must resolve current styling.

## Concrete next checks

1. Match the target account's editor version, visible destinations, and toolbar against a fresh capture.
2. Inspect narrow-screen behavior, keyboard focus, hover, loading, and error states. These support images do not establish them.
3. Verify final publication labels without triggering a real send. Keep draft, scheduled, website-published, and emailed states separate.
4. Resolve the dashboard denominator before explaining that metric.
5. Test a complete prototype with the documented writing rules and record remaining differences from the source.
