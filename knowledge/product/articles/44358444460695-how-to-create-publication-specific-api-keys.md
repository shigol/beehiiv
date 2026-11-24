# How to create publication-specific API keys
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/44358444460695-How-to-create-publication-specific-API-keys
- Section: Integrations & API > API
- Updated: 2026-10-19 | Images: 8 (8 read) | Video: no
- One-line summary: Explains how to limit a workspace API key to selected publications when creating or editing it, and the resulting API behavior.

## Key facts
- By default an API key can access every publication in the workspace ("All publications"); a key can instead be "Limited to" one or several publications.
- Out-of-scope publication requests return 404 Not Found (same as nonexistent); publication list requests only show accessible publications; data deletion endpoints return 403 Forbidden for publication-specific keys (they apply workspace-wide).
- Only workspace Owners and Admins can access the API page and create keys (Members and Contributors cannot); account must be verified with Stripe before generating keys.
- Create: Dashboard left panel > Settings > Workspace Settings > API > API keys > Create New API Key.
- New API key modal: enter Name (identifies use case); click Publications field to select publications (field becomes "Limited to", each selection a removable tag); leaving it empty = all publications; click Create new key.
- Full key shown once in a modal with Copy; "I've saved the key" button; key cannot be retrieved later; if lost, create a new key and delete the old.
- Keys list shows publications under key name, or "All publications".
- Edit: 3-dots icon > Edit > "Update API key" modal (Name, Publications) > Update key. Delete: 3-dots > Delete.
- 404 troubleshooting: check Publication ID (in the API page Publication ID section) and that the publication appears under the key's name.

## What the images add
- img01: API page sits in left nav under Workspace (Overview, Team, Billing & plan, API, Media, Integrations, MCP, Agent); also shows "Publication ID" card with publication dropdown, "API V2" badge, Copy button; consent notice that API-added subscribers must have consented; Settings nav includes Send API.
- img02: Modal title "New API key", Name* field, Publications field shows "All publications" by default with helper "Leave empty to allow this key to access every publication in the workspace."
- img03: Field switches to "Limited to" with publication tag and X to remove.
- img05: Copy API key modal warns "this key will not be retrievable after you leave this page".
- img06: List shows each key with its scope text under the name.
- img07: 3-dots menu offers Edit and Delete.
- img08: Update API key modal shows multiple publication tags (two) under "Limited to".
- img04: duplicates text (Create new key button highlighted).

## First-post relevance
- None directly; developer/integration setting for multi-publication workspaces, gated to Owner/Admin and Stripe-verified accounts.

## Insight lines
- API key creation is restricted to Owner/Admin and requires Stripe verification, so most new writers cannot use API-based publishing early | create | no-exp | https://beehiivhelp.zendesk.com/hc/en-us/articles/44358444460695-How-to-create-publication-specific-API-keys | low
