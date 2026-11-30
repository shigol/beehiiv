# Website redirect options
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/35125612289303-Website-redirect-options
- Section: Website Builder > Settings
- Updated: 2026-11-17 | Images: 18 (not read, text-only pass) | Video: no
- One-line summary: Explains automatic, manual (incl. wildcard) and 404 redirects for the website, with plan limits and a test tool.

## Key facts
- Plan tag: paid plans. Redirect limits: Lite 10, Pro unlimited, Enterprise unlimited. Automatic redirects (from changing a custom page URL) do not count toward the limit.
- Redirects apply to the whole website (Website Builder or Advanced Website Builder) and take effect immediately on the published site.
- Three methods: Automatic (changing a custom page slug), Manual (Redirects page in website settings; simple or wildcard), 404 redirect (fallback destination).
- Automatic: Website > Website settings > select a custom page (scroll past default and dynamic pages) > Page Settings > update Title and URL. New URL live immediately; old redirects to new. Logged in "Manage redirects" tab. Only custom pages; not default/dynamic pages; Legacy-migrated sites must rebuild custom pages first.
- 404 redirect: Website settings > Redirects > "404 Redirect" field, enter full URL incl. https://; saves automatically; can point to homepage or a custom landing page.
- Manage redirects tab columns: Old Path, New Path, Method (auto/manual/404), Type (301 permanent), Created Date. Toggle on/off, Edit (pencil, "Update redirect"), Delete (trashcan + confirm; permanent, disable is reversible).
- Build redirect tab: old path + new path > "Build redirect".
- Wildcards: * matches a path segment, becomes $1, $2... e.g. /blog/* to /articles/$1; /*/*/*/*/ to /p/$1-$2-$3-$4.
- Test patterns tab: enter test path > Test; shows matched rule, destination, captured values, or confirms a 404.
- Unsubscribe link 404 is usually a domain/publication URL misconfiguration; check domain connection and published pages; "Ask beehiiv" agent for ticket. A homepage 404 fallback does not itself unsubscribe anyone or repair the preference action; validate the actual subscriber state change, not merely a page load.

## First-post relevance
- None directly; mentions that 404s can stem from unpublished pages.

## Insight lines
- Redirect count capped at 10 on Lite, unlimited on Pro/Enterprise | publish | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/35125612289303-Website-redirect-options | high
