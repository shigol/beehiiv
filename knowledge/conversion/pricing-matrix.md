# Pricing matrix: what free gives, what paid unlocks, and how value scales

Researched 2026-11-24. Facts from live pricing pages fetched the same day (raw text in `sources/raw/<tool>-pricing-live.md`, header says how each was fetched). Lines labelled "Reading" are ours. No recommendations for beehiiv. Prices are as displayed (monthly-equivalent on the billing basis noted); the beehiiv, Kit, Ghost and Substack numbers are list prices at 1,000 subscribers or members.

## Specific findings first (live pages 2026-11-24 unless dated)

1. **Value per dollar falls at the top of Suno's ladder.** Credits per dollar: Pro 250 ($10, 2,500 cr), Premier 333 ($30, 10,000), Top 125 ($120, 15,000). Top costs 4x Premier for 1.5x the credits. The free plan's 50 credits a day is about 1,500 a month, 60% of Pro's 2,500; what free lacks is song downloads (0 vs 20), commercial rights and the best models.
2. **Lovable Business ($50) gives the same 100 monthly credits as Pro ($25).** Price x2, credits x1; the step buys workspace publish and the business feature set. Lovable Free is 5 credits a day, capped at 30 a month, so Pro's 100 plus 5 daily is about 4.3x free.
3. **Kit's free plan lets you sell.** Up to 10,000 subscribers, paid newsletters and digital products at 3.5% + 30c on all plans, custom domain, a 2-subject A/B test. beehiiv gates paid subscriptions behind Lite ($49, 0% take rate) and caps free at 2,500 subscribers; managed Ghost(Pro) has no free plan and puts paid subscriptions at Publisher ($29). The secondary PassiveKit historical timeline contains demonstrable errors; do not treat its change dates as verified (see the November 30 audit).
4. **ChatGPT's cheapest paid plan carries ads.** Go is $7/month and "may include ads"; it was $8 at launch (OpenAI, 2026-01-16) so the price fell $1. Pro is "from $118", against $200 in January. Free still has unlimited GPT-6 text chats; the gated things are reasoning models (GPT-6.2), projects, tasks and custom GPTs at Plus ($20).
5. **Gamma's free plan exports to PDF, PPTX, PNG and Google Slides.** There is no export gate; the gates are the Gamma badge (removed at the first paid tier), 10 slides per prompt (100 on Plus) and credits that never refresh (400 at signup, 2,000 held at most, 200 per referral).
6. **Opus Clip's free clips die in 3 days.** Free is 60 credits/month, 1080p rendering (resolution is not gated), watermarked, no editing, and clips stop being exportable after 3 days. The first paid plan (Starter $15, monthly-only) removes the watermark and has a no-card trial.
7. **Captions scales perfectly linearly.** 500 / 1,400 / 2,800 / 5,600 credits at $24.99 / $69.99 / $139.99 / $279.99, about 20.0 credits per dollar on every tier, with seats 2 to 5. Claude is also linear (Max 5x for $100, 10x for $200 against Pro). Runway rewards size (52, 80, then 125 credits per dollar from Standard to Max).
8. **A feature you might expect free that is not.** beehiiv's branding removal sits at the second paid tier (Pro $95); Kit has it at the first paid tier; Ghost white-labels everything. Notion's free file upload limit is 5 MB, 5 GB on Plus ($10), a 1,000x step. Canva's Pro stock library is 141M+ vs 4.7M+ free (30x) but templates only 3.6M+ vs 1.6M+ (2.25x).
9. **Stale and promo pricing on live pages.** ElevenLabs still shows "First month for $1 ... Ends September 30" on 2026-11-24 next to a Black Friday sale ending December 1; its Starter is $6 (first month $1) and Creator $22 (first month $11), 30k and 121k credits. Canva: 50% off the first 3 months of Pro, ends 4 Dec 2026. Kit Creator: $20 for 3 months, ends Dec 1. Monthly-vs-yearly gaps: Descript Hobbyist $24 vs $16, Runway Standard $15 vs $12, Riverside Pro $29 vs $24.
10. **Paid-share outliers, from company or third-party figures.** beehiiv paid newsletters: median 0.62% free-to-paid, top 10% in finance 20.00% (beehiiv, 2026). Substack: claims 5-10%, selected disclosed paid/total subscriber-stock median 3% (RGBI, 2026-09-04; not cohort conversion). Suno: about 2M paid of 100M users, about 2% stock ratio (Contrary, 2026-08-13, our arithmetic; not cohort conversion). Gamma: 600k paying of 50M users, 1.2% (SaaStr 2026, cumulative users so not a conversion rate). ChatGPT 2-5%, Perplexity 2-3% (SaaStr, undated).
11. **Free allowance as a share of the first paid plan (our arithmetic).** Suno 60%, Opus Clip 40% (60 vs 150), ElevenLabs 33% (10k vs 30k), Lovable 23% (30 vs 130). Runway (125 once), Gamma (400 once) and Async (10 lifetime vs 450 a month; x45) give nothing that renews.
12. **Only 1 of 22 has no free tier (Ghost); 8 of 22 offer a trial of the paid plan; VEED limits its trial to enterprise teams of 3+.**

