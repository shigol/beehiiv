# UX product review, round 4: less text, same decisions

Date: 4 December 2026. Independent AI product review perspective. Scope: main-flow content in `dist/app.js`, while the parent implements automatic search. No runtime edits or browser operation by this reviewer.

Status: **reopened for PRD fidelity; changed-build recheck pending**. The user explicitly identified missed wireframe nuances, so this review now includes all six source wireframes and their stated conditional variations. The goal is to reduce reading without removing facts needed before a consequential choice. Prior product approval remains the historical gate for its bounded source snapshot, not evidence that this iteration reproduces the PRD. Recommendations below are not approval to remove source-required details.

## Recommended cuts

| Surface | Minimal customer-facing content | Remove or move |
|---|---|---|
| Wizard headings | Find your podcast / About your show / Review your import / Importing episodes | Remove the subtitle below every heading. Each currently repeats the task or reassurance. |
| Search | Field label: Show name, podcast link, or public RSS. Helper: Results appear after 3 characters. Link: Where’s my RSS? | Remove the two-line copy/continuity explanation from the empty-results area; review is where the user commits. Keep the visible loading state and accessible results announcement. |
| Questions | Keep both premium and advertising questions and their choices. Helper: Baked-in: part of the recording. Dynamic: inserted by your host. Select both if needed. Detection: Dynamic ads suggested. You can change this. | Remove “two quick questions” and repeated instructions to check the choice. Suggested must remain visibly uncertain and editable. |
| Review notice | **Import a copy.** Your show stays live on [host] until you redirect your RSS. | Replace the heading/body repetition about import, originals and listeners with this single notice. |
| Review facts | [N] episodes will be copied. If needed: [N] unsupported episodes excluded + See which. Stats stay on [host]. If source has video: Video stays on [host]. | Avoid repeating each headline in a second explanatory sentence. Keep the exclusions inspection action and video row conditional. |
| Review permission | By importing, you confirm that you own this podcast or have permission to use its content. | Keep beside the final Import action. Do not hide behind help or controls. |
| Import progress | [copied] of [eligible] episodes, plus the progress indicator. You can close this window. We’ll notify you here. | Remove duplicate “background” assurances in the footer. Move timer, reload, browser-close, no-email and local-storage mechanics to Scenarios & controls and handoff. |
| Partial failure | **Import stopped.** [N] episodes are safe. Retry [remaining] without duplicating them. Button: Retry [remaining] episodes. | Keep counts and preservation reassurance; remove the separate heading subtitle repeating that completed episodes are safe. |
| Show completion banner | [N] episodes imported. Next: redirect your RSS. | Do not repeat the full explanation of old-host continuity in the banner, checklist heading, redirect-ready state and show-details side note. Keep it once near the redirect action. |
| Copied-episode checklist item | Import your episodes + [N] imported, plus exclusions when present | Avoid listing the same success count in several paragraphs. Existing records must still say already on beehiiv rather than newly imported. |
| Show details | Factual label/value list | Remove the historical-stats paragraph already covered before import. Capability notice should mention only the selected premium/dynamic options, not unrelated features. |
| Plan notice | Premium selected: Premium episodes need a paid plan. Dynamic selected: Dynamic ads need Lite. Both selected: both sentences. | Remove “Importing is still available” after import has already completed. Commercial assumptions stay in plan details/handoff. |
| Episode preview | Short label: 3 sample episodes | Move “the import count and retry logic cover the full feed” to controls/handoff. It describes implementation rather than a customer choice. |
| Downstream boundary | This demo ends here. In beehiiv, this opens [the existing flow]. | Remove multiple paragraphs explaining the PRD, implementation scope and production app. Keep the explicit boundary so the click never implies completion. |

Keep one clearly visible prototype label and the Scenarios & controls / Developer handoff access. Those are the appropriate homes for technical limitations. A concise label does not justify falsely claiming live work: simulated host and billing dialogs must still identify themselves as demos at the action itself.

## Redirect text that must stay distinct

| State | Minimal text |
|---|---|
| Ready | Paste this RSS into your host’s redirect setting. |
| Checking | Checking your redirect… |
| Waiting | Not found yet. If you just saved it, give your host time to update. |
| Overdue | Still not found after 24 hours. Check the destination at [host]. |
| Check failed | We couldn’t check your redirect. Try again. |
| Wrong destination | Your old RSS points elsewhere. Replace it with this RSS. |
| Verified | Your old RSS points to beehiiv. Apps may take time to update. |

