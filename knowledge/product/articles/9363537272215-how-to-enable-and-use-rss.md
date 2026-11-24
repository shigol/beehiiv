# How to enable and use RSS
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/9363537272215-How-to-enable-and-use-RSS
- Section: Getting Started > Setting Up Your Publication
- Updated: 2026-10-01 | Images: 12 (12 read) | Video: no
- One-line summary: Explains how to generate a beehiiv RSS feed (all plans) and how to add external RSS feeds (Pro/Enterprise) and insert them into posts via the /rss block.

## Key facts
- Two RSS options: RSS Feed (all plans; shows beehiiv posts on an external website) and RSS Ingestion / "RSS to Send" (Pro and Enterprise only; pulls external site content into newsletter posts).
- Generate feed: left dashboard > Settings > choose publication > RSS (app.beehiiv.com/settings/publication/rss) > RSS Feed section > New RSS Feed.
- A unique feed URL is generated, ending in .xml. Feed can be deleted and regenerated any time; each regeneration creates a new URL.
- External feed setup: RSS settings > RSS Ingestion > New External Feed. Step 1: RSS Feed Name and RSS Feed URL (both required) > Continue. Step 2: Feed Defaults > Create RSS Feed.
- Feed Defaults: articles to show; display attributes (image, title, publication date, categories, author, description, full article, CTA). Editable later in the widget settings.
- Success message confirms creation; feed appears in RSS Ingestion list; 3-dots menu offers Edit / Delete.
- Add to post: Start writing (or open existing post) > Compose page > type /rss and select RSS > choose a feed from list.
- RSS block toolbar: Refresh (manual refresh), Select feed (swap), Delete, Settings (sliders).
- Settings: Filter by time window (shows the 25 most recent articles in window), Articles to show, Starts from (reuse the same feed across multiple blocks, e.g. ads between items), Refresh feed on send (toggle), Reorganize content (drag and drop), Layout (up to 4 columns, row layouts, alternating, headlines bullet list; title position, text alignment, image width, dividers), Attributes (show/hide, font sizes, padding), Links (image/title links, underline, CTA button or text, copy, alignment).
- Enterprise: Refresh feed on send can be combined with a recurring email series so each edition pulls latest content at send time.
- Optional: add a new RSS feed from the post editor via Add RSS Feed (name + URL required, Save).
- Troubleshooting guide for external feed errors is linked (article 42878216886295).
- Intended uses: website traffic, content roundups, repurposing web content for email; WordPress/Webflow plugins can consume the feed.

## What the images add
- img01: RSS settings page also shows a third card, "Podcast show feed" (Create podcast show; Spotify, Apple Podcasts). Settings sidebar lists General Info, Emails, Content Import, Subscribers Import, Export Data, Domains, Webhooks, Payment Accounts, RSS, Send API; Workspace Settings: Overview, Team, Billing & Plan, API, Integrations, New Publication.
- img03: generated URL starts with https://rss. and has a Copy button, "Last updated 2 hours ago", red Delete RSS Feed button, toast "RSS feed updated successfully".
- img05: wizard shows a Summary panel on right with a Preview; name hint example "beehiiv Times Sports".
- img06: Feed Defaults actual defaults: Articles to show 5; Show image ON; Show title ON; Title position "Below image"; Show categories/author/publication date OFF; Show description ON; Show full article OFF; Show CTA OFF; an "Advanced" collapsible; Back and Create RSS Feed buttons.
- img09: in the slash menu the RSS item sits under a "Premium" heading.
- img10: feed picker has a search box and an "Add RSS Feed" entry at the bottom.
- img11: Settings dropdown shows Articles to show 4, Starts from 7, Refresh feed on send toggle (off), Reorganize content, Layout / Attributes / Links submenus.
- img12: Add RSS Feed side panel with Name placeholder "Untitled RSS Feed", RSS Feed URL, Cancel/Save.
- img02, img04, img07, img08: duplicate text.

## First-post relevance
- None directly; RSS is an optional feature not required to publish a first post.
- External RSS blocks are gated to paid plans (Pro/Enterprise); the /rss command is labelled "Premium" in the editor, so a new free user may see a gated block while browsing slash commands.
- RSS Feed settings page sits among publication settings next to a podcast feed card, adding terms (RSS Feed vs RSS Ingestion vs Podcast show feed) that may confuse a new user.

## Insight lines
- /rss block appears under a "Premium" heading in the editor slash menu, exposing paid-gated features inside the writing flow | create | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/9363537272215-How-to-enable-and-use-RSS | low
- Two similarly named RSS features (RSS Feed vs RSS Ingestion) with different plan gating and a third Podcast show feed card on the same settings page | onboarding | exploring | https://beehiivhelp.zendesk.com/hc/en-us/articles/9363537272215-How-to-enable-and-use-RSS | low
