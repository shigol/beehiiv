# BRIEF: everything essential in one file

First stop for any question. Answer from here; open the linked deep file only when a question needs more detail or the exact quote. Updated 2026-11-24. Grades: H = vendor doc, own words or measured; M = several sources agree; L = one source or self-selected. Conversion uses A-D (A = controlled test, B = stated number with a base, C = claim, D = seen on a live page).

## 1. The task
Growth PM case for beehiiv ([PDF](case/Growth_PM_Case_study.pdf)). Raise the % of new users who publish a first non-test post ("sent or published to an audience", so web-only counts). Deliver: a POV on the metric, 3 experiments (safe bet to big swing), prioritisation, and one experiment designed end to end (prototype, test design, v1 scope, AI workflow). Panel: Tyler Denk (CEO), Darren Chait (CMO), Jake (very likely Jake Hurd, cofounder), Shreya (Product, unidentified), Sisi (Design, unidentified). Phase now: knowledge only, no answer chosen.

## 2. The case numbers ([case/funnel.md](case/funnel.md))
- 10,000 signups a week; 19.0% publish. Publishers convert to paid at 15.6% (297 of 1,900) vs 1.85% for non-publishers: the 8.4x. Test-only users 3.0% (45 of 1,500), never-sent 1.6%.
- By intent (signups/wk, publish % of signups, publish % of creators, paid %, ARPU):
  - No experience 5,300, 14.0%, 32%, 2.0%, $49. **The volume lever: 1,562 create but don't publish.**
  - Experienced 1,400, 25.0%, 46%, 5.5%, $82.
  - Migrating 1,500, 46.0%, 66%, 16.7%, $118. **The value lever.**
  - Business 500, 14.0%, 35%, 1.6%, $135. Just exploring 1,300, 3.8%, 19%, 0.5%, $45.
- By product: newsletter 7,800 (21.8%), podcast 900 (10.6%), digital products 1,300 (8.1%).
- What-ifs: no-exp publish-given-create 32% → 46% adds ~318 publishers/wk (19.0% → 22.2%). No-exp onboarding 64% → 70% adds only ~69.
- 85% of first posts happen in days 1-14; after day 14 the chance falls below 5%. Median days to first post: 3 migrators, 6 experienced, 7 business, 9 from scratch. Median audience at first send: 4,800 / 250 / 60 / **12 from scratch**. Median first post to paid: 19 days.
- 57% of signups on mobile; 84% of first posts sent from desktop.
- Template start 1.6x publishing; AI in first draft 1.3x; MCP via an AI assistant during onboarding 3x. All correlations.
- Exit survey (n=1,200 non-publishers): don't know what to write 31%, too few subscribers 24%, just exploring 19%, editor or design complex 14%, still setting up website or branding 12%.

