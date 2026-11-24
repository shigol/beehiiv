# How to use unified sending settings
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/44361182579863-How-to-use-unified-sending-settings
- Section: Getting Started > Setting Up Your Publication
- Updated: 2026-10-19 | Images: 6 (6 read) | Video: no
- One-line summary: Explains setting email sending defaults (sender name, reply-to, from address, headers, UTM) at publication level and overriding them per newsletter list, template, or post.

## Key facts
- Controllable settings: Sender name, Reply-to address, From address (only if multiple sending domains), Custom email headers, UTM settings (auto-tagging of links and values). Visible settings depend on account setup.
- Levels: publication > newsletter list / template / post. Each setting shows badge "Inherited" (uses level above) or "Overridden" (own value). Every setting starts as Inherited.
- Publication change updates all Inherited items; Overridden items unchanged. Reset icon next to a setting returns it to Inherited.
- Path: Settings > Emails (app.beehiiv.com/settings/publication/emails) > "Email sending details" section.
- Brand name: free text; sender name options are built from it.
- Sender name choices: brand name, author's first name, or author's full name. Optional "Lengthen" combines two parts with connector: from, with, by, at, comma, colon, space; "Shorten" reverts to one part. A Preview box shows inbox appearance.
- Reply-to: dropdown; "Add new" > enter address > Confirm; new address must be verified before it can be chosen.
- Custom email headers: "+ Add header", fields Name and Value; auto-saves.
- Lower levels: newsletter list (list details), template (template editor > Email section; posts from template start with its settings), post (Email step; applies to that post only). A post can add post-only headers or remove inherited ones.

## What the images add
- img01: Settings left nav lists General info, Emails, Content import, Subscribers import, Export data, Domains, Webhooks, Payment accounts, RSS, Send API; workspace nav includes Overview, Team, Billing & plan, API, Media, Integrations, MCP, Agent. Brand name field empty with placeholder "Newsletter or company name". Default-looking sender name "Knowledge Base News from {Author's first name}". Reply-to dropdown shows "Workspace owner (email)"; "Reply-to addresses" box shows a beehiiv.com address; Custom email headers shows "0 applied". From preview uses an @mail... address.
- img03/img04: sender dropdown options (brand, Author's first name, Author's full name) with checkmark; second dropdown "from"; "+ Lengthen" shown while single part.
- img05: empty state "No custom headers present" with Add header button.
- img06: header row example Name "KB-Example", Value "Example", delete icon; counter "1 applied".
- img02: duplicates text.

## First-post relevance
- Sender name, brand name and reply-to are pre-existing fields in Settings > Emails; the image shows an empty Brand name field in a publication with sender name set, so sending identity may be partially unset for a new publication.
- Reply-to addition requires email verification step before use.
- Mostly optional configuration; no step here is stated as required before first post, but defaults and overrides add concepts (Inherited/Overridden) a newcomer sees at post Email step.

## Insight lines
- Sending identity (brand name, sender name, reply-to) is set in Settings > Emails and a new reply-to address must be verified before use; also surfaced again at the post Email step | onboarding | no-exp | https://beehiivhelp.zendesk.com/hc/en-us/articles/44361182579863-How-to-use-unified-sending-settings | med
