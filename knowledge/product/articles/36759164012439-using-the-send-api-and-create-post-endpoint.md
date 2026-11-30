# Using the Send API and Create post endpoint
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/36759164012439-Using-the-Send-API-and-Create-post-endpoint
- Section: Integrations & API > API
- Updated: 2026-10-01 | Images: 6 (6 read) | Video: no
- One-line summary: Explains how to create beehiiv posts programmatically via the Create post endpoint (blocks or body_content), including fixed email structure, templates, dynamic content, custom HTML/CSS and the draft-by-default change.

## Key facts
- Labelled "paid plans" (Send API is Pro/Enterprise per the Publication ID article).
- Create post endpoint mirrors the Post Builder: API calls trigger the same widgets/blocks (Ad Network placements, buttons, HTML snippets, images, polls, etc.), not raw HTML emails.
- Email structure is fixed: email head not editable, required footer (CAN-SPAM/GDPR) not removable; 100% custom-HTML email is not offered.
- Custom CSS/HTML is added in a template via Style > Advanced > Email Header > Code, or Style > Advanced > Email Footer > Custom.
- Credentials: publication ID, Bearer token auth, token; POST https://api.beehiiv.com/v2/publications/[:publication_Id]/posts. Can test via API reference tester, Postman, Insomnia.
- Minimum request objects: title, plus blocks or body_content (only one of the two).
- Historically, omitting status published immediately. The documented rule effective Aug 6, 2026 changes omitted status to draft; "status": "confirmed" must be passed explicitly to publish/send. Applies to scheduled posts too (scheduled_at no longer publishes without status confirmed). An X-Beehiiv-Deprecation response header already appears on calls without status.
- blocks: widgets identical to UI; not every UI block is available. body_content: whole body is custom HTML; feature blocks (ads, polls) cannot be injected into body_content. Recommended to use blocks with the html block to mix custom HTML.
- post_template_id merges a template's style; incoming content is placed after the template's existing content; suggests creating an "empty" template for API use.
- Finding template ID: Start writing > My templates > 3 dots on a template > Edit template > ID in URL after /posts/.
- Dynamic content: visibility_settings object per block with condition_set_ids and condition_set_operator ("and"/"or", default "or"); also show_on_web, show_on_email, show_to_free_subscribers, show_to_paid_subscribers, referral conditions. Condition sets must be created in the Post Builder (block > Visibility settings) and be active; fetched via GET /publications/{publicationId}/condition_sets (filter purpose=dynamic_content). Blocks without visibility_settings show to all.
- Custom CSS classes go in Advanced > Email Header > Code > Header custom css. To get beehiiv's classes: recreate post, save, Posts list, open post, Edit post dropdown arrow > Download HTML.
- Suggested workflow: design sample post in UI, export HTML, convert to template and empty it (note post_template_id), configure test call.
- Sample blocks request uses heading, html (table with mob-w-full / mob-stack classes), paragraph blocks and "status": "draft".

## What the images add
- img01: diagram of blocks (email header, stacked blocks, email footer) vs body_content (email header, single body_content slab, email footer); header and footer are fixed in both.
- img02: template editor URL pattern app.beehiiv.com/templates/posts/<uuid>/edit with the ID highlighted (text says "after /posts/").
- img03: Email Header panel shows icon tiles Title, Subtitle, Image, Byline, Date, Padding, Code (selected); Header custom css textarea placeholder "Type styles here".
- img04: post page "Edit post" button with dropdown: Edit post, Download HTML, Delete.
- img05: rendered output of blocks example: date and "Read Online" link at top, heading, two dark columns, paragraph; date shown November 07, 2025.
- img06: rendered body_content output: teal box with "Welcome to beehiiv!" heading and text; same date/"Read Online" header.
- img01-06 otherwise supplement text.

## First-post relevance
- Developer-only path to publishing; requires paid plan, API key, publication ID, JSON payload; not a realistic first-post path for no-experience users.
- Default behavior (before Aug 6, 2026) is accidental immediate publish to all free subscribers; after, drafts by default. Shows beehiiv treats unintended publishes as a risk.
- Fixed header/footer means even API posts carry required compliance footer.

## Insight lines
- The documented Create post API default is draft from 2026-08-06; explicit confirmed status is needed to publish, including scheduled sends. The source retains outdated future-tense wording | publish | business | https://beehiivhelp.zendesk.com/hc/en-us/articles/36759164012439-Using-the-Send-API-and-Create-post-endpoint | high
- Send API is gated to paid plans and requires templates, IDs and JSON knowledge, so it is not a low-effort route to a first post | create | business | https://beehiivhelp.zendesk.com/hc/en-us/articles/36759164012439-Using-the-Send-API-and-Create-post-endpoint | med