## 3. The 15 sharpest findings
1. **The default first-post path errors for a 0-subscriber writer.** Audience defaults to "Email and web" with All free subscribers; an empty email audience "blocks the post from publishing or scheduling and shows an error". Fix in docs: untick email, publish web-only. From-scratch median audience at first send is 12. (H rule; error text unseen) [product](knowledge/product/README.md)
2. **A scheduled email-only post silently reverts to draft** if the audience empties before send ("without notification"). The writer thinks they published; the metric says they didn't. (H rule, frequency unknown) [product](knowledge/product/README.md)
3. **Signup forces SMS phone verification with no skip** (measured 2026-11-24; it stopped our walkthrough). Not in the case funnel. (H) [walkthrough](knowledge/product/onboarding/desktop-walkthrough.md)
4. **The onboarding home has no "write your first post" row:** settings, import, website, design, plus "Skip onboarding"; new publications land in General Info settings. (M, screenshot undated) [product](knowledge/product/README.md)
5. **Before 2026-10-19 people published real posts just to test them** (beehiiv's words), so "first non-test post" was polluted; the fix moved Send test next to Schedule. (H) [releases](knowledge/releases/README.md)
6. **Leadership counts three aha moments: "first post sent, first subscribers imported, website live"** (job post). The case picks only the first, and our evidence says the website pulls no-exp users away from the post. (H) [role](case/role.md)
7. **Tyler is publicly against AI writing:** "I don't think AI writing is good at all" (Aug 2026); "we aren't building AI to replace human creation, we're building AI to run your business". Darren: successful publishers "are not usually producing complete newsletter content with LLMs". But beehiiv's own Write Access demo says "The blank page is mostly solved", and Tyler drafts in Claude himself. (H) [founder](knowledge/founder/README.md)
8. **Free users get read-only AI:** Agent and MCP are read-only on Free, Lite drafts, only Pro/Enterprise send; MCP write access paid since 2026-06-16. Free users outside the trial can't open tickets. Yet MCP during onboarding correlates with 3x. (H) [product](knowledge/product/README.md)
9. **The 14-day no-card Pro trial overlaps the 14-day publishing window**, so most first posts happen on Pro. Trial limits: 1 post/day, tests to self only. (H)
10. **"Editor complex" (14%) is probably the website builder:** builder complaints beat composer complaints 7 to 3 on Reddit; the post editor is the most praised step; ~90% of 200+ "roast" replies were website builder or Ad Network. (M) [sentiment](knowledge/market/sentiment/README.md)
11. **Account locks cluster at the first send:** ~20 of ~60 1-star Trustpilot reviews ("they lock account after publishing first post"); Reddit R12 banned right after a first publish. No exit-survey reason captures a locked user. (L-M) [sentiment](knowledge/market/sentiment/README.md)
12. **Tyler: "Now people churn 'cause we have, like, too many features."** His fix: "the right features at the right time in their customer journey". Only 1 of 35 releases in 12 months is mainly about the first run. (H) [founder](knowledge/founder/README.md)
13. **beehiiv concedes discovery to Substack** on its own comparison page ("Substack works if you ... want its built-in network to send you readers"). Kit Free lets users sell paid newsletters to 10,000 subs; beehiiv needs Lite ($49). (H) [market](knowledge/market/README.md)
14. **Readers-first signups convert to paid at 6.4% vs 3.7%** (Darren, Nov 2026); Big Desk Energy drives ~16,000 signups and ~2,000 paying. Every post carries "Powered by beehiiv", so a first post is also acquisition. (H, correlation) [cmo](knowledge/cmo/README.md)
15. **~520K signups a year (10K/wk) against 60K+ active users and 15-20K paying** (Tyler). Median time to first dollar for 2025 newsletters: 66 days. No activation number is public anywhere. (H inputs) [metrics](knowledge/market/metrics.md)

## 4. Insight clusters (full: [case/insights.md](case/insights.md))
1. **AI help is gated on Free** (gating H, effect L). The tension is AI that sets up and teaches (fits Tyler, the job post) vs AI that writes (cuts against Tyler and Darren). AI onboarding guide exists in Claude, ChatGPT, Grok since Oct 2026.
2. **Gates before value** (M): SMS, ID requests (ID, LinkedIn, X) at signup, first payment or large imports, automated send pauses. Kit gates the first send on a mailing address; beehiiv auto-fills its footer.
3. **Five-tab first post** (H): Compose, Audience, Email, Web (~10 optional groups), Review; primary button "Schedule". Ghost 4 steps, Substack one page. Visual Editor default since 2026-08-03.
4. **Breadth pulls users away** (M): website, digital products, community, podcast, Tip Jar are all "first things" competing with the post. Onboarding reworked Aug 2026 (live home unverified).
5. **Too few subscribers** (rule H, lived experience unobserved): the empty-audience error and silent revert. Recommendations can bring subscribers before any post (Jul 2026); Recommendation Network 20M+ subs; network visibility needs a post in the last 60 days.
6. **Mobile signup, desktop publishing** (M): mobile editor only from 2026-10-19; beehiiv on Trustpilot: "our editor does currently prioritize a desktop experience". The job post names the "mobile-to-desktop handoff". A QR handoff already exists for Community.
7. **What the metric counts** (H): tests published as real posts before Oct 19; "MCP Created" badge since 2026-11-20 lets first posts be cut by surface; is 8.4x causal or selection; would "second post in 30 days" predict paid better?
8. **Human help works, free users can't reach it** (M): ~12 Trustpilot reviews credit Jumpstart webinars; Tyler's first activation play was approving every signup and sending a note.
9. **Migrators** (H): 15% of signups, 46% publish, $118 ARPU. Imports are web-only and never emailed, so they still need a first send. Paid migration ~30 steps.
10. **Leadership lens** (H): "a scrappier onboarding that converts better beats a beautiful one"; "from a data insight to a hypothesis to a working prototype in a day"; Tyler wants dollars and outcome-based marketing; Darren wants big swings.
11. **Don't know what to write, 31%** (M): templates 1.6x; quick-start templates open in one click; Tyler's "never start from a blank page" and repeatable formats; AI drafts from podcasts and posts exist but a new writer has no content.

## 5. Product facts that matter ([knowledge/product](knowledge/product/README.md))
- Plans now: Free to 2,500 subs, 1 seat; Lite $49/mo (yearly) to 100K; Pro $95 ("Most Popular"); Enterprise custom. 0% take on subscriptions (Stripe 2.9% + 30c). Earlier: $42/$84 (2023), $43/$96 (Feb 2026). Branding removal only at Pro.
- Free: 4 test emails to yourself. Automations (incl. welcome flows) paid. Premium "/" blocks (AI Writer, AI Image, polls, RSS) sit next to free ones.
- Rewards start only after posting: "No posts synced" on the site, empty dashboard, "Last post performance" needs 3 posts.
- Two editors and two website builders coexist (Legacy for publications before 2025-07-15). "Publish" means post, website, or web-only import.
- Help docs contradict each other on scheduled-post timezone (A13092095196567 vs A41483954973207).

## 6. Tyler Denk ([knowledge/founder](knowledge/founder/README.md))
- Product CEO, writes every release post, dogfoods on his ~131K-reader newsletter. Blunt, profane, story-first, ships at 90%: "I'd rather make a mediocre first impression today and fix it fast, so the next hundred thousand people who sign up to beehiiv get to experience the better version."
- Never says "activation" or "first post" in 51 issues. His words: "first impression", "friction", customers "who can't figure out how to use the platform".
- Calls growth his weak spot (Oct 2026): product and engineering "cracked", growth and marketing not.
- Numbers (his): revenue 2022 $376K, 2023 $5M, 2024 $15M, 2025 $27M, 2026 ~$50M annualized, 2027 target $90M; MRR $3M (Nov 2026); 60K+ active users; 15-20K paying; ~130 staff, frozen since Mar 2026; ~$700K/month burn, 3+ years runway; ~6B emails/month; 99.1% delivery, ~41% opens.
- AI: 26% of paying customers use the Agent or MCP (Aug 2026); Copilot 10% adoption in week one; "5x output per employee"; teams must prove they tried AI before hiring.
- Bets: "The ad network is going to be the story over the next two years." Ben Hargett and Jake Hurd each lead an email-focused bet launching early Q1 2027.
- Moats: velocity, 0% take "never", no lock-in, open APIs, owned audience ("Shopify vs Amazon"), AI infrastructure. Default-on referral program for every new account.
- Small-list proof: "$1m ARR agency in 10 months off a list of 920 subscribers"; farming newsletter, 2,500 subs, $15K/month.
- Onboarding moves: hand-approved every early signup; called 20 Mailchimp migrants (Feb 2026); couldn't find the subscribe-form setting for 20 minutes (Jun 2026); "newly-optimized onboarding flow" (Aug 2026); 6-week backlog sprint from 2026-10-19, 40 fixes in ~2 weeks. Never writes about mobile creation.

## 7. Darren Chait ([knowledge/cmo](knowledge/cmo/README.md))
- CMO since Mar 2026; ex-Calendly VP Marketing; Hugo cofounder. "the best CMOs think like CFOs"; builds the funnel waterfall in week one, incl. "what activation means".
- "it is very hard to double a business by making a small change to a checkout flow ... that will not be enough."
- "It is not naturally a viral loop." "Only a small percentage of subscribers are going to become great creators tomorrow."
- Habit is retention: "If you get going, but it's not part of your process, your habit, you're not going to retain." "showing up for 148 Tuesdays".
- Asks: "Do PLG-acquired users know what they're signing up for and why they need it?" Signup is a "platform decision".
- "brand is the biggest moat you have in 2026"; "we don't want to rent attention"; "the newsletter itself is the demo."

## 8. Panel ([knowledge/panel](knowledge/panel/README.md))
- Jake Hurd: cofounder (Morning Brew engineer #4), one of 5 product.beehiiv.com authors, leads an unannounced early-Q1 email bet. Expect feasibility and email-infrastructure questions.
- Shreya and Sisi: not identified (only lead "Shreya Srikanth", blog author list, no bio). Ask the recruiter.

## 9. The role ([case/role.md](case/role.md))
beehiiv's public "Senior Product Manager, Growth" post: scope signup to paid; "take over an active roadmap of onboarding and conversion experiments on day one"; metrics "trial start rate, activation, and paid conversion"; friction "the mobile-first experience and mobile-to-desktop handoff, trial start, checkout"; "Build agent-first onboarding ... via our MCP"; let users "experience our most valuable features — like automations, custom domains, and team collaboration — before they hit a paywall"; "tell the difference between a mix shift and a real product regression"; tools Metabase, Amplitude, FullStory. Company line: "approach $50M in annualized revenue ... almost 100% YoY".

## 10. Release dates that matter ([knowledge/releases](knowledge/releases/README.md))
MCP v1 read-only 2026-03-24 → free for all 04-30 → write access 06-16 (later paid) → Claude/ChatGPT connector 09-29 → Grok 10-15 → onboarding guide 10-19 → schedule sends 11-06 → publish websites 11-19. Copilot 07-16, renamed Agent 08-20. Visual Editor beta 07-16, stable 08-06. Mobile editor and Send-test move 10-19. Recommendations reimagined 07-09. Tip Jar 11-19. "MCP Created" badge 11-20. Nav change to "Publish, Audience, Monetize, Grow" 04-02.

## 11. Market and sentiment ([market](knowledge/market/README.md), [sentiment](knowledge/market/sentiment/README.md), [metrics](knowledge/market/metrics.md))
- Free tiers: beehiiv 2,500 subs; Substack free (10% on paid); Kit 10,000 and can sell; Ghost none ($18); Mailchimp 250 contacts.
- Substack's checklist puts Stripe before the launch post; Mailchimp shows a checkmark per required field; nobody publicly says why users don't publish.
- Reddit (32 threads): growth worry 10, website as gate 7, locks and support 7, plan limits before publishing 6, overwhelmed 5, steered to Substack 5, "what to write" only 2, mobile 0.
- Trustpilot: 418 reviews, 3.9 stars, 65% 5-star, 24% 1-star.
- Public scale: 188K+ publications, 509M+ readers, 99B+ emails, $75M+ earned by creators (beehiiv.com/about, read 2026-11-24). Valuation $225M at Series B. Paid newsletters' median reader-to-paid 0.62% (beehiiv 2026 report).

## 12. Free-to-paid conversion elsewhere ([knowledge/conversion](knowledge/conversion/README.md))
1. Kit lets free users sell paid newsletters (to 10,000 subs, 3.5% + 30c); beehiiv gates paid subs at Lite ($49) and removes branding only at Pro ($95); 6 of 8 video tools make watermark removal the first paid unlock. (D)
2. AI tools give one-time free credits that never renew: Runway 125, Gamma 400, Async 10 (vs 450/month paid). Descript switched to lifetime credits on 2025-09-24 while opening its AI agent to free. (D)
3. Duolingo folded its AI tier (Max) into Super ("good for revenue", ~10x reach); Notion moved AI up to Business ($20). Both claim revenue gains. (B/C)
4. Gamma went from 5,000 to 50,000 signups a day after a 3-month rebuild of "the first 30 seconds" (12 people). Evidence is signups, not payment. (B claimed)
5. Only 2 of 92 evidence cards are controlled tests, neither from a software company. (measured)
6. Kit's first free plan (2020, landing pages only) failed in ~3 months; its freemium came from a survey where 5,000 of ~8,000 monthly trial signups had no website. Conversion came in at 4.5-5% vs a 3% plan. (B)
7. Opus Clip lets free users render 1080p, then clips expire in 3 days: time is the fence, not quality. (D)
8. RevenueCat: trials of 17+ days converted 42.5% vs 25.5%, yet half of apps use 4 days or less; hard paywalls 10.7% vs 2.1% by day 35. (B)
9. Canva ~31M paid of 265M monthly users (~11.7%); Figma: 70% of new Org/Enterprise customers already had a Professional user. (B)

## 13. Biggest open questions ([case/open-questions.md](case/open-questions.md))
1. How many first-post attempts hit the empty-audience error or the silent revert?
2. What date range is the case data from (before or after 2026-08-03 editor, 2026-10-19 mobile editor and test-send move)?
3. Which plan are first publishers on (trial or Free)?
4. Is the 3x MCP effect measured against a control, or selection?
5. Where in the 5 tabs do abandoners stop?
6. What share of signups drop at SMS, and is that inside the 64% "onboarded"?
7. Are account locks concentrated in the first 14 days?
8. How does the metric count podcast episodes, digital products, community posts, website pages?

## 14. What we have not seen
Any screen after SMS (needs a phone number); the live onboarding home after the Aug 2026 rework; mobile writing; lifecycle emails; competitors' first-run screens (Eugene declined tool sign-ups); Product Hunt and G2; Shreya's and Sisi's identities.
