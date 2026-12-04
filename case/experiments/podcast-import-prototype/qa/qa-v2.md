# Prototype v2 QA

Date: 4 December 2026.

**Status: approved for the bounded local prototype scope after the final design checkpoint and deletion/motion retests.** The v1 approval is historical and does not authorize this revision. The independent UI tester did not implement the app or styles. The same agent authored the model, so its model tests remain an adversarial pass rather than an independent code review. These are AI review roles. Approval is not a claim of exact beehiiv reproduction, production readiness, or complete accessibility certification.

## New model checks

The suite now has **33 passing tests**. Five added regressions check the threshold of three trimmed Unicode code points, partial title filtering, stale debounced requests and responses, clearing/shortening during pending search or resolution, and repeated redirect checks that reject stale successful responses. Two further tests cover deletion of completed/interrupted copies, preservation of the account plan, rejection of old callbacks, a fresh import batch, and no deletion before import begins. Unicode counting is by code point, not grapheme cluster. No runtime files were edited by QA for this revision.

## Concrete defects reported and retested

| Defect | Observed evidence | Repair retest |
|---|---|---|
| Singular search announcement used “1 matching shows” | Searching builder returned one result with the plural announcement | Latest build says “1 matching show found” |
| Initial inline wizard was invisible | Main contained the wizard DOM, but its computed display was none and rectangle was zero | The inherited closed-dialog selector was repaired; search, fields and actions are visible within the workspace |
| Old focus restoration excluded shell controls while the workflow was open | Discovery recovery through Scenarios lost focus to the page; source still filtered restoration to wizard descendants | Shell control restoration was repaired. Scenarios retains focus after recovery; an open mobile menu and its focused publication button survive pending search completion |

The parent also repaired mobile menu persistence, menu Escape, list/resume navigation, the tablet sidebar offset and async phase focus. QA rechecked those behaviors below. The zero-supported branch was deliberately revised during testing; the final behavior is a focused No supported episodes state with a single warning and enabled Use a different RSS, rather than a disabled Import 0 button.

## Scenario coverage

All 25 named scenarios were entered through browser UI on localhost. The six core variants were completed before the inline-workspace conversion; their underlying state model did not change during that conversion. Subsequent scenarios, zero-state revisions, search, navigation and responsive checks used the inline workspace. This distinction must not be described as 25 full final-build visual walkthroughs.

| Scenario | Observed result and recovery |
|---|---|
| happy | Automatic search; 312 copied after closing progress; notification preview; publishing locked |
| audio | Required ad answer; None allowed continuation; 48 copied; publishing locked |
| undetected | Missing ad answer blocked continuation; None recovered; 312 copied |
| premium | Advertising remained required; recovered and copied 312 |
| baked | Preset baked-in answer continued; 312 copied |
| feed-block | 312 copied; website Podcast Feed block update message appeared |
| duplicate | Open your show opened an existing record and left publishing locked |
| capacity | Cancel returned focus to View upgrade; simulated upgrade reached questions without importing |
| unknown-host | Acknowledgement reached questions without importing |
| youtube | Specific YouTube error; simulated recovery returned search results automatically |
| no-results | No-result error; simulated recovery returned search results automatically |
| missing | Missing address error; simulated source recovery reached questions |
| unavailable | Host unavailable error with retry; simulated source recovery reached questions |
| blocked | Host access error with note/retry actions; simulated source recovery reached questions |
| private | Private feed error with alternate-feed action; simulated source recovery reached questions |
| locked | Migration lock error and retry/help; simulated source recovery reached questions |
| empty | Empty-feed error; simulated source recovery restored episodes and reached questions |
| unsupported | 309 copied, three excluded separately |
| all-unsupported | Initial zero-import protection/recovery tested. Revised final branch offers Use a different RSS; it clears the field, returns to Find and focuses the input |
| interrupted | Stopped at 214; Retry 98 remaining episodes completed 312 |
| redirect-waiting | Repeat check produced “Checked just now. No redirect found yet.”; stayed locked; exact demo target recovered |
| redirect-overdue | Repeat check explicitly reported still missing; stayed locked; exact demo target recovered |
| redirect-error | Repeat check explicitly reported failure; simulated blocker recovery then exact target unlocked |
| wrong-target | Repeat check explicitly reported another feed; stayed locked; exact demo target unlocked |
| complete | Connected fixture unlocked publishing and platform actions |

