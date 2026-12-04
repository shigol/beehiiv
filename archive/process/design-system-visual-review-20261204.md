# Design-system visual review

Review date: 4 December 2026. Reviewer: an independent AI design and UX-writing reviewer. This is not a human committee or a beehiiv endorsement.

## Source and coverage

All twelve JPEG files in [the podcast import capture folder](../raw/product/podcast-import-wizard-20261204/) were opened individually with the image viewer and visually inspected in this review. The [source README](../raw/product/podcast-import-wizard-20261204/README.md) identifies them as Eugene's live product screenshots from 4 December 2026, copied from a Miro frame. That provenance comes from the repository. This reviewer did not capture them or operate the live product.

Confidence is high for the visible component arrangements and the legible text described below. The capture date and account provenance are repository statements. This review does not independently verify the original capture time, account plan or product behavior. No animation, hover sequence, focus movement, screen-reader behavior or mobile layout was observed.

The full-window images are resized and the video-warning image is a close crop. Their different apparent scales cannot establish original CSS dimensions. No exact font family, font size, color token, spacing token or corner radius was measured. Suggested implementation values are estimates until checked against the live interface.

## Repeated visual rules

- Use white surfaces over a very pale gray application background. Separate cards with faint gray borders. Primary text is near black and supporting text is gray.
- Use near-black filled buttons for the principal action in these captures. Pink appears in selected choices and inline links. Violet appears in completed checklist marks, informational surfaces and copy actions.
- Center the import dialog over a dimmed application. Put the close control at the upper right. Keep the question and introduction centered, then align form content to the left.
- Show wizard progress as pale dots with a short dark pill for the active step. The image alone does not prove that the steps are clickable.
- Separate the dialog footer with a pale surface. Back is a text action at the left and the principal action is at the right. Gray filled controls represent disabled actions in the supplied states.
- Give detailed selection cards a leading line icon, text and a trailing square control. Use a pink treatment for the selected card. Simple single-choice rows use circular trailing controls.
- Use amber for a warning, violet for information and pale green for success. Include an icon and text so meaning does not depend only on color.
- Keep the application navigation persistent. The visible page combines a left navigation rail, top utility bar, breadcrumbs, section cards and horizontal tabs.

These are observed patterns from one import journey and its destination pages. They are not proof of the complete beehiiv component inventory.

## Implementation estimates

The following are reasonable starting choices for a reconstruction, not extracted beehiiv values: an 8 px spacing base, a 16 px body-text starting size, modest 6 to 10 px control corners, and a 12 px dialog corner. Choose a system sans-serif fallback until the live font is verified. Match screenshots by visual comparison at a known viewport before calling these values faithful. Do not turn the smaller apparent type in resized screenshots into the implementation's font size.

A library should distinguish observed appearances from behaviors added for usability. Semantic dialogs, visible keyboard focus, Escape handling, focus restoration and announced validation are implementation requirements to verify. They were not demonstrated by these screenshots.

## Per-image review

### Choose an existing podcast host

Source: [01_host.jpg](../raw/product/podcast-import-wizard-20261204/01_host.jpg). Capture date recorded by the source: 4 December 2026. Individually visually inspected: 4 December 2026.

- Centered white dialog over a dimmed application. A close button sits at the upper right and progress dots sit above the question.
- Host names appear as small bordered choices that wrap across several rows. Continue is gray before a selection.
- The footer has a pale background. The screenshot does not establish keyboard behavior or the original CSS dimensions.

Components: Dialog, Step indicator, Choice chips, Disabled button, Application shell.

### Choose the episode count

Source: [02_episodes.jpg](../raw/product/podcast-import-wizard-20261204/02_episodes.jpg). Capture date recorded by the source: 4 December 2026. Individually visually inspected: 4 December 2026.

- Four compact count choices appear in one centered row. The 250+ option has a pale pink fill and pink text.
- Back appears as a text action on the left. Continue is a dark filled action on the right.
- The question has muted helper text beneath it. The active progress step is a short dark pill among pale dots.

