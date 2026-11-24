# Getting started with the beehiiv MCP
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/39255979546263-Getting-started-with-the-beehiiv-MCP
- Section: beehiiv Agent & MCP > MCP
- Updated: 2026-11-06 | Images: 2 (2 read) | Video: no
- One-line summary: The beehiiv MCP lets AI tools (Claude, Claude Code, Cursor, Codex, others) read and, depending on plan, change and send content in a beehiiv account; open to all plans.

## Key facts
- Available to all users, no waitlist or paid plan required. Works with any AI tool supporting MCP.
- Plan capabilities: Free = read-only (answer questions, review data); Lite = plus create/edit/manage content; Pro = plus schedule and send posts; Enterprise = same as Pro.
- Lite can draft and edit posts but must schedule/send in the app. Activating automations must be done in the app on all plans.
- Scope: content, posts, templates, content tags, subscriber tags, custom fields, segments, surveys, polls, signup flows, subscribe forms, recommendations, ad network, sponsorships (read), products/tiers, paywalls (read), automations, podcasts, website metadata/redirects/analytics, image assets, guest authors, external RSS feeds.
- Cannot: edit website page body content, write direct sponsorship data or paywall content, access Stripe billing/payment data.
- Connect: Settings (bottom left) > MCP (left panel, workspace settings) > select client (Claude, Claude Code, Cursor, Codex, Other) > follow on-screen instructions. Setup guide URL: https://app.beehiiv.com/settings/workspace/mcp.
- Data access follows the user's workspace role and permissions.
- Multiple workspaces: append unique URL parameter, e.g. https://mcp.beehiiv.com/mcp?account=1, ?account=2.
- New tools may need refresh: in Claude "Refresh tools list"; elsewhere disconnect and reconnect.
- MCP vs API: API is versioned with long-lived contract; MCP has no fixed version and tools/response formats may change.
- Customer is responsible for third-party AI tools' privacy compliance.
- MCP does not replace the send API for production sends.

## What the images add
- img01: MCP settings page sits under "Workspace Settings" (with Overview, Team, Billing & Plan, API, Media, Integrations, MCP). "Connect the MCP" card has tabs Claude / Claude Code / Cursor / Codex / Other; Claude tab: go to Settings > Connectors > Add custom connector, name 'beehiiv', paste Connector URL https://mcp.beehiiv.com/mcp (Copy button); OAuth redirect to sign in. "Help & docs" card links to setup guide and MCP product updates.
- img02: Claude consent screen: "Read access to your workspace data" (checked, greyed) and "Write access to your workspace data" (checked, toggleable); "Grant Access" and "Cancel" buttons; warns consent is required.

## First-post relevance
- Optional alternate path to drafting posts via an AI tool; Free plan cannot create content and Lite/Free cannot schedule/send, so MCP does not get a free-plan user to a published post.
- Pro/Enterprise only can publish via MCP; otherwise publishing returns to the app.
- Requires an existing AI tool account plus a separate connect/OAuth step.

## Insight lines
- MCP publish capability is plan-gated (Free read-only, Lite drafts only, Pro/Enterprise can send) so an AI-assisted first post still ends in the app for most users | publish | exploring | https://beehiivhelp.zendesk.com/hc/en-us/articles/39255979546263-Getting-started-with-the-beehiiv-MCP | med
