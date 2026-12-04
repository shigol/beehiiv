# Podcast import prototype: design review, round 1

Review date: 4 December 2026. Source checkout: `2a6dd01aeb549682c7ee6d702b5332d774590a57`. Perspective: Head of Design, simulated by an independent AI reviewer. This is a design and task walkthrough, not a user study or an endorsement by beehiiv.

## Decision

Build the PRD's new journey inside the current beehiiv application language. Reuse the white modal, pale footer, dark primary action, pink podcast selection, violet checklist marks and restrained application shell. The [PRD storyboard](../../podcast-import-flow.html) controls the proposed behavior. Its green report palette, Geist font declaration and small presentation mockups do not establish current application styling.

Aim for a close, inspectable visual reconstruction. Do not claim pixel-perfect equivalence while application fonts, CSS dimensions and browser zoom remain unverified. The library explicitly requires preserving the deliberate contrast and focus improvements.

Confidence: high for the visible arrangements and source text. Confidence: medium for the proposed implementation proportions. Exact production tokens and typeface remain unknown.

## Evidence actually reviewed

Read the [root instructions](../../../../CLAUDE.md), [library instructions](../../../../sites/beehiiv-component-library/CLAUDE.md), the full PRD text and its relevant markup and CSS, the library token file, UI primitives, podcast simulation, writing guide and evidence manifest. Opened every one of the ten images in `podcast-import-flow-img` individually. Also opened four full-window library references to recover context missing from the crops. No live account, browser capture or third-party design comparison was performed in this round. Mobbin was unnecessary for deciding appearance because the current product captures are the stronger reference.

The original crop dimensions below were read from JPEG metadata. The surface scan is an image-space measurement: the leftmost and rightmost pixels with all RGB channels at least 245 on image row 40. It is not a recovered CSS bounding box. Cropping, resizing and browser zoom are unknown.

| Case capture | Actual image pixels | White surface scan at row 40 | What it establishes |
|---|---:|---:|---|
| [01 host](../../podcast-import-flow-img/01_host.jpg) | 700 × 566 | x 29 to 671, 643 pixels | Modal, host chips, disabled action, focused close appearance |
| [02 episodes](../../podcast-import-flow-img/02_episodes.jpg) | 700 × 353 | x 27 to 671, 645 pixels | Pink selected chip, dark Continue, text Back, pale footer |
| [03b video warning](../../podcast-import-flow-img/03b_format_video_warning.jpg) | 700 × 608 | x 16 to 695, 680 pixels | Amber notice, horizontal choice rows, pink selected checkbox |
| [04 premium](../../podcast-import-flow-img/04_premium.jpg) | 700 × 407 | x 24 to 669, 646 pixels | Simple full-width radio rows and explanatory copy |
| [05 monetization](../../podcast-import-flow-img/05_monetization.jpg) | 700 × 572 | x 17 to 664, 648 pixels | Icon, title, description and trailing checkbox in each row |
| [06 feed block](../../podcast-import-flow-img/06_feed_block.jpg) | 700 × 491 | x 28 to 670, 643 pixels | Three single-choice rows and explicit uncertainty option |
| [07 summary](../../podcast-import-flow-img/07_summary_rss.jpg) | 700 × 781 | x 17 to 664, 648 pixels | Violet ownership notice, summary rows, URL field, long CTA |
| [08 next steps](../../podcast-import-flow-img/08_whats_next.jpg) | 700 × 451 | x 13 to 683, 671 pixels | Numbered next steps, success notice and final CTA |
| [09 show page](../../podcast-import-flow-img/09_show_page_redirect_card.jpg) | 700 × 336 | Not applicable | Show header, disabled New episode, import checklist, copy field |
| [10 publishing lock](../../podcast-import-flow-img/10_distribution_locked.jpg) | 640 × 67 | Not applicable | Exact prerequisite message, not the full page layout |

Additional visually inspected sources: library [03 format](../../../../sites/beehiiv-component-library/dist/references/03_format.jpg), [09 show page](../../../../sites/beehiiv-component-library/dist/references/09_show_page_redirect_card.jpg), [10 locked distribution](../../../../sites/beehiiv-component-library/dist/references/10_distribution_locked.jpg) and [11 unlocked distribution](../../../../sites/beehiiv-component-library/dist/references/11_distribution_after_redirect.jpg). These show the shell and distribution patterns at different apparent scales. The final image reports nine applications but only six rows are visible. It does not establish the appearance of all nine integrations.

