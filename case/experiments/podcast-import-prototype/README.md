# Podcast import prototype

[Prototype site](https://beehiiv-podcast-import.evgeny-shigol.chatgpt.site) · [Hosted developer overview](https://beehiiv-podcast-import.evgeny-shigol.chatgpt.site/handoff.html) · [Review records](qa/)

The current source embeds import inside the workspace menu, header and footer, following the user's explicit revision to the PRD's modal presentation. Older modal screenshots and version-1 approvals are historical evidence. The 5 December revision adds automatic dynamic-ad placement, an optional placeholder for the unchanged manual CSV process, conditional summary copy and a persistent 24-hour processing deadline. See the [deployment receipt](docs/DEPLOYMENT.md) and [current QA receipt](qa/qa-v3.md) for the exact served build and verification limits.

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

1. Type at least **3 characters** of **The Weekly Build**. Results appear automatically after a short pause. Choose a result, then select **This is my show**. The second result, **The Weekly Builder**, demonstrates a different show identity.
2. Confirm premium content and advertising. Both baked-in and dynamic advertising can be selected; None is exclusive. A dynamic-ad suggestion is correctable.
3. Review what moves. Import creates a copy. Historical analytics and video remain at the old host.
4. Start the import. Select **Back to podcasts**, or use Podcasts/Shows in the workspace, to view the list while local work continues. Resume returns to the saved step; a completed show has a View show action. Reload resumes locally saved progress.
5. On the show page, copy the demo RSS. Open host shows a placeholder for the external redirect settings page. Return to beehiiv and select **Check redirect** to run the separate confirmation simulation. The detector must confirm the redirect before publishing and app connections unlock.

**Scenarios & controls** exposes 25 fixtures. Change scenarios to explore gates, errors, exclusions, retries, and redirect outcomes. This resets the local demo. **Simulate blocker resolved** represents the source host or feed being repaired; it does not repair a real source. Advance the demo clock to test the one-minute check and 24-hour reminder without waiting.

You can start a fixture with `?scenario=interrupted`, `?scenario=unsupported`, or any ID in [model.js](dist/model.js). A valid scenario link initializes that fixture; the address is then cleared so subsequent reloads resume saved state.

To remove the local demo show and start again, open **More podcast options → Delete podcast** on the show page. A running or interrupted import offers **Discard import** on the Podcasts list. Both require confirmation and initially focus the keep action. Confirming clears the local show and setup, preserves the current demo plan, and returns to an empty import search. It does not delete a real podcast or change its host or apps. These restart paths are user-requested additions to the original PRD.

Short transitions mark selected results, step changes, progress, dialogs and verified success. Keyboard use and reduced-motion preferences suppress the added movement; the controls and state changes do not wait for animations.

## What is real in this prototype

Buttons, inputs, local persistence, form validation, conditional copy, import accounting, retry state, notification previews, and the redirect lock work locally. The import model records stable fictional episode IDs and retries only the outstanding set. No real feed is downloaded, hosting account opened, subscription purchased, redirect installed, episode published, or email sent.

All search results are fixtures. A public-looking HTTP(S) address resolves a fictional show; it is not validated against the internet. Import progress runs while this page is open. Closing the browser pauses it; reloading resumes saved progress. Browser timer throttling means this page is not a reliable background scheduler. Storage failure can prevent resume, and local storage is not an account-wide job store.

After a verified redirect, New episode, show settings, navigation outside podcasts, and app connection buttons explain the handoff to existing product flows. They do not simulate a successful downstream publication or account connection. Email delivery is outside the PRD implementation scope; notification previews make the intended events inspectable.

The six podcast-destination marks are genuine files bundled from the platforms' official sites/CDNs. [Platform asset provenance](qa/platform-assets.md) records their sources, hashes and rendering limits. Show names and cover artwork remain fictional. Platform marks identify destinations; they do not imply connected accounts or endorsement.

## Developer handoff

- [Implementation guide](docs/IMPLEMENTATION.md): state transitions, recovery, event contracts, production dependencies, and bounded decisions.
- [Agent instructions](CLAUDE.md): how to extend the prototype without losing scope or evidence boundaries.
- [Product round 1](qa/product-round1.md): acceptance matrix and interpretation of ambiguous PRD requirements.
- [Product round 2](qa/product-round2.md): independent product audit of the implementation.
- [Product round 3](qa/product-round3.md): historical version-1 product approval, superseded for the revised interface.
- [Product round 5](qa/ux-product-round5.md): revision-2 copy and error-state repairs before embedding.
- [Product round 6](qa/product-round6.md): embedded-workspace source review and repair disposition.
- [Model tests](qa/model.test.mjs): executable state invariants.
- [Version-1 QA receipt](qa/qa-final.md): historical browser paths and source hashes. Its approval and test count do not validate later revisions; read newer records in the QA folder for changed-build coverage.
- [Library receipt](qa/library-source.json): hashes of the vendored design primitives.

The fake show names, episode titles, artwork, counts, plan allowances, and notification text are demonstration data. Commercial details must be verified before production. Neither these fixtures nor a working prototype establish feature demand, conversion uplift, or a causal outcome.

## Reset experience · 5 December 2026

The sticky prototype toolbar includes a prominent **Reset experience** button. It immediately starts the default happy flow at Find your podcast, clears demo progress and answers, cancels pending callbacks, clears scenario URL parameters, saves the fresh state and focuses the podcast search. This is a reviewer control for fictional browser data, separate from Delete podcast and Restart this scenario. No confirmation dialog is needed. The public preview allows anyone with its link, as explicitly requested by the user on 5 December.

Open the guide links directly to the selected host’s official support article in a new tab, without an intermediate beehiiv instructions dialog. Buzzsprout and Libsyn support destinations were text-verified on 7 December 2026. Opening a guide does not change redirect state.
