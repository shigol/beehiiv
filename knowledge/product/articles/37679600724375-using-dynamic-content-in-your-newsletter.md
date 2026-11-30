# Using dynamic content in your newsletter
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/37679600724375-Using-dynamic-content-in-your-newsletter
- Section: Newsletter > Adding Content to Posts
- Updated: 2026-10-01 | Images: 15 (15 read) | Video: no
- One-line summary: Dynamic content shows or hides individual post blocks per subscriber via block-level Visibility > Dynamic content conditions, with a preview mode to check it before sending.

## Key facts
- Marked "paid plans" (plan gating on the feature).
- Covers the Visual Editor; from Aug 3, 2026 all newly created workspaces launch into the Visual Editor by default; admins can switch existing workspaces. Legacy editor has a separate article (Write and Style tabs).
- Works in a post, automation email, welcome email, opt-in email, or on the web.
- Different from merge tags: dynamic content controls block visibility; merge tags insert data (name, referral link, date). Merge tags are case-sensitive ({{first name}} vs {{First Name}}); include a fallback e.g. {{first name | Reader}}.
- Apply: open post > Compose page > 6 dots menu left of block > Visibility > Dynamic content conditions > select existing (searchable) or "Create dynamic content condition".
- Builder: required Name; "+ Condition" with searchable subscriber data; multiple criteria combined via "All (AND)" dropdown; Save. After saving, condition appears in list with subscriber count; toggle on to apply to the block.
- Multiple conditions on one block: "Meets ANY / ALL conditions" toggle at top of panel (separate from the All (AND) inside a condition).
- "Show to anonymous viewers" toggle (separate from conditions); default: blocks with conditions are NOT shown to logged-out web visitors. On = shown regardless of other conditions.
- Edit via pencil icon (warns if condition is used in other posts/emails). Disable by toggling off; then 3 dots menu offers Edit or Archive.
- Condition types: Email, Tier, Signup date, Free trial, Custom Field, Subscriber tag, Channel, Source, Medium, Campaign, Referring URL, External embed, Referral count, Poll response, survey response.
- Subscriber who meets no condition does not see the block; post should still make sense without it.
- Preview: top-right "Preview" in editor. Choose "Search tiers and conditions" OR "Search for a specific subscriber" (cannot combine; subscriber overrides). Tiers and conditions can be combined; impossible combos give "Conflicting selection" warning. Toggle Email/Web and Desktop/Mobile. X top-right returns to editor.
- Test email can be sent choosing a subscriber who meets the conditions.
- Post flow tabs: Compose, Audience, Email, Web, Review. Post page > Overview tab lists applied dynamic content conditions.
- Edits not retroactive to sent emails. Clickmaps do not support conditionally visible content.
- Basic (non-dynamic) Visibility toggles are the way to control anonymous visitors.

## What the images add
- img01: block menu items: Ungroup, Add a comment, Custom styles, Visibility (highlighted), Anchor, Reset text formatting, Duplicate, Copy to clipboard, Delete; "+" next to 6-dots handle.
- img02: Visibility panel has toggles: Show on website, Show in email, Show to anonymous viewers on web, Show to free subscribers, Show to all paid subscribers (all on by default in example), "Show to specific tiers (4)" expander, "Show to subscribers with a certain referral count" (off); Dynamic content conditions row at bottom.
- img03: conditions panel with ANY/ALL pill, search box, existing example "paid tier example, 0 subscribers" (toggle off), "Create dynamic content condition +".
- img04: builder modal "Dynamic content conditions builder - Create visibility conditions for specific groups of subscribers"; row is "Subscriber data > Attribute" with three dropdowns (e.g. Free trial / is / Active); Cancel and Save buttons.
- img05: after creation, new condition toggle highlighted; panel also shows "Show to anonymous viewers" toggle (off) at bottom; subscriber counts show "0 subscribers".
- img06/img07/img08/img09: show ANY/ALL pill, anonymous toggle (on in img07), pencil icon, 3-dot menu with Edit/Archive.
- img10: Preview button next to dark "Next" button top right; flow steps Compose - Audience - Email - Web - Review at top; Draft/Synced indicator, word count; right panel "Style > Post".
- img11: preview bar with Email/Web and Desktop/Mobile toggles, refresh icon, two dropdowns separated by "or".
- img12: conflict warning text "a subscriber can't be both free and paid" (yellow banner).
- img13: dropdown lists tier subscribers (Free, custom-named tiers) then a "Dynamic content conditions" group.
- img14/img15: duplicate text mostly; img15 shows "Dynamic content" row on post Overview (tabs Overview, Performance, Interactions, A/B test, Paid subscriptions data; Draft badge; Edit post button).

## First-post relevance
- None directly; this is an optional, paid-plan personalization feature, not on the path to a first post.
- Shows optional block controls (Visibility/Anchor/Custom styles) and five named post tabs: Compose, Audience, Email, Web, Review. Users can jump directly to Review; option count does not establish mandatory effort.
- Default visibility toggles are all on, so a new user publishing without touching this has no hidden blocks.

## Insight lines
- Post flow offers five named tabs (Compose, Audience, Email, Web, Review) and optional Preview; users can jump directly to Review and use defaults | create | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/37679600724375-Using-dynamic-content-in-your-newsletter | med
- Dynamic content is paid-plan gated and optional; unrelated to first publish | create | no-exp | https://beehiivhelp.zendesk.com/hc/en-us/articles/37679600724375-Using-dynamic-content-in-your-newsletter | high