Do not use the user's portrait, publication name, real RSS address or internal show identifier in the new prototype. Use the PRD's fictional show and a synthetic destination feed.

## Precise starting specification

The values in this table are implementation targets for the first build. They are reconstructed choices, not measurements of production CSS. Compare the rendered result at a known viewport before changing them.

| Element | Build target | Evidence and confidence |
|---|---|---|
| Application canvas | `--bh-bg`, with white cards and `--bh-border` separators | High for the visual pattern; exact values are library reconstruction |
| Desktop shell | Left navigation about 224 px, utility header about 64 px, main area with 24 to 32 px inset | Medium as a starting layout; full-window references have unknown scale |
| Import dialog | Width `min(640px, calc(100vw - 32px))`; centered; 10 to 12 px radius; constrained to viewport height | High for centered white modal, medium for numbers |
| Overlay | Neutral slate dimming; keep the shell recognizable; no decorative gradient | High for appearance; opacity must be tuned visually |
| Dialog body | 28 to 32 px horizontal inset; 24 to 28 px top inset; content-driven height | Medium; gives the same content relationships as the crops |
| Dialog footer | Separate pale surface; 16 to 20 px vertical inset and 24 to 28 px horizontal inset | High for separation and alignment; medium for values |
| Primary button | Library `button()` dark default; 42 px minimum height; 14 px label; 8 px radius | High for dark appearance; values inherited from library |
| Secondary and Back | White bordered secondary action; borderless text Back at left | High in captures 02 and 03b |
| Close control | Upper right, accessible name, about 36 to 40 px target; visible focus | High for placement; target size is a usability choice |
| Dialog title | System sans-serif, 20 px, 600 weight, about 1.35 line height, centered | Medium for hierarchy; exact font and metrics unverified |
| Intro and helper text | 14 px, 1.5 line height, `--bh-muted`; centered intro, left-aligned field help | High for alignment and muted treatment; medium for scale |
| Body and choice labels | 14 to 16 px; labels around 500 weight, regular descriptions | Medium; avoid the storyboard's thumbnail scale |
| Field and row spacing | 8 px between label and field; 12 px between choice rows; 20 to 24 px between groups | Reconstructed library convention |
| Choice rows | Full width; left icon tile when useful; text in the center; native control at right | High in 03b and 05; short yes/no chips are a proposed compaction |
| Selected podcast option | Pink text or icon, pink checked control, stronger pink selection border | High for hue and meaning; stronger border is the library's deliberate contrast adjustment |
| Progress dots | Pale dots with short dark pill; accessible current-step text | High for pattern; change count to match the new journey |
| Summary and copy field | Pale summary surface; left labels and right values; readable long URLs; violet copy action | High in 07, 09 and 11 |
| Status notices | Violet information, amber constraint, pale green confirmed success | High for patterns; new copy and new states must remain proposed |
| Show header | Cover at left, title and context next, actions at right; New episode visibly disabled until eligible | High in 09 |
| Checklist | White bordered rows; violet completed icons; gray completed text; active task expanded | High in 09 and 10 |

Use the shared [tokens](../../../../sites/beehiiv-component-library/dist/tokens.css). Do not substitute Geist as if it were verified. Instrument Sans observed in a newsletter content inspector is also not application-font evidence. Keep primary actions dark even when the task is successful. Use green as status feedback, not as the entire application accent.

The first three decision screens belong in one modal. The progress screen can use that modal while work runs. The redirect task belongs on the full show page. Avoid showing the new show page as another narrow wizard card.

The three decision screens need three progress positions: find, confirm details, review import. Background import and redirect are task states, not additional forms hidden behind eight inherited dots. This is a proposed progress model for the PRD, not an observed change in beehiiv.

## Component map and state requirements

