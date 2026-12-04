# Podcast import prototype

[Try the private prototype](https://beehiiv-podcast-import.evgeny-shigol.chatgpt.site) · [Hosted developer overview](https://beehiiv-podcast-import.evgeny-shigol.chatgpt.site/handoff.html) · [Final QA gate](qa/qa-final.md)

A functional local simulation of the proposed beehiiv podcast import: find a show, confirm its content, copy eligible episodes, recover an interrupted copy, then verify an RSS redirect. Copying episodes and moving listeners are separate steps. Publishing stays locked until redirect verification succeeds.

The source specification is [Podcast import, without the fear](../podcast-import-flow.html), retrieved for this case on 4 December 2026. The design primitives come from [our beehiiv component library](../../../sites/beehiiv-component-library/CLAUDE.md). This is a proposed experience, not an official beehiiv product or a production importer.

The PRD's metrics section was updated during implementation, through commit `30fcef3` on 4 December 2026. Its primary outcome is a new, non-imported episode published within 14 days of import start; import completion and redirect verification are secondary. The customer flow is unchanged. The [implementation guide](docs/IMPLEMENTATION.md#updated-prd-metrics-mapped-to-production-events) maps these outcomes and guardrails to proposed production events and records remaining definition choices. The static prototype measures no real customer outcomes.

## Run and test

From this folder:

```sh
npm start
```

Open `http://127.0.0.1:4318`. No dependency installation is required. Serve the `dist` directory over HTTP; opening `index.html` as a local file does not reliably support ES modules.

```sh
npm test
```

The test command runs the deterministic state model with Node's built-in test runner. A passing model suite does not establish keyboard, responsive, clipboard, or rendered UI correctness. Read the dated [QA records](qa/) for their specific coverage and unresolved findings.

## Try the main journey

1. Search for **The Weekly Build**, choose its result, then select **This is my show**. The second result, **The Weekly Builder**, demonstrates a different show identity.
2. Confirm premium content and advertising. Both baked-in and dynamic advertising can be selected; None is exclusive. A dynamic-ad suggestion is correctable.
3. Review what moves. Import creates a copy. Historical analytics and video remain at the old host.
4. Start the import. Close its window to keep using the simulated dashboard, or reload to resume locally saved progress.
5. On the show page, copy the demo RSS. Open the simulated host settings, paste that exact destination, and save. The detector must confirm the redirect before publishing and app connections unlock.

**Scenarios & controls** exposes 25 fixtures. Change scenarios to explore gates, errors, exclusions, retries, and redirect outcomes. This resets the local demo. **Simulate blocker resolved** represents the source host or feed being repaired; it does not repair a real source. Advance the demo clock to test the one-minute check and 24-hour reminder without waiting.

You can start a fixture with `?scenario=interrupted`, `?scenario=unsupported`, or any ID in [model.js](dist/model.js). A valid scenario link initializes that fixture; the address is then cleared so subsequent reloads resume saved state.

## What is real in this prototype

Buttons, inputs, local persistence, form validation, conditional copy, import accounting, retry state, notification previews, and the redirect lock work locally. The import model records stable fictional episode IDs and retries only the outstanding set. No real feed is downloaded, hosting account opened, subscription purchased, redirect installed, episode published, or email sent.

All search results are fixtures. A public-looking HTTP(S) address resolves a fictional show; it is not validated against the internet. Import progress runs while this page is open. Closing the browser pauses it; reloading resumes saved progress. Browser timer throttling means this page is not a reliable background scheduler. Storage failure can prevent resume, and local storage is not an account-wide job store.

After a verified redirect, New episode, show settings, navigation outside podcasts, and app connection buttons explain the handoff to existing product flows. They do not simulate a successful downstream publication or account connection. Email delivery is outside the PRD implementation scope; notification previews make the intended events inspectable.

## Developer handoff

- [Implementation guide](docs/IMPLEMENTATION.md): state transitions, recovery, event contracts, production dependencies, and bounded decisions.
- [Agent instructions](CLAUDE.md): how to extend the prototype without losing scope or evidence boundaries.
- [Product round 1](qa/product-round1.md): acceptance matrix and interpretation of ambiguous PRD requirements.
- [Product round 2](qa/product-round2.md): independent product audit of the implementation.
- [Product round 3](qa/product-round3.md): closed findings and bounded final product approval.
- [Model tests](qa/model.test.mjs): executable state invariants.
- [Final QA approval](qa/qa-final.md): independent browser paths, multiple repair cycles, source hashes, and verification limits. Twenty-six model checks pass. No blocking defect remained in the exercised prototype scope.
- [Library receipt](qa/library-source.json): hashes of the vendored design primitives.

The fake show names, episode titles, artwork, counts, plan allowances, and notification text are demonstration data. Commercial details must be verified before production. Neither these fixtures nor a working prototype establish feature demand, conversion uplift, or a causal outcome.
