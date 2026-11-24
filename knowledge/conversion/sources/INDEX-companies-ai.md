# Source index: companies-ai (agent A)

Dating rule (Eugene, 2026-11-24): "current" = sources on or after 2026-05-24 or live-checked 2026-11-24. Date column is the publication date where known. Raw files are in `sources/raw/`.

| Company | Source (tier) | Date | Status |
|---|---|---|---|
| Figma | S-1/A#2, SEC (T1), [extract](raw/figma-s1a2-extract.md) | 2025-07 | read (relevant ranges; fetched via curl, script got 403) |
| Figma | Q3 2025 results (T1) [raw](raw/figma-q3-2025-results.md) | 2025-11 | read |
| Figma | Q4/FY2025 results (T1) [raw](raw/figma-q4-2025-results.md) | 2026-02 | read |
| Figma | CJ Gustafson S-1 breakdown (T3) | 2025 | fetched, not relied on |
| Figma | Lenny, Dylan Field [raw](raw/figma-lenny-dylan.md) | 2025 | page only; transcript paywalled |
| Gamma | SaaStr "Why it worked, why a mistake" [raw](raw/gamma-saastr-mistake.md) | 2026 | read |
| Gamma | SaaStr "4 lessons, 5 mistakes" [raw](raw/gamma-saastr-4lessons.md) | 2026 | read |
| Gamma | a16z podcast page [raw](raw/gamma-a16z-grant-lee.md) | 2025-11-11 | blurb only |
| Gamma | Lenny's Podcast, Grant Lee [raw](raw/gamma-lenny.md) | 2025-11-13 | listing only; paywalled |
| Gamma | Help Center plans [raw](raw/gamma-help-pricing.md) | live 2026-11-24 | read |
| Gamma | Orb pricing atlas [raw](raw/gamma-orb-pricing.md) | undated | fetched, not used |
| Canva | First Round, Cameron Adams [raw](raw/canva-firstround-cameron.md) | 2025-08-20 | read |
| Canva | First Round, Zach Kitschke [raw](raw/canva-firstround-zach.md) | 2021-11-18 | read |
| Canva | TechCrunch $4B ARR [raw](raw/canva-tc-4b.md) | 2026-02-18 | read |
| Canva | Sacra expert interview [raw](raw/canva-sacra.md) | 2021-10-11 | read |
| Notion | First Round marketing deep dive [raw](raw/notion-firstround.md) | 2024-04-30 | read |
| Notion | TechCrunch free tier [raw](raw/notion-tc-free.md) | 2020-05-19 | read |
| Notion | Sacra [raw](raw/notion-sacra.md) | 2026 (fetched 2026-11-24) | read |
| Notion | Engadget AI bundle [raw](raw/notion-engadget-ai-cost.md) | 2025-05 | read |
| Notion | Hightouch lifecycle [raw](raw/notion-hightouch.md) | undated | read |
| Notion | Carly blog [raw](raw/notion-carly-ai-pricing-change.md) | 2026-06-30 | read (competitor blog) |
| Descript | Changelog [raw](raw/descript-changelog.md) | 2025-09-24 | read |
| Descript | Help Center legacy page [raw](raw/descript-help-concerns.md) | 2025-11 | read (deprecated page) |
| Descript | Aakash Gupta, Burkhauser [raw](raw/descript-aakash-burkhauser.md) | 2025-12-13 | read |
| Descript | Sacra [raw](raw/descript-sacra-research.md) | 2025-26 | read |
| Descript | LogRocket Burkhauser, Cognitive Revolution Mason | 2025-26 | fetched, no conversion content |
| Lovable | Stripe Sessions 2026 transcript [raw](raw/lovable-stripe-sessions-2026.md) | 2026 (month not in extract) | read |
| Lovable | Stripe customer story [raw](raw/lovable-stripe.md) | undated | read |
| Lovable | Docs credits [raw](raw/lovable-docs-plans-credits.md) | live 2026-11-24 | read |
| Lovable | Billing blog [raw](raw/lovable-simplifying-billing.md) | 2026-06-13 | read |
| Lovable | TechCrunch [raw](raw/lovable-tc.md) | 2025-11-10 | read |
| Lovable | Growth Unhinged [raw](raw/lovable-growthunhinged.md) | 2025-04-02 | intro only; paywalled |
| Lovable | Indie Hackers [raw](raw/lovable-indiehackers.md) | 2025-08-06 | intro only; paywalled |
| Lovable | Lenny, Elena Verna 2026 [raw](raw/lovable-lenny-elena-verna-2026.md) | 2026 | summary only; paywalled |
| Cursor | Cursor blog [raw](raw/cursor-june-2025-pricing.md); TechCrunch [raw](raw/cursor-tc-apology.md) | 2025-07-04, 2025-07-07 | read |
| ChatGPT | OpenAI Go [raw](raw/openai-chatgpt-go.md); ads [raw](raw/openai-ads-access.md) | 2026-01 | read |
| Midjourney | PCWorld [raw](raw/midjourney-pcworld-free-trial.md); TechRadar [raw](raw/midjourney-techradar-free-trial.md) | 2023-03 | read |

## Blocked or not read
- Sacra "chat" pages (Gamma credits, Gamma freemium, Descript, Canva free tier): login wall, stubs deleted. The Drum (Canva 2024-12): 252-char stub, deleted.
- YouTube transcripts: blocked from this IP (youtube-transcript-api error).
- Lenny's Podcast transcripts (Gamma, Lovable, Figma, Canva, Notion, Cursor, OpenAI) are paywalled. A public third-party GitHub mirror exists (mpnikhil/lenny-rag-mcp); my attempt to download it was refused by the session permission classifier, so I did not retry or work around it. If you approve, those 8 transcripts would add first-hand detail on Gamma pricing, Canva, Notion, Cursor, Figma and ChatGPT free tiers.
- Cognitive Revolution Burkhauser transcript: fetched stub only. Lovable Indie Hackers and Growth Unhinged bodies paywalled.
- Reddit: skipped per brief.

## Saturation
Lovable and Gamma gave new mechanisms until about the fourth source each. Canva and Notion added conditions but few numbers. Figma S-1 gives numbers but no free-to-paid rate. Not reached: Notion 2023 pricing history, Descript 2022-24 Free plan, Canva Pro trial/paywall UX (needs Mobbin/live check).
