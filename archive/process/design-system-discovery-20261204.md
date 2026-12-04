# Product design system discovery

Recorded 4 December 2026. This is a discovery brief, not a completed component library or visual audit.

## Requested outcome

Eugene wants a reusable library that lets a future PRD become a complete functional experience in beehiiv's look and feel. The library must also be presentable, well organized, and documented in plain language. It covers visual design, interaction behavior, and interface writing. Independent AI design and PM reviewers were used for this initial brief. They are analytical reviewers, not human interviews or beehiiv endorsements.

## What was checked

- Fetched origin successfully. The original checkout had one local commit, was 143 commits behind fetched main, and contained unrelated uncommitted spreadsheet work. It was preserved. A separate worktree and branch, `codex/beehiiv-design-system`, started at `821d292`.
- Read the current repository instructions, brief, audit README, coverage record, and relevant index entries.
- Read [the existing report design guide](../../case/data/design-system.md). It explicitly combines marketing-site CSS, April 2024 app references, and custom report conventions. Its values are not verified current application tokens.
- Read [the December 4 podcast screenshot index](../raw/product/podcast-import-wizard-20261204/README.md). The twelve indexed images were not individually inspected in this discovery pass.
- Verified live signed-in access through Chrome at `https://app.beehiiv.com/podcasts`. Visually inspected the existing “Ready to import your podcast” modal. The RSS field was empty and “Check feed and continue” was disabled. Browser zoom was 67 percent. No form was submitted and no product data was changed. This single view does not establish the complete flow or exact component measurements.
- Read the Mobbin best-practices and plain-writing skills. Mobbin tools are available, but no search was run. Its suitable role is comparison of specific patterns across products. Live beehiiv and current official support evidence should establish product fidelity.

Confidence: high for these bounded checks. No new claim of complete archive review is made.

## Proposed deliverable

Build a reusable coded component library and an interactive presentation of those same components. Keep documentation and references in this repository. Editable Figma delivery is an optional user preference that has not been specified.

Organize the library into foundations, basic controls, navigation, forms, feedback, complex patterns, and complete journeys. Foundations include typography, color, spacing, sizing, icons, borders, shadows, and motion. Each component should document its purpose, variants, behavior, content rules, responsive behavior, and relevant states.

Keep a dated source beside each component. Separate observed, measured, approximated, and proposed details. Record account context and viewport when known. Do not infer screenshot freshness from an article update date. Use fictional example data in the presentation.

The content guide should cover product terminology, capitalization, action labels, field instructions, validation, empty states, progress, confirmations, and recovery. Use short examples that show what happened and what the user can do next.

## Review and acceptance

Independent AI reviewers should cover visual fidelity, interaction and accessibility, product scope, content, and implementation reuse. Check keyboard operation, focus, readable contrast, zoom, narrow layouts, and reduced motion where applicable. Record disagreements and unresolved gaps. These checks are proposed acceptance criteria, not completed tests.

Reconstruct one observed flow using only library components and compare it with current product screenshots at matching viewport and zoom. Then prove reuse on an experiment flow. The podcast import experience is the proposed first specimen because the repository already identifies it as the first experiment and includes current source captures. The future PRD workflow should map requirements to components, identify gaps, enumerate states, build, and review.

## Next work

1. Establish whether editable Figma is required and learn any deadline. Neither blocks source discovery.
2. Inspect the current podcast captures individually and review the existing experiment specification. Read the actual case PDF before making case-specific design decisions.
3. Inventory the application shell and controls in the live product, then expand through authoring, audience, review, publishing, and other relevant experiences. Record coverage instead of promising every inaccessible plan or account state.
4. Capture dimensions at a consistent viewport and zoom. Verify fonts and assets where accessible. Label estimates honestly.
5. Build the foundations and first components, the interactive guide, and a reconstructed specimen flow.
6. Review visual differences, behavior, accessibility, plain-language documentation, and reuse before extending coverage.

No component implementation, full support crawl, deployment, or complete visual review has been completed in this discovery pass.
