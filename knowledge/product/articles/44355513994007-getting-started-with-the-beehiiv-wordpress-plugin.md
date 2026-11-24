# Getting started with the beehiiv WordPress plugin
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/44355513994007-Getting-started-with-the-beehiiv-WordPress-plugin
- Section: Integrations & API > Native Integrations
- Updated: 2026-10-19 | Images: 17 (not read, text-only pass) | Video: no
- One-line summary: Install and connect the beehiiv WordPress plugin to send WordPress posts as beehiiv newsletters.

## Key facts
- Works with WordPress.com (plan that supports plugins) and WordPress.org (self-hosted).
- Requirements: WordPress 6.8+, PHP 7.4+, beehiiv Pro or Enterprise plan; WP role able to install plugins (e.g. Administrator).
- Before connecting: create a dedicated beehiiv post template, empty except a header logo; WP content is added below the template. For testing, create an internal test segment as audience in the template.
- Install: Plugins > Add New Plugin > search beehiiv > Install Now > Activate (or upload to /wp-content/plugins/beehiiv/). Sidebar beehiiv > Connect to beehiiv > authorize in beehiiv > select Publication and Post template.
- Send: in block editor, beehiiv panel > Send to newsletter (per post, off by default) > publish or schedule; queued on publish or scheduled date. Snippet mode sends a teaser with Read More button; More block marks the cut.
- Supported blocks: Heading, Paragraph, Image, List, Table, Quote, Pull quote, Embed, Media & Text, Buttons, Separator; featured image included; editor warns on unsupported blocks.
- Signup form block via /beehiiv. Advertisement block (/beehiiv advertisement) newsletter-only; ads must be accepted and enabled for Send API.
- beehiiv panel shows only for users who can publish posts, on posts only.

## First-post relevance
- Alternative authoring route for WordPress users; requires Pro/Enterprise, so not available to Free/Lite new users.
- Multiple setup prerequisites (template, publication selection, connection) before first send; sending is opt-in per post.

## Insight lines
- WordPress plugin requires Pro or Enterprise, gating this publish path for new/lower-plan users | publish | migrating; business | https://beehiivhelp.zendesk.com/hc/en-us/articles/44355513994007-Getting-started-with-the-beehiiv-WordPress-plugin | high
