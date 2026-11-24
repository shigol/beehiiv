# How to access your Publication ID or API keys
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/13091918395799-How-to-access-your-Publication-ID-or-API-keys
- Section: Integrations & API > API
- Updated: 2026-10-19 | Images: 6 (6 read) | Video: no
- One-line summary: Steps to create API keys and copy Publication IDs under Workspace Settings > API, gated by identity verification and workspace Owner/Admin role.

## Key facts
- API access, Publication IDs and API keys require completing account verification via Stripe Identity Verification first.
- By default a key can access every publication in the workspace; on paid plans a key can be limited to specific publications (Publications field in modal and in Edit).
- Send API is a Pro and Enterprise plan feature (separate guide).
- Path: left panel Dashboard > scroll to Settings > scroll to Workspace Settings > API. Only workspace Owner or Admin can access keys.
- Create: API Keys section > Create New API Key > modal, enter name > Create New Key > "API Key created" message > modal shows key; key is shown only once; Copy, then click "I've saved the key".
- Key list shows name and accessible publications; 3-dots icon gives Edit or Delete.
- Publication ID section below keys: arrows icon selects publication; Copy icon copies the ID.
- Publication ID is needed for API requests targeting a specific publication.

## What the images add
- img01: Settings sidebar lists General Info, Emails, Content Import, Subscribers Import, Export Data, Domains, Webhooks, Payment Accounts, RSS; then Workspace Settings: Overview, Team, Billing & Plan, API (highlighted).
- img02: API page banner "Make sure all subscribers added by API have given consent to be signed up via beehiiv's Terms of Use & Privacy Policy"; API Keys description; Create New API Key button.
- img03: New API Key modal: Name (required) field, hint "This is so you can identify the use case of the API Key easily", Cancel / Create New Key.
- img04: Copy API Key modal: "this key will not be retrievable after you leave this page"; truncated key with Copy button; "I've saved the key".
- img05: key list row with 3-dots menu showing Edit and Delete.
- img06: Publication ID card with publication dropdown, "API V2" badge, ID starting pub_, Copy button.

## First-post relevance
- None directly; developer/integration setup.
- Identity verification gate (Stripe) applies to API access.

## Insight lines
- API access requires Stripe identity verification and Owner/Admin role before keys can be created | onboarding | business | https://beehiivhelp.zendesk.com/hc/en-us/articles/13091918395799-How-to-access-your-Publication-ID-or-API-keys | high