**Coverage:** 22 tools. 14 fetched directly with `archive/tools/fetch_raw.py`; 6 needed the built-in browser on Eugene's Mac after a 403 or missing rendered prices (Perplexity, Kit, Canva, Gamma, plus price add-ons for VEED, Async/Podcastle, ChatGPT); Substack's page has no plan prices (revenue share only). Gaps: Gamma USD price, Canva Free-vs-Pro feature table, CapCut Free benefits ("See all benefits" collapsed), Captions free-plan card, VEED free-plan card, Perplexity free limits are "not in page text".
**Out of the matrix, context only:** Midjourney has had no free trial since March 2023 (compute cost and trial abuse, `../../archive/raw/conversion/raw/midjourney-techradar-free-trial.md`; plans not live-checked). Patreon is a fee on creator earnings, not a free-to-paid product ladder (`../../archive/raw/conversion/raw/patreon-contrary.md`).
**Note:** Podcastle now redirects to async.com (product shown as "Async"); Riverside's extracted text includes staging language and conflicting allowances/annual totals; it is not sufficient to establish current rendered prices.

## 1. The matrix

Value metric abbreviations: subs = subscribers/members; cr = credits. Source for every row is its `-pricing-live.md` file (2026-11-24) unless stated.

| Tool | Category | Free tier | Value metric | Free limits | What free withholds | Cheapest paid, first unlock | Trial of paid |
|---|---|---|---|---|---|---|---|
| beehiiv | text/newsletter | yes | subs (plus seats, publications) | up to 2,500 subs, 1 seat, 1 publication, 30-day analytics; unlimited sends, landing pages, Recommendations network, API | paid subscriptions, automations, A/B testing, polls, MCP, ad monetization (listed from Lite); branding removal at Pro | Lite $49/mo (yearly billing, 1,000 subs): paid subscriptions at 0% take rate, automations, MCP, polls, A/B | "Try for free", no card (length not in page text) |
| Substack | text/newsletter | yes (everything) | revenue share, not tiers | no caps in page text | nothing gated; 10% platform fee plus card fees on paid subs | no paid plan; writers keep 90% minus card fees (`substack-pricing-live.md`, competitors/substack.md) | writers can offer reader trials (Substack Grow series, 2021) |
| Kit | text/newsletter | yes | subs, users | up to 10,000 subs, 1 user, landing pages, forms, broadcasts, 2-subject A/B, sell products and paid newsletters (3.5%+30c on all plans), custom domain | automations, sequences, RSS, 100+ app integrations, MCP, branding removal, SMS, Paid Recommendations earnings, sponsorships, free migration, 24/7 support | Creator $39/mo ($20 first 3 months, offer ends Dec 1), 1,000 subs: automations and sequences | 14 days, no card |
| Ghost | text/newsletter | no (open-source self-host is free) | members, staff users | n/a | n/a | Starter $18/mo yearly, 1,000 members: own site, custom domain, newsletter, 1 staff; paid subscriptions and custom themes start at Publisher $29 | "Try for free" (length not in page text) |
| Notion AI | docs | yes | seats, blocks, AI credits | unlimited blocks for individuals, block limits for teams, 5 MB files, limited guests, AI trial only | full AI (Business), 5 GB files, unlimited team blocks (Plus) | Plus $10/member/mo: bigger files, team blocks, guests; AI stays trial until Business $20 | AI trial on Free and Plus |
| Riverside | video | yes | recording hours, resolution | 2 h multitrack (one-off), 720p, 44.1 kHz, unlimited single-track recording, editing tools, Magic Clips | Riverside watermark removal, 4K, 48 kHz, AI editing agent, hosting and publishing, teleprompter | Pro displayed $24/mo yearly ($29 monthly): no watermark, 4K; hours conflict (5 vs 15), unresolved | 14 days |
| Descript | video | yes | media hours + AI credits | 1 h media, 720p, watermarked export | watermark-free export, 1080p/4K, Underlord and AI tools, voice clones | Hobbyist $16/mo yearly ($24 monthly): 10 media h, 400 cr, 1080p watermark-free | not stated in page text |
| Runway | video | yes | credits | 125 credits once (not monthly), 5 GB, model selection | watermark, 4K upscaling, all models, projects beyond free | Standard $12/mo yearly ($15 monthly): 625 cr/mo, no watermarks, 4K upscaling, 3 projects | none (free credits act as trial) |
| CapCut | video | yes | AI credits | "free templates, basic editing tools" (rest collapsed) | premium templates, AI features, 1,200 cr/mo, 1 TB storage | Pro $19.99/mo | 7 days, no card |
| Opus Clip | video | yes | credits | 60 cr/mo, 1080p clips, no editing, clips unexportable after 3 days | watermark removal, editing, brand kit, filler removal | Starter $15/mo (monthly only): 150 cr, watermark off | free trial, no card |
| HeyGen | video | yes | videos, credits | 3 watermarked videos/mo, 1 min each, one custom avatar, 500+ presenters | 1080p, branding removal, 600 cr, own-voice avatar | Creator $29/mo | none stated ("try free", no card) |
| Captions | video | yes (FAQ; card not shown) | credits | AI usage credits: none | generative AI features, 500 cr/mo, seats | Max $24.99/mo (iOS pricing) | not in page text |
| VEED | video | yes | credits | free card not in page text | watermark (Creator row says "No watermark"), 6,000 cr | Creator $10/user/mo yearly | enterprise only (3+ users) |
| ElevenLabs | audio | yes | credits | 10k cr/mo, 3 Studio projects | commercial license, instant voice cloning, Dubbing Studio, music commercial use | Starter $6/mo ($1 first month promo): 30k cr, commercial license | none; first-month discounts |
| Suno | audio | yes | credits + downloads | 50 cr/day, free models, no downloads, no add-on purchases | commercial rights, best models, song downloads | Pro $10/mo ($8 yearly): 2,500 cr/mo, 20 downloads, commercial rights | none |
| Async (Podcastle) | audio/video | yes | credits | 10 cr lifetime, 1 h upload (lifetime), 720p, 1 export file | credits, export quality, unlimited exports | Essentials $11.99/mo (yearly display): 450 cr/mo | free trial on paid |
| Canva | design | yes | stock and templates, AI allowance | stock 4.7M+ vs Pro 141M+; templates 1.6M+ vs 3.6M+; AI allowance varies by plan | premium stock and templates, AI allowance, Brand features (not in text) | Pro $15/mo ($7.50 for 3 months, ends 4 Dec) | yes |
| Gamma | design | yes | credits, slides per prompt | 400 cr at signup (do not refresh), 10 slides/prompt, import and export PDF/PPTX/PNG, no card | Gamma branding, 100 slides, advanced image models | Plus about £7/mo yearly (Orb capture; USD price not in page text): 1,500 cr, branding removed | none |
| ChatGPT | general AI | yes | message/usage limits | unlimited text chats on GPT-6; "limited" uploads, images, voice, research, memory, Codex | reasoning models (GPT-6.2), projects, tasks, custom GPTs, more usage | Go $7/mo (may include ads): more messages, uploads, images, memory | none |
| Claude | general AI | yes | usage windows (5-hour, weekly) | "limited" usage, memory | more usage, Projects, more models | Pro $17/mo yearly ($20 monthly) | none stated |
| Perplexity | general AI | yes | usage, credits | free limits not in page text | Computer access, deep research, model choice, more usage and memory | Pro $17/mo yearly; +$40 free Computer credits promo | none stated |
| Lovable | builder | yes | credits | 5 build cr/day (max 30/mo), 5 lovable.app domains, invite-only publishing (10 people), unlimited collaborators | custom domains, rollover, top-ups, per-member limits | Pro $25/mo: 100 cr/mo, custom domains | none |

