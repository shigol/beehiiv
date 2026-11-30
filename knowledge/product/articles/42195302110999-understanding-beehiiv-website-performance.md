# Understanding beehiiv website performance
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/42195302110999-Understanding-beehiiv-website-performance
- Section: Website Builder > Analytics
- Updated: 2026-10-01 | Images: 1 (not read, text-only pass) | Video: no
- One-line summary: Explains what beehiiv optimizes automatically for Core Web Vitals and SEO, what publishers control, and platform constraints.

## Key facts
- Core Web Vitals: LCP, INP, CLS. The source initially groups synthetic tests and real-user reports together, but later identifies Search Console as 28-day field data. Separate those measurement contexts; a lower simulated mobile score alone does not diagnose a broken site.
- Automatic: image optimization and lazy loading (first few images high priority), global CDN, browser caching, analytics script deferral, font-display: swap.
- Publisher-controlled: source image sizes (example 10MB vs 2MB), number of images per page (example 92 vs 10), third-party embeds, content structure, number of custom fonts.
- Source correction: archiving makes a post unavailable on the public web/site while retaining it in the account. It is not pagination. The source incorrectly recommends Archive post as pagination; do not use that advice to remove still-needed public content.
- Automatic SEO: title/meta description/canonical (overridable), Open Graph and Twitter cards, schema.org structured data (posts, authors, products, podcast episodes), sitemap.xml and robots.txt (editable, noindex option), RSS, clean slugs, subdomain-to-custom-domain redirect.
- Constraints: no custom head code/preload tags; cannot tag LCP element; HTTP headers/caching not editable.
- Diagnostics: PageSpeed Insights, Lighthouse in Chrome DevTools, Google Search Console (28 days real-user data). Don't chase 100.

## First-post relevance
- None directly. Posts default to being public on the publication site, with SEO metadata auto-generated.

## Insight lines