| PRD location | Reuse | Proposed additions and state contract |
|---|---|---|
| Find show | `dialogs`, `text-fields`, `buttons`, `secondary-buttons`, `loading-states`, `alerts` | Search result rows with cover, title, publisher or host and episode count. Empty query, searching, matches, selected, not found, incompatible URL and feed failures. Selection must survive recovery. |
| Confirm show and monetization | `choice-cards`, `choice-chips`, `radios`, `checkboxes`, `summary-rows` | A compact chosen-show header. Premium yes/no and independent baked-in/dynamic ad choices. None excludes the other choices. Dynamic detection is an editable suggestion. |
| Review the copy | `summary-rows`, `alerts`, `buttons`, `dialogs` | Importable and excluded episode counts, ownership notice, video limitation and unsupported-episode details. The primary label uses the actual importable count. |
| Import in progress | `progress-bars`, `loading-states`, `alerts`, `secondary-buttons` | Count of imported episodes, known denominator, partial failure and retry remaining. Closing the dialog must reveal a persistent in-progress show state. |
| Redirect task | `navigation`, `badges`, `checklists`, `text-fields`, `buttons`, `secondary-buttons`, `tooltips` | Show page, destination RSS copy field, host link, guide and check status. Before checking, checking, not found, check unavailable, overdue and found are distinct. |
| Redirect found | `alerts`, `checklists`, `buttons`, `locked-states`, `tables` or rows | Publishing becomes available. Distribution rows unlock. Further integration setup is outside this experiment; do not imply that a decorative row performs it. |

Reuse `button`, `field`, `alert`, `badge` and `icon` from `ui.js`. Use local prototype handlers for their actions. Do not import gallery `app.js`, and do not preserve the old demo's eight-question logic just because its component styles are useful. The existing `flow.js` is a style and interaction reference, not the PRD's state machine.

The library has no dedicated reusable search-result or integration-row export. Build those as local compositions of existing card, button, image and text patterns; label them proposed. The background poll, partial-import retry and persistent job record are also new behavior.

## Walkthrough and design risks

### 1. Recognizing the correct show

**Risk:** the directory can return similarly named shows. Cover art and a title alone make a wrong import easy. The PRD already includes The Weekly Build and The Weekly Builder, which is a useful test case.

**Required design:** show title, cover, host or publisher and count together. Keep the selected result visible on every later decision screen. Clicking a different result must replace that identity deliberately and clear feed-specific derived facts. Preserve manually entered text if a search fails.

**Check:** with two similar results, a reviewer can identify which show will be imported without navigating back. Keyboard selection and the visible selected state agree.

### 2. Interpreting a feed as complete truth

**Risk:** the PRD treats the RSS count and declared file types as complete knowledge. A screenshot cannot establish that every feed exposes the full back catalogue or that declarations match actual media.

**Required design:** use “312 episodes found” during discovery and retain a clear preflight summary. Do not quietly change 312 to 309 later. If preflight excludes three files, show “309 ready to import” and “3 cannot be imported” before the CTA. The “See which” list needs titles and reasons, not just a count.

**Check:** a mixed-format fixture has a stable total, an importable count and an excluded count at review, progress, retry and completion. This recommendation is a product-risk hypothesis, not a verified limitation of a specific real feed.

### 3. Defaults can change the meaning of the move

**Risk:** preselecting No for premium content makes an assumption look confirmed. Detecting differing audio does not establish dynamic ads with certainty. The mock uses three mutually exclusive ad segments, but baked-in and dynamic ads can both be selected in the existing pattern.

**Required design:** retain the PRD's explicit No default if required, but make it prominent and editable. Treat dynamic detection as a suggestion with plain wording, such as “We may have detected dynamic ads. Check this choice.” Use independent controls for baked-in and dynamic, with None exclusive. Avoid a segmented control that can express only one ad type unless the PRD owner deliberately narrows the behavior.

**Check:** baked-in plus dynamic is representable; selecting None clears both; going Back preserves the choices. The suggestion never silently overwrites a manual answer.

### 4. Understanding what Import commits to

**Risk:** “Import my 312 episodes” can imply a complete migration when statistics, video and redirect remain separate. A warning hidden only in the old format screen is insufficient.

**Required design:** directly above the CTA, explain that a copy is created and the original stays live. Show video and excluded-file limitations conditionally. Place the ownership statement near the commitment. Keep paid-feature setup distinct from copying the show.

**Check:** in five seconds on the review screen, a reviewer can answer what moves, what stays, whether listeners are switched and how many episodes will be copied.

### 5. Closing the progress window

**Risk:** the promise that work continues and an email will arrive is false if closing the modal destroys the only job state. A spinner cannot represent exact transfer progress.

**Required design:** retain a job record beyond the modal, with a visible in-progress show row and a way to reopen it. Show counts from that job state. Partial failure says what completed and offers retry of the remainder. Never reset the completed count to zero or duplicate already imported episodes.

