# Product review, round 2

Date: 4 December 2026. Perspective: independent AI Head of Product lens. This is not beehiiv employee approval or customer validation.

**Status: product approval pending the remaining delivery check and final changed-build browser QA.** Three actionable product findings were reported and repaired during this round. The supplied screenshots do not show every error path, and model tests do not replace browser tests.

## Evidence and scope

Read the current PRD in `../podcast-import-flow.html` during round 1 and rechecked the relevant passages for premium/dynamic plans, unsupported content, redirect timing, and host retention. Read all of `dist/app.js`, `dist/model.js`, and `qa/model.test.mjs` for this round. Inspected these supplied rendered artifacts: `01-find-desktop.jpg`, `02-questions-desktop.jpg`, `03-review-desktop.jpg`, `04-show-desktop.jpg`, `05-connected-desktop.jpg`, and `09-review-320.jpg` in `qa/screenshots`. They show hierarchy, wording, and example layout; they cannot establish focus behavior, scroll reachability, or network behavior.

Independently ran `node --test qa/model.test.mjs`: 22 tests passed on the initial reviewed model, then 23 passed after the duplicate-identity repair. Zero failures in both runs. The added regression exercises the second show identity, an existing record, a pending redirect, no new import generation, and no completion notification.

Post-repair files inspected during this round had SHA-256 values:

- `dist/app.js`: `089b9b3639fb49e343ed3d54256c715913cf8b19643d9e68a73d70f9044e3fb3`
- `dist/model.js`: `86e02cc5732b893f6854f929e1857edb8fd7f35bfeea3756180be6563d53f517`

These identify the source snapshot, not an immutable hosted deployment. Later changes need their own receipt.

## Actionable findings and dispositions

| ID | Priority | Reproduction and consequence | Required resolution | Status |
|---|---|---|---|---|
| P2-01 | P1 | Choose the **duplicate** scenario, search, select **The Weekly Builder** (48 episodes), then Open your show. The original handler reset to the complete fixture for **The Weekly Build** (312), changing identity and claiming a confirmed redirect. | Open the selected existing record and its explicit migration state, without creating a new import or assuming success. | **Repaired, code/model verified.** `OPEN_EXISTING` preserves the selected record, marks origin existing, leaves redirect waiting, and does not increment import generation. Dedicated regression passes. Browser recheck remains the parent's final gate. |
| P2-02 | P2 | Complete the unsupported fixture and inspect exclusions. Original guidance said update the source feed and retry, but there is no post-completion retry for preflight exclusions. | Distinguish exclusions from failed copies. After completion, direct the user to convert and add later using the existing episode flow, without implying a nonexistent retry. | **Repaired, code verified.** Completed copy now says convert to MP3 and add later; pre-import copy allows updating the source before importing. Exact format validation remains a documented production dependency. |
| P2-03 | P2 | Complete an audio/Libsyn or unknown-host redirect. Original copy applied the Buzzsprout three-week retention rule to every host. | Use the three-week rule only where sourced. For other hosts, advise following their guidance and confirming listings before closing. | **Repaired, code verified.** Conditional copy now names Buzzsprout for three weeks and uses qualified guidance elsewhere. |
| P2-04 | P1 | Open Developer handoff → implementation guide. At review time the target `dist/handoff.html` did not exist. The user specifically requested a developer-ready handoff, so the prominent link would return a missing page. | Create the hosted handoff artifact from the maintained docs, or change the link to a working guide; verify it from the served build. | **Open delivery check.** Markdown handoff has been written. Parent owns the hosted artifact and final URL check. |

No further material product defect was found in the inspected repaired code. This is bounded by the paths and artifacts above, not a claim that all conceivable service failures are implemented or validated.

## PRD acceptance audit