Each redirect action visibly entered Checking with a disabled control and spinner, then returned a result toast and last-checked timestamp. This confirms response feedback for repeated checks rather than treating an unchanged waiting state as sufficient.

## Inline workspace and responsive checks

- Typing wee produced results without submit. Two characters did not search. Builder filtered to the alternate show; shortening the query cleared results. Search input focus and value survived its asynchronous updates.
- The workspace displays menus, header, breadcrumb and footer with the flow embedded in main content. No primary wizard dialog traps focus.
- At 390 px, mobile navigation opens with the publication button focused. Escape closes it and focuses the menu trigger. Opening it during search preserved its expanded state and focus after results arrived.
- Shows returns to the list; Resume import restores the in-progress review. The source and answers were retained.
- At 320 px, the long unsupported review had no horizontal document overflow (document width 320, wizard scroll width 282). Keyboard Tab reached Back and native scrolling settled with it visible between y=524 and y=566 in the 700 px viewport. The later simplified zero-supported screen was separately rechecked.
- At 1024 px, sidebar right edge and content left edge both measured 232 px; document width remained 1024.
- Connected states were visually inspected at 390 and 320 px. Six platform images loaded with positive natural widths, and the long connection actions stacked at 320 px. No horizontal document overflow was measured.
- The captured Chrome warning/error log was empty. The temporary viewport override was reset.

The browser automation's viewport-only screenshots sometimes returned a scaled image that did not match CSS dimensions. Full-page screenshots and DOM measurements were used for the responsive visual checks instead. Full-page captures can include fixed-header stitching artifacts; those were not treated as product defects.

## Final additions retested after the design checkpoint

- Completed-show deletion: Keep podcast received default focus. Cancel preserved the connected show. Delete and start over cleared the show and notification count, returned to Find, and focused its empty input. A new import of The Weekly Builder completed with 48 episodes.
- Interrupted-import discard: at 214 of 312 copied, Back to podcasts exposed Discard import. Keep importing was focused by default; cancel retained the 214 completed episodes. Discard and start over cleared the import and returned to the empty focused search. The final confirmation avoids a volatile copied count while background ticks continue.
- The model tests additionally verify that deletion preserves Lite and prevents old import/search/redirect callbacks from modifying the new session. Browser deletion was tested on the Free fixture; the plan-preservation claim is model evidence.
- During active development, one loaded page combined a newly added delete UI with an older model module: it displayed a removal toast without removing the show. A reload of the latest build followed by the same operation succeeded, and a subsequent fresh import completed. This is evidence that final files must be deployed coherently; the old loaded tab was not accepted as a passing result.
- With reduced-motion emulation enabled, keyboard Continue kept meaningful heading focus, computed opacity 1 and transform none. The 48-episode import completed normally. Reduced-motion emulation was then cleared. The pass did not instrument every animation frame.
- With pointer input, progress was observed at 52 of 312 with the final `scaleX(0.16)` style and an intermediate animated width. Progress remained semantic and import actions remained available. The final inline 48-episode path and interrupted 214/discard path both completed their expected transitions after motion was added.

The design gate was reported approved before these final deletion/motion tests. See `design-round6.md` for its own evidence and limits.

## Tested final source snapshot

- `dist/app.js`: `cbd5c7abced547b6a257d0603b2e1b4e2fc8c02358ebf980ff673d684d1b570d`
- `dist/model.js`: `1e785814dca49820eeac2621e493b7fc5f5a76f2c2cea9ddfc356ffe8dd8560e`
- `dist/prototype.css`: `a10f33318674a4a4e1de22d7689d8ac28ad9ab97cc29aad39391093e0a33904c`
- `dist/index.html`: `193562c2321f78abd56a5deac0f7931382f723aed92bfaa354123cd0a86130a5`

## Delivery gate and limits

No unresolved blocking defect remains in the checked paths of this final local snapshot. This pass exercised a local prototype, not a hosted release. Deployment needs its own smoke test. If release version suffixes are added to keep assets coherent, verify their URLs resolve and reload the hosted build before delivery.

Clipboard failure was not forced through permission changes. Provider integration, real RSS detection, payments, actual publishing, email, and real 24-hour waiting remain outside this browser-only simulation. No screen-reader certification or broad cross-browser certification is implied.
