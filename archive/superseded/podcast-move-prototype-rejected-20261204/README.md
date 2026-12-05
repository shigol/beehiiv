# Podcast move prototype

> **Status, 5 December 2026:** Rejected. Eugene saw this prototype on 4 December 2026 (artifact https://claude.ai/artifact/Aoyjad2kJDvUBFzZ98QCwt) and said: "The design looks very bad. Stop doing it." Kept for history only. Do not build on it. The current flow is defined in [the PRD](../../../case/experiments/podcast-import-flow.html).


A working prototype of the podcast import flow defined in [the PRD page](../../../case/experiments/podcast-import-flow.html), built inside a reconstruction of the beehiiv app shell. It covers steps 1 to 6 of the PRD, every error message in the PRD, every state of the redirect check, and four email previews.

This is a design and behaviour reference for development. It uses fictional shows and does nothing real: no import, no redirect, no email, no charge.

## How to run it

1. In this folder, run `npm start`. It serves the folder at http://127.0.0.1:4319/index.html.
2. Run `npm test` for the rules in `model.js` (11 tests).
3. Use the dark pill at the bottom. "Cases" jumps to any moment in the PRD. "Emails" shows what beehiiv would send. "Restart" starts over.
4. Any case has its own link: add `#case-<id>` to the address, for example `#case-blocked` or `#case-s5-notfound`. The ids are in the `CASES` list in `app.js`.

## Files

| File | What it holds |
|---|---|
| `index.html` | The app shell: sidebar, top bar, page area, dialogs. Content only; the artifact host adds the document wrapper. |
| `styles.css` | All styles. Colours and sizes come from the component library's reconstruction tokens. |
| `model.js` | The rules, with no DOM: message order, ads answers, import plan and progress, redirect check outcomes, dates and plurals. |
| `app.js` | Screens, copy, timing and the prototype controls. |
| `test/model.test.mjs` | Tests for every rule in `model.js`. |

## The rules it follows

1. Step 1 shows one message at a time: the first that applies, in the PRD's order. The checks run as soon as a show is picked.
2. Picking a different show resets the checks and answers. Going Back keeps them.
3. Step 2 asks only about paid episodes (default No) and ads. Baked in and Dynamic can both be on. None turns the others off. The dynamic ads check can pre-select Dynamic, but never after the person has answered.
4. Step 2 shows no plan warnings. Plan limits show later, when a feature is turned on.
5. Nothing is copied before "Import my 312 episodes". Episodes the RSS marks as AAC are listed before the click and do not block the rest.
6. Closing the window during the import only hides it. The show page shows the progress.
7. A stopped import keeps what it copied. "Try again" brings over the rest.
8. Only a redirect we find unlocks publishing and the podcast apps. Before 24 hours, "not found" is shown as waiting, never as an error. beehiiv also checks every minute without a click.
9. After the redirect, the page says to keep the old host account for three weeks. That is Buzzsprout's own guidance, not a rule for every host.

## What is observed, reconstructed or proposed

- Observed in the live product on 4 December 2026: the sidebar labels and order, the Distribution tab's app list and copy for the first six apps, the "Live" badge, the RSS address pattern. Source: [the captures](../../../archive/raw/product/podcast-import-wizard-20261204/README.md).
- Reconstructed: colours, radii, spacing and type. They come from [the component library tokens](../../../sites/beehiiv-component-library/dist/tokens.css), which are estimates, not beehiiv's production tokens.
- Proposed: the whole flow, from the PRD. Four edge cases go beyond the PRD and are marked "Proposed" in the Cases list: no redirect after 24 hours, a redirect that points somewhere else, a show where every episode is AAC, and the plan note on Lite.
- Assumed: the descriptions for iHeartRadio, Amazon Music and TuneIn, and where hosts other than Buzzsprout keep the RSS. "Usually within an hour" is the PRD's own assumption.

## Review record

Reviews by AI reviewers, not by beehiiv staff. See `qa/` for each round's findings and what changed.

## Bottom line

The prototype runs the whole PRD flow inside the beehiiv app, from search to the redirect, with all 11 PRD error messages and every redirect check state. It is a reference for development, built on reconstructed beehiiv tokens and fictional data, and it does nothing real.
