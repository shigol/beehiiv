# Use the beehiiv component library

This is the design and content reference for Eugene’s beehiiv experiments. The canonical source is `shigol/beehiiv`, in `sites/beehiiv-component-library/`. Read this file when turning a PRD into a screen, prototype, component, or user-facing copy. It also applies when an experiment lives elsewhere in the repository, including `case/experiments/`.

## When to use it

Use this library by default for beehiiv application designs, new feature experiments, improvements to an existing flow, and interface copy. Reuse the existing patterns before inventing a new visual language. For a presentation, analysis, or marketing page, do not assume the application style is the right format.

GitHub owns the source and instructions. The [hosted page](https://beehiiv-component-library.evgeny-shigol.chatgpt.site) is a private interactive preview. You can build and run the entire library from this repository without that service, a beehiiv connection, or Figma. Do not treat the deployed copy as newer than GitHub without comparing source versions.

## Read only the context needed for the task

Paths below are relative to this directory.

| Need | Read |
|---|---|
| Scope, known limits and release checks | `README.md` and `dist/README.md` |
| Find components and their states | `dist/catalog.js`, including its imported `dist/newsletter-catalog.js` |
| Reuse colors, type, spacing and controls | `dist/tokens.css`, `dist/styles.css`, `dist/ui.js` |
| Write labels, help, errors and outcomes | `dist/writing-guide.json` |
| Structure a new PRD | `dist/design-brief-template.json` |
| Reuse the podcast demo | `dist/flow.js` |
| Continue the full podcast-import PRD prototype | `../../case/experiments/podcast-import-prototype/CLAUDE.md` and its `docs/IMPLEMENTATION.md` |
| Reuse the newsletter demo | `dist/newsletter.js` and `dist/newsletter.css` |
| Verify a podcast visual | `dist/evidence.json` and the specific image it names |
| Verify newsletter structure | `dist/docs/live-newsletter-review.md` and `dist/docs/newsletter-evidence-v2.md` |
| Understand deliberate accessibility changes | `dist/docs/accessibility-review-v2.md` and `qa/contrast-check.mjs` |

`dist/` contains the editable source of this buildless library, despite its conventional name. Do not search for an absent React project or overwrite it with generated output. `dist/library.zip` is a generated distribution, not the editing source. Current counts belong in the catalog and validation output, not in assumptions copied from an old chat.

## Turn a PRD into an experience

1. Read the PRD and relevant existing experiment. Record the user, task, entry point, desired outcome and scope. Use the brief template as a guide, without making the user complete a form. Use repository context and make routine reversible choices independently. Identify consequential unknowns rather than inventing facts.
2. Write a short map of screens and transitions. For each screen, name the component IDs to reuse, the source supporting the appearance, and any proposed extension. Include conditions that hide or disable a step.
3. Choose the closest existing flow as a starting point. Inspect its code and the relevant original reference before changing it. A library simulation is a reusable example, not authoritative product logic. An experiment may intentionally differ from it.
4. Build a usable end-to-end prototype. Define first use, empty content, selected state, validation, loading, failure, retry, success and unavailable actions where relevant. Preserve input when moving back or recovering. Separate saved, scheduled, published and sent outcomes.
5. Apply the writing guide. Use familiar product names, specific action labels, short help and practical recovery instructions. Keep explanations about the prototype in its surrounding notes unless they help the person using it make a decision.
6. Review the result through product, design, content, engineering and accessibility perspectives. For consequential experiments, also check metric definitions, business value and a falsifying test. Independent agents may challenge the design when available. Their agreement is not a user study or a beehiiv endorsement.
7. Test the changed behavior in a browser and record the result. Deliver a working artifact, the component map, the important deliberate differences, and the remaining evidence gaps. Save useful decisions with the experiment so another Claude session can continue.

For a new standalone experiment, use a descriptive folder under `case/experiments/` with its own entry page and concise README. Preserve existing experiment paths and structure when extending work already in progress. Keep experiment-specific content and business logic outside the reusable gallery. Promote a new pattern into the library only when it is useful beyond one screen.

The full podcast-import prototype has later user overrides: inline workspace presentation, static RSS guidance, tooltip ad definitions, cancellable redirect checks that stay paused until explicitly restarted, and local deletion/restart. Read that experiment's current instructions before reusing its flow. These are experiment contracts, not claims about the existing beehiiv product or automatic changes to the gallery's older `flow.js`. No shared runtime migration is implied by this documentation entry.

## Implementation contracts

Use the shared CSS variables. Keep dark primary actions, pink podcast selections, and violet audience selections in their observed contexts. Avoid substituting a marketing palette or a report theme for the application UI. The older `case/data/design-system.md` is not the canonical current application component library.

`ui.js` exports `button`, `field`, `badge`, `alert`, `icon`, `preview` and `escapeHTML`. The helpers return HTML strings. They escape text arguments, but options such as class variants and IDs must be controlled by the implementation. `preview()` renders specimens, not a full application backend. Generated `data-action` attributes require handlers in the consuming page. Do not import `app.js` into a prototype: it is the gallery router and assumes the gallery DOM.

`mountFlow(container)` and `mountNewsletter(container)` return cleanup functions. Call cleanup before replacing or removing the mounted experience. The newsletter module needs `newsletter.css` as well as the shared styles. Its state lasts while mounted and resets when the example is left. Preserve the modules’ imported dependencies when copying files into another artifact.

Serve the repository over HTTP when experimenting with relative imports. From the repository root:

```sh
python3 -m http.server 4317 --bind 127.0.0.1
```

Open `/sites/beehiiv-component-library/dist/` for the library, or the experiment’s entry page. Opening `index.html` directly as a local file is insufficient for its module and JSON loading.

## Evidence and fidelity

The reference review is dated 4 December 2026. Read the source date and its limitations before calling it current. An article update does not establish a screenshot capture date. Follow the repository’s six-month window for current product UX evidence.

Keep three categories distinct:

- **Observed:** appearance or behavior actually seen in the dated source and account state.
- **Reconstructed:** implementation values chosen to reproduce that appearance, including exact colors, dimensions, breakpoints and app font substitute.
- **Proposed:** new behavior, copy or states added for the experiment or library.

Exact beehiiv application fonts and production tokens are not verified. Instrument Sans was observed in one publication’s Heading 2 content inspector. It is not evidence of the application font. The live authoring stages were inspected, but full rich-text editing, every plan, every error and native mobile behavior were not. Email-only and web-only destinations omit the irrelevant stage; five named stages do not mean five required visits.

Keep the deliberate contrast and focus improvements. Label a necessary visual departure rather than removing it to imitate a faint screenshot. Do not claim pixel-perfect reproduction or accessibility certification from the current evidence.

Screenshots contain account context. Keep the existing private audience. Prototypes use fictional data and local simulations by default. Research permission does not authorize real newsletter sends, imports, publication, payment or account changes.

## Verify and maintain

For library changes, run these commands from this directory:

```sh
node check.mjs
node qa/contrast-check.mjs
```

Check changed JavaScript syntax. Use browser checks suited to the change: keyboard focus, dialogs and Escape, mobile reflow, long copy, preserved input, conditional branches, validation and retry. Existing receipts document a previous version; they do not prove a new change works. Do not rewrite old receipts as if new checks were performed.

If shared tokens change, update `dist/tokens.json` with `dist/tokens.css`. If runtime files change, rebuild `dist/library.zip` from the contents of `dist/`, excluding the ZIP itself, and verify it opens. Keep component guidance, evidence and relevant QA receipts in sync. No new test suite is necessary for a documentation-only change.

Commit canonical changes to this GitHub repository after reviewing the diff. Pull with rebase before pushing, preserve other work, and never force-push. The Sites checkout described in `README.md` is a deployment copy. Synchronize reviewed GitHub content to it only when updating the hosted preview, inspect for divergent work first, and use the existing Site identity and publishing workflow. Do not push the entire knowledge repository to the Sites repository. If publishing tools are unavailable, deliver the GitHub implementation and local run instructions, and report the preview’s status accurately.
