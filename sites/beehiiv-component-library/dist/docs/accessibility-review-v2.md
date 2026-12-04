# Accessibility review, second iteration

Review date: 4 December 2026. **Update: scoped implementation repairs are recorded at the end; the initial findings and arithmetic remain as the before-change receipt.** Reviewer: independent AI accessibility and design reviewer. This is a source-code and color-arithmetic review, not an accessibility certification. No browser, keyboard, screen reader or zoom session was performed by this reviewer.

## Scope and evidence

Reviewed the canonical Site checkout's tokens, styles and markup in `dist`. Each finding below distinguishes arithmetic, direct code inspection and behavior still needing browser validation. Existing values are reconstruction values, not verified beehiiv production tokens. Suggested accessible alternatives must remain labeled as proposals rather than silently replacing the evidence record.

The checked source versions are identified by SHA-256. Later edits may resolve these findings and should receive a new verification receipt.

| File | SHA-256 at review |
|---|---|
| dist/tokens.css | `14532276de2dbed63cb157970989373735b338b84c93c2ed3f3c436916313fc8` |
| dist/tokens.json | `930990c6019b46a4243153162eb8a76c15de2192f62b370b54a131de99b68e45` |
| dist/styles.css | `e27295eddc9b824301dee2a67309a6036a27c797923ff7397f3595b869a4eb2f` |
| dist/ui.js | `13de2c1de16e868c0f791159c76d00aed5aba137cad67a8896b9b8a5d40c717a` |
| dist/app.js | `22ec76674f48a5e5a9cfc9a290c82b58296dd7b7f447128fbe9848f6c62efe18` |
| dist/flow.js | `e8a5d85c978065c7685dae6070c1f2801c4464ac8d9f99ce51c9b12758df39ff` |
| dist/index.html | `b80654be1e3242ca650e6275f7fe104c23d70a090654bf6cb75d8e0f75104fda` |

## Priority fixes

### High: small secondary text and placeholders have insufficient contrast

