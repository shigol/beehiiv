# Sending beehiiv posts to an external CMS
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/37992518472215-Sending-beehiiv-posts-to-an-external-CMS
- Section: Integrations & API > Developer Integrations
- Updated: 2026-10-01 | Images: 9 (not read, text-only pass) | Video: no
- One-line summary: Developer guide to push published beehiiv posts to an external CMS (e.g. WordPress) via the post.sent webhook plus Get post API, or via Zapier or Make.

## Key facts
- Plan badge: "paid plans".
- Four phases: register post.sent webhook; capture post ID at data.id in payload; call Get post endpoint (api.beehiiv.com/v2/publications/:publicationId/posts/:postId?expand=:contentType); pass content to CMS.
- Create webhook in app: Settings icon (bottom-left) > Webhooks > Create Webhook Endpoint > Endpoint URL + Description > Continue > select post.sent > Create Webhook. Can also be created via API.
- Publication ID for API V2 at Settings > API.
- Valid expand values: free_rss_content, free_web_content, free_email_content, premium_web_content, premium_email_content. Visibility settings apply to free vs premium only, not paid tiers.
- Extraction: web content div id content-blocks (includes header with title/bylines/share icons); email content includes head and footer, merge tags may appear, extract #content-blocks; RSS content div id beehiiv__body (minimal styling).
- Zapier: beehiiv app, New Post Sent trigger (auto-registers a webhook), View a Post action with Expand field; authenticates with API key and V2 publication ID; WordPress needs Zapier for WordPress plugin; template provided.
- Make: Watch for Post Sends webhook trigger, Web HTML default, Text parser removes title/bylines/share icons; public WordPress template; other CMS use CMS module or HTTP module.
- Reverse direction (create posts from external system) covered by Create post API article.

## First-post relevance
- None directly (assumes posts are already published/sent; post.sent fires on publish).

## Insight lines
(none)
