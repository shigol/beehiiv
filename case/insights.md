# Insight bank: first non-test post (draft v1)

Updated 2026-11-24 (thread "Deepen beehiiv expertise"): lines tagged [NEW, talks | Reddit | role | panel | metrics] come from `knowledge/founder/talks/`, `knowledge/market/sentiment/reddit.md`, `case/role.md`, `knowledge/panel/`, `knowledge/market/metrics.md`.

Merged 2026-11-24 16:00 Tbilisi from `../archive/process/insights-inbox/` S1 (support center, 400 of 400 articles; images read for the 119 first-publish articles, 938 of 938), S2 (founder, 51 of 51 issues), S3 (releases, 35 of 35), S4 (CMO and market), and the onboarding walkthrough (4 screens, `knowledge/product/onboarding/`). Funnel math is in [funnel.md](funnel.md).

**Anchor: [role.md](role.md)**, beehiiv's public Sr PM Growth posting. It names the three "aha" moments, agent-first onboarding via MCP, and "a scrappier onboarding that converts better beats a beautiful one". Its mapping to the clusters below, and to Tyler's AI stance, is in role.md.

**This is a map, not an answer.** Each cluster gives the evidence, the tensions, and what we still don't know. No experiments are chosen here (Eugene: "do not lock on the answer yet"). Confidence: H = vendor doc or measured, M = several sources agree, L = one source or self-selected reviewers.

## At a glance
| # | Cluster | Funnel step | Segments most affected | Strength |
|---|---|---|---|---|
| 1 | Free plan lacks the AI help that correlates with publishing | create | no-exp, exploring | gating H, effect L |
| 2 | Gates and trust checks before value | signup to publish | all, importers | M |
| 3 | The first post is a 5-tab journey | create to publish | no-exp | H |
| 4 | Breadth pulls new users away from the post | onboarding | no-exp, business | M |
| 5 | "Too few subscribers": the default first-post path errors for a zero-subscriber writer, and a scheduled post can quietly revert to draft | publish | no-exp (median 12 subs) | rule H, lived experience unobserved |
| 6 | Mobile signup, desktop publishing | create | mobile 57% | M |
| 7 | Tests, test posts, and what the metric counts | test, publish | all | H |
| 8 | Human help works, but free users can't reach it | onboarding | no-exp, migrating | M |
| 9 | Migrators: high intent, long setup | onboarding | migrating | H |
| 10 | Leadership lens: how Tyler and Darren will hear it | all | all | H |
| 11 | "Don't know what to write" (31% of the exit survey, the top reason) | create | no-exp, exploring | M |

Exit-survey map (n=1,200 non-publishers): don't know what to write 31% → 11; too few subscribers 24% → 5; just exploring 19% → 4 and 10; editor or design complex 14% → 3; still setting up website or branding 12% → 4. Critique round 1 is in [critique.md](../archive/process/critique-insight-bank.md), open questions in [open-questions.md](open-questions.md).