Components: Dialog, Step indicator, Choice chips, Primary button, Text button.

### Choose audio or video

Source: [03_format.jpg](../raw/product/podcast-import-wizard-20261204/03_format.jpg). Capture date recorded by the source: 4 December 2026. Individually visually inspected: 4 December 2026.

- Two full-width choice cards contain a leading line icon, a title, a muted description and a trailing square checkbox.
- The instruction says to check all that apply. Both options are unselected in this capture.
- Continue is disabled. This static image does not establish what happens after an audio selection.

Components: Dialog, Multi-select card, Checkbox, Disabled button.

### Selected video and a warning

Source: [03b_format_video_warning.jpg](../raw/product/podcast-import-wizard-20261204/03b_format_video_warning.jpg). Capture date recorded by the source: 4 December 2026. Individually visually inspected: 4 December 2026.

- The selected Video card uses a pink outline, pink icon and filled pink checkbox. The outer ring is visible but its relationship to keyboard focus is unverified.
- An amber warning sits above the choices, with a leading warning icon, title and explanatory text.
- The footer contains Back, an outlined notification action and a dark Continue button.
- This close crop shows component detail more clearly than the full-window images. It does not establish a font family or original CSS size.

Components: Multi-select card, Checkbox, Warning notice, Secondary button, Primary button, Dialog footer.

### Choose whether the podcast is premium

Source: [04_premium.jpg](../raw/product/podcast-import-wizard-20261204/04_premium.jpg). Capture date recorded by the source: 4 December 2026. Individually visually inspected: 4 December 2026.

- The dialog presents a question and explanatory text, followed by two simple bordered rows labeled Yes and No.
- Circular trailing controls distinguish these choices from the square controls on the format cards.
- Neither option is selected and Continue is gray in the captured state.

Components: Dialog, Single-select row, Radio control, Helper text, Disabled button.

### Choose advertising methods

Source: [05_monetization.jpg](../raw/product/podcast-import-wizard-20261204/05_monetization.jpg). Capture date recorded by the source: 4 December 2026. Individually visually inspected: 4 December 2026.

- Three bordered choice cards describe baked-in ads, dynamic ads and no ads.
- Each card has a leading line icon, title, muted description and trailing square control.
- The screen says to check all that apply. The capture does not establish whether contradictory combinations are prevented.

Components: Dialog, Multi-select card, Checkbox, Helper text.

### Choose whether the feed block is used

Source: [06_feed_block.jpg](../raw/product/podcast-import-wizard-20261204/06_feed_block.jpg). Capture date recorded by the source: 4 December 2026. Individually visually inspected: 4 December 2026.

- The title names the beehiiv Podcast Feed block and the description explains the feature in a full sentence.
- Three simple bordered rows offer Yes, No and an explicit uncertainty option.
- Unselected circular controls sit at the right edge. Back and disabled Continue remain in the pale footer.

Components: Dialog, Single-select row, Radio control, Helper text.

### Review the import and enter an RSS URL

Source: [07_summary_rss.jpg](../raw/product/podcast-import-wizard-20261204/07_summary_rss.jpg). Capture date recorded by the source: 4 December 2026. Individually visually inspected: 4 December 2026.

- A pale violet information notice states the ownership or licensing requirement.
- A compact summary pairs muted labels on the left with darker right-aligned values.
- The URL field has a visible label, a placeholder and helper text. The long primary action is disabled while the field is empty.
- The captured placeholder is an example address, not an entered source feed.

Components: Information notice, Summary list, Text input, Field label, Helper text, Disabled button.

### Read the next steps

Source: [08_whats_next.jpg](../raw/product/podcast-import-wizard-20261204/08_whats_next.jpg). Capture date recorded by the source: 4 December 2026. Individually visually inspected: 4 December 2026.

- A numbered list uses small pale violet number markers. Redirect setup is emphasized in pink.
- A pale green notice with a circled check appears below the list. One dark action sits at the lower right.
- The success wording suggests publishing is ready, but later captures show publishing remains blocked until redirect setup. Treat this as a documented wording inconsistency.

