# Product review, round 1: podcast import prototype

Date: 4 December 2026. Reviewer: independent AI Head of Product perspective, not a beehiiv employee. Status: requirements review before implementation. No runtime, browser, or user test is claimed.

Source: the complete [current PRD](../../podcast-import-flow.html), read as HTML and as its full extracted visible text at repository commit `2a6dd01`. Also read root `CLAUDE.md` and the [component library instructions](../../../../sites/beehiiv-component-library/CLAUDE.md). The linked Claude artifact is the presentation destination supplied by the user. This review uses the current repository copy and does not independently establish that the remote artifact has identical content.

Confidence: high for what this PRD requests. The PRD's product facts, commercial limits, detection feasibility, forecasts, and timing assumptions are not independently validated by this requirements review. Proposed decisions below resolve gaps for the local prototype; they are not established beehiiv behavior.

## Product outcome and scope

An intending podcast owner can find the right show, understand what can be copied, import those episodes, recover incomplete work, and understand how to complete and verify a redirect. Import completion and a completed move are separate outcomes. Neither proves that every listening app has refreshed its cached feed.

The prototype must demonstrate the whole proposed journey and every recovery path needed to interpret it. It must not become a real importer, payment flow, redirect service, email sender, or podcast publisher. Public help links are evidence and guidance. Any plan upgrade, import progress, polling, notification, and post-redirect action in the prototype must remain simulated, with the scope stated outside the main customer task.

The production implementation boundary ends with an observed redirect and the existing show controls becoming available. New episode composition, distribution integrations, payment, and email design are outside this PRD's first release. The prototype still needs honest destinations for those controls rather than dead buttons.

## Requirements and state acceptance matrix

State IDs are proposed stable identifiers for the developer handoff and tests. They are not product labels. All rows are required for the prototype unless explicitly called an integration boundary. A deterministic scenario selector may make rare states reachable without requiring real network failures.

### Find and identify the show

| State ID | Trigger and requirement | Acceptance and next action |
|---|---|---|
| FIND_EMPTY | First entry, PRD step 1 | Show a labeled search/link field, purpose, and close action. Submission of empty or whitespace-only text produces an inline request and does not start a lookup. |
| SEARCHING | Valid search submitted | Announce work. Prevent repeated concurrent requests for the same query. Preserve the query. A later query invalidates an earlier response. Closing does not select a result. |
| RESULTS | Matching public shows returned | Identify each result by title, image or fallback, host when known, and count when available. Similar names are distinguishable. Selection alone does not import. Confirmation identifies the chosen show. |
| RESOLVING | A show or supported directory link is selected, or RSS is pasted | Resolve the canonical public feed and read metadata before advancing. Show a recoverable loading state. Keep the selected identity visible. |
| METADATA_READY | Feed read succeeds | Record host, current visible episode count, audio/video findings, and provenance. Later steps reuse these values. Do not ask the legacy host, count, or format questions. |
| BLOCK_DUPLICATE | Selected show already belongs to this beehiiv account | No second import. Open the existing show, including its actual incomplete-import or redirect state if relevant. Title similarity alone must not establish identity. |
| BLOCK_CAPACITY | Account cannot host another show | Explain capacity and preserve the picked show. Prototype upgrade opens a clearly scoped plan simulation. Successful simulated upgrade rechecks capacity and continues from the selected show. Cancellation returns without discarding it. No real billing. |
| WARN_UNKNOWN_REDIRECT | Host cannot be identified or no supported redirect instructions are known | Show uncertainty, not a categorical claim that redirect is impossible. Provide a copyable support note and an explicit import-anyway route. Import-anyway records acknowledgement for this feed, not every future feed. |
| UNKNOWN_REDIRECT_ACKNOWLEDGED | User chooses import-anyway | Preserve the unresolved host status through review and the show page. Do not substitute Buzzsprout instructions or imply listeners will move automatically without a redirect. |
| ERROR_YOUTUBE | Pasted link is a YouTube URL | Explain that a host's podcast feed is needed. Keep or select the entered value for correction. RSS-help opens usable guidance and returns to the field. No accidental media import. |
| NO_RESULTS | Valid search has no match | Show the searched name and offer correction or RSS entry. A no-results state is different from a provider/network error. |
| FEED_MISSING | Feed address is absent, moved without a resolvable destination, or unavailable with a definite missing response | Explain that the address could not be found. Provide RSS-help and editing. Do not classify a timeout as a missing feed. |
| HOST_UNAVAILABLE | Host times out or temporarily fails | Preserve the feed and offer retry. Explain that the old show was not changed. Do not claim that no action is ever needed or that the problem is definitely temporary. |
| HOST_BLOCKED | Access response establishes a block | Provide a prefilled host-support note, copy success and copy-failure fallback, retry, and replacement feed. Do not send the note automatically. |
| PRIVATE_FEED | Authentication or privacy prevents access | Request the public feed. Do not accept credentials or silently fall back to a private subscriber token. A premium show may still have a public feed. |
| FEED_LOCKED | Feed includes a supported migration-lock signal | Explain the lock, show verified host guidance if available, and offer retry. Unknown hosts get a support note, not an invented settings path. |
| EMPTY_FEED | Parsed feed contains no episode items | Explain the absence of episodes and let the user replace the feed. No empty import job and no successful-copy claim. |
| INVALID_FEED | Address returns malformed XML, HTML, or a non-podcast response | Proposed essential recovery. Preserve the address; explain what could not be read and offer a corrected RSS or retry. It must not become EMPTY_FEED merely because parsing failed. |
| LOOKUP_SERVICE_ERROR | Directory provider, local fixture service, or resolver fails independently of the host | Proposed essential recovery. Distinguish service failure from no matches. Keep the query, offer retry or direct RSS, and prevent stale results appearing after recovery. |
| REPLACE_FEED | User changes the chosen show before importing | Clear old feed-derived identity, unsupported-episode results, dynamic-ad suggestion, and unknown-host acknowledgement. Preserve user answers only after an explicit same-show identity match. Never attach one show's answers to another by accident. |

