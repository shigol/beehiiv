> Historical pre-audit snapshot. Relative file links have been relocated to their original targets. Use the current case file and knowledge/audit/README.md for decisions.

# Insight bank: why new users don't publish a first post

This is the core of the case prep. It groups the evidence into 11 themes. Each theme lists what we found, the tensions inside it, and what we still don't know. It is not an answer. We have not chosen any experiments yet.

Audit update, 30 November 2026: read the [evidence corrections](../../knowledge/audit/README.md) before turning these themes into conclusions. A theme is a hypothesis unless directly observed or documented.

Related files: the funnel numbers are in [../../case/funnel.md](../../case/funnel.md). The job post and how the panel will judge are in [../../case/role.md](../../case/role.md). Open questions are in [../../case/open-questions.md](../../case/open-questions.md).

**How sure we are.** Each point ends with a confidence level:
- **High** means beehiiv's own docs or words say it, or we measured it.
- **Medium** means several sources agree.
- **Low** means one source, or people who chose to post in public.

**Where each point comes from:**
- **Help center:** beehiiv's 400 help articles ([knowledge/product](../../knowledge/product/README.md)).
- **Tyler:** his newsletter, X posts and talks ([knowledge/founder](../../knowledge/founder/README.md)).
- **Releases:** beehiiv's product release posts ([knowledge/releases](../../knowledge/releases/README.md)).
- **Market:** the CMO, competitors, Reddit and Trustpilot ([knowledge/cmo](../../knowledge/cmo/README.md), [knowledge/market](../../knowledge/market/README.md)).

## The 11 themes at a glance
| # | Theme | Where in the funnel | Who it hits most | Confidence |
|---|---|---|---|---|
| 1 | The free plan lacks the AI help that goes with publishing | Writing the post | No experience, just exploring | High that it's locked, low that AI causes publishing |
| 2 | Checks and gates come before any value | From signup to publish | Everyone, and people importing lists | Medium |
| 3 | A first post takes five tabs | From starting a post to publishing | No experience | High |
| 4 | Too many features pull new users away from the post | Onboarding | No experience, business | Medium |
| 5 | "Too few subscribers": an empty list blocks the default post, and a scheduled post can quietly go back to draft | Publishing | No experience (12 subscribers in the typical case) | High for the rules, but we haven't watched it happen |
| 6 | People sign up on a phone but publish on a computer | Writing the post | The 57% on phones | Medium |
| 7 | Tests, test posts, and what the metric really counts | Testing and publishing | Everyone | High |
| 8 | Human help works, but free users can't reach it | Onboarding | No experience, migrating | Medium |
| 9 | Migrators want to publish, but setup is long | Onboarding | Migrating | High |
| 10 | How Tyler and Darren will hear it | Everywhere | Everyone | High |
| 11 | "I don't know what to write" (31%, the top exit reason) | Writing the post | No experience, just exploring | Medium |

**How the exit survey maps to the themes.** 1,200 people who never published answered it.
- "I don't know what to write" (31%) is covered in the section with the same name, the last one below.
- "Too few subscribers" (24%) is covered in the section with the same name.
- "Just exploring" (19%) is covered under "Too many features pull new users away from the post" and "How Tyler and Darren will hear it".
- "The editor or design is too complex" (14%) is covered under "A first post takes five tabs".
- "Still setting up my website or branding" (12%) is covered under "Too many features pull new users away from the post".

