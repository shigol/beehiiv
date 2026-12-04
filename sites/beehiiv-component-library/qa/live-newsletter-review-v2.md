# Live newsletter authoring review

Observed 4 December 2026 in the authenticated beehiiv application. Inspection was read-only: stage navigation was used; no content, audience, publication, or account settings were changed. This record deliberately excludes draft identifiers and account-specific content.

## Population and limits

One existing draft in one account, desktop Chrome at the user's existing 67% zoom. This establishes visible structure in that account. It does not establish every plan, publication, experiment, responsive layout, or error state. Screen pixels at this zoom are not production CSS measurements. Stage-changing effects on hidden settings were not exercised.

## What was observed

| Stage | Observed structure |
|---|---|
| Shared shell | Narrow icon navigation rail; Exit at left; Compose, Audience, Email, Web, Review centered; dark forward action and outlined split Preview action at right. |
| Compose | Draft and Synced status toolbar with size indicator, word count, search, undo/redo and other tools. White content canvas; selected header controls for Title & subtitle, Authors, Web thumbnail, Content tags. Right inspector with Style > Post > Heading 2 and Typography, Fill, Spacing sections. |
| Audience | Destination choices Email and web, Email only, Web only. Selected destination violet. Pale gray email and web audience groups with white nested Tiers cards. All subscribers checkbox with count. Violet recipient badge. Include and exclude segments switch. Manage tiers and plans link. |
| Email | White bordered Sending details card. Subject line and preview text with resync controls, Insert field, helpers and 200-character counters. A/B test switch beside subject label. Inherited sender dropdown and From preview. Separate UTM Analytics card; custom email headers and advanced settings. |
| Web | Joined publication prefix and Post URL slug. Thumbnail drop area, Upload, Use from library, Generate image. Advanced email capture and Comments selectors. UTM card, audio newsletter switch, SEO fields with search-result preview, Open Graph and X disclosures, AEO schema control, visibility switches and advanced settings. |
| Review | Centered Review and publish title with pink icon. Optional monetization offer banner. Four summary accordions: destination, post title, subject line, template style. Send test email and Schedule actions. |

## Typography finding

The selected draft's Heading 2 content style inspector showed Instrument Sans, Bold, 20 px, line height 1.4 em, fill #111827, and spacing values 16 and 4 px. These belong to publication content. They do **not** identify the application chrome font, a mandatory beehiiv default, or global spacing/color tokens. The library continues to use a documented system-font substitute for app chrome.

## Conflicts resolved

The current live Email screen confirms field geometry and labels despite the Email support article having an October 2025 update date. The Visual Editor's live right inspector takes precedence over the legacy support page with separate writing and styling tabs. This does not refresh the dates of old support images.

## What the demo reconstructs

The local newsletter module keeps the shared shell, destination-specific stages, compose fields and a simplified style inspector, audience cards, sending fields, URL/SEO settings, preview and summary accordions. It uses fictional publication content and counts. Validation, synchronization rules, focus management, mobile reflow, time validation, and final local outcomes are library implementation choices. Thumbnail selection is a local file preview, not a server upload. No newsletter is sent, published, or scheduled through the live account.

## Open evidence

Current timing dialog, errors and zero-recipient blocking, keyboard behavior, mobile layouts, rich-text block interactions, file uploads, every plan/permission state, and exact application tokens still need separate observation. The five stages are visible navigation destinations, not evidence of five mandatory visits.