### Confirm the questions

| State ID | Trigger and requirement | Acceptance and next action |
|---|---|---|
| QUESTIONS_UNDETECTED | Successful feed read without a dynamic-ad suggestion | Show pinned identity. Premium defaults to No as the PRD specifies. Ad choice has no preselection. Continuing requires an explicit ad answer under the bounded decision below. |
| DAI_SUGGESTED | Sampling finds differing audio | Prefill Dynamic with an explanation that this is a suggestion. The user can correct it. Do not treat different bytes as conclusive proof of an ad technology. |
| DAI_UNAVAILABLE | Sampling fails, is inconclusive, or exceeds the time budget | Continue to the same questions without a preselection. RSS lookup success is not blocked by this optional heuristic. Do not imply that no dynamic advertising exists. |
| QUESTIONS_PREMIUM_YES | User indicates subscriber-only episodes | Retain the public-feed boundary. Import remains available if show capacity permits. Do not imply private episodes, paid memberships, or payment relationships will automatically transfer. |
| QUESTIONS_ADS_COMBINED | Both baked-in and dynamic advertising apply | Bounded decision: allow both positive types and make None mutually exclusive. This preserves valid mixed monetization rather than forcing a false answer. |
| QUESTIONS_USER_CORRECTED | User changes the suggested or default answer | Manual choice wins over late detection. Back and forward retain it. A repeated async result must not overwrite an explicit correction. |
| QUESTIONS_BACK | Back to find/confirm the same show | Preserve identity and answers. Nothing has been imported. Returning does not trigger a second lookup unless the identity or feed changed. |
| WEBSITE_BLOCK_FOUND | beehiiv's own site inspection finds a matching feed block | No extra question. Record a proposed update only for blocks that reference the old canonical feed. Apply after a usable imported show exists; report success or failure accurately. |
| WEBSITE_BLOCK_ABSENT | No matching feed block found | Ask nothing and make no website change. An inability to inspect is not proof of absence. |
| WEBSITE_BLOCK_UPDATE_FAILED | Copy succeeds but the related website update fails | Proposed recovery: show a non-blocking follow-up with retry/manual guidance. Do not call the website updated. Keep episode and redirect progress intact. |

### Review the copy before commitment

