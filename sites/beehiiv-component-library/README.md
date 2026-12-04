# Component library website

Live: [beehiiv Component Library](https://beehiiv-component-library.evgeny-shigol.chatgpt.site).

Eugene requested an accessible web library without Figma, with a working version within sixty minutes. Version 1 was published on 4 December 2026 at 13:29 Tbilisi time, about twenty-one minutes after the deadline was set. Access remains owner-only through ChatGPT sign-in.

The site contains 28 component families with 42 declared preview states, visual foundations, a writing guide, twelve source captures, and two interactive examples. It includes a downloadable kit. Read [the implementation guide](dist/README.md) for reuse and evidence limits.

## Source and deployment

This directory is the shared knowledge repository’s copy of the implementation. The deployment checkout is `/Users/evgenyshigol/Documents/ChatGPT/Beehiiv-sites/beehiiv-component-library`. It has its own Sites source repository. Keep the two copies synchronized when making changes. Never push the full beehiiv knowledge repository into the Sites source repository.

The persistent Site identity is in [.openai/hosting.json](.openai/hosting.json). Reuse that ID. Do not create another Site for revisions. New versions must follow the Sites skill, including source synchronization, packaging, and the appropriate private publication tool. Never save source credentials to a file or commit them.

First deployed source commit: `2840c146499b978bd9dc706d8bfd5773dee5ab05`. This is a commit in the Sites source repository, not the knowledge repository. The deployment artifact was `/tmp/beehiiv-component-library-v1.tar.gz`.

## Validation

Run `node check.mjs` here. The [check receipt](qa/checks.json) verifies component IDs, all declared render states, text escaping, evidence files, and required runtime assets. All four JavaScript modules also passed `node --check`.

Browser checks in the Codex in-app browser:

- Desktop layout checked at 1440 by 1000. No horizontal overflow in the observed overview.
- Phone layout checked at 390 by 844. Overview, foundations, components, writing, usage, sources, and the import flow showed no document-wide horizontal overflow.
- Category filtering and component search narrowed results correctly.
- Error-state selection displayed its recovery message and proposed-state label.
- The skip link kept the current route and focused the content. Closed mobile navigation was hidden from interaction.
- Keyboard arrow navigation changed the selected tab and its content.
- Global search opened a component. Checklist progress updated when its checkboxes changed.
- Import choices survived Back. Selecting premium skipped monetization. Video selection showed its warning.
- Invalid URLs produced an inline error. Simulated feed failure preserved input. Retry reached completion.
- New episode stayed disabled before simulated redirect confirmation and became enabled afterward.
- A focused agent lifecycle check confirmed that a second import did not inherit the first redirect’s completion state.
- Post creation required a title. Status filters and empty results worked. A duplicate title did not override the original post’s preview because records use distinct IDs.
- Source images opened in a dialog.
- No console errors or warnings were captured in the tested pages.
- The downloadable ZIP passed its integrity check and returned HTTP 200 from local preview.
- The deployed page opened successfully after signing in with the existing owner account. The site remained private.

These are targeted checks, not an exhaustive accessibility or cross-browser certification. Browser screenshots were inspected in the session; no new screenshot files were persisted from this browser pass.

## Independent review and fixes

The design reviewer inspected all twelve captures and challenged choice-card layout, per-state provenance, checklist appearance, and the embedded flow presentation. The product and engineering reviewer found the skip-link route bug, offscreen mobile navigation, stale menu accessibility state, redirect reset bug, duplicate-title lookup, and fixed checklist progress. These were repaired before publication.

Review receipts: [visual](../../archive/process/design-system-visual-review-20261204.md) and [support and content](../../archive/process/design-system-support-review-20261204.md). The reviewers were independent AI agents, not human panel members or beehiiv endorsements.

## Next work

1. Apply the first PRD to this library and identify missing components from the actual experiment.
2. Verify the original product font family and measured tokens using an authorized inspectable product session.
3. Inspect the full current Visual Editor and its important states before attempting a faithful editor recreation.
4. Extend plan, permission, mobile, and error-state evidence. Keep unobserved behavior marked as proposed.
5. Run a broader accessibility review and contrast audit before treating the kit as production-ready.

## Bottom line

The first hosted version is working and includes reusable code, visual and content guidance, and bounded evidence. It provides a practical starting point for experiment prototypes, while exact production tokens and broader product coverage remain open.