## 1. Free plan lacks the AI help that correlates with publishing
- [NEW, talks] Tyler, Aug 2026: "I don’t think AI writing is good at all, and I don’t think that many people enjoy reading it." In-app Copilot reached 10% of users in week one, aimed at "user education, debugging and analysis", not writing (H as his words: `knowledge/founder/talks/the-current-qa-2026-08.md`).
- [NEW, role] beehiiv's own Sr PM Growth posting asks the hire to "Build agent-first onboarding" via MCP plus "AI-assisted onboarding inside the product" (H: `case/role.md`). Leadership already wants AI in onboarding; the open question is AI that teaches and sets up vs AI that writes.
- The case says AI in the first draft gives 1.3x publishing, and MCP-assisted onboarding gives 3x ([funnel.md](funnel.md)).
- On Free, the beehiiv Agent and MCP are read-only. Lite can draft, and only Pro and Enterprise can publish (S1, H: [MCP](https://beehiivhelp.zendesk.com/hc/en-us/articles/41262491804439), [Agent](https://beehiivhelp.zendesk.com/hc/en-us/articles/42007566162455)). MCP write access has been paid-only since 2026-06-16 (S3, M).
- AI Writer and AI Image sit in a "Premium" group in the slash menu (S1, M).
- An AI onboarding guide exists in Claude, ChatGPT and Grok ("help me set up my publication", Oct 2026, S3, H).
- New accounts get a 14-day Pro trial with no card (S1, H). The overlap between the trial and the 14-day publishing window is notable: during the window most people are on Pro.
- **Tension:** Darren says successful publishers mostly don't write with LLMs (S4, M), while Tyler drafts with Claude himself (S3, H) and bets the company on the Agent and MCP (S2, H).
- Tyler on X, 2026-08-18: "we aren't building AI to replace human creation, we're building AI to run your business so you can spend more time creating"; in the same post, 26% of paying customers use the Agent or MCP (S2 X, H: `knowledge/founder/x/TOP-POSTS.md`). His framing favours AI for setup and admin over AI writing the post.
- **Open:** which plan are first publishers on when they publish (trial vs free)? Is the 3x MCP effect selection (power users) or cause?

## 2. Gates and trust checks before value
- [NEW, Reddit] Suspensions and weak support are 7 of 32 Reddit threads (R9 to R15). Two are brand-new newsletters and one (R12) is a ban right after a first publish. A free user says only the AI bot answers (R11). Self-selected, L to M (`knowledge/market/sentiment/reddit.md`).
- Signup needs an email code and then **mandatory SMS phone verification, with no skip**. Without it, the app sends you back to Login. Measured in our walkthrough on 2026-11-24, where it blocked us (`knowledge/product/onboarding/desktop-walkthrough.md`, screen 4).
- Automated checks can pause sending without specifics (S1, M). Account locks right after payment or the first post are the most repeated 1-star Trustpilot pattern, about 20 of ~60 read (S4, L to M, self-selected). Identity requests (ID, LinkedIn) come at signup, first payment or large imports (S4, M).
- ID verification (ID plus a QR scan) gates API keys, paid recommendations and the Ad Network, not publishing (S1, H).
- Kit hard-gates the first send on a mailing address and a verified From address (S4, H). beehiiv instead fills in its own footer address (S1, H).
- **Open:** what share of signups drop at the phone step? Is it in the 64% "completed onboarding" figure? Are locks concentrated in the 14-day window?

## 3. The first post is a 5-tab journey
- [NEW, Reddit] Builder complaints beat composer complaints 7 to 3 of 32 threads, so "editor complex" (14%) may mostly mean website and theme, not the post editor (L).
- Compose, Audience, Email, Web and Review, moved through with Next. The Web tab has about 10 optional groups (S1, H). Ghost's first post takes 4 steps, and Substack's is a single page (S4, M).
- Many defaults help: subject, slug and meta are auto-filled, and style and visibility default sensibly (S1, M). The publish dialog leads with Schedule, with Publish now as the secondary option (S1, M).
- New workspaces open in the Visual Editor since 2026-08-03 (S1, H). Tyler admitted the old editor was "pretty mid" and hired an owner for it (S2, H). The editor is the most praised step in reviews (S4, M).
- Help docs are mid-update, so the documented steps may not match what new users see (S1, S4, M).
- **Open:** where in the 5 tabs do creators who abandon stop? (Needs event data.)

## 4. Breadth pulls new users away from the post
- [NEW, talks] Tyler: "Now people churn 'cause we have, like, too many features." His fix: "show them the right features at the right time in their customer journey" (H as his words: `knowledge/founder/talks/creator-spotlight-ep85.md`).
- [NEW, Reddit] Website and branding act as a gate before writing in 7 of 32 threads; R4 is lost in the dashboard on a 15-day clock and asks for a guide from "I just made an account" to "send your first issue" (L to M).
- [NEW, role, tension] The posting lists three first "aha" moments: "first post sent, first subscribers imported, website live". Leadership counts website live as activation, while the evidence here says the website pulls no-exp users away from the post (H for their wording).
- Tyler: users say "we do too much" (S2, M). Website builder plus Ad Network made up about 90% of the "roast" complaints (S2, M). The website builder is the most-cited pain on Trustpilot (S4, M).
- Creating a publication lands you in General Info settings, not the editor (S1, M). The dashboard is empty until you publish (S1, H). The checklist asks for a website and subscribers before a writer has written (S4, M).
- 2026 launches give other "first things to publish": a website, a digital product, community, podcast, Tip Jar (S3, M). Only 1 of 35 releases focused mainly on the first run (S3, M).
- The onboarding home (per the help screenshot) shows four equal rows: settings, import, website and design. It has a "Skip onboarding" button and **no "write your first post" row** (S1, M: [14492963813143](https://beehiivhelp.zendesk.com/hc/en-us/articles/14492963813143)). Website pages later show "Needs action" with a shortcut to publish a first post (S1, M).
- Onboarding and DNS setup were reworked in Aug 2026 (S2, H), so the live home may differ. Still to verify in the walkthrough.
- **Open:** what share of no-exp signups touch the website builder before their first post?

## 5. "Too few subscribers" (24% of the exit survey)
- [NEW, Reddit] Growth worries are the biggest Reddit theme, 10 of 32. New writers report 22 to 136 subscribers after weeks; R18 asks what a trial is for "without any followers". Zero-budget writers are steered to Substack for organic reach in 5 threads (L to M).
- No-exp creators have a median of 12 subscribers at first send ([funnel.md](funnel.md)).
- The case counts a post "sent or published to an audience", so a web-only post already counts. The issue is not the definition. It is whether a 0-subscriber writer's attempt ever reaches publish.
- **At click time, an empty email audience blocks the post with an error.** "If you select an Email Audience but there are currently no active subscribers in it, beehiiv blocks the post from publishing or scheduling and shows an error." The fix the docs give is to uncheck every Email Audience option to publish web-only (S1, H: [31813557023255](https://beehiivhelp.zendesk.com/hc/en-us/articles/31813557023255)). The Audience tab defaults to "Email and web" with All free subscribers selected (S1, M), so on the default settings a 0-subscriber writer hits this error at the last step.
- **At send time, an email-only scheduled post with no active subscribers goes back to draft "without notification"** ([41483954973207](https://beehiivhelp.zendesk.com/hc/en-us/articles/41483954973207)). If email and web were both picked, it publishes web-only instead ([31813557023255](https://beehiivhelp.zendesk.com/hc/en-us/articles/31813557023255)). Since the click-time check blocks a list that is already empty, the silent revert hits a list that empties between scheduling and send (an unsubscribe, a segment recalculation, pending double opt-in). For a writer with 1 to 12 subscribers that is plausible. That user believes they published, and the case counts them as a non-publisher.
- **Evidence strength:** both rules come from two current vendor help articles that agree (H for the rule). We have not seen the error text, how often either case happens, or whether the account owner counts as a subscriber. Our walkthrough stopped at SMS. The lived experience is unobserved.
- Recommendations can bring subscribers before any post is sent (S3, M), and the Recommendation Network has 20M+ subscribers (S2, M). Unlike Substack, beehiiv has no built-in reader network (Tyler's "Shopify vs Amazon", S2, M).
- Tyler believes small lists can earn (920 subscribers to a $1M agency, S2, M). Tip Jar monetizes small audiences but needs a paid plan and a website (S3, M).
- Substack prompts sharing right after the first publish (S4, M). Every beehiiv post also carries "Powered by beehiiv", which Tyler credits with tens of thousands of signups (S2, M). So publishing is also an acquisition channel.
- **Open:** do Boosts or Recommendations work for a publication with no posts?

## 6. Mobile signup, desktop publishing
- [NEW, role] The posting names "the mobile-first experience and mobile-to-desktop handoff" as a top friction point, so the panel already knows this gap (H). Reddit has 0 of 32 threads on mobile writing (people who quit on a phone don't post).
- 57% of signups are on mobile, but 84% of first posts are sent from desktop ([funnel.md](funnel.md)).
- The mobile editor only shipped on 2026-10-19 (S3, M). beehiiv replied on Trustpilot that its editor "prioritize[s] a desktop experience" (S4, L). Tyler never wrote about mobile creation in 12 months (S2, M).
- beehiiv already built a desktop-to-mobile QR handoff for Community (S3, L).
- **Open:** is the case data from before or after 2026-10-19? (It affects how big the mobile gap still is.) Not yet walked: mobile signup (blocked at SMS).

## 7. Tests, test posts, and what the metric counts
- [NEW, role] Metrics the panel names: "trial start rate, activation, and paid conversion". The hire must "tell the difference between a mix shift and a real product regression" and define "success metrics and event tracking up front" (H).
- In Oct 2026 beehiiv saw people **publishing real posts just to test them**, and moved "Send test" next to Schedule (S3, H). So before that date, some "non-test posts" may have been tests.
- Free plans get 4 test emails, and trials send tests to yourself only (S1, S4, M). Trials allow 1 post per day (S1, M).
- Test-only users convert at 3.0%, against 1.6% for those who never sent anything ([funnel.md](funnel.md)).
- The "MCP Created" badge (Nov 2026) lets first posts be cut by creation surface (S3, H).
- Darren lists "what activation means" as something to rebuild (S4, L). He frames value as consistency and cadence (S4, M), so the first post starts a habit.
- **Open:** how many first-post attempts end in the empty-audience error or a silent revert to draft? These are real attempts that the metric records as non-publishers.
- **Open:** is the 8.4x causal or selection? Would "second post within 30 days" be a better leading indicator?

## 8. Human help works, but free users can't reach it
- [NEW, Reddit] Where help is missing, beginners buy it: R4 hires a Fiverr contractor for template and domain. Staff replies on Reddit point to docs, webinars or "on our radar" (8 of 32 threads have staff or ex-staff replies) (L).
- Tyler's first activation play was white-glove: approving signups and sending personal notes (S2, H). About 12 positive Trustpilot reviews name Jumpstart webinars as the moment setup clicked (S4, M). Migrators publish fast after assisted setup (S4, L).
- Free users outside the trial can't open support tickets; the Agent is the only help (S1, H).
- **Open:** how many new users attend Jumpstart, and do they publish more?

## 9. Migrators: high intent, long setup
- Migrators are 15% of signups, with 46% publishing and $118 ARPU, the most valuable segment ([funnel.md](funnel.md)).
- Paid migration takes about 30 steps, with Stripe and up to 72 hours. Imported posts are web-only and never emailed, so a migrator still needs a fresh first send. Many platforms have no content import at all (S1, H).
- Early-2026 Mailchimp influx: Tyler interviewed 20 migrants to fix onboarding (S2, H). Kit and Substack publish "leave beehiiv" guides (S4, L).

## 10. Leadership lens
- [NEW, role] Their taste line: "a scrappier onboarding that converts better beats a beautiful one that doesn't." Expected pace: "from a data insight to a hypothesis to a working prototype in a day". Values: "Maniacal sense of urgency", "User-obsessed" (H: `case/role.md`).
- [NEW, talks] Tyler wants "outcome based marketing", not "new shiny feature"; core promise "grow faster and make more money"; "The ad network is going to be the story over the next two years. That’s our big bet." (H as his words).
- [NEW, panel] Jake is very likely Jake Hurd, cofounder, a product.beehiiv.com release-notes author, leading one of the two email bets for Q1 2027. Shreya and Sisi are not public (`knowledge/panel/README.md`).
- [NEW, metrics] beehiiv.com/about (read 2026-11-24): 188K+ publications, 509M+ readers, 129 employees; Tyler: 60K+ active users, 15-20K paying (about 25-35% of active); posting: "almost 100% YoY" growth near $50M annualized. Full table with dates and conflicts: `knowledge/market/metrics.md`.
- **Tyler's words:** friction, "first impression", "the next hundred thousand people who sign up", ship at 90% and fix fast, AI as a 5x multiplier with headcount frozen. He wants numbers public and in dollars (S2, H). See `knowledge/founder/PHRASES.md`.
- **Publishing is also acquisition:** every post carries "Powered by beehiiv", and the Recommendation Network needs a post in the last 60 days (S1, S2, M). A first post feeds Tyler's growth loop, not only conversion.
- **Tyler's moats:** product velocity, no take rate, open platform, narrative. Anything that strengthens owned audience or AI infrastructure fits (S2, M).
- **Darren:** prefers big swings over incremental funnel fixes. Habit is the retention threat, and he wants to know whether users "know what they're signing up for" (S4, M). See `knowledge/cmo/VIEWS.md`.
- **Timing:** two email-focused cofounder bets launch in early Q1 2027 (S2, M). An Oct to Nov "crush the backlog" sprint is running on core email and the editor (S2, S3, M).

## 11. "Don't know what to write" (31% of the exit survey)
- [NEW, Reddit] Explicit in only 2 of 32 threads, though it is the top survey reason. Likely a sample gap: people with no topic rarely post platform questions (L).
- It is the largest exit reason, ahead of too few subscribers (24%) ([funnel.md](funnel.md)).
- Starting from a template correlates with 1.6x publishing (case). Quick-start templates open with one click, and "+ New" offers blank or template first (S1, H).
- Tyler's own beliefs: "never start from a blank page" and repeatable formats (S2, M). His routine is to draft, polish in Claude, then have Claude build the post in his template (S3, H).
- beehiiv already generates drafts from existing content: newsletter drafts from podcast transcripts and digital products from posts (S3, M). A new writer has no existing content to start from.
- Darren: consistency and cadence matter (S4, M), so "what to write" is also "what to write every week".
- beehiiv already markets AI as the answer to the blank page: its Write Access demo has Claude draft a full newsletter from a one-line topic, and the sample post's heading reads "The blank page is mostly solved" (S3 images, H: [write-access-is-here](https://product.beehiiv.com/p/write-access-is-here)). Power users already build their own draft-from-data flows (S3, M).
- The Agent can review a draft and flag "Fix before sending" issues, so a pre-publish safety net exists today (S3 images, M).
- **Tension:** Tyler says AI is for running the business, not replacing creation (Aug 18 X post, cluster 1), while the product's own demo says the blank page is "mostly solved". An AI-writes-your-first-post idea would cut against his stated line.
- **Tension:** the AI that could help here sits on paid plans (cluster 1), and Darren believes good publishers mostly don't write with LLMs.
- **Open:** do template users differ from blank-page users before they choose (self-selection again)?

## Gaps in the evidence
- The live walkthrough is blocked at SMS phone verification, so the steps after signup are not yet observed first-hand.
- Reddit is now covered through public archives (32 threads, 421 comments, `knowledge/market/sentiment/reddit.md`). Product Hunt and G2 still can't be read (bot checks). Tyler's X is now covered: 372 posts with 40+ likes, Nov 2025 to Nov 2026 (`knowledge/founder/x/`).
- The 281 support articles outside the first-publish set were read as text only (Eugene's pick, 15:30). Their images are saved raw but not described.
- Help articles disagree on which timezone a scheduled post uses (13092095196567 vs 41483954973207). Still to verify live.
