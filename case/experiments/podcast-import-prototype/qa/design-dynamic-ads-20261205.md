# Dynamic ad-break review — final scope, 5 December 2026

**Scoped design approval:** the final manual step is the user's requested grey placeholder, not a rebuilt CSV workflow. A fresh browser review verified that final presentation at desktop and 320px. No visual blocker remains in the inspected dynamic-ad paths.

This is an independent AI design and content review, not a human committee or beehiiv endorsement. Existing workspace, redirect and other flow decisions remain in place. Functional QA and deployed-version verification are separate.

## Source and controlling scope

Read the actual [PRD](../../podcast-import-flow.html), especially step 2, conditional step 2b, Review and the post-import deadline. Individually inspected the [4 December manual ad-break capture](../../../../archive/raw/product/podcast-import-wizard-20261204/lenny-dai-walk/10_ad_breaks_step.jpg). Its 1568 by 702 pixels describe the raster, not CSS dimensions or browser zoom. Repository fetch succeeded and the checkout equalled origin/main when this review began.

The user's final clarification controls step 2b: a blank grey rectangle labelled **Current upload process** and **Unchanged**, with Back, Skip and Continue in the footer. The existing upload process is outside this experiment. There must be no CSV controls, format validator, timeline or recreated upload flow. Continue simulates returning from the existing completed process; it is a prototype boundary, not evidence of a real file upload. That behavior belongs in the developer notes rather than additional customer-facing explanatory copy.

The earlier functional CSV reconstruction and its screenshot review are superseded. Files named manual-upload.png or manual-summary.png captured before this clarification are historical evidence only. They do not describe or validate the final placeholder. Earlier Chrome file-upload limitations no longer block this scope because the final prototype has no upload control.

## Final acceptance contract

1. Dynamic reveals a blue information panel with the exact heading “We'll place your ad breaks for you” and three bullets: “The best spots in every episode”; “Ready within 24 hours of the import”; “Change any break, any time”. The opt-out starts unticked, names the selected episode count and stays adjacent to the panel. No Suggested or detection message appears in the question UI.
2. Only Dynamic plus the checked opt-out enters step 2b. Mixed baked-in and dynamic still qualifies. No ads and baked-in alone omit it. Back preserves answers for the same selected source.
3. Step 2b contains only the neutral grey placeholder beneath Bring over your ad breaks. Back returns to Questions with opt-out retained. Skip goes to Review using automatic placement. Continue represents completed existing manual work and goes to Review using manual mode. Unticking the opt-out removes this step.
4. Review adds the future 24-hour placement statement only for automatic mode, including Skip. Continue from the manual boundary omits it. Planned work uses a neutral semantic icon rather than a completed-success mark. Existing rights confirmation, exclusions, source analytics and conditional video remain intact.
5. Automatic import completion shows a concrete ready-by deadline and a future email statement. The deadline persists through reload. These are proposed processing/messaging promises, not claims that actual audio work or delivery occurred. Manual and non-dynamic paths must not receive the automatic deadline.
6. Browser and handoff titles match the PRD, while the existing workspace H1 stays Import podcast. The presentation remains embedded in the beehiiv-style workspace.

## Actual review coverage

### Dynamic-ad path before the final placeholder-only correction

In an independent Chrome tab at `http://127.0.0.1:4318/`, visually reviewed desktop Questions and automatic Review, then narrow Questions and the post-import automatic deadline at 320×800. These surrounding screens were not changed by the final removal of CSV controls.

- Dynamic was silently preselected, with the exact blue panel and unchecked opt-out. No Suggested or detection message appeared in the question UI.
- Default Continue reached Review with the future 24-hour line and a neutral lightning icon.
- Opt-out entered 2b. Back retained it. No ads removed the panel and opt-out, bypassed 2b and removed the review promise.
- Skip restored automatic placement. The completed local import showed a pending ready-by time and future email statement below the completed-import heading. The deadline was unchanged after reload.
- Browser title matched the PRD while the workspace H1 remained Import podcast.

### Fresh final-placeholder review

After the user clarification and implementation replacement, opened a fresh happy scenario in an independent Chrome tab, found The Weekly Build, confirmed its identity, checked the manual opt-out and entered 2b.

Full-page desktop and 320×800 screenshots were individually inspected through the browser tool. The screen shows a quiet grey rectangle with centered Current upload process and Unchanged. There are no file, format, template or timeline controls. Back, Skip and Continue are visible in a single footer at both widths. The shared heading, progress group and workspace remain coherent. No title, label or button clipping was visible.

At 320px, Continue reached Review without the automatic 24-hour promise. Back returned to the placeholder. Skip then reached Review with that promise restored. Back through the placeholder returned to Questions with the opt-out still checked. Each explicit phase change focused its destination heading in the observed accessibility state. The final narrow page's viewport and document scroll width were both 320px. Temporary viewport overrides were reset afterward.

This reviewer inspected screenshots in the tool and did not save separate final-placeholder image files. No real file, audio, email, host or account action was performed. This receipt does not independently retest every mixed-ad, exclusion, model restoration or timing edge case; those belong to functional QA.

## Final source receipt

- `dist/app.js` SHA-256: `7e8ed402b7ba11ff1c6972648a213803c3f457c015bb341f6ddccdf39fb7874c`
- `dist/model.js` SHA-256: `02f2ca6fc4a45597e0cce6633fd89ba1dcc54e52126380e8d342816caf5fd2db`
- `dist/prototype.css` SHA-256: `892f0a164dd7d2d0b1ca580be41eabf72746081a3d847ed80086ba1c6e60825d`
- `dist/index.html` SHA-256: `c158346c0a86404f562df6a6da94d88e716247d98e7ba743e4aa0ccc47f52ba4`

## Final disposition

Approved for this prototype iteration within the inspected dynamic-ad scope. The final grey placeholder respects the user's explicit boundary, and its Continue and Skip routes produce the correct different summaries. This is not approval of a rebuilt upload process; no such process remains in the reviewed screen. Separate final functional QA and deployment verification remain required.

## Bottom line

The final design keeps automatic ad-break placement as the default and shows the unchanged manual process only as a grey placeholder. Desktop and 320px review confirmed its layout and the distinct Continue, Skip and Back behavior. The previous CSV reconstruction is superseded and outside the final scope.