## 2. What is consistently free and consistently gated (counts)

Counts come from the page text only; "not in text" is not counted as a yes or no.

**All 22.** Free tier exists: 21 of 22 (managed Ghost(Pro) has none; Kit, beehiiv, Substack, Canva give the most). A trial of the paid plan: 7 of 22 (beehiiv, Kit, Ghost, Riverside, Opus Clip, Canva, Async; CapCut adds a 7-day trial from its FAQ, so 8 of 22). First-period discount instead: Kit, Canva, ElevenLabs, CapCut (4 of 22).
**Value metric.** Credits are the main meter in 12 of 22 (Runway, CapCut, Opus, HeyGen, Captions, VEED, ElevenLabs, Suno, Async, Gamma, Lovable, Descript with media hours). Subscriber or member counts: 3 (beehiiv, Kit, Ghost). Message or usage windows: 2 (ChatGPT, Claude); Perplexity mixed. Seat-priced: Notion, Canva. Revenue share: Substack. Free credits renew (daily, monthly or windowed) in 8 (Suno, Lovable, ElevenLabs, Opus, Claude, ChatGPT, CapCut, Perplexity per text) and are one-time or lifetime in 3 (Runway 125, Gamma 400, Async 10); Descript's was changed to lifetime AI credits in Sept 2025 (`descript-changelog.md`, history).