| State ID | Trigger and requirement | Acceptance and next action |
|---|---|---|
| REVIEW_ALL | All visible feed episodes are eligible | Pinned show and count match the chosen feed snapshot. State that copying does not redirect listeners. Explain that historical statistics remain on the old host. Show the video limitation only when applicable. Include ownership/licence confirmation adjacent to the import action. |
| REVIEW_PARTIAL | Some episodes are known to be unsupported | Display eligible and excluded counts separately. Use the eligible number in the action label. Show the reason and an inspectable episode list with titles, format/reason, and suggested recovery. Known exclusions do not block eligible work. |
| EXCLUDED_EPISODES_OPEN | User selects See which | Details are keyboard usable and can be closed without losing review choices. Long lists remain inspectable. The displayed total reconciles with the review counts. |
| REVIEW_NONE | All feed episodes are unsupported | Proposed essential boundary: no “Import 0” action and no success claim. Explain the absence of eligible content, show the episode list, and allow another feed or supported-file guidance. |
| REVIEW_PREMIUM | Premium answer is Yes | Do not promise that private episodes or subscriber entitlements are included if the public feed cannot expose them. Explain feature activation requirements later, while retaining this answer for handoff. |
| REVIEW_UNKNOWN_HOST | Import-anyway was acknowledged | Carry the unknown redirect limitation into the commitment summary. The user can return and change the feed. Generic wording names the old host only if known. |
| REVIEW_REFRESH_REQUIRED | Eligibility or show identity changed since preflight | Proposed production guard: re-present changed counts or a new blocking condition before commitment. Do not silently use the old button count. Prototype scenario should demonstrate at least one changed eligibility outcome or document this server contract. |
| IMPORT_COMMITTING | Explicit import click | Disable duplicate submission, bind the job to a stable show identity and operation key, and display the committed eligible count. Repeated clicks and retries must not create new shows or duplicate episodes. |

### Import and recover

| State ID | Trigger and requirement | Acceptance and next action |
|---|---|---|
| IMPORT_PENDING | Job accepted but not yet transferring | Distinguish accepted work from copied episodes. Show job status and a way to leave and return. Do not display fabricated completed progress. |
| IMPORT_RUNNING | Episode transfer progresses | Show completed eligible episodes over eligible total. Progress is monotonic for one job and never exceeds the total. The previous host stays unchanged. Percent and counts agree. |
| IMPORT_PARTIAL_FAILURE | Job stops after some eligible episodes transfer | Show copied count, failed/pending count, and previously excluded count separately. Keep copied episodes. Offer retry of the remainder. The failure message is specific enough to distinguish import interruption from redirect state. |
| IMPORT_RETRYING | User retries incomplete work | Resume the same job. Do not reset copied count to zero or copy completed episodes again. Suppress double retries. Retry failures retain the latest committed progress. |
| IMPORT_FAILED_BEFORE_COPY | Job fails before any episode transfers | Proposed essential case: show zero copied and preserve the show and review decisions. Retry does not need another discovery flow. |
| IMPORT_COMPLETE | Every eligible episode is copied | Open the show page if the flow is visible. State actual counts, including exclusions when present. Never say all original episodes were imported if some were knowingly skipped. Keep redirect pending and publishing locked. |
| CLOSED_RESUMABLE | Close the flow during any draft or active job | Close is not cancellation or deletion. Reopening restores the same draft/job and its progress. Background completion does not force-navigation over another task. Refresh must not create a new import. |
| BACKGROUND_RESULT_AVAILABLE | Job completes or fails while hidden | Show the accurate resumed state and a local notification/history entry when the user returns. No promise of delivered email in this version. The production notification event is recorded as an integration contract. |
| RESUME_STORAGE_UNAVAILABLE | Browser state cannot be persisted or is corrupt | Proposed local-prototype boundary: report the limitation, retain in-memory state where possible, and do not claim that closing the tab will preserve it. Offer a controlled restart, never silent duplicate creation. |

### Redirect, verify, and finish the scoped task

