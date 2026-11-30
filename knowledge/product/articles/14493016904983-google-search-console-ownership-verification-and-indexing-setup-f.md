# Google Search Console: Ownership verification and indexing setup for SEO
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/14493016904983-Google-Search-Console-Ownership-verification-and-indexing-setup-for-SEO
- Section: Getting Started > Setting Up Your Publication
- Updated: 2026-10-26 | Images: 7 (7 read) | Video: no
- One-line summary: Step-by-step for verifying a beehiiv site in Google Search Console via HTML tag and submitting sitemap.xml for indexing.

## Key facts
- Indexing is needed for search visibility. GSC verification grants access to management tools; it is not a prerequisite for Google to discover or index a public site.
- Copy publication URL: Dashboard > Resources (right side) > Home page link.
- Correction (2026-11-30): for the HTML-tag method below, choose a URL-prefix property, including when using a custom domain. A Domain property requires DNS verification; the beehiiv guide incorrectly combines Domain selection with HTML-tag instructions. [Google verification methods](https://support.google.com/webmasters/answer/9008080?hl=en).
- For a URL-prefix property, select HTML tag under Other verification methods and copy it. This option is not available for a Domain property.
- From tag `<meta name="google-site-verification" content="...">` copy only the content value.
- In beehiiv: Website Builder > Settings tab > Pixels (app.beehiiv.com/website_builder/settings/pixels) > bottom field "Google Search Console Verification Code"; autosaves.
- Return to GSC, click Verify under HTML tag; success message; Go to property or Done.
- Indexing: GSC dashboard > pick property > Sitemaps > enter "sitemap.xml" in Add a new sitemap > Submit.
- Google reports sitemap submission and crawl status. A crawl request does not guarantee indexing or a deadline; crawling can take days to weeks. Performance reports show search impressions and clicks. [Google recrawl guidance](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).
- Multi-step flow across two products; keep both tabs open.

## What the images add
- img01: Dashboard Resources panel with two copy fields: Home page and Signup page, each with Copy button (text mentions only Home page).
- img02: GSC property-type screen; Domain labeled "new" and requires DNS verification; URL prefix allows multiple verification methods.
- img03: Verify ownership modal: recommended method is HTML file; HTML tag under Other verification methods; note "To stay verified, don't remove the meta tag".
- img04: beehiiv field with helper text "Specify a Google Search Console verification content token."
- img05: "Ownership verified" with advice to add multiple verification methods in Settings > Ownership verification.
- img06: Sitemaps page; URL prefix pre-filled, type sitemap.xml, Submit button; empty Submitted sitemaps table.
- img07: "Sitemap submitted successfully" dialog.

## First-post relevance
- None directly: optional SEO setup for web publications, relevant after posts exist.
- Illustrates an effortful multi-step external task (about 10 steps across beehiiv and Google) that could compete with first-post work.
- Terms like "meta tag", "sitemap", "URL prefix vs Domain" are technical for no-experience users.

## Insight lines
- GSC setup is a multi-step, technical, two-product flow (HTML tag, content-only copy, sitemap.xml) | onboarding | no-exp; newsletter | https://beehiivhelp.zendesk.com/hc/en-us/articles/14493016904983-Google-Search-Console-Ownership-verification-and-indexing-setup-for-SEO | med
- Setup guide frames indexing as relevant once posts are published on web publication | publish | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/14493016904983-Google-Search-Console-Ownership-verification-and-indexing-setup-for-SEO | low
