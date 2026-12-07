# Podcast import implementation guide

Prepared 4 December 2026. This describes the implemented local simulation and the additional contracts a production implementation needs. The PRD is [Podcast import, without the fear](../../podcast-import-flow.html). Exact implementation details are in [model.js](../dist/model.js) and [app.js](../dist/app.js). [Product round 6](../qa/product-round6.md) records the embedded-workspace source review. Product round 3 and the version-1 QA approval are historical, superseded for this interface. Current-build browser QA and deployment verification are separate gates. The site also includes a [handoff overview](../dist/handoff.html) with links to all 25 scenarios.

**User presentation override:** the primary import now appears inline within the beehiiv-style workspace navigation, header, breadcrumb and footer. The user explicitly requested this after reviewing the modal version. It supersedes only the PRD's modal presentation, not its copy-versus-redirect logic, conditional warnings or downstream scope. Secondary help, host, plan and exclusion dialogs remain focused native dialogs.

**Source baseline update, 4 December 2026:** the flow was implemented against the earlier local PRD. During handoff, the PRD on `origin/main` gained an experiment and metrics section, most recently edited at commit [`30fcef311d9aab79bb6ff07ccde80af31cb2e745`](https://github.com/shigol/beehiiv/commit/30fcef311d9aab79bb6ff07ccde80af31cb2e745), timestamped 13:35:38 UTC. This reviewer read that committed section and the diff against the implementation baseline. The addition does not change the customer flow. The measurement mapping below incorporates it; the original PRD and its experiment choice are unchanged. No statistical or causal claims in that addition were independently validated by this prototype review.

## Architecture

`index.html` hosts the application, a primary `section#wizard` mounted inside the main workspace, and one native auxiliary dialog. `app.js` renders escaped markup with the canonical library primitives, delegates input/click events, saves state, and schedules deterministic callbacks. `model.js` exports `SCENARIOS`, `SHOWS`, `createState(scenario)`, `restoreState(raw)`, `transition(previous, event)`, `canSearch(query)`, and `derived(state)`. Transitions clone their input and do not access the network, browser, or wall clock. `prototype.css` provides screen-specific layout. `dist/library` is vendored unchanged according to `qa/library-source.json`.

There is no backend, framework build step, account authentication, payment provider, RSS parser, audio processor, or outbound messaging integration. Static hosting must preserve the relative module and stylesheet paths. Serve `dist` as the site root.

Six genuine platform marks are bundled under `dist/assets/platforms`. [The asset receipt](../qa/platform-assets.md) records official website/CDN origins, original dimensions, hashes and rendering limits. This documentation pass verified all six local hashes against that receipt; it did not independently repeat the asset research. Render them in consistent 24-pixel slots with their original proportions and colors, beside visible platform names. They are identity assets, not proof of an account connection or platform endorsement. Fictional podcast cover art remains separate.

## Customer journey and states

| Phase | Entry and primary action | Completion or recovery |
|---|---|---|
| Find | Enter at least 3 characters of name/link/RSS, receive automatic results, select and confirm identity | Loading becomes results or one error. Selection triggers preflight before advancing. |
| Questions | Selected-show summary, premium Yes/No, advertising choices | Continue requires an ad answer. Back preserves answers for the same selected source. |
| Manual ad breaks (2b) | Only when the Dynamic manual opt-out is checked; show the unchanged existing upload process as a grey placeholder | Back preserves the choice. Continue represents completion of the existing process. Skip chooses automatic placement and opens Review. |
| Review | Eligible count, exclusions, analytics/video limits, rights statement | Explicit Import creates the batch. Zero eligible episodes replace Import with a recovery action. Back edits answers. |
| Import | Count, progress, Back to podcasts option | Success opens the show when viewing the workflow; if on the list, the completed show becomes available there. A partial failure preserves copied episodes and offers retry for the remaining set. |
| Show, redirect pending | Copy new RSS, preview external host settings, Check redirect | Only expected-target verification unlocks downstream actions. Missing redirect remains neutral before 24 hours. |
| Show, redirect found | Two of three setup steps complete | Existing publication and app flows are boundary dialogs. The third checklist item never falsely completes. |

Podcasts/Shows navigation and the breadcrumb open the workspace list without changing the saved migration phase. Resume returns to that phase; completed records use View show. `workspaceList` and `menuOpen` are local view state, separate from the serialized migration model. They persist across rerenders but not reload. The historical model name `dialogOpen` now means primary-workflow visibility, not a modal. Cancel and Back to podcasts hide it without deleting progress. Escape dismisses a secondary dialog or open mobile menu; it does not close the inline primary workflow. Local ticks continue while the page stays open. Completion while the workflow is hidden creates a local notification. Closing the browser pauses the simulation; reopening restores its last serialized state and schedules the pending operation again.

Shell controls outside this prototype open honest scope dialogs rather than claiming a real navigation or account action. Command/Control+K and Command/Control+J open the same Search and Ask beehiiv boundaries advertised in the shell. Mobile-menu state survives callbacks and has matching expanded state. Explicit parent/Resume actions focus their destination. Async phase changes only move focus when it belonged to the workflow; unrelated shell interaction is preserved.

### User-added local deletion and restart

The user explicitly added Delete podcast and restart after the original PRD review. On a show, **More podcast options → Delete podcast** opens a confirmation naming the selected show. On the list during a running or interrupted import, **Discard import** opens the corresponding confirmation. Keep podcast / Keep importing is initially focused; Escape or the keep action closes the dialog without dispatching deletion. Normal progress can continue while this confirmation is open, so its consequence uses stable wording rather than an episode count that could become stale.

Version 3 uses compact **Delete podcast** / **Discard import** confirmation labels. The dialog still names the show, states that imported episodes/setup are removed, identifies the originals retained on the source host, and labels the operation as clearing this browser's demo data. Confirmation returns to an empty search; it does not need an extra restart action.

Confirming dispatches `DELETE_PODCAST`. The model accepts it only for an import/show with a selected record and existing batch. It creates a fresh happy-flow state, preserves the existing plan, clears the show, answers, imported IDs, redirect, notifications and setup, and advances request/check/session generations through the existing reset path. The browser also cancels pending timers and stale UI feedback, resets the list/menu state, persists the fresh state, and focuses the empty search. This local demo has no undo; a new import starts a new operation. Merely opening or canceling the dialog does not discard the show. Unimported selections cannot be deleted through this event.

This is a local demonstration reset, not a production podcast-deletion API or a real change at the source host, website or podcast apps. Before shipping real deletion, define permissions, job cancellation, data retention, linked website blocks, active RSS destinations and external distribution consequences. Do not assume that deleting a live destination after redirect would leave listeners unaffected merely because the demo changes no external service.

### Purposeful motion

The user requested movement that helps explain interaction. The local `move()` helper uses opacity/transform animations and skips them for keyboard input or `prefers-reduced-motion`. It cancels an element's prior animation before starting another. Current choreography is: selected-result indicator 160 ms; auxiliary-dialog entry 180 ms; mobile navigation 200 ms; workflow phase change 220 ms; verified-success entry 240 ms; progress-bar scale 280 ms. Pointer button feedback is short; toast appearance uses opacity/translation. CSS separately removes added transitions for reduced motion and suppresses pointer-only pressed scaling during keyboard use.

State, guards, labels and focus update immediately; no business event waits for animation completion. A spinner is pending feedback, not evidence of success. These durations describe this source, not measured usability gains or an external designer's endorsement. The browser QA receipt must establish actual keyboard/reduced-motion behavior and current layout; model tests cannot do so.

### Automatic search

Search begins automatically after at least three trimmed Unicode code points and a 250 ms pause. Names match the fictional titles by case-insensitive substring; HTTP(S) strings resolve a demo feed. Search/resolve callbacks retain request tokens, editing clears previous selection, and composition pauses scheduled lookup work until committed input is available. There is no visible Find button; explicit result selection and This is my show remain required. This is not real directory search, URL validation, RSS parsing or audio analysis. Some scenarios deliberately keep a host/feed fault active across retries until **Simulate blocker resolved** is used. This models an external repair, not an additional customer-facing step.

Rerenders preserve the search field's selection start, end and direction, so a pending lookup cannot turn replacement typing into insertion. The user explicitly requested non-clickable RSS guidance; the static helper supersedes the PRD's contextual help-link presentation. Header Help still opens bounded RSS instructions. No-results is a neutral empty state rather than an invalid-input warning.

### Paid content and ad definitions

The question is **Any paid subscriber-only episodes?** The paid distinction is required because the answer maps to `premium` and downstream plan advice. Baked-in and dynamic ads remain independent checkboxes; both can be selected, and No ads is exclusive. Separate info buttons expose short definitions through tooltips on hover/focus or click, with Escape dismissal. Opening a definition must not toggle an answer. Suggested marks a provisional dynamic-ad choice until a manual choice is made. These are local UI semantics; no real audio analysis is performed.

### Cancel and restart a redirect check

The user added cancellation after the original PRD. While checking, **Cancel check** dispatches `CANCEL_REDIRECT`, increments the check token, returns to idle and sets `redirectPaused`. The UI says **Checks paused** and offers **Check again**. Pending callbacks are rejected and the browser cancels its scheduled result. Imported episodes, host settings and the publishing lock remain intact.

The pause survives local reload. Time can advance while paused, but automatic checks and new overdue reminders do not run. An explicit `CHECK_REDIRECT`, including saving a simulated host redirect, clears the pause and starts a fresh token. Only a matching verified result unlocks publishing. This is an explicit user override of the PRD's uninterrupted minute polling; production must define the corresponding persisted server-job cancellation contract.

## Errors and recovery

| Situation | Expected customer route | Simulation / production distinction |
|---|---|---|
| Empty search | Enter a show name or public RSS | No lookup begins. |
| Already hosted on beehiiv | Open the selected existing show; never start a duplicate import | The repaired fixture preserves the selected identity and explicitly shows a pending redirect. Production must load the record's actual saved migration state. |
| No show capacity | Inspect upgrade, cancel or simulate upgrade, return to preflight | Demo upgrade changes local plan only. Production checkout can fail or be abandoned and must revalidate capacity. |
| Unknown redirect host | Read warning, copy host note, deliberately import anyway | Import does not prove this host can redirect. Acknowledgement belongs to that source. |
| YouTube / no match | Explain the problem or empty result; edit the name/link using static RSS guidance | A video-channel link is not a podcast feed. Header Help remains available; static contextual guidance is the user's override. |
| Missing / private / empty feed | Replace with a valid public feed | Scenarios keep their deliberate error until external repair is simulated. |
| Host unavailable / blocking / migration lock | Retry; host note or unlocking instructions as appropriate | Retry must not silently bypass an unresolved blocker. |
| Missing advertising answer | Choose a type or None | Premium content never suppresses this required question. |
| Some unsupported files | Inspect exclusions, import only eligible episodes | Known exclusions are not failed copy attempts and do not enter Retry remaining. |
| All files unsupported | Focused blocker with Use a different RSS, or repair formats/source then recheck | Scenario controls represent that repair. No empty show is created by an import of zero episodes. |
| Copy interrupted | Retry remaining episodes in the same batch | The fixture fails once at 214/312, then copies 98. Previously copied IDs remain unchanged. |
| Redirect absent | Keep waiting or recheck | No estimated host propagation time is promised. |
| Redirect check failed | Retry the detector | Failure is not evidence that the redirect is absent. |
| Redirect to another target | Correct the target at the host and check again | A redirect alone is insufficient; it must reach the expected show feed. |
| No redirect at 24 hours | Troubleshooting and one reminder event | The clock starts at import completion. Manual checks and reopen do not reset it. |
| Clipboard denied/unavailable | Select and copy the exposed text manually | No false Copied confirmation. |

Preflight precedence in the model is duplicate, capacity, unknown host, missing, unavailable, blocked, private, locked, empty. YouTube and no-results are discovery failures before a show can be resolved. Production cannot check duplicate identity before obtaining enough trustworthy identity information; this ordering is a display rule for known facts, not a mandate for unsafe network ordering.

## State and event contracts

State is JSON-safe and versioned (`version: 1`). Major fields include phase/dialog visibility, query/results/selected show, search status/request token, checked source, premium/ad answers and manual override, resolved fixture issues, plan, batch/generation, imported IDs/count, redirect status/check token/target, demo clock, and notification records.

The browser reads the `beehiiv-podcast-prototype-v1` localStorage key through `restoreState(raw)` when no explicit scenario link is supplied. It accepts a serialized string or object, creates a separate validated state, ignores unknown fields, and returns `null` for malformed or inconsistent snapshots. Validation covers fixture identity, types, phase prerequisites, expected destination, episode accounting, and completion/redirect consistency. Version-1 snapshots missing additive fields receive defaults, including reconstructing the deterministic imported IDs from a valid saved count. Valid pending request and batch tokens survive restoration, then `schedule()` restarts the pending local callback. Invalid saves and storage-access errors fall back to a fresh fixture. A failed storage write does not stop the current in-memory session, but reload may lose that unsaved progress. This is corruption tolerance for fictional local data, not authentication or authorization.

`derived(state)` computes eligible and excluded counts, remaining copies, progress, import completion, redirect overdue, checklist count, and `canPublish`. Import completion requires a nonempty batch and all eligible episodes copied without a current failure. `canPublish` also requires the show phase and redirect `found`; it is an import-level lock, not production entitlement authorization.

| Event | Payload / guard | Meaning |
|---|---|---|
| `QUERY` | `value`; find phase | Invalidates source selection, results, checks, and source-bound acknowledgements when changed. |
| `SEARCH` | At least3 trimmed characters, no active lookup, matching token if supplied | Starts loading and increments `requestId`. Normally dispatched after the 250 ms debounce. |
| `SEARCH_DONE` | `requestId` captured at start | Resolves only the current loading operation. |
| `SELECT` | `id` in current results | Sets the selected show, resolves metadata, increments request token. Changed source resets answers. |
| `RESOLVE` | `requestId` captured at selection | Applies the first unresolved gate, otherwise opens questions. |
| `CHOOSE_PREMIUM` | Boolean `value`; questions | Records answer. |
| `CHOOSE_ADS` | `baked`, `dynamic`, `both`, `none`, or `null`; questions | Records deliberate choice including a cleared answer. |
| `NEXT` / `BACK` | Current phase guards | Review validates required answers; Back never starts an import. |
| `UPGRADE` | Capacity error active | Simulates Lite, reruns preflight, does not import. |
| `IMPORT_ANYWAY` | Unknown-host warning active | Acknowledges uncertainty for the source and reruns preflight. |
| `OPEN_EXISTING` | Duplicate error and selected show | Opens that fictional existing record with a pending redirect. Marks `importOrigin: existing`; does not increment the import generation or emit a new completion notification. |
| `IMPORT` | Review, checked show, ad answer, eligible count >0, no batch or remaining blocker | Creates a batch and enters import. Repeated invocation does not create another. |
| `TICK` | Captured `batchId`; optional nonnegative `count` | Adds unique sequential fixture episode IDs, fails once in interruption fixture, or completes. |
| `RETRY_IMPORT` | Import failed | Keeps batch and copied IDs, resumes the remainder. |
| `CHECK_REDIRECT` | Import done, not already checking/found | Clears `redirectPaused`, increments `redirectCheckId`, enters checking, records check time. |
| `CANCEL_REDIRECT` | An active check | Sets idle/paused and advances the check token; late results cannot unlock publishing. |
| `REDIRECT_RESULT` | Captured `checkId`; optional `status`, `target` | Accepts waiting/found/error/wrong-target. A supplied mismatching target forces wrong-target. |
| `HOST_CONFIRMED` | Boolean `value` | Simulates host configuration; does not itself unlock publication. |
| `ADVANCE_TIME` | Finite nonnegative `minutes` | Advances local time. When not paused/found, schedules due polling and creates one overdue event. |
| `RECOVER_FEED` | Fixture control | Simulates an external fault repair. Does not bypass duplicate/capacity/unknown-host gates. |
| `CLOSE` / `RESUME` | Local navigation | Hide or reopen pending wizard. |
| `RESET` | Optional scenario ID | Starts a fresh demo and advances operation generations so old callbacks cannot mutate it. |
| `DELETE_PODCAST` | Selected record and batch; phase import or show | Clears this local migration, starts the happy fixture, preserves plan, and advances request/check/session generations. UI requires explicit confirmation. |

Async results must carry their captured request/check/batch token. Untokened events are accepted for direct deterministic tests and controls; they are not safe network callback contracts. The browser orchestrator additionally uses an epoch when resetting and clears stale timers. Search debounce is 250 ms, search/resolve response delay 550 ms, copy ticks 900 ms, and redirect results 1,000 ms. These are demonstration pacing, not performance targets. Each normal copy tick adds 52 fixture episodes.

Manual Check now shows a spinner and disables repeated checks until a result arrives. Its state-specific result is announced through the live toast; the redirect row shows a local last-check clock time. Waiting, failed checks and wrong destinations stay distinct, and only verified found unlocks publication. Automatic checks do not produce a manual-click toast. Last-check display time is not serialized; the durable production verifier needs its own trusted timestamp. Reset clears the toast, timer, displayed time and composition state so feedback cannot leak into another scenario.

Production APIs must not trust a client-emitted `found` event or client-side `canPublish`. The current model accepts `found` without a target as a simulated detector assertion. Real backend verification and authorization must supply a trusted result.

## Notifications and analytics

Local notification records have `id`, `type`, `subject`, `body`, and `atMinute`. They are deduplicated by batch plus type. Four event types are represented: `import-complete` when the window was closed at completion, `import-interrupted`, `redirect-found`, and `redirect-overdue`. These records are previews, not a transactional email outbox. No send, delivery, bounce, unsubscribe, or retry status is implemented.

The PRD promises messages inside the journey but puts email implementation out of scope in its email section. The bounded decision is in-product event previews now; production messaging is an explicit dependency. The updated PRD defines outcome metrics, but does not supply an exact analytics event schema. Proposed production analytics should separately record discovery, resolved source, blocking reason, confirmed answers, committed import, copied/excluded/failed counts, retries, completion, redirect checks and confirmation, and first real publication. Deduplicate operation events by stable operation ID; avoid private feed URLs, credentials, or content in analytics. A copied-show count is not proof that listeners moved or that the customer received value.

### Updated PRD metrics mapped to production events

The following metric names and roles come from the PRD at `30fcef3`. Event names and join contracts are **proposed implementation details**, not existing beehiiv telemetry. The prototype emits none of these production analytics events. Its local notification records and scenario timings must never be ingested as customer outcomes.

| PRD role and metric | Proposed production evidence and calculation | Definition or interpretation boundary |
|---|---|---|
| Primary: Publish within 14 days | Join `podcast_import_started` to a server-confirmed `podcast_episode_published` for the same migrated show. Count each eligible starter once when a new episode with `origin != imported` is published no later than 14 days after its start timestamp. Divide by the defined starter cohort after its full 14-day window matures. | Opening the editor, enabling New episode, copying episodes, or confirming redirect is not publication. Keep the import-start anchor fixed through retries and reloads. |
| Secondary: Import finished | `podcast_import_committed` records source/eligible/excluded counts; `podcast_import_completed` records unique copied IDs/count and remaining eligible failures. Compare completion rates over the defined starter cohort. | The PRD says all episodes, while its flow deliberately permits exclusions. Record both eligible-copy completion and full-source-copy completion. A 309-of-312 eligible copy must not be labeled all 312 copied. The metric owner must choose which completion definition is reported. |
| Secondary: Redirect found | First server-verified `podcast_redirect_verified` with the expected destination, joined to the fixed import start and counted within 14 days. Deduplicate repeated successful checks. | An operator's host-setting confirmation is insufficient. Verification does not establish that every podcast app or listener has refreshed. |
| Guardrail: Even split, if a randomized test runs | `podcast_import_experiment_assigned` records unit ID, experiment/version, variant, assigned time, eligibility, and intended allocation. Audit assignment counts and exposure joins daily. | The intended split is 50/50; ordinary random variation does not imply a broken test. Use a pre-specified sample-ratio-mismatch check. This guardrail does not apply to the PRD's nonrandomized rollout choice. |
| Guardrail: Episodes lost | Compare `podcast_redirect_verified.observed_at` with durable episode completeness at that time. Emit `podcast_migration_integrity_violation` when the redirect is already live and required content is incomplete. Track unresolved episodes separately. | The PRD defines this as redirect-before-completion: a migration-integrity risk, not direct proof of lost episodes. A backend must detect an externally installed early redirect; the UI lock cannot prevent one. Define treatment of intentionally excluded episodes before using this alert. |
| Guardrail: Listeners kept | Aggregate validated, deduplicated production download events for the imported show over the agreed first-30-day window. Retain host, source, and observation-period metadata for any comparison. | Download volume is a proxy, not a unique-listener retention measure. The PRD does not fix whether the 30-day clock starts at import or redirect. Specify the anchor, filtering standard, and comparable source-host baseline before interpreting a drop. |
| Guardrail: Support tickets | Join migration-tagged `support_ticket_created` records to the agreed imported-show cohort; report ticket count per 100 defined imports weekly. Preserve ticket IDs to avoid duplicate ingestion. | Define whether imports means starters or completed imports, and whether multiple tickets from one migration count separately. The PRD does not specify those choices or a numerical stop threshold. |
| Watch-only guardrail: Still paying | Join a server billing snapshot, `publication_plan_status_observed`, to the eligible cohort at day 30 and day 90; report the agreed paid-active status, with day 90 as the final window. | Do not treat this rare outcome as the decision metric. The cited 3.8% case figure concerns podcast signups, not this import cohort or day-90 retention; it is not a validated baseline for this metric. |

Before instrumentation is frozen, define **import start and the analysis unit** once for both old and proposed experiences. The PRD says everyone who starts an import but does not map that phrase to a precise UI event. The local model's `IMPORT` event starts copying only after review; silently using that downstream event for experiment enrollment could exclude users who drop out of discovery or questions. A proposed contract is a stable migration-attempt ID at the first meaningful import-flow entry, with account/publication/show IDs attached when known, and a separate copy-commit event. The product and data owners must settle that contract consistently with assignment and deduplication; retries, reopens, repeated clicks, and duplicate-existing-show visits must not create extra observations. Publication and experiment assignment units must be chosen to avoid treating correlated attempts as independent people.

Every metric event should carry a server timestamp, stable event ID, attempt ID, known publication/show IDs, source-flow version, and experiment assignment when applicable. Keep imported episode origin immutable. Analyze only cohorts with complete follow-up or use a stated censoring method; do not compare matured and unmatured 14/30/90-day windows as if equal. No real publication, downloads, support, or billing events can be measured by the static prototype's downstream boundary dialogs.

The updated source recommends shipping without a test and comparing before/after; it also describes an optional randomized design. This handoff preserves that choice without endorsing causal attribution from a before/after change. The 20% baseline, traffic assumptions, lift target, test duration, and simulated false-win figures in the PRD are source assumptions or reported calculations, not validated product facts. Rollout measurement still needs comparable cohorts, concurrent-change notes, and explicit harm thresholds. Do not convert a functioning prototype or higher completion proxy into evidence of incremental publication or retention.

## Fixtures and deliberate decisions

There are 25 scenario IDs: `happy`, `audio`, `undetected`, `premium`, `baked`, `feed-block`, `duplicate`, `capacity`, `unknown-host`, `youtube`, `no-results`, `missing`, `unavailable`, `blocked`, `private`, `locked`, `empty`, `unsupported`, `all-unsupported`, `interrupted`, `redirect-waiting`, `redirect-overdue`, `redirect-error`, `wrong-target`, and `complete`.

The Weekly Build has 312 episodes, Buzzsprout attribution, and audio/video metadata. The Weekly Builder has 48 audio episodes and Libsyn attribution. Names, creators, episode titles, artwork, URLs, and counts are fictional. The unsupported fixture excludes three AAC episodes, producing 309 eligible. The interruption fixture preserves 214 and retries 98. The all-unsupported, check-failure, and wrong-target cases are proposed defensive extensions. Exact production format compatibility needs verification; the fixture is not a universal codec specification.

The capacity dialog's Lite allowance of two shows and 15,000 monthly downloads comes from the PRD and is marked a planning fixture. Premium/dynamic feature labels likewise require current entitlement validation. No current pricing, actual subscription, or actual download usage is represented.

The bounded product decisions are: ask both content questions; permit mixed ad types; make detection a suggestion; block zero eligible imports; separate excluded and failed episodes; keep unknown-host import deliberate; replace email claims with local preview events; use correct-target redirect verification; avoid a universal propagation-time promise; and keep post-redirect existing flows as explicit boundaries. See round 1 for the full decision ledger. These are proposal choices, not observations that beehiiv currently ships them.

## Production requirements before implementation is ready to ship

1. **Discovery and source access.** Integrate licensed directory search and RSS parsing. Resolve stable feed/show identity across aliases and redirects. Validate public URLs server-side, prevent SSRF/private-network access, bound redirects and response sizes, and handle malformed feeds, timeouts, auth, rate limits, and directory outages. Recheck the preflight snapshot before committing if eligibility changes.
2. **Ownership and content.** Define ownership checks and permissions separately from the rights statement. Inspect formats and enclosures, metadata, artwork, video, premium references, and GUIDs. Public RSS cannot prove private-archive completeness. Define the proposed repeated audio-slice heuristic with privacy, cost, timeout, and false-detection limits; an unavailable heuristic must not block manual answers.
3. **Durable import.** Server-side jobs need an immutable preflight snapshot, idempotency key, stable episode identities, per-episode outcomes, durable progress and retry, and safe concurrent-tab behavior. Persist actual failures separately from known exclusions. Handle failure before the first copy, total source loss, quota changes, and reauthorization. LocalStorage and browser timers are not replacements.
4. **Website feed block.** Resolve the exact existing block(s) tied to the old show, update only after a usable copy, and make updates idempotent. The fixture uses two booleans and cannot model several blocks, permission conflicts, or update failures. A block-update failure must not erase a successful import and needs its own retry path.
5. **Redirect verifier.** Define acceptable HTTP redirect semantics, expected target normalization, chains/loops, timeouts, intermediary cache behavior, and evidence timestamps. Do not mistake an unavailable check for no redirect. Run durable polling after the browser closes; preserve completion-anchored overdue timing. Surface the last trustworthy status.
6. **Host guidance.** Use verified, dated instructions per host. The PRD substantiates Buzzsprout's three-week account-retention guidance only. Unknown hosts require uncertainty and support guidance, not an invented universal deadline. Verification does not mean every podcast app has refreshed.
7. **Entitlements and downstream handoff.** Validate show capacity transactionally. Route feature activation to real premium/dynamic entitlement checks and real billing errors. Pass the actual imported show ID and verified state to the existing episode editor and distribution setup. Import-level unlocking cannot authorize paid capabilities. Confirm the three unnamed destination slots before expanding the six named examples.
8. **Messaging, privacy, and operations.** Create a durable deduplicated notification outbox with preferences and delivery status if email enters scope. Define support diagnostics and secure logs. Do not store private feed tokens in analytics. Provide storage/session-loss recovery and account permissions.
9. **Accessibility and reliability.** Verify keyboard and screen-reader operation, async status announcements without excessive interruptions, error focus, viewport zoom, reduced motion, narrow layouts, reload, multi-tab changes, and intermittent connectivity. Add integration and end-to-end tests for these real services, beyond the model suite.

The local demonstration is intended to make the proposal reviewable and implementable. Its fictional counts and deterministic timing are not a load test or an estimate of production reliability.

## Manual redirect demo override · 4 December 2026

The user explicitly requested a mock check that succeeds after 10 seconds. Manual Check redirect now records a wall-clock deadline and emits a simulated expected-target success at that deadline. This is a presentation shortcut, not real verification. Automatic scenario polling retains its waiting/error behavior.

Cancel clears the deadline, invalidates the token and pauses polling. Start new check always receives a fresh full 10 seconds. Reload during a pending check preserves its original deadline and waits only the remaining time; no result is accepted before that deadline. Deleting or resetting invalidates the operation. Legacy saves have no timed-demo deadline.

Step 4 keeps a stable Confirm the redirect title. Its status and action are left-aligned within that same numbered row. Pending shows one spinner/status and Cancel, which receives keyboard focus on a manual start. There is no separate two-column future-information section or duplicate disabled checking action.

### Customer reassurance restored

User-specified product copy on 4 December: check every 60 seconds; redirects usually take up to 24 hours; email next steps if still unconfirmed then. Keep this reassurance inside step 4 during idle, checking and waiting. The 10-second acceptance is only a mockup timing shortcut and belongs in developer notes, not customer-facing step copy. Paused checks must say paused. This is the user's proposed service promise, not independently verified host timing. The static prototype still sends no emails; production needs background polling and email delivery.

## Dynamic-ad placement revision

The 5 December UI revision changes only dynamic-ad placement. The latest repository PRD was read at `6a42116`; the Claude artifact URL could not be retrieved by the web reader, so the user's complete change list and updated local PRD are the operative sources. The PRD page title is already updated; browser title and developer handoff use “Podcast import, without the fear and friction”. The existing workspace title remains Import podcast.

`derived(state).hasDynamicAds` includes dynamic and mixed ads. `autoAdBreaks` is true unless manual placement is chosen without Skip. `manualAdBreaks`, `adBreaksUpload` and `adBreaksSkipped` govern the optional branch. No import begins until the final Import action. A new source, reset or deletion clears the manual choice.

**Step 2b is deliberately blank.** The user explicitly said the existing CSV process must not be touched. The screen shows only a grey Current upload process / Unchanged placeholder plus Back, Skip and Continue. It contains no CSV download, validation, file input or processing code. Continue simulates returning from the unchanged process with completion metadata, then advances to Review. In production, that callback must come from the existing valid-upload completion; this prototype does not replace or relax its validation. Back retains the checked opt-out. Skip uses automatic placement.

Automatic completion sets `adBreaksStatus=pending`, an epoch `adBreaksReadyAt` 24 hours ahead, and a simulated-clock deadline. The pending message includes the stored ready-by date and email promise. Readiness can be previewed through Scenarios; the ad-breaks-ready notification is a placeholder, never an actual send. Manual accepted sheets finish without the automatic-placement promise. Legacy imported shows remain unchanged. Production must store real episode markers and run asynchronous placement, deadline monitoring and email delivery.

Validation receipts: `qa/design-dynamic-ads-20261205.md` and `qa/dynamic-ads-qa-20261205.md`. The final review covers the blank placeholder and branch transitions. An earlier functional CSV reconstruction was discarded at the user’s explicit direction; its upload checks are not claims about the shipped interface.

## Reset experience · 5 December 2026

The sticky prototype toolbar includes a prominent **Reset experience** button. It immediately starts the default happy flow at Find your podcast, clears demo progress and answers, cancels pending callbacks, clears scenario URL parameters, saves the fresh state and focuses the podcast search. This is a reviewer control for fictional browser data, separate from Delete podcast and Restart this scenario. No confirmation dialog is needed. The public preview allows anyone with its link, as explicitly requested by the user on 5 December.

## External host page placeholder · 7 December 2026

Open Buzzsprout represents the external Buzzsprout redirect settings page, where the creator sets up the redirect. It is not a help article or a recreated host form. The same boundary uses the selected host name and logo for Libsyn. Show a neutral external-page placeholder and Back to beehiiv only. No destination field, validation, Save action, host confirmation or automatic verification is triggered by opening or closing it. The separate Check redirect action retains the user-requested 10-second simulation. The Open the guide action remains separate. This supersedes the earlier simulated host-settings form and its save-triggered check.

Open the guide links directly to the selected host’s official support article in a new tab, without an intermediate beehiiv instructions dialog. Buzzsprout and Libsyn support destinations were text-verified on 7 December 2026. Opening a guide does not change redirect state.

## Notification center and host-retention reminder · 7 December 2026

The header bell opens a compact, non-modal popover aligned beneath it. Import completion always creates an inbox item, whether the import screen stays open or the user leaves it. Redirect completion creates a separate item. Opening the inbox marks existing items read; later arrivals remain unread. Seen IDs survive reload and reset clears them. Rows return to the show overview. Escape, outside click and keyboard traversal dismiss the panel; Escape and keyboard-edge dismissal return focus to the bell. Preferences is an explicitly out-of-scope handoff, not a functional settings screen.

After redirect confirmation, a distinct amber callout says “Keep Buzzsprout active for at least 3 weeks after the redirect.” Its body asks users to confirm their podcast app listings have updated before closing their account. Other hosts use qualified retention guidance instead of inheriting Buzzsprout’s three-week requirement.

Evidence: the live beehiiv empty notification inbox was inspected on 7 December 2026. It uses a right-aligned bell popover, white surface, 6px corners, a compact Notifications header and settings control, without a dimmed backdrop. Populated row treatment was visually inspected in `archive/raw/product/articles/13062132039959/img04.png`, associated with the official “How to manage your notifications from beehiiv” article, updated 22 September 2026. That article date does not establish the screenshot capture date. The live account had no populated notifications; podcast-specific copy and icons are our extension of the observed pattern, not a claim that these exact notifications already exist in production.