| State ID | Trigger and requirement | Acceptance and next action |
|---|---|---|
| REDIRECT_READY | Eligible import complete | Show one of three checklist tasks complete. New episode and app setup stay locked. Provide destination RSS, copy action, verified host route, host guide, and Check now. No redirect is performed by this prototype. |
| REDIRECT_READY_UNKNOWN | Imported show has an unknown or unsupported redirect host | Show generic copy/support guidance and a check action. Keep publishing locked until an actual simulated verifier result confirms the destination. Do not fabricate a host-specific tab or claim the host cannot redirect. |
| RSS_COPIED | Copy succeeds | Show short confirmation. Copied content is the destination RSS, not the source. A copy failure offers selectable text and never says Copied. |
| REDIRECT_CHECKING | Manual or background check begins | Show that verification is in progress. Coalesce simultaneous manual/automatic checks. No unlock while a result is pending. A later response cannot replace a newer confirmed state. |
| REDIRECT_WAITING | Valid check finds no redirect before 24 hours | Neutral waiting state, old-host continuity, next check opportunity, and guide. No failure warning or guaranteed one-hour completion. Manual checking remains available. |
| REDIRECT_OVERDUE | No confirmed redirect 24 hours after eligible import completion | Show practical next steps and support guidance without claiming the show is broken. Continue checking. The notice appears once per transition, not once per poll. No email delivery claim. |
| REDIRECT_VERIFY_ERROR | Timeout, blocked response, or verifier failure | Proposed essential distinction: report inability to check, preserve last trustworthy status, and allow retry. A failed check is not evidence that no redirect exists. Do not unlock or claim host continuity based on an unknown response. |
| REDIRECT_WRONG_TARGET | Old feed redirects somewhere other than this show's destination | Proposed essential failure: identify a destination mismatch and recovery path. Do not treat any redirect as success. Do not expose private URLs or tokens in general notices. |
| REDIRECT_FOUND | Verifier confirms the old feed redirects to this show's expected new feed | Persist confirmed timestamp and destination. Mark two tasks complete, unlock new-episode entry and app controls, and stop pending/overdue notices. Copy says the redirect was found; it must not assert that every app or listener has switched already. |
| POST_REDIRECT_PLAN_BLOCK | Existing commercial restriction still blocks a newly available feature | Keep redirect confirmation true. Distinguish completed migration verification from plan-dependent feature access. Explain the applicable feature restriction without retroactively marking the import failed. |
| POST_REDIRECT_BOUNDARY | User activates new episode or an app integration | Provide a meaningful scoped handoff/preview and a return path. Do not simulate a completed real connection, payment, or publication. Nine app slots are not nine successful migrations. |
| APP_SETUP_EXPANDED | User selects Show 3 more | Reveal the remaining configured destinations and permit collapse if provided. Counts reflect known setup states; no automatic 3-of-3 completion when redirect is found. |
| OLD_HOST_RETENTION | Redirect found and host-specific retention guidance is shown | Base any date on the confirmed redirect date and a verified host rule. For Buzzsprout the PRD cites at least three weeks. Do not hard-code 25 December or universally advise cancellation after 21 days. |

### Shared flow requirements

| Requirement ID | Acceptance |
|---|---|
| CROSS_INPUT_PRESERVATION | Back, close, error, retry, guide opening, plan dismissal, and copy failure do not lose deliberate choices. Reset is explicit and its consequences are explained. |
| CROSS_SINGLE_ERROR | Only the highest-priority actionable blocking message is shown at a time. Supplemental field labels and context may remain. The precedence decision below governs only facts that are known. |
| CROSS_ASYNC_IDENTITY | Each lookup, detector, import job, and redirect check is bound to feed/show identity. Late results from an abandoned show cannot change the current show. |
| CROSS_PROGRESS_ACCOUNTING | Total feed snapshot = eligible + excluded. Eligible = copied + outstanding during work. At completion, outstanding = 0. Failed attempts do not increase copied twice. |
| CROSS_LOCAL_ISOLATION | Fictional data and scenario controls are clearly scoped outside the customer task. No live import, redirect, email, payment, publishing, or authenticated external writes. |
| CROSS_ACCESSIBLE_RECOVERY | Keyboard users can select results, answer questions, inspect exclusions, copy with fallback, open/close dialogs, retry, and reach post-import status. Focus returns appropriately and async feedback is announced without poll spam. |
| CROSS_NARROW_LAYOUT | Long show names, host names, URLs, episode titles, and messages wrap. Main actions and status remain usable on a narrow screen and at zoom. No horizontal page scroll is required for the task. |
| CROSS_REVIEW_EVIDENCE | Each implemented state maps to this matrix and a repeatable scenario. Final committee claims name the tested build. No actionable findings means none remain in the defined inspected scope, not proof of universal usability. |

## Bounded decisions needed before runtime implementation

