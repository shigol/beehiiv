# Integrations & API > API

3 articles. Generated from the article notes; open a note for full facts.

## How to create publication-specific API keys
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/44358444460695-How-to-create-publication-specific-API-keys) · [note](../articles/44358444460695-how-to-create-publication-specific-api-keys.md) · updated 2026-10-19 · 8 images, images read

Explains how to limit a workspace API key to selected publications when creating or editing it, and the resulting API behavior.

First-post relevance:
- None directly; developer/integration setting for multi-publication workspaces, gated to Owner/Admin and Stripe-verified accounts.

## Using the Send API and Create post endpoint
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/36759164012439-Using-the-Send-API-and-Create-post-endpoint) · [note](../articles/36759164012439-using-the-send-api-and-create-post-endpoint.md) · updated 2026-10-01 · 6 images, images read

Explains how to create beehiiv posts programmatically via the Create post endpoint (blocks or body_content), including fixed email structure, templates, dynamic content, custom HTML/CSS and the draft-by-default change.

First-post relevance:
- Developer-only path to publishing; requires paid plan, API key, publication ID, JSON payload; not a realistic first-post path for no-experience users.
- Default behavior (before Aug 6, 2026) is accidental immediate publish to all free subscribers; after, drafts by default. Shows beehiiv treats unintended publishes as a risk.
- Fixed header/footer means even API posts carry required compliance footer.

## How to access your Publication ID or API keys
[article](https://beehiivhelp.zendesk.com/hc/en-us/articles/13091918395799-How-to-access-your-Publication-ID-or-API-keys) · [note](../articles/13091918395799-how-to-access-your-publication-id-or-api-keys.md) · updated 2026-10-19 · 6 images, images read

Steps to create API keys and copy Publication IDs under Workspace Settings > API, gated by identity verification and workspace Owner/Admin role.

First-post relevance:
- None directly; developer/integration setup.
- Identity verification gate (Stripe) applies to API access.
