# Using Custom link parameters
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/41828787276951-Using-Custom-link-parameters
- Section: Getting Started > Setting Up Your Publication
- Updated: 2026-11-17 | Images: 3 (3 read) | Video: no
- One-line summary: Paid-plan setting that appends your own query parameters, paired with merge tags such as hashed subscriber email, to qualifying links in posts and emails.

## Key facts
- Tagged "paid plans". Applies to posts and emails, including automation emails.
- Each parameter = parameter name (query key, e.g. adt_ei, sid) + merge tag value (e.g. {{subscriber_email_base64}}, {{api_subscription_id}}).
- Example: https://example.com/landing becomes ...?adt_ei=ZXhhbXBsZUBlbWFpbC5jb20&sid=48213. Existing query params and merge tags in a link are preserved.
- Different feature from UTM parameter tracking (utm_source, utm_medium, utm_campaign).
- Not applied to links that: are blank; are in opt-in confirmation emails; consist entirely of a merge tag (e.g. {{rp_refer_url}}); are not http/https (e.g. mailto:); point back to your own publication on the web.
- Setup: Settings > General Info > scroll to Custom link parameters > toggle "Automatic custom link parameters" > "+ Add parameter" > Name + Value dropdown (beehiiv reserved fields or custom fields) > repeat > "Save changes". 6 steps.
- Commonly used merge tags: {{subscriber_email_base64}}, {{subscriber_email_hash}}, {{subscriber_email_hash_sha1}}, {{subscriber_email_hash_sha256}}, {{api_subscription_id}}.
- Advice to check ad platform (Meta, Google Ads) docs for expected identifier format.

## What the images add
- img01: Card "Custom link parameters" with description "Configure parameters to pass subscriber data to external systems via links in your posts."; toggle default is OFF.
- img02: After enabling, a dismissible info banner appears: "Sensitive data like passwords and API keys cannot be used. For email, use a hashed value (SHA256/MD5) or obfuscate the parameter name for privacy." Then "+ Add parameter".
- img03: Parameter row has "Parameter name" field (placeholder "Parameter name (e.g., user_id)") and Value dropdown with search and "Reserved fields" list: Email (base64 encoded), Email hash (MD5), Email hash (SHA256), Email hash (SHA1); trash icon per row; "Save changes" button.

## First-post relevance
- None directly; advanced paid tracking setting off by default.

## Insight lines
- Custom link parameters are an off-by-default, paid-plan Settings > General Info feature for ad-platform matching, far from a first-post path | publish | experienced | https://beehiivhelp.zendesk.com/hc/en-us/articles/41828787276951-Using-Custom-link-parameters | med
