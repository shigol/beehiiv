# beehiiv component library

A working reference library for Eugene’s beehiiv experiments. This is an independent reconstruction, not beehiiv’s internal design system.

## Open it locally

Serve this folder with any static web server. For example:

```sh
python3 -m http.server 4317
```

Then open `http://localhost:4317`. A server is needed because the page uses JavaScript modules and JSON files. No installation, build step, API keys, or beehiiv account connection is required.

## What is included

- 36 component families, with interactive examples and usage guidance.
- Reconstructed color, type, spacing, shape, and icon conventions.
- A podcast import simulation with branching, validation, failure, retry, and a redirect checklist.
- A post-list example with search, status filtering, previews, and fictional draft creation.
- A simplified newsletter authoring simulation with destination-specific stages, preserved edits, preview, review and local scheduling.
- Eight proposed writing principles, a glossary, and contextual examples.
- Twelve inspected product captures and a bounded source record.

## Reuse the parts

Include `tokens.css` and `styles.css`. Import `button`, `field`, `badge`, `alert`, or `icon` from `ui.js` to generate markup. The `preview` function provides component specimens. It does not provide a backend.

```js
import { button, field } from './ui.js';

document.querySelector('#example').innerHTML =
  field('Podcast RSS feed URL', {
    placeholder: 'https://example.com/feed.xml',
    help: 'Use the feed from your current host.'
  }) + button('Check feed');
```

The primitives escape text values. Internal component options such as variant names and DOM IDs should be controlled by the implementation. Gallery `data-action` attributes are handled in `app.js`; add application-specific handlers when using markup elsewhere.

The import flow is a standalone browser module:

```js
import { mountFlow } from './flow.js';
const dispose = mountFlow(document.querySelector('#flow'));
// Call dispose() before removing the flow.
```

## Source and confidence

Source review date: 4 December 2026. The twelve podcast captures were individually inspected. Live observation also covered the dashboard, post list, draft overview, and podcast summary. Live inspection additionally covered Compose, Audience, Email, Web and Review. Thirteen additional support screenshots were individually inspected for v2; see `docs/` for exact provenance and capture-date limits. Support research checked the current editor, audience, review, navigation, dashboard, and command-palette documentation, with selected image inspection.

The observed patterns establish appearance in those sources. They do not establish exact production tokens or all account states. Colors, dimensions, font choice, timings, responsive breakpoints, and unobserved interaction states are reconstruction choices. The library uses a system sans-serif substitute. Original beehiiv fonts and source components have not been recovered.

The podcast flow is embedded in the guide rather than shown as a full-screen product overlay. It keeps the main questions and conditional premium branch. Its network checks, errors, redirect confirmation, and recovery copy are local simulations. No real import, email, publication, or account change occurs. Post-list changes last only for the current page session.

Reference screenshots include the user’s account context. Keep them private when presenting or sharing the kit. The original hosted library has owner-only access.

## For a new PRD

1. Identify the user, task, entry point, and desired outcome.
2. Map each step to components in `catalog.js`.
3. Review the reference and record any proposed change.
4. Define first-use, empty, loading, validation, error, success, and unavailable states where relevant.
5. Build a complete flow before adding polish.
6. Check keyboard operation, focus, mobile reflow, long content, back navigation, and retry.
7. Compare with current product evidence at matching viewport and zoom.

## What remains to verify

Exact application fonts and tokens, full rich-text Visual Editor behavior, mobile product layouts, all plan and permission states, and behavior not visible in the reviewed sources. Independent AI reviews are not user testing or an accessibility certification.

## Newsletter authoring

Include `newsletter.css` and import `mountNewsletter` from `newsletter.js`. Mount it in a container and call the returned cleanup function before removing it. It is a simplified simulation with fictional data. State persists across stages while mounted; leaving the example or reloading resets it. Rich-text blocks, real recipients, server uploads, real experiments and actual publishing are outside its scope. Thumbnail selection uses a local file preview.

`design-brief-template.json` is a reusable PRD intake and review template. It records task, evidence, branches, states, content, experiment definitions and review questions. It does not invent missing product facts.

## Accessibility changes in v2

Secondary text, placeholders and control borders have stronger contrast. Tooltips are hoverable and Escape-dismissable. Search has visible focus; closing menus and mobile navigation restores focus where needed. These are deliberate reconstruction decisions, not extracted production behavior. See `docs/accessibility-review-v2.md` for the bounded source audit.