Retain Copy RSS, the host-settings action, host-specific guide/help, and Check now. “We check every minute while you’re here” may stay as a short helper if useful; the number of checks belongs in controls. Never shorten a failed check into “Not found”: that would change its meaning. Never shorten verified into “All listeners moved”: verification cannot establish that.

Unknown-host support remains uncertain before **Import anyway** and during redirect setup. Do not remove that warning merely to reduce text. Retain sourced Buzzsprout retention advice and qualified guidance for other hosts after verification, because closing the old host is a consequential later choice.

## Automatic-search acceptance boundaries

Automatic search removes a redundant Find button; it must not auto-confirm identity or advance directly into import. After results appear, the footer should say **Select a show** while disabled, then **This is my show** when a result is selected. Editing the query must invalidate a previous selected result, including during the debounce and a pending response. The helper must match the actual minimum-length rule. Keep manual keyboard submission as an accessible equivalent if supplied, and preserve input focus/caret while results arrive.

Do not add debounce milliseconds, request tokens, directory-service details or fixture instructions to the main search flow. Their behavior belongs in handoff and test records.

## Recheck gate

After the parent changes the copy, inspect the source for conditional exclusions/video/plan/unknown-host messages and verify that review still distinguishes copy from redirect before Import. Check that progress promises only an in-product update and that local-simulation details remain discoverable. Review the redirect-state dictionary for absence/error/wrong-target distinctions. Browser QA owns current-build automatic search, keyboard focus, narrow layout and recovery interactions.

## Expanded audit: six source wireframes and every stated variation

The following was checked line by line against the HTML markup and requirements of `../podcast-import-flow.html`, from **The new flow** through step 6, plus the email-scope statement. This is a source/implementation audit, not a claim that this reviewer visually inspected a newly rendered source page. The parent operates the browser. It supersedes any earlier suggestion above that would remove an explicit safety or recovery detail.

### Prioritized deviations to repair

| ID | Priority | Exact mismatch in the inspected implementation | Required treatment |
|---|---|---|---|
| UX4-01 | P1 | Review rendered a green check on each of the three rows, including stats and video that do not move. The source uses a chart and video icon for retained content; the user separately objected to the three green checks. | Use distinct neutral copy/audio, chart and video icons. Green success checks belong to completed setup actions. Keep short rows: “[N] audio episodes will be copied”, “Past analytics stay on [host]”, conditional “Video stays on [host]”. This is an explicit user correction. |
| UX4-02 | P1 | Unknown-host error makes Import anyway the primary button and Copy note the secondary link. The source explicitly reverses that hierarchy. | Primary **Copy note for my host**; secondary **Import anyway**. Preserve the uncertainty and listeners-stay-on-old-host consequence before proceeding. |
| UX4-03 | P1 | The partial-eligible review shows only the excluded count; AAC reason and convert/add-later recovery appear only after opening See which. Source presents all three inline before import. | Inline warning: “[N] episodes can’t come over. They’re AAC. Convert them to MP3 and add them later.” Keep See which for individual episodes. Shortening cannot hide the reason and next step behind inspection. |
| UX4-04 | P2 | Redirect instructions have three numbered rows. Source has four distinct rows and actions: copy, host redirect settings, host guide, check. | Restore four rows. The guide is its own action with “Paste your RSS and confirm the redirect.” Keep the known-host link and unknown-host alternative. |
| UX4-05 | P2 | Post-redirect Free-plan download allowance warning and See plans action are absent. Source shows them beneath setup, once publishing becomes available. | Show the source's Free-plan notice after redirect only, with a working plan-details boundary. The 5,000 allowance remains a PRD commercial fixture, not a verified current entitlement. Preserve that qualification in demo controls/plan details. |
| UX4-06 | P2 | Header subline remains author/audio before and after redirect; success banner retains episodes-imported as its headline after redirect. Source changes to “[N] episodes · now on beehiiv” and a redirect-success banner. | Before redirect show the old-host continuity; after redirect make redirect verification the main status. Use qualified app-refresh language instead of copying the source's universal-listener overclaim. |
| UX4-07 | P2 | App-setup step never becomes the active step and omits “0 of 9 connected”. Source makes it current after redirect. | Mark step 3 current after verification; show 0 of 9 until an actual downstream connection exists. Do not fabricate connections through boundary dialogs. Collapse completed import and redirect steps to concise rows. |
| UX4-08 | P2 | Both source show headers include Edit details; current header has only New episode and a separate Settings tab. | Add a secondary Edit details action that opens the existing-details boundary. A Settings tab is not the same visible action. |
| UX4-09 | P2 | Blocked-host wireframe offers Paste a different RSS, alongside Copy note; implementation offers note and retry only. | Retain note and retry, add the explicit source replacement action. |
| UX4-10 | P2 | Host-specific RSS discovery/unlock help is generic, while the source asks for the host's actual location/settings link. | For the supported Buzzsprout fixture, include the PRD location “Directories → RSS Feed” in RSS help. Use only verified support/settings destinations. For unsupported host-specific guidance, state the limitation inside help; do not describe generic help as full source fidelity. |