**Arithmetic: fail for the reviewed pairs.** `--bh-subtle` is `#8b919c`. It has 3.168:1 contrast on white and 3.008:1 on the page surface `#f8f9fb`. It is used for normal-size text including `.nav-label`, `.breadcrumb`, `.page-footer` and `.catalog-item .category-tag`. The placeholder color `#949aa5` has 2.828:1 on white. These do not meet the 4.5:1 normal-text threshold. Placeholder text is included in that requirement. [W3C contrast explanation](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

Use the existing `--bh-muted` for essential secondary text and placeholders. It calculates to 5.591:1 on white and 5.307:1 on the page surface. If a distinct secondary-text token is needed, proposed `#68707d` gives 4.997:1 and 4.744:1 on those surfaces. Preserve the original reconstruction values in the source evidence record.

### High: the search field suppresses its visible keyboard focus

**Code finding: fail for an explicit field-focus treatment.** `.dialog-search-top input` removes its border and outline. `.dialog-search-top input:focus-visible` also sets `outline:none`. No replacement focus treatment exists on its containing row. The normal 3 px violet focus ring is therefore absent from this essential interactive field.

Add a visible ring to the input or a stable `.dialog-search-top:focus-within` treatment. The current ring color `#8051da` already has 5.113:1 against white. Verify that the caret and ring remain visible after opening search with the keyboard and after tabbing back from its Close button. Keep the programmatic focus on the search input.

### High: tooltips cannot be hovered and have no dismissal mechanism

**Code finding: fail for hoverability; dismissal is unimplemented.** `.tooltip-wrap .tooltip` uses `pointer-events:none`, appears 8 px above its trigger and is only displayed while the trigger wrapper is hovered or contains focus. Moving a pointer into the tooltip does not preserve hover over the wrapper, and the gap introduces another loss point. The Escape handler closes menus and navigation but does not dismiss tooltips.

Make the tooltip pointer-hoverable, bridge the gap with a hit area or delayed close, and keep it visible while either trigger or tooltip is hovered. Add Escape dismissal that persists until the trigger is exited and entered again. Its white-on-dark text already passes contrast. W3C requires hover-triggered additional content to be hoverable and persistent; dismissal is required when the content obscures or replaces other content. Confirm obstruction in the browser instead of assuming that every tooltip position violates that clause. [W3C hover and focus content explanation](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html).

### High: closing a menu or mobile sidebar can leave focus in hidden content

**Code finding: a focus-recovery path is missing.** `closeMenus()` sets menu containers to `hidden` and clears `aria-expanded` without restoring focus. The Escape handler calls it regardless of whether focus is inside a menu. The same handler hides the mobile sidebar without moving focus from a sidebar link back to its menu trigger. Hidden content cannot remain a useful keyboard position.

Track the controlling trigger for each popup. On Escape, return focus to that trigger before or as the popup closes. When an action opens a dialog, keep focus in the dialog instead. On modal close, if its original invoker is now hidden, restore focus to a visible parent trigger. Validate these paths with the keyboard, particularly opening a dialog from a menu and returning from it.

The action list can remain a disclosure containing ordinary buttons. That does not require inventing an ARIA menu. Give every trigger its initial `aria-expanded` and a unique `aria-controls` association. If the component is deliberately changed to a true ARIA menu, implement its complete keyboard pattern rather than adding menu roles alone.

## Contrast arithmetic

The script [contrast-check.mjs](contrast-check.mjs) reads the current CSS token values. Literal colors such as placeholders and disabled labels are the reviewed CSS values listed in the script. Update those literals when their declarations change. It does not read computed browser styles or model alpha compositing.

For each sRGB channel normalized to zero through one, linearize with `c / 12.92` when `c <= 0.04045`, otherwise `((c + 0.055) / 1.055) ** 2.4`. Relative luminance is `0.2126 R + 0.7152 G + 0.0722 B`. The contrast ratio is `(lighter + 0.05) / (darker + 0.05)`. The script checks black against white equals 21, equal colors equal 1, and foreground/background reversal does not change the result.

Ratios below display three decimal places. Pass and fail decisions use the unrounded number. The normal-text target is 4.5:1. Meaningful non-text indicators use 3:1. Truly inactive controls are excluded from those contrast requirements. A low-contrast decorative separator or optional button border is not automatically a failure. [W3C contrast explanation](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [W3C non-text contrast explanation](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

| Pair | Foreground | Background | Ratio | Target | Result | Scope |
|---|---|---|---:|---:|---|---|
| Primary text | #141925 | #ffffff | 17.566 | 4.5 | PASS | CURRENT |
| Primary button text | #ffffff | #141925 | 17.566 | 4.5 | PASS | CURRENT |
| Muted text on white | #626875 | #ffffff | 5.591 | 4.5 | PASS | CURRENT |
| Muted text on page | #626875 | #f8f9fb | 5.307 | 4.5 | PASS | CURRENT |
| Subtle text on white | #8b919c | #ffffff | 3.168 | 4.5 | FAIL | CURRENT |
| Subtle text on page | #8b919c | #f8f9fb | 3.008 | 4.5 | FAIL | CURRENT |
| Placeholder text | #949aa5 | #ffffff | 2.828 | 4.5 | FAIL | CURRENT |
| Pink text on white | #bc3978 | #ffffff | 5.257 | 4.5 | PASS | CURRENT |
| Pink selected text | #bc3978 | #fff5fa | 4.930 | 4.5 | PASS | CURRENT |
| Violet text on white | #7040c8 | #ffffff | 6.449 | 4.5 | PASS | CURRENT |
| Violet badge text | #7040c8 | #f4f0fc | 5.748 | 4.5 | PASS | CURRENT |
| Info token on info surface | #5148b5 | #f0f0ff | 6.322 | 4.5 | PASS | CURRENT |
| Actual info text | #423d94 | #f0f0ff | 8.000 | 4.5 | PASS | CURRENT |
| Success text | #247756 | #e9f7ef | 4.941 | 4.5 | PASS | CURRENT |
| Warning token on warning surface | #94620b | #fffae8 | 5.009 | 4.5 | PASS | CURRENT |
| Actual warning text | #7d590b | #fffae8 | 6.078 | 4.5 | PASS | CURRENT |
| Error text | #b33640 | #fff1f2 | 5.433 | 4.5 | PASS | CURRENT |
| Ordinary badge text | #535a66 | #f1f2f5 | 6.207 | 4.5 | PASS | CURRENT |
| Tooltip white text | #ffffff | #141925 | 17.566 | 4.5 | PASS | CURRENT |
| Default focus ring on white | #8051da | #ffffff | 5.113 | 3 | PASS | CURRENT |
| Default focus ring on page | #8051da | #f8f9fb | 4.854 | 3 | PASS | CURRENT |
| Podcast focus ring on white | #bc3978 | #ffffff | 5.257 | 3 | PASS | CURRENT |
| Progress fill against track | #7040c8 | #eee8fb | 5.396 | 3 | PASS | CURRENT |
| Control boundary on white | #e3e5e9 | #ffffff | 1.261 | 3 | FAIL | CONDITIONAL |
| Control boundary on page | #e3e5e9 | #f8f9fb | 1.197 | 3 | FAIL | CONDITIONAL |
| Selected pink border on white | #e57cae | #ffffff | 2.683 | 3 | FAIL | CONDITIONAL |
| Selected pink border on pink surface | #e57cae | #fff5fa | 2.516 | 3 | FAIL | CONDITIONAL |
| Disabled button text | #7b808a | #e1e3e7 | 3.085 | None | EXEMPT | EXEMPT |
| Disabled input text | #8b919c | #f2f3f5 | 2.854 | None | EXEMPT | EXEMPT |
| Proposed secondary text on white | #68707d | #ffffff | 4.997 | 4.5 | PASS | PROPOSED |
| Proposed secondary text on page | #68707d | #f8f9fb | 4.744 | 4.5 | PASS | PROPOSED |
| Proposed input border on white | #7b8390 | #ffffff | 3.824 | 3 | PASS | PROPOSED |
| Proposed input border on page | #7b8390 | #f8f9fb | 3.630 | 3 | PASS | PROPOSED |
| Proposed selected border on white | #bc3978 | #ffffff | 5.257 | 3 | PASS | PROPOSED |

### How to interpret the conditional border failures

`--bh-border` is only 1.261:1 against white. Where it is the sole visual boundary of an empty white input on a white surface, it does not provide the 3:1 boundary cue. An external label alone does not delineate the entry area. Verify the actual surrounding surfaces and native rendering before assigning a page-level outcome. Use a separate proposed input-border token, such as `#7b8390`, while retaining pale borders for decorative card separation.

The selected pink border is 2.683:1 on white and 2.516:1 against the pink selected surface. The source layout also includes a checked checkbox, so the border is not necessarily the sole indicator of selection. The hidden-input chip variation deserves special attention because its native radio indicator is not visible. Preserve a sufficiently contrasting selected indicator such as a checkmark, a stronger underline or proposed `--bh-pink` border. Do not count a differing background color as the only selection cue.

Disabled button text measures 3.085:1, and disabled input text measures 2.854:1. They are recorded as exempt, not as contrast failures, because the code uses native `disabled` attributes. Explain prerequisites in adjacent enabled text; do not try to make an unavailable control act like a link.

## Typography and target sizes

**Code evidence: usability concern, not an automatic font-size failure.** Actual component control labels are generally 14 px and helper text is 12 px. Navigation section labels are 11 px. Category labels and several static catalog-preview details use 10 px. Small text still needs the normal-text contrast target. The style guide's phrase “accessible implementation scale” is stronger than this limited review establishes.

Use at least 12 px for meaningful gallery metadata and preferably 14 px for explanatory documentation and field help. Those sizes are a proposed readability convention, not a claim that WCAG mandates a universal minimum font size. Keep thumbnails compact only when they are clearly illustrations with a full-size detail view. Verify browser zoom at 200 percent, text-spacing overrides and narrow-screen reflow before claiming readability.

Most principal buttons have a 42 px minimum height; icon buttons are 38 by 38 px; compact buttons are at least 34 px high. Their CSS dimensions are useful evidence but not a complete target-size audit. Label hit areas, spacing, wrapping and actual rendered width remain to be checked. Do not judge the 16 or 17 px checkbox square in isolation from its clickable label.

## Keyboard and semantic findings

| Area | Code result | Remaining verification or repair |
|---|---|---|
| Named modal dialogs | Promising implementation | Native `dialog.showModal()`, accessible titles and Close buttons are present. Browser-test focus containment, Escape, initial focus and restoration. |
| Search dialog | Focus target present, visible focus missing | Focus is explicitly sent to the field. Add its visible focus treatment. |
| Action disclosure | Ordinary buttons are keyboard reachable | Restore focus on dismissal and define trigger-to-panel relationships. Do not claim ARIA-menu behavior. |
| Tabs | Implemented in source | ArrowLeft, ArrowRight, Home and End move focus and selection; panels reference the active tab. Validate spoken roles and panel navigation. |
| Hash navigation | Implemented in source | Main receives programmatic focus after routing. The removed main outline is not equivalent to suppressing focus on an interactive control; inspect whether the new heading gives enough orientation. |
| Flow choices | Implemented in source | Native inputs, labels, fieldsets and legends are present. Chip inputs are visually hidden but get a parent `:focus-within` ring. Verify radio arrow navigation survives rerendering. |
| Flow stage changes | Implemented in source | New headings receive focus. Their outline is suppressed. Validate orientation and scrolling rather than adding a focusable heading to every Tab sequence. |
| Disabled actions | Native semantics present | Buttons and disabled input states use `disabled`. Confirm prerequisite explanations appear near unavailable actions. |
| Validation | Partially implemented | RSS errors have `aria-invalid`, associated help and an alert. Draft-title errors associate text and return field focus. Confirm announcements and recovery in a screen reader. |
| Status messages | Implemented in source | Toast uses a polite status region, and simulated loading has status text. Check timing and that messages remain long enough to read. |
| Reduced motion | CSS rule present | Verify animations and transitions actually stop under the preference. |
| Mobile navigation | Hidden-state improvement present | CSS uses `visibility:hidden` for the closed sidebar. Escape focus restoration remains missing. |

The browser supplies much of the native dialog behavior. No custom focus trap is required merely because one is absent from JavaScript. Test actual results before claiming a defect or a pass. The reference modal pattern expects focus inside the dialog, a contained tab sequence, Escape closure and a logical return target. [W3C dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

## Practical next validation

1. Apply text-color, field-focus, tooltip and popup-focus fixes while preserving the source colors separately.
2. Repeat the contrast script and check any new literal or computed colors.
3. Keyboard-test search, every modal close path, menu Escape, mobile-sidebar Escape and the flow's radio choices.
4. Check one screen reader with search results, validation, tab changes and dialog return focus.
5. Verify 200 percent zoom, narrow-screen reflow, text spacing and reduced motion in the browser.
6. Record actual outcomes and remaining gaps. Do not change this report to “passes accessibility” after a color-only rerun.

The checked text pairs expose two color rules needing repair: subtle text and placeholders. Most principal and semantic text colors pass their reviewed pairs. The main behavior risks are invisible search focus, non-hoverable tooltips and closing popups without restoring a useful focus position.

## Implemented repair receipt, 4 December 2026

The scoped CSS and token changes below were implemented after the initial audit. Original reconstruction colors remain recorded above and in `tokens.css` comments. These are deliberate library accessibility adjustments, not newly observed beehiiv production values.

- Secondary text now uses `#68707d`, with 4.997:1 on white and 4.744:1 on the page background. Placeholder text uses the same color with explicit full opacity.
- Enabled text inputs, selects and text areas have a separate `#7b8390` border. It gives 3.824:1 on white and 3.630:1 on the page background. Decorative card borders remain pale.
- Selected pink controls now use the stronger `#bc3978` border. The prior pale pink token remains available as reference styling.
- Search receives an inset violet focus ring on its container while the field or its Close control has focus.
- Tooltips are pointer-hoverable. A transparent hit area bridges the 8 px gap. The `.tooltip-dismissed` class hides a tooltip after Escape; JavaScript must manage that class and its reset. The tooltip also wraps instead of forcing a long single line.
- The static action-list specimen has a unique panel id and trigger `aria-controls`. Icon-only menu triggers now expose the initial collapsed state.

Validation: `node --check dist/ui.js` passed. `node qa/contrast-check.mjs` passed its arithmetic checks and all 27 CURRENT required pairs. Two disabled pairs remain explicitly exempt. Five proposed-color reference pairs also pass. This result verifies selected color pairs, not complete rendered accessibility.

Pending with the parent agent: tooltip Escape and reset events, menu and mobile-sidebar focus recovery, dynamic-menu relationships, and regeneration of the downloadable token JSON. No `app.js`, `tokens.json` or other runtime file outside the assigned scope was edited by this reviewer. Browser and assistive-technology checks remain necessary.

### Contrast after the scoped repairs

| Pair | Foreground | Background | Ratio | Target | Result | Scope |
|---|---|---|---:|---:|---|---|
| Primary text | #141925 | #ffffff | 17.566 | 4.5 | PASS | CURRENT |
| Primary button text | #ffffff | #141925 | 17.566 | 4.5 | PASS | CURRENT |
| Muted text on white | #626875 | #ffffff | 5.591 | 4.5 | PASS | CURRENT |
| Muted text on page | #626875 | #f8f9fb | 5.307 | 4.5 | PASS | CURRENT |
| Subtle text on white | #68707d | #ffffff | 4.997 | 4.5 | PASS | CURRENT |
| Subtle text on page | #68707d | #f8f9fb | 4.744 | 4.5 | PASS | CURRENT |
| Placeholder text | #68707d | #ffffff | 4.997 | 4.5 | PASS | CURRENT |
| Pink text on white | #bc3978 | #ffffff | 5.257 | 4.5 | PASS | CURRENT |
| Pink selected text | #bc3978 | #fff5fa | 4.930 | 4.5 | PASS | CURRENT |
| Violet text on white | #7040c8 | #ffffff | 6.449 | 4.5 | PASS | CURRENT |
| Violet badge text | #7040c8 | #f4f0fc | 5.748 | 4.5 | PASS | CURRENT |
| Info token on info surface | #5148b5 | #f0f0ff | 6.322 | 4.5 | PASS | CURRENT |
| Actual info text | #423d94 | #f0f0ff | 8.000 | 4.5 | PASS | CURRENT |
| Success text | #247756 | #e9f7ef | 4.941 | 4.5 | PASS | CURRENT |
| Warning token on warning surface | #94620b | #fffae8 | 5.009 | 4.5 | PASS | CURRENT |
| Actual warning text | #7d590b | #fffae8 | 6.078 | 4.5 | PASS | CURRENT |
| Error text | #b33640 | #fff1f2 | 5.433 | 4.5 | PASS | CURRENT |
| Ordinary badge text | #535a66 | #f1f2f5 | 6.207 | 4.5 | PASS | CURRENT |
| Tooltip white text | #ffffff | #141925 | 17.566 | 4.5 | PASS | CURRENT |
| Default focus ring on white | #8051da | #ffffff | 5.113 | 3 | PASS | CURRENT |
| Default focus ring on page | #8051da | #f8f9fb | 4.854 | 3 | PASS | CURRENT |
| Podcast focus ring on white | #bc3978 | #ffffff | 5.257 | 3 | PASS | CURRENT |
| Progress fill against track | #7040c8 | #eee8fb | 5.396 | 3 | PASS | CURRENT |
| Input boundary on white | #7b8390 | #ffffff | 3.824 | 3 | PASS | CURRENT |
| Input boundary on page | #7b8390 | #f8f9fb | 3.630 | 3 | PASS | CURRENT |
| Selected pink border on white | #bc3978 | #ffffff | 5.257 | 3 | PASS | CURRENT |
| Selected pink border on pink surface | #bc3978 | #fff5fa | 4.930 | 3 | PASS | CURRENT |
| Disabled button text | #7b808a | #e1e3e7 | 3.085 | None | EXEMPT | EXEMPT |
| Disabled input text | #8b919c | #f2f3f5 | 2.854 | None | EXEMPT | EXEMPT |
| Proposed secondary text on white | #68707d | #ffffff | 4.997 | 4.5 | PASS | PROPOSED |
| Proposed secondary text on page | #68707d | #f8f9fb | 4.744 | 4.5 | PASS | PROPOSED |
| Proposed input border on white | #7b8390 | #ffffff | 3.824 | 3 | PASS | PROPOSED |
| Proposed input border on page | #7b8390 | #f8f9fb | 3.630 | 3 | PASS | PROPOSED |
| Proposed selected border on white | #bc3978 | #ffffff | 5.257 | 3 | PASS | PROPOSED |

### Repaired file fingerprints

| File | SHA-256 after scoped repair |
|---|---|
| dist/tokens.css | `a5ccc2c2fa23ee4233109674d50777a25a21ad102f8528d8b06a9f899c3f035b` |
| dist/styles.css | `a371018917ff3fea6ddb01dc0f3fd8c92a8ef17d8446859241c7aece54d8b0e0` |
| dist/ui.js | `734d8dc72b79cea6d591de420cfd6a4f367d3eba7cbc51193d2e662de889e682` |
| qa/contrast-check.mjs | `56c32d88a6d8a11f672cb9137581232ebb450d8fc9e66f101e235250898e707b` |

## Newsletter and browser repair receipt

The newsletter CSS now reuses shared text, field-border, selected-state and focus tokens. Six targeted newsletter contrast pairs were added. All 33 current required pairs pass; two disabled pairs remain exempt. This is a selected-pair calculation, not a whole-site accessibility certification.

Browser checks on 4 December 2026 verified menu and menu-dialog Escape focus return, mobile navigation focus return, tooltip Escape dismissal, search isolation while another modal is open, focus after clearing filters, newsletter preview focus return, and document reflow at 390 pixels. The URL field and review disclosures use inset focus indicators to avoid clipping. No assistive-technology or broad cross-browser audit was performed.
