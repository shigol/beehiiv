# Podcast import: UX review round 4

4 December 2026. Independent AI design and content review. This pass responds to the user's requests for less text, correct icon semantics, and closer attention to the PRD wireframes. This is a proposal and discrepancy audit, not rendered approval of the next implementation.

## Source and method

Freshly read the actual six wireframes and their adjacent requirements in `../podcast-import-flow.html`, lines 423–655, including SVG meanings, control ordering, conditional variants and the six-screen transition. Compared them with current `dist/app.js` and relevant `dist/model.js` strings. Previously inspected all twelve prototype screenshots in design rounds 2–3 and original beehiiv captures in round 1. No new rendering of the PRD was performed in this pass: the structural findings below come from its original HTML, not a claimed new visual inspection. The original current-application captures control visual style; the PRD controls the proposed experience.

The earlier proposal to collapse the locked app list is withdrawn. The actual step-5 wireframe deliberately displays those locked destinations. Reducing text must not erase that intention. Likewise, generic redesign of information architecture is not justified by a request for tighter copy.

## Mandatory corrections for PRD fidelity

| Priority | Source nuance | Current departure | Concrete correction |
|---|---|---|---|
| High | Step 3 title says “Import a copy of your show” (lines 511, 523), establishing the key mental model. | “Ready to import?” removes the word copy from the heading and relies on a longer explanatory notice. | Restore **Import a copy of your show**. Remove the generic subtitle. |
| High | Step 3 uses a chart for stats and camera for video; only the importable count has a check in the PRD. The user further clarified that planned work should not look completed. | One row helper applies green checks to all three rows, so limitations read as successful outcomes. | Use neutral copy/import icon for planned episodes, chart for analytics, video for source video. Reserve completion checks for actually completed import/redirect. |
| High | Step 3 partial variant places warning, count, cause and recovery directly below importable count (lines 526–529). | Generic unsupported count; AAC and conversion advice appear only after a disclosure. | Show a compact amber warning before Import: **3 episodes can’t be imported. They’re AAC. Convert to MP3 and add them later.** Keep **See which**. Use actual resolver format/recovery outside this fixture. |
| High | Step 1 unknown-host proposal makes **Copy note for my host** the button, **Import anyway** the secondary link (line 460). | Import anyway is the button and host note the secondary link. | Restore intended emphasis. Preserve the warning that listeners remain at the old host without a redirect. |
| High | Step 5 orders four redirect actions: Copy RSS → Open host redirect → Follow host guide → Check now (lines 589–593). | Three numbered steps merge guide into host settings, changing the drawn sequence. | Restore four compact action rows, each with one distinct purpose and action. Keep only one RSS field. |
| High | Step 6 leads with **Redirect found**, collapses the completed redirect and marks apps current (lines 639–645). | Top banner still leads with imported count; redirect remains an expanded notice inside checklist; apps retain neutral step marker. | Make banner redirect-centric, put qualified propagation/retention information there, collapse completed redirect to one row, make app connections the active checklist section. |
| High | Step 6 includes a Free-plan warning above 5,000 monthly downloads (line 647). | This conditional warning is absent; a different premium/dynamic notice appears in details. | Restore the PRD's conditional Free-plan guardrail with See plans. Treat the numeric threshold as a planning fixture pending billing verification, not a newly established current production fact. |
| Medium | Steps 5–6 header shows episode count and location/status plus **Edit details** (lines 583, 638). | Header shows author and Audio podcast; Edit details absent. | Restore count + still-live/current location as the primary subtitle and add Edit details using the existing downstream-boundary pattern. Keep source/imported-format distinction wherever shown. |
| Medium | Step 5 visibly shows locked podcast destinations; step 6 unlocks them and shows **0 of 9 connected**. | Prototype shows destinations in both states, but connection count is absent. Earlier round-4 draft suggested hiding them. | Retain compact visible locked rows. Add connection-count context at step 6 without inventing names for the three unspecified destinations. |
| Medium | Step 2 says feature plan restrictions are shown when turning those features on (line 503). | Persistent details notice shows both premium and dynamic restrictions when either applies. | Show the relevant restriction at feature activation/boundary; do not combine unrelated restrictions. Preserve free import and the separate step-6 download-cap warning. |

## Six-screen structure to preserve while shortening

### 1. Find your show

Order: three-step indicator and close → question heading → search input → matching shows → confirmation. Error replaces results with one prioritized recovery message. RSS resolves metadata; do not ask for host, count or format again.

Exact concise copy: **Which podcast are you moving?**; label **Podcast name, link, or RSS**; before query minimum **Type at least 3 characters.** Remove the generic subtitle if label provides equivalent instruction. Automatic search and a confirmation-only footer align with the wireframe's intent. Keep author/host/count as useful result disambiguation. Do not display an invalid-link error while someone is still typing a partial URL. Announce results without taking input focus.

### 2. Monetization questions

Order: heading → selected-show identity → premium Yes/No → ad choices and conditional detection hint → Back/Continue. Premium defaults No; no detected dynamic difference means no ad preselection. Back retains answers.

Use heading **How do you monetize your podcast?** or the shorter **How does your show earn money?** The former matches the actual PRD. Legend **Any episodes only for paying subscribers?** protects the intended meaning better than the ambiguous “paid episodes.” Ads legend **Do you run ads?**