These decisions are recommended defaults, not requests for discretionary user approval. Record the selected choice in the developer handoff. Changing a stated PRD behavior should remain visible as a deliberate clarification.

| Decision | Conflict or omission | Recommended boundary |
|---|---|---|
| D01: Email promises | Steps 4 and 5 promise emails. The final section explicitly excludes email work. | Provide in-product status and local notification history. Document four future email-event contracts without sending or designing a real lifecycle campaign. Remove unconditional email promises from this prototype's customer copy. |
| D02: Closed browser behavior | A local browser prototype cannot run a reliable server job or minute polling with the browser closed. | Persist a simulation snapshot and resume deterministically on reopening. Explain this in the surrounding prototype notes. Production requires a durable background worker and persisted job state. Do not claim browser timers are that worker. |
| D03: Error precedence | PRD lists account/host blockers before feed errors, but identity and host may be unknowable until resolution succeeds. | Resolve identity first. When duplicate, capacity, or host facts are known, apply their PRD order. Otherwise show the feed-resolution failure, never an invented upstream blocker. After correction, re-evaluate the full order. |
| D04: Premium question branch | Heading says one or two questions. Requirements say ask premium and ads; no rule says premium Yes hides ads. | Ask both. Premium and advertising can coexist. Do not copy the old wizard's premium-dependent branch. |
| D05: Ad choice cardinality | Storyboard uses one segmented choice. Real baked-in and dynamic ads can coexist; no PRD requirement explicitly rules that out. | Permit both ad types with exclusive None. Mark this as a product clarification. If single-select is retained, require a stated business rationale and a recoverable mixed-ad answer. |
| D06: Dynamic detection confidence | Different audio slices suggest variation but do not prove dynamic ads; unchanged samples do not prove absence. | Treat the result as a correctable suggestion. Sampling failure or no variation leaves no choice selected. Never block lookup or overwrite a manual answer. |
| D07: All episodes versus public-feed scope | The page promises all episodes, but private items and paginated/truncated feeds may be absent. | Say the number found in the checked feed, and the eligible number being copied. Warn about known private content and avoid asserting unseen archive completeness. |
| D08: Partial eligibility versus interrupted job | PRD has both 309 of 312 eligible and 214 of 312 transferred. Mixing these creates misleading completion. | Separate excluded-at-preflight from failed/pending import episodes. Retry only pending eligible items. Completion means all eligible items, with a retained exclusions notice. |
| D09: Zero eligible items | Partial unsupported files are non-blocking, but the zero-eligible case is unspecified. | Block an empty import with supported-file guidance and a change-feed action. |
| D10: Feature plans versus show capacity | Import stays open on Free, yet capacity can require upgrade; premium and dynamic features have later plan requirements. | Treat show capacity as a pre-import gate. Treat monetization capabilities as later feature gates. Do not charge to copy episodes merely because the answers include premium or dynamic ads. |
| D11: Commercial figures | PRD names Lite show/download limits and a Free download cap. They may change. | Treat them as dated PRD assumptions until current official verification. Keep prototype plan values in one configurable fixture. Do not manufacture a checkout or represent a simulated upgrade as payment. |
| D12: Confirmed redirect versus universal migration | Storyboard says listeners now hear beehiiv immediately on detection. App caches and distribution refresh are not verified. | Confirm the redirect and unlock the intended controls. Explain that listening apps follow the redirect on their own schedule. Do not assert universal completion. |
| D13: One-hour timing | The PRD itself calls the time an assumption. | Omit it as a guaranteed ETA. Use neutral waiting language and the defined 24-hour escalation threshold. |
| D14: 24-hour anchor | Text says first 24 hours; notification table says after import. | Start at eligible import completion. Repeated manual checks and reopening do not reset the clock. Changing the selected feed creates a different operation. |
| D15: Verification success | PRD does not define which HTTP signals constitute successful redirect. | Model a verifier result that confirms this old feed reaches this expected new feed; any redirect is insufficient. Developer contract must define permanent redirect, chain handling, loops, target identity, and transient failures before production. |
| D16: Existing website block | PRD says point an existing block to the new show but does not define commit time, exact matching, or failure. | Update only an exact matching old-feed reference after usable import completion. Preserve unrelated blocks. Keep website update failure separate from episode import and redirect success. |
| D17: Scope after redirect | Step 6 says existing behavior is outside scope, yet its controls are visible in the full experience. | Provide a clear, functional boundary view for new-episode and app actions. No fake connections or dead buttons. Do not build a second full publishing product. |
| D18: Existing imported show | Duplicate blocker could open a partially imported show, not necessarily a completed one. | Route to its persisted job status and recovery actions. Never duplicate it to reach the happy path. |
| D19: Retry and repeated submission | PRD promises bringing over the rest without specifying identity. | Commit one operation key per selected show import. Keep stable episode identities. Retries reuse that key and transfer only unfinished eligible work. |
| D20: Cancellation terminology | PRD offers window close, not destructive import cancellation. | Closing hides the flow. Do not add a Cancel import action that silently deletes copied episodes. Explicit reset belongs only to the outer demonstration controls. |