| Requirement | Evidence / current behavior | Assessment |
|---|---|---|
| Show discovery and identity | Two distinguishable fictional results, name/link/RSS input, metadata resolution, stale-request token rejection | Local interaction implemented. Real directories/RSS parsing deliberately absent. |
| One actionable preflight issue | Model precedence and recovery test; discovery errors before identity resolution | Meets deterministic known-facts display rule. Actual service sequencing is a production design dependency. |
| Duplicate protection | Import guard plus repaired existing-record navigation | Meets bounded fixture acceptance; production must load the real saved record. |
| Capacity versus feature entitlement | Capacity prevents import; simulated upgrade rechecks; premium and dynamic answers remain importable | Correct separation. Production feature authorization cannot rely on `canPublish`. |
| Unknown host | Warning, copyable note, deliberate Import anyway, uncertainty remains in redirect guidance | Implemented. Host action simulation does not prove support. |
| Premium and advertising | Both questions present, ads required, manual override kept, mixed ads and exclusive None | Meets explicit round-1 clarification. Detection is a suggestion, not a claim about a live audio analysis. |
| Back and source changes | Back test preserves same source; query edit invalidates source; new identity resets answers and acknowledgements | Model verified. Parent browser pass must confirm focus and rendered preservation. |
| Review before commitment | Counts, stats/video limitations, rights statement, no batch until Import | Implemented; review screenshots inspected. |
| Partial eligibility | 309 eligible plus three preflight exclusions; all-unsupported blocks Import | Model verified. Exclusions are not incorrectly retried as copy failures. |
| Background progress and retry | Close keeps local work running, reload resumes; interrupted fixture retains 214 then retries 98 in the same batch | Model verified. Browser-close background job is explicitly outside a static simulation. |
| Website block | Feed-block fixture updates only at successful import completion | Success branch modeled. Several-block matching and update-failure recovery are documented production requirements, not completed simulation branches. |
| Redirect actions | Copy fallback, simulated host exact-target validation, manual and periodic checks | Implemented locally. No real redirect is changed or inspected. |
| Lock behavior | Import done alone is insufficient; host-confirmed alone is insufficient; trusted simulated found result is required | Model verified, before/after screenshots inspected. Real trust boundary belongs on server. |
| Waiting versus failure | Under-24-hour waiting, overdue, check error, wrong target remain distinct; checks continue after overdue | Model verified. App-level active timers are not durable background polling. |
| Notifications | Four local event concepts, deduplication, clear no-email label | Scope conflict resolved transparently; email delivery stays out of scope. |
| Post-redirect boundary | Editor, app setup, and other existing product areas use explanatory dialogs; setup remains two of three | Appropriate to PRD's explicit downstream exclusion. No fake successful publication or connection. |
| Host timing claims | No universal one-hour propagation claim; repaired retention wording | Evidence-safe within reviewed code. |
| Presentable developer handoff | README, CLAUDE, implementation guide, model tests, scenario controls, review receipts | Markdown complete; hosted guide link remains the final open delivery check. |

## Decisions and limits that must remain visible

The broad round-1 matrix includes production defense states beyond the 25 demo fixtures: unavailable ad detection, service lookup outages, changed preflight snapshots, failure before any episode copied, corrupt/unavailable persistence, feed-block update failure, and real entitlement errors. They are now called out in the implementation guide. Do not describe every row of that broad matrix as browser-implemented merely because every named fixture initializes.

The proposal's mixed-ad choice is an explicit clarification to the storyboard, not evidence of current beehiiv behavior. Local notification previews resolve the email-scope inconsistency without claiming messages were delivered. A resolved redirect means requests to the old feed point to the expected destination; it does not prove every listener or app has refreshed. Fictional plan allowances and counts remain examples, not current pricing or telemetry.

## Final check needed

Verify the hosted guide link; re-exercise duplicate selection for the second result, exclusion guidance after a completed partial-eligible copy, and Libsyn retention wording on the current rendered build. Final browser QA also owns keyboard/dialog focus, narrow-screen scrolling, reload of pending operations, copy fallback, and all scenario entry routes. Record the actual checked build and outcome. Product approval remains pending those checks rather than inferred from earlier screenshots.