Keep **Baked-in**, **Dynamic**, **None**. The established native multi-select adaptation supports mixed ad models, with None exclusive; do not silently change this back to a single-choice control just because the schematic uses segments. A compact **Select all that apply** cue and short per-option definitions are acceptable only if needed for understanding. Detection hint: **Possible dynamic ads. Check the selection.** Keep uncertainty; the PRD's exact “We spotted” is stronger than the underlying detection evidence.

Remove “Two quick questions before we import.” Do not add plan warnings in this step.

### 3. Import a copy

Order: heading → selected-show identity → one prominent continuity message → import count → conditional unsupported warning → stats limitation → conditional video limitation → Back/count CTA → ownership confirmation.

Recommended exact compact strings:

- **Import a copy of your show**
- **Your show stays live on {host} until you redirect the RSS.**
- Copy icon: **{importable} episodes will be copied**
- Chart icon: **Stats stay on {host}**
- Video icon, only when video exists: **Video stays on {host} for now**
- Conditional amber warning: **{excluded} episodes can’t be imported. They’re AAC. Convert to MP3 and add them later.** This exact format applies to the AAC fixture only.
- Action: **Import {importable} episodes**
- Fine print: **By importing, you confirm you own this podcast or have permission to use its content.**

The short video row remains accurate because no screen claims imported video. If the prototype needs to clarify an audio extraction assumption, use **Only supported audio is imported** once, not a second repeated host reassurance. Keep essential exclusions visible before import and before any irreversible action. The original ownership fine print is below the action row; either preserve that or document a deliberate accessibility/readability adjustment instead of overlooking the order.

### 4. Import progress

Order: heading → selected show → count/progress → host continuity → close/notification reassurance. No decision dots are required after the three decisions.

Keep one continuity sentence here because this is a separate asynchronous state that can be revisited: **Your show stays live on {host} until you redirect the RSS.** Remove the extra footer promise about background work; it repeats the close reassurance. Use **You can close this window. We’ll notify you when it’s done.** The demo must separately state that progress runs locally while the page is open and no email is sent. Do not represent its local timer as a production background worker.

Partial failure: **{completed} episodes imported. Retry the remaining {remaining}; completed episodes won’t be duplicated.** A specific retry button is more useful than a second safety paragraph. Preserve the original-host-continuity fact in this failure state.

### 5. Full show page, redirect pending

Order: header with locked publishing → imported success banner → setup checklist (1 of 3) → completed import → current redirect with four actions → visible locked destinations. This is a task page, not a separate import dialog.

The PRD's compact lines are already stronger than the prototype's expanded paragraphs:

1. **Copy RSS** — one field/action.
2. **Open redirect on {host}** — Open {host} action and verified location/deep link when available.
3. **Follow {host} instructions** — **Paste your RSS and confirm the redirect**; Open the guide.
4. **Check the redirect** — status and Check now.

Do not invent a host settings path. Use a verified deep link or make the navigation limitation explicit in handoff. Keep every-minute cadence, but avoid an implementation diagnostic such as the number of checks started. Preserve waiting vs check-failure vs wrong-target distinctions. No red for a normal waiting state.

Completed import can be one line. Keep the locked app list visible and compact as drawn. The added large Show details card and illustrative episode table are not part of these wireframes. Remove the duplicate episode table from Overview; the existing Episodes tab can retain it. Do not let added details compete with the redirect task. Restoring a single primary checklist column is closer to the PRD than inventing a collapsed show-details interaction.

### 6. Redirect verified

Order: header with enabled publishing → redirect-found banner with host-retention guidance → checklist (2 of 3) → compact completed import and redirect → active app connections and count → conditional Free-plan warning.

Keep **Redirect found**. Qualify the wireframe's overbroad listener statement with **Podcast apps may take time to update.** Buzzsprout retention: **Keep Buzzsprout active for at least 3 weeks. Check your listings before closing it.** Other hosts use their own guidance; do not invent a cancellation date.

App helper: **0 of 9 connected. Your RSS redirect already works.** Existing app buttons remain downstream boundaries. Do not imply connecting all apps is required for the completed redirect. The three unnamed destinations remain acknowledged but unspecified.

## Intentional deviations that should remain

- Do not revive “Usually within an hour”; the PRD itself labels it an unsupported assumption.
- Do not say every listener now hears beehiiv immediately after one redirect check. Distinguish verified feed routing from app refresh/propagation.
- Do not copy a fixed 25 December cancellation date. Use verified host-specific retention guidance.
- Keep simulation disclosures and downstream boundaries. No real import, host update, payment, connection or email is being performed.
- Preserve accessible contrast/focus adjustments and native inputs even where raster sources are lighter or schematic controls are ambiguous.
- Keep mixed ad selection and uncertain detection wording as explicit, documented improvements rather than accidental departures.
- Use current beehiiv visual styling, not the PRD document's green presentation theme. In particular, a green check must communicate completed success, not all review facts.

## Next review cycle

Implement the mandatory structure and semantic corrections first, then trim repeated implementation-added copy. Capture the six revised screens plus unsupported-review and unknown-host variants at a known desktop width. Capture 320 px questions, review and redirect with footers/focus. The next review must compare actual rendered order and icon meaning against this checklist. Only after that design review should final QA rerun on the resulting implementation.

## Bottom line

The current prototype preserves many transition rules but misses several deliberate wireframe details. Correct the action emphasis, review semantics, exclusion recovery, four redirect rows, and step-6 hierarchy before making broad layout simplifications. Less text should make the PRD clearer, not replace its intended experience.