| Category | Consistently free | Consistently gated |
|---|---|---|
| Newsletter/docs (5) | core publishing and sending: 4 of 5 (beehiiv, Substack, Kit, Notion) | monetization of the audience: paid subscriptions gated in 1 (beehiiv Lite), free in 2 (Substack, Kit, both with a fee); branding removal gated in 2 of 3 with the data (beehiiv Pro, Kit Creator); automation gated in 2 (beehiiv Lite, Kit Creator) |
| Video (8) | basic editing/creation: 8 of 8 | watermark or branding removal first paid unlock: 6 of 8 (Riverside, Descript, Runway, Opus, HeyGen, VEED; CapCut and Captions not in text); resolution cap on free: 3 explicit (Riverside 720p, Descript 720p, Async 720p), HeyGen and Runway imply it; credits meter: 7 of 8 |
| Audio (3) | trying the generator: 3 of 3 | commercial rights: 2 of 3 (Suno, ElevenLabs); credits: 3 of 3; export/download limits: 2 (Suno downloads, Async 1 file) |
| Design (2) | making and exporting a design: 2 of 2 (Gamma exports PDF/PPTX/PNG on Free) | branding or premium content: Gamma branding at Plus, Canva premium stock and templates at Pro; AI allowance in both |
| General AI (3) | unlimited basic chat: ChatGPT yes; Claude and Perplexity "limited" | higher-grade models and heavy usage: 3 of 3; projects/memory depth: 3 of 3 |
| Builder (1) | building and previewing | custom domains, more credits |

## 3. beehiiv against the set (facts only)

- Free tier: yes. Subscriber cap 2,500 versus Kit 10,000; managed Ghost(Pro) has no free plan; Substack has none because it has no tiers.
- Paid subscriptions (audience monetization) sit behind the first paid plan (Lite $49 at 1,000 subs, 0% take rate). On Kit the equivalent is on the free plan at 3.5% + 30c; on Substack it is on the free product at 10% plus card fees.
- Cheapest paid price is the highest in the set at its listed basis: $49 versus Ghost $18, Kit $39, creative AI tools $6 to $29 (units differ: beehiiv, Kit and Ghost price by list size, the AI tools by credits).
- First paid tier gates 5 named features (paid subscriptions, automations, MCP, polls, A/B); Kit Creator gates 13, Ghost Publisher about 5.
- Branding removal is at the second paid tier (Pro $95); at Kit it is in the first paid tier; at Ghost all plans are white-label.
- Trial: Lite and Pro show "Try for free, no credit card required" (length not in page text); Kit 14 days no card.
- beehiiv's free plan has a 30-day analytics lookback, 1 seat, 1 publication; those limits step to 12 months, 2 seats, 3 publications at Lite.
- beehiiv's own writing on conversion is about its creators' paid newsletters (median 0.62% free-to-paid, top 10% in finance 18 to 20%), not about beehiiv's own plan conversion (section 4).

## 4. Company writing on free-to-paid conversion

Dating rule: older than 2026-05-24 is History. Own-site articles are claims.