## 1. The free plan lacks the AI help that goes with publishing
- Tyler said in August 2026: "I don't think AI writing is good at all, and I don't think that many people enjoy reading it." The in-app Copilot reached 10% of users in its first week. It was built for "user education, debugging and analysis", not for writing. (High, his words: `knowledge/founder/talks/the-current-qa-2026-08.md`.)
- beehiiv's job post for this role asks the hire to "Build agent-first onboarding" through MCP, and to add "AI-assisted onboarding inside the product" (High: `case/role.md`). So leadership already wants AI in onboarding. The open question is whether that AI teaches and sets things up, or writes the post.
- The case says that using AI in the first draft goes with 1.3 times more publishing. Using beehiiv through an AI assistant (MCP) during onboarding goes with 3 times more ([../../case/funnel.md](../../case/funnel.md)).
- On Free, the beehiiv Agent and MCP can only read. On Lite they can draft. Only Pro and Enterprise can publish (help center, high: [MCP](https://beehiivhelp.zendesk.com/hc/en-us/articles/41262491804439), [Agent](https://beehiivhelp.zendesk.com/hc/en-us/articles/42007566162455)). MCP write access has been paid only since 2026-06-16 (releases, medium).
- AI Writer and AI Image sit in a "Premium" group in the "/" menu (help center, medium).
- An AI onboarding guide already exists in Claude, ChatGPT and Grok. You ask it to "help me set up my publication" (October 2026, releases, high).
- New accounts get a 14-day Pro trial with no card (help center, high). Most first posts also happen in the first 14 days. The trial makes permanent Free entitlements an incomplete description of early users. Actual plan state at first publication still needs cohort data.
- **Tension:** Darren says successful publishers mostly don't write with AI (market, medium). Yet Tyler drafts with Claude himself (releases, high), and he is betting the company on the Agent and MCP (Tyler, high).
- Tyler wrote on X on 2026-08-18: "we aren't building AI to replace human creation, we're building AI to run your business so you can spend more time creating". In the same post he said 26% of paying customers use the Agent or MCP (Tyler, high: `knowledge/founder/x/TOP-POSTS.md`). So he favours AI that does setup and admin over AI that writes the post.
- **Open:** which plan are people on when they publish their first post, trial or Free? Does connecting an AI assistant really cause 3 times as much publishing? Or are keen power users just more likely to connect one?

## 2. Checks and gates come before any value
- On Reddit, 7 of 32 threads are about suspended accounts or weak support Two are brand-new newsletters. One person was banned right after publishing for the first time. A free user says only the AI bot answers them. (Low to medium, because people chose to post: `knowledge/market/sentiment/reddit.md`.)
- Signup asks for an email code, and then **forces you to verify a phone number by text message, with no way to skip**. Without it, the app sends you back to the login page. We found this in our own walkthrough on 2026-11-24, where it blocked us (`knowledge/product/onboarding/desktop-walkthrough.md`, screen 4).
- Automated checks can pause sending without saying why (help center, medium). On Trustpilot, the most common one-star story is an account locked right after paying or after the first post. About 20 of the roughly 60 one-star reviews we read say this (market, low to medium, because reviewers chose to complain). beehiiv asks some users for ID or a LinkedIn profile at signup, at the first payment, or when they import a large list (market, medium).
- ID checks (an ID plus a QR code scan) unlock API keys, paid recommendations and the Ad Network. They do not block publishing (help center, high).
- Kit blocks the first send until you add a mailing address and confirm your From address (market, high). beehiiv fills in its own address instead (help center, high).
- **Open:** what share of signups drop out at the phone step? Is that step inside the 64% who "completed onboarding"? Do account locks mostly happen in the first 14 days?

## 3. A first post takes five tabs
- On Reddit, complaints about the website builder outnumber complaints about the post editor 7 to 3, out of 32 threads. This does not identify what the separate case-survey respondents meant by editor or design complexity.
- The five tabs are Compose, Audience, Email, Web and Review, but the help docs also allow jumping to Review, and email-only or web-only publishing hides an irrelevant tab. Five tabs are not five mandatory traversals. The Web tab has about 10 optional groups of settings (help center, high). Ghost's first post takes 4 steps, and Substack's takes one page (market, medium).
- Many defaults help. The subject, web address and page details fill in for you, and the style and visibility settings start on sensible choices (help center, medium). But the publish dialog puts "Schedule" first, with "Publish now" as the second choice (help center, medium).
- Since 2026-08-03, new workspaces open in the Visual Editor (help center, high). Tyler admitted the old editor was "pretty mid" and hired someone to own it (Tyler, high). The post editor is now the most praised part of the product in reviews (market, medium).
- The help docs are halfway through an update, so the steps they describe may not match what new users see (help center and market, medium).
- **Open:** in which of the five tabs do people who give up stop? This needs event data.

## 4. Too many features pull new users away from the post
- Tyler: "Now people churn 'cause we have, like, too many features." His fix: "show them the right features at the right time in their customer journey" (high, his words: `knowledge/founder/talks/creator-spotlight-ep85.md`).
- In 7 of 32 Reddit threads, the website and branding stop people from writing. One new user said they were lost in the dashboard while their 15-day trial ran out. They asked for a guide from "I just made an account" to "send your first issue" (low to medium).
- The job post names three first "aha moments": "first post sent, first subscribers imported, website live". So leadership counts a live website as activation. But our evidence says the website pulls people with no experience away from the post (high for their wording).
- Tyler says users tell him "we do too much" (Tyler, medium). About 90% of the "roast" complaints were about the website builder and the Ad Network (Tyler, medium). The website builder is also the most common complaint on Trustpilot (market, medium).
- When you create a publication, you land on the General Info settings page, not in the editor (help center, medium). The dashboard is empty until you publish (help center, high). The setup checklist asks for a website and subscribers before the writer has written anything (market, medium).
- Launches in 2026 added more "first things" to publish: a website, a digital product, community, a podcast and Tip Jar (releases, medium). Only 1 of 35 releases was mainly about the first-time experience (releases, medium).
- The onboarding home, as shown in a help screenshot, has four equal steps: settings, import, website and design. It has a "Skip onboarding" button and **no "write your first post" step** (help center, medium: [14492963813143](https://beehiivhelp.zendesk.com/hc/en-us/articles/14492963813143)). Later, the website pages show "Needs action" with a shortcut to publish a first post (help center, medium).
- Onboarding and domain setup were reworked in August 2026 (Tyler, high), so the live home page may be different. We still need to check it in a walkthrough.
- **Open:** what share of people with no experience touch the website builder before their first post?

## 5. "Too few subscribers" (24% of the exit survey)
- Worry about growing the list is the biggest Reddit theme, in 10 of 32 threads. New writers report 22 to 136 subscribers after weeks. One person asks what a trial is for "without any followers". In 5 threads, writers with no budget are told to go to Substack, where readers can find them (low to medium).
- People with no experience have only 12 subscribers at their first send in the typical case ([../../case/funnel.md](../../case/funnel.md)).
- The case counts a post that is "sent or published to an audience", so a post that only goes to the website already counts. The problem is not the definition. It is whether a writer with no subscribers ever gets through to publish.
- **When you click publish, an empty email list blocks the post with an error.** The help center says: "If you select an Email Audience but there are currently no active subscribers in it, beehiiv blocks the post from publishing or scheduling and shows an error." Its fix is to untick every email option and publish to the website only (help center, high: [31813557023255](https://beehiivhelp.zendesk.com/hc/en-us/articles/31813557023255)). The Audience tab starts on "Email and web" with all free subscribers picked (help center, medium). So on the default settings, a writer with no subscribers hits this error at the very last step.
- **At send time, a post scheduled for email only goes back to draft "without notification" if the list is empty** ([41483954973207](https://beehiivhelp.zendesk.com/hc/en-us/articles/41483954973207)). If both email and web were picked, it is published to the website only instead ([31813557023255](https://beehiivhelp.zendesk.com/hc/en-us/articles/31813557023255)). The publish button already blocks a list that is empty at the time you click. So this quiet return to draft hits a list that becomes empty between scheduling and sending. That can happen when someone unsubscribes, a segment is recalculated, or a new subscriber hasn't confirmed yet. For a writer with 1 to 12 subscribers, that is quite possible. That writer believes they published, but the case counts them as someone who didn't.
- **How strong this is:** both rules come from two current help articles that agree, so confidence in the rules is high. But we have not seen the error text. We don't know how often either case happens, or whether the account owner counts as a subscriber. Our walkthrough stopped at the text-message check, so we have not watched any of this happen.
- Since July 2026, recommendations can bring subscribers before any post is sent (releases, medium). The Recommendation Network has more than 20 million subscribers (Tyler, medium). Unlike Substack, beehiiv has no built-in network where readers browse and find writers. Tyler frames this as beehiiv being Shopify and Substack being Amazon (Tyler, medium).
- Tyler believes small lists can earn. His example is 920 subscribers that grew into a $1M agency (Tyler, medium). Tip Jar lets small audiences earn, but it needs a paid plan and a website (releases, medium).
- Substack asks you to share right after your first post (market, medium). Every beehiiv post also carries "Powered by beehiiv", which Tyler credits with tens of thousands of signups (Tyler, medium). So publishing also brings in new users.
- **Open:** do Boosts or Recommendations work for a publication that has no posts yet?

## 6. People sign up on a phone but publish on a computer
- The job post names "the mobile-first experience and mobile-to-desktop handoff" as a main problem. So the panel already knows about this gap (high). No Reddit thread out of 32 is about writing on a phone. The reason for that absence is unknown; it is not evidence about people who abandoned on phones.
- 57% of people sign up on a phone, but 84% of first posts are sent from a computer ([../../case/funnel.md](../../case/funnel.md)).
- The phone editor only shipped on 2026-10-19 (releases, medium). beehiiv told a Trustpilot reviewer that its editor "prioritize[s] a desktop experience" (market, low). Tyler did not write about creating posts on a phone once in 12 months (Tyler, medium).
- beehiiv already built a QR code that moves you from computer to phone for Community (releases, low).
- **Open:** is the case data from before or after 2026-10-19? That decides how big the phone gap still is. We have not walked through phone signup, because it is blocked at the text-message check too.

## 7. Tests, test posts, and what the metric really counts
- The metrics the job post names are "trial start rate, activation, and paid conversion". The hire must "tell the difference between a mix shift and a real product regression". That means telling apart a change in who signs up from a real drop in the product. The hire must also define "success metrics and event tracking up front" (high).
- In October 2026, beehiiv noticed people **publishing real posts just to test them**, and moved "Send test" next to "Schedule" (releases, high). This raises a possible classification issue, but we do not know the case period or its genuine-post filtering.
- Free plans get 4 test emails, and the trial sends tests only to yourself (help center and market, medium). The trial allows 1 post a day (help center, medium).
- People who only sent a test convert to paid at 3.0%, against 1.6% for people who never sent anything ([../../case/funnel.md](../../case/funnel.md)).
- Since November 2026, an "MCP Created" badge lets first posts be split by where they were made (releases, high).
- Darren lists "what activation means" as something to rebuild (market, low). He sees value in writing regularly (market, medium), so to him the first post is the start of a habit.
- **Open:** how many first-post attempts end in the empty-list error or a quiet return to draft? These are real attempts that the metric records as people who didn't publish.
- **Open:** does publishing cause people to pay, or do keen users simply do both? Would "a second post within 30 days" be a better early sign of paying?

## 8. Human help works, but free users can't reach it
- When help is missing, beginners pay for it. One new user paid a freelancer on Fiverr to set up the template and domain. On Reddit, staff replies point to docs, webinars, or say it is "on our radar". Staff or former staff reply in 8 of 32 threads (low).
- Tyler's first way to activate users was personal. He approved every signup and sent a personal note (Tyler, high). About 12 positive Trustpilot reviews say the Jumpstart webinars are when setup clicked (market, medium). People moving from another platform publish fast after help with setup (market, low).
- Free users outside the trial can't open support tickets. The Agent is the only help they can reach (help center, high).
- **Open:** how many new users attend Jumpstart, and do they publish more?

## 9. Migrators want to publish, but setup is long
- Migrators are 15% of signups. 46% of them publish, and they bring $118 per user. They are the most valuable group ([../../case/funnel.md](../../case/funnel.md)).
- Moving paid subscribers takes about 30 steps, needs Stripe, and can take up to 72 hours. Imported posts go to the website only and are never emailed, so a migrator still needs a fresh first send. Many platforms have no way to import posts at all (help center, high).
- Many people moved from Mailchimp in early 2026. Tyler spoke to 20 of them to fix onboarding (Tyler, high). Kit and Substack publish guides on how to leave beehiiv (market, low).

## 10. How Tyler and Darren will hear it
- Their taste, from the job post: "a scrappier onboarding that converts better beats a beautiful one that doesn't." The pace they expect: "from a data insight to a hypothesis to a working prototype in a day". Their values: "Maniacal sense of urgency" and "User-obsessed" (high: `case/role.md`).
- Tyler wants "outcome based marketing", not a "new shiny feature". His core promise is to help creators "grow faster and make more money". He also said: "The ad network is going to be the story over the next two years. That's our big bet." (high, his words).
- Jake is very likely Jake Hurd, a cofounder. He writes release notes on product.beehiiv.com and leads one of the two email projects for Q1 2027. Shreya and Sisi are not public (`knowledge/panel/README.md`).
- beehiiv.com/about, read on 2026-11-24, says more than 188,000 publications, more than 509 million readers and 129 employees. Tyler says 60,000+ active users and 15,000 to 20,000 paying, which is about 25% to 35% of active users. The job post says the company is growing "almost 100% YoY", which means almost doubling each year, close to $50M a year. The full table, with dates and conflicts, is in `knowledge/market/metrics.md`.
- **Tyler's words:** "friction", "first impression", "the next hundred thousand people who sign up". He ships at 90% and fixes fast. He sees AI as a way to get 5 times more done while staff is frozen. He wants numbers shared, and in dollars (Tyler, high). See `knowledge/founder/PHRASES.md`.
- **Publishing also brings in new users.** Every post carries "Powered by beehiiv". And the Recommendation Network only shows publications that posted in the last 60 days (help center and Tyler, medium). So a first post feeds Tyler's growth engine, not only paid conversion.
- **Tyler's moats:** how fast beehiiv ships, taking no cut of revenue, an open platform, and the story he tells. Anything that strengthens creators owning their audience, or beehiiv's AI infrastructure, fits (Tyler, medium).
- **Darren** prefers big moves over small funnel fixes. He sees lack of habit as the main reason people leave. He wants to know whether users "know what they're signing up for" (market, medium). See `knowledge/cmo/VIEWS.md`.
- **Timing:** two email-focused projects led by cofounders launch early in Q1 2027 (Tyler, medium). From October to November, a sprint to "crush the backlog" of old bugs is running on core email and the editor (Tyler and releases, medium).

## 11. "I don't know what to write" (31% of the exit survey)
- Only 2 of 32 Reddit threads say this outright, even though it is the top survey reason. This is likely a gap in who posts: people with no topic rarely ask platform questions (low).
- It is the biggest exit reason, ahead of "too few subscribers" at 24% ([../../case/funnel.md](../../case/funnel.md)).
- Starting from a template goes with 1.6 times more publishing (from the case). Quick-start templates open in one click, and the "+ New" button offers a blank post or a template first (help center, high).
- Tyler's own advice is "never start from a blank page", and to use formats you can repeat each time (Tyler, medium). His own routine is to write a draft, polish it in Claude, then have Claude build the post in his template (releases, high).
- beehiiv can already make drafts from content you have. It turns podcast transcripts into newsletter drafts, and posts into digital products (releases, medium). But a new writer has no content to start from.
- Darren says writing regularly matters (market, medium). So "what do I write?" is also "what do I write every week?".
- beehiiv already markets AI as the answer to the blank page. In its Write Access demo, Claude drafts a full newsletter from a one-line topic, and the sample post's heading reads "The blank page is mostly solved" (release images, high: [write-access-is-here](https://product.beehiiv.com/p/write-access-is-here)). Power users already build their own flows that draft posts from their data (releases, medium).
- The Agent can review a draft and flag "Fix before sending" problems. So a safety check before publishing already exists (release images, medium).
- **Tension:** Tyler says AI is for running the business, not for replacing creation (his X post of 2026-08-18, in the AI section above). Yet the product's own demo says the blank page is "mostly solved". An AI proposal should distinguish writer-led assistance, curated formats, and replacing personal authorship. The public comments do not establish a universal ban.
- **Tension:** the AI that could help here sits on paid plans (see the AI section above). And Darren believes good publishers mostly don't write with AI.
- **Open:** are people who use templates different from people who start blank, even before they choose? If so, the template effect is partly about who these people are.

## Gaps in the evidence
- Our live walkthrough stopped at the text-message check. So every screen after signup comes from the help docs. We have not seen any of them ourselves.
- Product Hunt and G2 block automated reading. We read 281 help articles that are not about the first post as text only, without their screenshots.
- Two help articles disagree on which time zone a scheduled post uses (13092095196567 and 41483954973207).

## Bottom line

The evidence groups into 11 hypotheses and documented mechanisms, with none chosen yet. Empty-audience rules are documented, but their prevalence is unknown. Five tabs do not mean five required steps. The MCP association is not causal proof, and Tyler's AI writing views depend on the use case. The recorded live walkthrough stops at phone verification.