## Developer handoff contracts

These are proposed implementation contracts, not verified beehiiv internal APIs:

- **Feed identity:** canonical feed URL, resolved host identity or unknown, directory identity where available, selected show metadata, and observation time. Avoid deduplication by title alone.
- **Preflight snapshot:** stable episode keys, visible total, eligible keys, excluded keys and reasons, format findings, dynamic-ad suggestion with status, and account-capacity result. Immutable after commitment unless the user reviews a changed snapshot.
- **User decisions:** premium answer, ad choices, manual-override flags, unknown-host acknowledgement bound to the feed, and ownership confirmation at import commitment.
- **Import operation:** operation key, show ID, committed snapshot, lifecycle status, copied episode keys, outstanding keys, latest failure, attempt count, start time, and completion time. A duplicate request returns the same operation result.
- **Website update:** matching block IDs and old references, attempted new show reference, result, and retry state. No unrelated website mutation.
- **Redirect verification:** source feed, expected destination, observed destination, check sequence, result type, latest trustworthy result, confirmed timestamp, and overdue-notice timestamp. Pending, absent, unverifiable, wrong-target, and confirmed are distinct.
- **Notification events:** import completed, import interrupted, redirect confirmed, and redirect overdue. Each has an operation-scoped deduplication key. An event is not a delivered email.
- **Analytics boundary:** discovery started, show confirmed, blocker shown, import committed, eligible import completed, redirect confirmed, and first genuine publication are distinct events. Exclude scenario resets and synthetic fixture results from production event streams.

## Product measurement and opposing case

The central hypothesis is that clear copy, reduced repeated questions, and visible redirect verification help intending migrators finish. A competing explanation is that content restrictions, account capacity, unsupported hosts, or weak intent dominate, so reassurance alone has little effect. A second risk is that more completed copies inflate an intermediate measure while redirects and real publishing remain unchanged.

For the eventual experiment, count eligible assigned users, committed imports, completed eligible imports, confirmed redirects, and subsequent genuine publication separately. Define assignment and observation windows before launch. Guardrails should include duplicate episodes, lost or inaccessible content, wrong-target redirects, support contacts, misleading completion messages, and blocked existing publishing. The PRD's lift and monetary figures remain hypotheses from its case model, not telemetry proven by this prototype.

A falsifying outcome would be more import commitments with no improvement in confirmed redirects or meaningful publication, alongside higher incomplete jobs or customer confusion. The prototype can test comprehension and flow execution. It cannot establish conversion lift or a causal root cause.

## Round 1 exit criteria

Before implementation is ready for round 2:

1. All mandatory matrix states are reachable through the journey or documented deterministic scenarios.
2. Every bounded decision above is adopted or explicitly resolved in the handoff.
3. The happy path distinguishes copy completion, redirect confirmation, and existing downstream actions.
4. Eligibility and progress counts reconcile; partial retry cannot duplicate copied work.
5. Plan cancellation, unknown hosts, invalid sources, close/resume, and failed verification have concrete exits.
6. The interface makes no real email, payment, background-job, app-connection, or universal-listener-migration claim unsupported by the local simulation.
7. Browser and independent implementation reviews operate on a named build, with defects tracked through repair and retest. Round 1 is not a pass on an implementation that has not yet been inspected.

## Bottom line

The PRD describes a complete discovery-to-redirect journey, including specific import and lookup failures. Its largest ambiguities concern email promises, background work, mixed advertising, plan boundaries, partial completion, and what a detected redirect proves. This matrix makes those gaps explicit so the prototype and developer handoff can be complete without inventing production behavior.