- **beehiiv:** "The State of Paid Newsletters 2026" (beehiiv blog; fetched 2026-11-24, page undated, says 2025 data): paid subscription revenue on beehiiv $19M in 2025, up 138%; median free-to-paid conversion of a paid newsletter 0.62%, top 10% in finance 20%, sports median 1.93%; says the gap is "largely execution". About creators' funnels, not beehiiv's plans. `../../archive/raw/conversion/raw/beehiiv-blog-state-paid-newsletters-2026.md`. Also a beehiiv guide "how to turn free readers into paying subscribers" (search result, not read). Nothing found on beehiiv converting its own free users.
- **Substack:** 7 sources already read, see `../../archive/conversion/companies/substack.md` (5-10% claim in going-paid guide, undated; 3% median per RGBI 2026-09-04; History 2019 to 2022).
- **Kit:** `../../archive/conversion/companies/kit.md`: Nathan Barry on going freemium (2019-12-30, History), ProductLed account (~2020), Sacra interview 2023-06-26 (History); Kit help center free-plan page dated 2026-09-23 (current).
- **Notion:** `../../archive/conversion/companies/notion.md`: First Round 2024-04-30 (activation signals), Engadget 2025-05 (AI bundled into Business), Carly 2026-06-30 (current, third party).
- **Descript:** `../../archive/conversion/companies/descript.md`: CEO interview 2025-12-13 and changelog 2025-09-24 (History); help-center legacy-plan Q&A.
- **Gamma:** `../../archive/conversion/companies/gamma.md`: SaaStr AI 2026 write-ups, a16z podcast 2025-11-11 (founder's list of packaging mistakes).
- **Canva:** `../../archive/conversion/companies/canva.md`: First Round 2021 and 2025-08-20 (History), TechCrunch 2026-02-18 ($4B revenue, 31M+ paid users).
- **Lovable:** `../../archive/conversion/companies/lovable.md`: blog 2026-06-13; Elena Verna at Stripe Sessions 2026 (freemium as marketing budget; double-digit conversion claimed).
- **ChatGPT/OpenAI:** `../../archive/conversion/companies/chatgpt-openai.md`: Go launch and ad plans, January 2026 (History).
- **ElevenLabs:** RevenueCat Sub Club write-up, 2026-02-04 (before 2026-05-24, so History): ElevenReader moved from tokens and credits to selling listening time, "materially better conversion" (claimed, no numbers). `../../archive/raw/conversion/raw/elevenlabs-revenuecat-subclub-2026.md`.
- **Suno:** no company writing; Contrary Research (updated 2026-08-13, third party): 100M users and about 2M paid, $300M ARR as of Feb 2026, so about 2% paid share (our arithmetic). `../../archive/raw/conversion/raw/suno-contrary.md`.
- **Perplexity, ChatGPT conversion rates:** SaaStr (undated 2026) quotes ChatGPT 2 to 5% and Perplexity 2 to 3% (third party). `../../archive/raw/conversion/raw/saastr-freemium-ai-edition.md`.
- **Riverside, Runway, CapCut, Opus Clip, HeyGen, Captions, VEED, Async, Claude, Ghost (beyond 2017 ChartMogul story):** one search each, nothing from the company on free-to-paid; stopped. Ghost 2017-03-30 (History) is in `../../archive/conversion/companies/light-passes.md`.

## 5. Value ladder per tool (limit per tier, price, step multiplier)

Multiplier format: limit ×N for price ×M. "Credits per $" is our arithmetic on the displayed monthly-equivalent price. Where limits are only words ("more", "expanded") the multiplier is not computable and is marked n/c.

| Tool (billing basis) | Tier | Price | Limits | Step: limit ×N for price ×M |
|---|---|---|---|---|
| beehiiv (yearly, 1,000 subs) | Free | $0 | subs 2,500; seats 1; guests 1; publications 1; analytics 30 d | n/a |
| | Lite | $49 at displayed 1,000-subscriber setting | tier supports up to 100,000 subscribers; seats 2; guests 3; pubs 3; analytics 12 mo | subscriber allowance at $49 not established by this extract; seats ×2, pubs ×3 |
| | Pro | $95 at displayed 1,000-subscriber setting | tier supports up to 250,000 subscribers; seats 10; guests unlimited; pubs 10; analytics unlimited | subscriber multiplier at these prices not established; seats ×5, pubs ×3.3 for displayed price ×1.94 |
| Kit (monthly, 1,000 subs) | Free | $0 | subs 10,000; users 1; A/B 2 subjects | n/a |
| | Creator | $39 | subs unlimited (price scales); users 2; A/B 2 | users ×2 for $0 to $39 |
| | Pro | $79 | users unlimited; A/B 5 | A/B ×2.5 for price ×2.03 |
| Ghost (yearly, 1,000 members) | Starter | $18 | staff 1; file 5 MB | n/a |
| | Publisher | $29 | staff 3; file 100 MB | staff ×3, file ×20 for ×1.6 |
| | Business | $199 | staff 15; file 250 MB | staff ×5, file ×2.5 for ×6.9 |
| Notion (per member) | Free / Plus / Business | $0 / $10 / $20 | file 5 MB / 5 GB; AI trial / trial / full | file ×1,000 for $0 to $10; AI full at ×2 price |
| Riverside (yearly) | Free | $0 | multitrack 2 h once; 720p | n/a |
| | Pro | displayed $24 | 4K; 5 vs 15 h conflict | unresolved |
| | Grow | displayed $34 | 15 vs 20 h conflict | unresolved |
| | Webinar | displayed $79; annual total conflicts | 25 h stated | verify rendered quote |
| Descript (yearly) | Free | $0 | 1 h media; 720p | n/a |
| | Hobbyist | $16 | 10 h; 400 cr; 1080p | hours ×10 for $0 to $16 |
| | Creator | $24 | 30 h; 800 cr; 4K | hours ×3, cr ×2 for ×1.5 |
| | Business | $50 | 40 h; 1,500 cr | hours ×1.33, cr ×1.88 for ×2.08 |
| Runway (yearly) | Free | $0 | 125 cr once; 5 GB | n/a |
| | Standard | $12 | 625 cr/mo (52 cr/$); 20 GB; 3 projects | n/a |
| | Pro | $28 | 2,250 cr (80/$); 100 GB; 5 projects | cr ×3.6 for ×2.33 |
| | Max | $76 | 9,500 cr (125/$); 500 GB; 10 projects | cr ×4.2 for ×2.71 |
| CapCut (monthly) | Pro / Ultra | $19.99 / $79 | 1,200 cr (60/$) / 8,645 cr (109/$) | cr ×7.2 for ×3.95 |
| Opus Clip | Free / Starter | $0 / $15 | 60 cr / 150 cr | ×2.5 |
| | Pro | $29 monthly, $14.50 yearly | 3,600 cr per year on yearly | monthly credits not in text |
| HeyGen | Free | $0 | 3 videos, 1 min | n/a |
| | Creator | $29 | 600 cr (20.7/$); 1080p | n/a |
| | Pro | $49 | 1,000 cr (20.4/$); 4K; 30 min videos | cr ×1.67 for ×1.69 (flat) |
| Captions (iOS) | Free | $0 | no AI credits | n/a |
| | Max / Frontier / 2x / 4x | $24.99 / $69.99 / $139.99 / $279.99 | 500 / 1,400 / 2,800 / 5,600 cr; seats 2/3/4/5 | about 20 cr/$ on every tier (flat) |
| VEED (yearly) | Creator / Pro | $10 / $21 | 6,000 / 18,000 cr (600 vs 857/$) | cr ×3 for ×2.1 |
| ElevenLabs (monthly) | Free | $0 | 10k cr; 3 Studio projects | n/a |
| | Starter | $6 | 30k cr (5,000/$); 20 projects | cr ×3 for $0 to $6 |
| | Creator | $22 | 121k (5,500/$) | ×4.0 for ×3.67 |
| | Pro | $99 | 600k (6,061/$) | ×5.0 for ×4.5 |
| | Scale | $299 | 1.8M | ×3 for ×3.0 |
| | Business | $990 | 6M | ×3.3 for ×3.3 |
| Suno (monthly) | Free | $0 | 50 cr/day (about 1,500/mo); 0 downloads | n/a |
| | Pro | $10 | 2,500 cr (250/$); 20 downloads | cr ×1.7 vs free, downloads 0 to 20 |
| | Premier | $30 | 10,000 (333/$); 60 downloads | cr ×4, dl ×3 for ×3 |
| | Top | $120 | 15,000 (125/$); 120 downloads; 20,000 visual cr | cr ×1.5, dl ×2 for ×4 (value per $ falls) |
| Async (yearly display) | Free | $0 | 10 cr lifetime | n/a |
| | Essentials | $11.99 | 450 cr/mo | n/a |
| | Pro | $23.99 | 1,200 | ×2.67 for ×2.0 |
| | Teams | $49.99/creator | 3,000 | ×2.5 for ×2.08 |
| Canva (per person) | Free / Pro / Business | $0 / $15 / $21 | stock 4.7M / 141M; templates 1.6M / 3.6M | stock ×30, templates ×2.25 for $0 to $15 |
| Gamma (GBP, yearly, Orb capture) | Free | £0 | 400 cr once; 10 slides/prompt | n/a |
| | Plus | £7 | 1,500 cr; 100 slides | slides ×10 |
| | Pro | £15 | 4,000 cr | ×2.67 for ×2.14 |
| | Ultra | £66.75 | 20,000 cr | ×5 for ×4.45 |
| ChatGPT | Free / Go / Plus / Pro | $0 / $7 / $20 / from $118 | "limited" / "more" / "expanded" / "maximum" | n/c; price ×2.9 then ×5.9 |
| Claude | Free / Pro / Max / Max | $0 / $17-20 / $100 / $200 | limited / 1x / 5x / 10x weekly | usage ×5 for ×5, ×10 for ×10 (linear) |
| Perplexity (yearly) | Pro / Max | $17 / $167 | bonus credits 4,000 / 35,000 | ×8.75 for ×9.8 |
| Lovable | Free | $0 | 5 cr/day (max 30/mo) | n/a |
| | Pro | $25 | 100 cr/mo (+5/day) | about ×4.3 (130 vs 30) |
| | Business | $50 | 100 cr/mo | credits ×1 for price ×2 (the step is features) |

**Reading of the ladders (ours).** Credits per dollar rise up the ladder in Runway (52 to 125), VEED, CapCut, Gamma, Descript and ElevenLabs (5,000 to 6,061, then flat); they are flat in Captions, Claude and HeyGen; they fall at the top in Suno (333 to 125). Lovable Pro to Business holds credits flat and charges for features (workspace publish, SSO tier).

## 6. Fence type per gated item

Quantity fence (Q) = same feature, more or better of it (caps, credits, hours, resolution levels). Feature fence (F) = exists only on paid. Counted from plan cards and comparison tables on the page text, by us; a rough count, not an audit.

| Tool | Q | F | Main Q fences | Main F fences |
|---|---|---|---|---|
| beehiiv | 5 | 10 | subs, seats, guests, pubs, analytics window | paid subs, automations, MCP, polls, A/B, branding removal, webinars, advanced analytics, webhooks, dynamic content |
| Kit | 3 | 23 | subs (10,000), users, A/B subjects | automations, sequences, RSS, apps, MCP, branding, SMS, Paid Recs, referral system, engagement scoring and 13 more |
| Ghost | 4 | 5 | members, staff, file size, usage limits | custom/marketplace themes, paid subscriptions, analytics, custom fields |
| Substack | 0 | 0 | none | none (fee only) |
| Notion | 3 | 2 | blocks, file size, guests | full AI, permissions and security tools |
| Riverside | 4 | 8 | resolution, audio rate, multitrack hours, track download hours | watermark, AI agent, teleprompter, hosting, publishing, B-roll/eye contact; Grow adds scheduling, newsletter, website |
| Descript | 4 | 3 | media hours, credits, resolution | watermark-free export, Underlord, voice cloning |
| Runway | 4 | 6 | credits, storage, projects, parallel generations | no watermark, 4K upscaling, Brand Kit, voice clones, MCP, App Studio |
| Opus Clip | 2 | 5 | credits, clip lifetime (3 days) | watermark off, editing, brand kit, filler removal, multi-language |
| HeyGen | 4 | 3 | videos, minutes, credits, resolution | branding removal, own-voice avatar, professional voice clone |
| ElevenLabs | 3 | 5 | credits, Studio projects, audio quality | commercial license, instant clone, professional clone, Dubbing Studio, music rights |
| Suno | 3 | 4 | credits, downloads, track length | commercial rights, best models, Studio, add-on purchases |
| Async | 4 | 4 | credits, recording hours, TTS hours, storage | export watermark/quality, AI enhancement, dubbing, Brand Kit |
| Canva | 3 | 1 | stock, templates, AI allowance | (Brand and other features not in page text) |
| Gamma | 3 | 5 | credits, slides, models | branding, custom domains, analytics, password, API |
| Lovable | 3 | 4 | daily/monthly credits, domains, invitees | custom domains, top-ups, rollover, SSO (Business) |
| ChatGPT / Claude / Perplexity | mostly Q | few F | messages, uploads, memory, usage windows | reasoning models, Projects, custom GPTs, Computer, deep research; ChatGPT Go also adds ads on the cheap tier |

By category (sum of the rows above, ours): newsletter/docs about 17 Q to 40 F; video about 31 Q to 38 F (HeyGen, Opus, Riverside, Runway, Descript only); audio 10 Q to 13 F; design 6 Q to 6 F; builder 3 Q to 4 F. Creator-platform tiers are mostly feature fences; AI generation tools are mostly quantity fences with a single feature fence at the shareable-output moment (watermark, rights, branding).

## 7. The moment each fence sits on, and why

"Own" = the company's own explanation with source; otherwise "our reading".

| Fence | Moment of value | Why (source) |
|---|---|---|
| Watermark / branding (Riverside, Descript, Runway, Opus, HeyGen, VEED, Gamma, beehiiv Pro, Kit Creator) | sharing or publishing | Our reading: the free user's output carries the vendor's mark when it leaves the tool. No company explanation found. |
| Commercial rights (Suno, ElevenLabs) | using the output to earn | Suno: free tier "excludes commercial-use rights" (Contrary, 2026-08-13, third party); our reading |
| Export resolution / audio quality (Riverside 720p to 4K, Descript, Async, HeyGen) | using the file outside the tool | Our reading |
| Credits and daily limits (Suno, Lovable, ElevenLabs, Runway, Gamma, Opus) | heavy use; each generation has a compute cost | Own: Lovable, "freemium is our marketing budget", daily free credits so new users reach the aha moment without a paywall (Stripe Sessions 2026; blog 2026-06-13). Own: Descript, "our costs and the value we deliver have increased" (help center). Own: Midjourney closed free trials over GPU cost and abuse (2023, History) |
| Non-renewing free credits (Runway, Gamma, Async, Descript AI) | after first try | Gamma's help center: free credits do not refresh, earn 200 per referral. Our reading: a one-time grant turns "tried it" into "need more" |
| Premium models (ChatGPT Plus, Gamma Pro/Ultra, Runway all-models) | polish or hard task | Own: Gamma routes higher-polish work to pricier models (SaaStr 2026, claimed) |
| Monetization (beehiiv Lite paid subs, Kit Creator Paid Recs, Ghost Publisher paid subs) | earning from the audience | beehiiv gates it at the first paid tier; Kit and Substack leave it free and take a fee. Own: Barry on Kit's free plan: upgrade driver is automation and support once traction exists (2019-12-30, History). Our reading otherwise |
| Automation (beehiiv Lite, Kit Creator) | repeat sending / scale | Barry as above; our reading |
| Subscriber cap (beehiiv 2,500, Kit 10,000) | list growth | Own: Barry says many upgrade before hitting the cap for features, automation and support (2019-12-30, History) |
| Analytics window and depth (beehiiv, Gamma Pro, Ghost Publisher) | measuring results | Our reading |
| Seats / users / guests (beehiiv, Kit, Ghost, Captions, Notion) | adding a collaborator | Own: Notion, inviting a second person is an early indicator of converting (First Round, 2024-04-30). Our reading for the fence |
| Custom domain (Gamma Pro, Lovable Pro; Kit and Ghost free) | going public under own brand | Our reading |
| Full AI (Notion Business) | team adoption | Own: AI moved into Business and the price rose $15 to $20 (Engadget, 2025-05, History) |
| Ads on the cheap tier (ChatGPT Go) | continuing use | Own: OpenAI says ads fund free and cheap access, ad-free stays a reason to pay (2026-01, History) |

## 8. Gaps

**Big jumps (our arithmetic).** beehiiv's 100,000 Lite and 250,000 Pro ceilings describe tier support, not proven included volumes at the displayed 1,000-subscriber prices (corrected 2026-11-30); Notion files 5 MB to 5 GB (×1,000); Canva stock 4.7M to 141M (×30); Descript 1 h to 10 h media (×10); Gamma slides 10 to 100 (×10) and credits from 400 once to 1,500 per month; Async 10 lifetime credits to 450 per month (×45); Riverside multitrack paid allowance unresolved (5 vs 15 h in captured sections); Lovable 30 to 130 credits per month (×4.3). Free-to-first-paid price steps range from $6 (ElevenLabs) to $49 (beehiiv).
**Feature absent until the second paid tier.** beehiiv branding removal (Pro), Gamma custom domains and analytics (Pro), Runway brand kit, voice clone and MCP (Pro), Riverside scheduling, newsletter and website (Grow), Suno Studio (Premier), Descript 4K (Creator), HeyGen 4K (Pro), Async video enhancement (Pro), Kit referral system (Pro).
**No tier explains it.** beehiiv "AI Credits: HIGH" on Pro with no number; ChatGPT, Claude and Perplexity limits are words, not numbers; Gamma and Canva USD prices and feature tables, CapCut free benefits, Captions and VEED free cards are not in page text.
**Generous versus stingy (renewing free allowance as share of first paid allowance, ours):** Suno free 1,500 vs 2,500 credits per month (60%); Opus 60 vs 150 (40%); ElevenLabs 10k vs 30k (33%); Lovable 30 vs 130 (23%); Runway, Gamma, Async renewing share 0% (one-time grant). Suno's free credits are close to paid; the fence there is rights, downloads and models. Among newsletter tools the free subscriber cap ranges 2,500 (beehiiv) to 10,000 (Kit); Substack and Kit allow selling on free, beehiiv does not.

## Bottom line

Of 22 hosted offerings compared, 21 list a free plan; managed Ghost(Pro) does not, while Ghost software is free to self-host with separate infrastructure costs. beehiiv stands out twice: it gates paid subscriptions behind Lite at $49 while Kit sells on its free plan, and it removes its branding only on its second paid plan. AI tools often give a one-time pack of free credits that never refills, from Async's 10 to Gamma's 400. Paid shares vary widely, from beehiiv's 0.62% median for paid newsletters to Canva's 11.7%, and they use different bases.