P1 means misleading meaning or action priority at a decision; P2 means a concrete source flow/content omission. These are prototype repair priorities, not production incident severity. The source supplies no exact real settings URL for every host, so no fabricated deep link is required to close UX4-10; a clearly bounded demo help route is preferable.

### Step-by-step requirement ledger

| Source requirement / variation | Implementation at audit | Classification |
|---|---|---|
| 1: Name, link or RSS search; public directory lookups | Three input forms represented; two local fixtures; auto-search being added | Fixture simulation of real services is deliberate. Auto-search is the user's new interaction direction. |
| 1: Host, count and format discovered, not asked | Result and pinned summary use fixture metadata | Present. Real RSS extraction remains production work. |
| 1: Two similarly named results, confirmation CTA | Two distinguishable results and This is my show | Present. Preserve explicit identity confirmation after automatic search. |
| 1: Only first applicable issue in given order | Model priority handles known preflight facts; discovery failures precede identity resolution | Present within local fixtures. This does not prove real backend sequencing. |
| 1: Already hosted → Open your show | Repaired existing-record identity, pending redirect | Present. No duplicate import. |
| 1: Capacity → plan offer and return to import | View upgrade opens simulated allowance details, then returns to preflight | Reasonable deliberate change: does not charge or imply upgrade starts copying. Source benefits remain in plan detail. |
| 1: Unknown redirect host → primary note, secondary bypass | Actions reversed | Repair UX4-02. |
| 1: YouTube → host RSS help | Error and help available | Present. |
| 1: No results → exact name/RSS, host-specific RSS location | Error present, help generic | Repair or explicitly bound UX4-10. |
| 1: Missing RSS → host RSS help | Replace-feed action plus global RSS help | Recovery exists; host-specific help gap as UX4-10. |
| 1: Host down/slow → wait/retry | Retry leaves unresolved fixture blocked until external recovery control | Present within simulation. Do not silently make retry success. |
| 1: Host blocking → prepared note, alternate RSS | Note and retry present, alternate action absent | Repair UX4-09. |
| 1: Private/member feed → public feed location | Public-feed instruction present; location generic | UX4-10 boundary. |
| 1: Migration lock → disable, wait, retry, host setting help | Generic unlocking explanation and retry | Present behavior, host-specific destination remains bounded. |
| 1: Empty feed → paste different RSS | Explicit action present | Present. |
| 2: Pinned show with count, format and host | Selected-show summary present | Present. |
| 2: Premium defaults No | Normal state defaults No; named premium fixture preselects Yes | Present; the latter is an explicit scenario, not the normal default. |
| 2: Advertising choices and conditional detected hint | Baked/dynamic/None, suggested Dynamic in detected fixture, no default in undetected fixture | Present. Mixed ads is an explicit proposal extension to the single-choice wireframe. |
| 2: Repeated audio-slice heuristic during RSS read | No network audio analysis; deterministic fixture suggestion | Deliberate simulation boundary, not implemented detection. Do not claim it ran. |
| 2: Back preserves show/answers; no import before step 3 | Model guards and tests | Present. |
| 2: Import open on Free; explain feature plans when activated later | Import open; a show-details notice appears before redirect | Import guard correct. Move actionable plan emphasis after redirect/at feature activation instead of adding a new wizard gate. |
| 3: Copy rather than live migration, old host stays live until redirect | Review notice and final explicit Import action | Present. Preserve in short copy. |
| 3: Copy row versus stats/video retained rows | All rows used same green check | Repair UX4-01, including explicit user correction. |
| 3: Audio-only omits video row | Conditional source-format check | Present. |
| 3: 309 eligible +3 AAC, warning/recovery and See which before import | Count/link present, reason/recovery hidden in dialog | Repair UX4-03. Zero-eligible blocker is a reasonable defensive extension. |
| 3: Rights/license confirmation adjacent to Import | Permission sentence present | Present; keep before commitment. |
| 4: Pinned source, progress count and percent | Present | Keep. |
| 4: Old show remains live during copy | Heading subtitle currently carries continuity | Preserve one short continuity line if subtitles are removed. My earlier general subtitle-removal recommendation must not remove this fact entirely from progress. |
| 4: Close window, background copy, completion notification, then show page | Local ticks continue while tab open; reload restores; local notifications | Deliberate browser-only boundary. Email is explicitly out of scope later in source; don't promise sent email. |
| 4: Partial failure214/312, old host unchanged, retry rest | Completed count,98 remaining and idempotent retry | Present; retain old-host safety meaning in failure copy. |
| 5: Old-host header, Edit details, locked New episode, import-success banner | Lock/banner present; header subline and Edit details differ | Repair UX4-06/08. |
| 5: 1 of3 setup, import done, redirect current, apps locked | Count/lock correct | Present. |
| 5: Four ordered host actions | Three rows, guide folded into second | Repair UX4-04. |
| 5: Link to host redirect settings and its own guide | Host dialog simulates setting; Buzzsprout external help link available | Deliberate no-live-account boundary. Keep external guide distinct. |
| 5: Ready/checking/waiting/found variations | All represented, plus verification-error/wrong-target extensions | Present semantics. Parent should preserve host context and neutral waiting after shortening. |
| 5: Check now runs same detector; automatic every-minute checking | Same local model operations, active-page timer | Present local behavior; durable closed-page checks remain production work. |
| 5: Under24h absent is waiting, no warning; overdue next steps | Separate waiting/overdue and local reminder | Present. Inline waiting can mention the 24-hour help path, without invented speed promises. |
| 5: Apps moved into setup, locked before redirect | Six named visible apps, disabled actions | Present. Source lists9 total; remaining3 unnamed, so don't invent them. |
| 5: Do it for me excluded | Not implemented | Correct exclusion. |
| 6: Header now on beehiiv and redirect-success banner | Old generic header/import banner remain | Repair UX4-06. |
| 6: Import and redirect collapsed, apps active, 2of3,0of9 | 2of3 correct; expanded success block and missing0of9/current marker | Repair UX4-07. |
| 6: Spotify and Apple Sync; YouTube/Pocket Casts/Overcast/Castro Set up | Correct action categories currently implemented | Preserve. Full labels “Sync with Spotify” and “Sync with Apple Podcasts” match source better; compact Sync remains understandable in named rows. |
| 6: Show3more | Boundary explains3 names absent from PRD | Deliberate honest boundary. Do not fake unspecified destination identities. |
| 6: Free plan5,000-download warning + See plans | Missing | Repair UX4-05; preserve commercial-fixture qualifier outside main flow. |
| 6: Existing post-redirect flows out of scope | Editor/app/settings explanatory boundaries | Correct; explicit source scope. |

### Source details that should not be copied literally

The source itself calls “usually within an hour” an assumption. Keeping that out avoids an unsupported promise. “Your listeners now hear the show from beehiiv” overstates what redirect verification proves; keep the narrower verified-feed wording and app-refresh caveat. The hardcoded 25 December cancellation date must not be reused for later sessions; qualified Buzzsprout retention and listing checks are safer. The step-6 scope does not authorize building real publishing or third-party connections. Email wording conflicts with the final out-of-scope declaration; local notification previews remain the documented resolution.

These are justified, documented departures. They do not justify omitting the four-row action structure, post-redirect plan warning, inline exclusion reason, status changes, or CTA hierarchy. A component library supplies visual primitives; it does not override this PRD's workflow details.

### Recheck required by the user's correction

The parent should report the actual changed-source and rendered outcome for UX4-01 through UX4-10. Retest normal and excluded review, unknown-host and blocked-host errors, progress/partial failure, and both before/after redirect show pages. Recheck Free versus Lite and audio-only versus video. Automatic search needs its own keyboard and stale-result checks. Until that pass, this review does not claim the new build fully reproduces the PRD.