**Check:** close and reopen at 214 episodes, retry a failure, and verify the count remains 214 until new work completes. For a local prototype, the simulation boundary belongs in surrounding demo documentation. Do not claim actual email delivery.

### 6. Finding the redirect task

**Risk:** the expanded redirect section can become several competing CTAs: Copy RSS, Copy, Open redirect, Open host, guide and Check now. The PRD's storyboard currently repeats some actions.

**Required design:** use one canonical copy field with Copy. Follow with one host-settings action and a secondary guide link. Keep Check now attached to the current check status. The next task should remain visible without repeating all introductory copy.

**Check:** the reviewer can identify the next action from each state. Keyboard order follows reading order. Copy feedback confirms exactly what was copied. Host links do not claim to perform the redirect.

### 7. Waiting is different from a failed check

**Risk:** “Not there yet. That's normal” can conceal a network failure. The assumed one-hour timing could become an unsupported promise. Repeated manual checks can look like a new import action.

**Required design:** distinguish a successful check with no redirect from a check that could not complete. Show when the last successful check ran. Keep waiting neutral, with a refresh action. Do not turn the PRD's explicitly unverified “usually within an hour” into a guaranteed duration. The 24-hour state needs the same usable steps, plus support, without resetting the user's progress.

**Check:** no redirect, host timeout, redirect found and overdue fixtures produce different messages. A manual check cannot create a second polling loop or multiple concurrent spinners.

### 8. Redirect found does not establish universal listener migration

**Risk:** “Your listeners now hear the show from beehiiv” overstates what one HTTP redirect check proves. The PRD simultaneously says “0 of 9 connected” and that the show already plays in those apps, which can sound contradictory.

**Required design:** use the precise outcome “Redirect found. New requests to your old feed now point to beehiiv.” Explain that podcast applications may update at different times. Clarify that connecting an app manages its listing and is separate from the RSS redirect. Keep New episode availability tied to the specified prerequisite, not to nine connection badges.

**Check:** redirect completion can unlock publishing while connection count remains zero, with no apparent error. Show retention advice for the old host as guidance tied to that host, not as an automatic cancellation date.

### 9. Plans and unsupported hosts

**Risk:** an unknown redirect capability has an “Import anyway” escape, but the user can then reach a permanently locked state without understanding the tradeoff. Deferred premium and dynamic-ad restrictions may also surprise the user after the copy is complete.

**Required design:** before “Import anyway,” explain that it copies the show but does not establish a path to switching listeners or unlocking publishing. Keep the host-support note accessible later. Show concise future-feature requirements without forcing an unrelated paid upgrade during the permitted copy. Any prices and numerical plan limits must come from the current approved PRD or verified plan evidence, not from the visual library.

**Check:** after using the escape, the show page preserves the unknown-host explanation and support route. It does not falsely show a known host's redirect guide.

## Layout and accessibility acceptance checks for later rounds

1. At a known desktop viewport, modal title, body, footer and controls match the source hierarchy. Compare against the original crops, not the smaller 300 px storyboard thumbnails.
2. The actual modal has a named heading, focus containment, Escape handling and focus restoration. Before import, closing abandons the modal without a live account effect. During import, closing continues the visible job. The distinction must be explicit in behavior.
3. Long show titles, host names and URLs wrap without pushing the CTA offscreen. Keep a scrollable body and reachable footer when vertical space is short.
4. At a narrow viewport, use the full available width with safe margins. Stack footer actions when needed, keep the current decision readable and avoid horizontal scrolling. These responsive choices are proposed, because mobile product evidence was not captured.
5. Use native labels and controls. Place feedback next to the relevant field. Preserve input on retry. Announce new errors and meaningful progress without reading every simulated percentage update.
6. Retain the library's contrast adjustments and focus rings. Do not use pale screenshot text as a reason to undo them. Keep selected state distinguishable from focus.
7. Dismissal, retry and background-state behavior must be checked in the browser, not inferred from rendered markup.
8. In round 2, compare the main happy path and one partial-failure path. In round 3, inspect remaining keyboard, long-content, narrow-layout and state-consistency defects. Record actual evidence for each review instead of announcing committee approval in advance.

## Bottom line

The current captures support a specific beehiiv visual language, but not exact production CSS or fonts. The new prototype should reuse that language while implementing the PRD's shorter decisions and persistent import and redirect states. The highest-impact design risks are selecting the wrong show, overstating inferred feed facts, losing a background job, and describing a detected redirect as completed migration for every listener.
