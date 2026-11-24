# Integrating ManyChat with your beehiiv publication
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/40783416502807-Integrating-ManyChat-with-your-beehiiv-publication
- Section: Integrations & API > Native Integrations
- Updated: 2026-09-22 | Images: 20 (not read, text-only pass) | Video: no
- One-line summary: Connect ManyChat (Instagram/Messenger/WhatsApp) to beehiiv via API key and publication ID so emails captured in flows become subscribers.

## Key facts
- Prereqs: beehiiv account where you are Admin; paid ManyChat plan with a connected channel (not available on ManyChat free tier); a beehiiv API key scoped to the target publication.
- Consent note: all subscribers added must have given explicit consent (terms of use / privacy policy).
- API key: Settings > Workspace Settings > API > API Keys > Create New API Key > name it (e.g. ManyChat) > Create New Key > Copy > "I've saved the key". Key is shown only once; lost key means generating a new one.
- Publication ID: on same API page, copy "API V2 Publication ID".
- Find integration: Settings > Workspace Settings > Integrations > Browse apps > search ManyChat > Learn more (redirects to ManyChat app portal). Rolling out gradually; if not visible, go directly to manychat.com/apps/3791/install while logged into beehiiv.
- Install in ManyChat: Sign In > select ManyChat workspace > Go to App Settings > App Setup: enter API Key and Publication ID > Save.
- Flow (7 steps): trigger (keyword message, comment on post/reel, referral link click) > ask for email (User Input on, type Email) > wait for input (optional reminder) > send download link > Action step: beehiiv app > "Add Subscribe" > field mapping > Preview, then Set Live.
- Mapping: Email (required, Contact Email); UTM Source, UTM Medium, UTM Campaign optional (examples manychat, instagram, ebook_lead_magnet).
- beehiiv captures utm_source, utm_medium, utm_campaign, utm_term, utm_content, referrer, referring_domain, landing_page; segments at Subscribers > Segments.
- FAQ: missing/extra-space API key fails silently; must use V2 Publication ID; UTMs only populated if explicitly mapped; existing emails not duplicated, existing record kept as-is, unsubscribed contacts not reactivated; works on Instagram, Messenger, WhatsApp.

## First-post relevance
- None directly (subscriber acquisition integration; requires paid ManyChat plan and external setup).
- Silent-failure on bad API key is a setup friction point.

## Insight lines
Integration setup needs two copied credentials across tools and fails silently if wrong | onboarding | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/40783416502807-Integrating-ManyChat-with-your-beehiiv-publication | low