Components: Step list, Success notice, Primary button, Dialog.

### Finish podcast import

Source: [09_show_page_redirect_card.jpg](../raw/product/podcast-import-wizard-20261204/09_show_page_redirect_card.jpg). Capture date recorded by the source: 4 December 2026. Individually visually inspected: 4 December 2026.

- The page has a left navigation rail, breadcrumbs, a white show header card and a larger checklist card.
- The show header includes a portrait, a green Live badge, disabled New episode and an outlined Edit details action.
- Completed checklist rows use violet checkmarks and struck-through gray text. The unfinished redirect row is expanded with instructions and an RSS copy field.
- Contains a personal portrait, publication name, show identifier and feed URL. Keep this reference private or redact before broader sharing.

Components: Application shell, Breadcrumbs, Header card, Status badge, Checklist, Copy field, Split button.

### Distribution is blocked until redirect setup

Source: [10_distribution_locked.jpg](../raw/product/podcast-import-wizard-20261204/10_distribution_locked.jpg). Capture date recorded by the source: 4 December 2026. Individually visually inspected: 4 December 2026.

- The current Distribution tab appears as a white raised item within a pale horizontal tab bar.
- A large white bordered panel explains that redirect setup is required before publishing and feed distribution.
- The redirect checklist and copy field remain visible above the tabs.
- Contains the publication name, show identifier and feed URL. The image does not show successful redirect completion.

Components: Tabs, Blocked state, Checklist, Copy field, Application shell.

### Distribution after redirect setup

Source: [11_distribution_after_redirect.jpg](../raw/product/podcast-import-wizard-20261204/11_distribution_after_redirect.jpg). Capture date recorded by the source: 4 December 2026. Individually visually inspected: 4 December 2026.

- The first white section contains an RSS copy field and a small last-updated line.
- A second section contains integration rows with colorful service logos, names, muted descriptions and right-aligned actions.
- Spotify and Apple Podcasts have dark sync actions alongside lighter manual-setup actions. A dark notification tooltip is also visible.
- The section reports 0 of 9 connected, but only six integration rows are visible. This review does not claim to inspect all nine.
- Contains the publication name, show identifier and feed URL. The capture is associated with the unlocked state by its source README.

Components: Section card, Copy field, Integration row, Primary button, Secondary button, Tooltip, Tabs.

## Content findings

The interface asks direct questions, explains unfamiliar terms under the heading and uses concrete action labels. The feed-block question includes an uncertainty option. These patterns can inform a plain-language guide. Preserve observed labels as evidence and mark new example wording as a proposal.

One inconsistency needs explicit treatment. The next-steps dialog says publishing is ready while the show page disables New episode and the locked distribution panel requires a redirect. A proposed confirmation should say that the import has reached its next stage and that redirect setup remains necessary. This recommendation follows the visible state conflict. It is not a measured conversion finding.

## Sharing and privacy

The originals include a publication name, a personal portrait, internal show identifiers and an RSS feed address. Browser chrome also appears. No secret credential value was visible in this review, but that does not establish permission to publish the captures. Keep original references in the owner-private showcase. Before broader presentation, use redacted copies or reconstructed examples with synthetic names, portraits and URLs. The repository's preservation rule means the raw originals should remain unchanged.

## Remaining checks

1. Verify the font, colors, spacing and sizes in the live product at a known viewport.
2. Inspect keyboard, selected, hover, focus, validation and loading behavior directly.
3. Inspect narrow-screen behavior and zoom. These captures establish desktop appearance only.
4. Capture the offscreen integration rows before claiming all nine are reviewed.
5. Extend evidence beyond podcast import to publishing, onboarding, tables, search and settings before claiming a complete product system.
6. Compare the component reconstruction with each source and record remaining visual differences.

## Bottom line

All twelve supplied images were individually inspected. They support a concrete desktop pattern set for dialogs, selection controls, notices, checklists, tabs and integration rows. Exact design tokens and interactive behavior remain unverified, and one success message conflicts with the later blocked state.
