> Historical pre-audit copy. Do not use its superseded conclusions without the [current audit](../../knowledge/audit/README.md).

# BRIEF: everything essential in one file

Start here for any question. Answer from this file when you can. Open the linked deep file only when you need more detail or the exact quote. Last updated 2026-11-27. On that day we checked the help center again: none of the articles behind our product findings has changed since 2026-11-24.

Each finding ends with how sure we are and where it comes from. High means a beehiiv help doc, a person's own words, or something we measured ourselves. Medium means several sources agree. Low means one source, or a source where people chose to speak up. The conversion section uses letters instead. A is a controlled test. B is a stated number with a clear base. C is a claim without a number. D is something we saw on a live page.

## 1. The task

This is a Growth PM case for beehiiv ([PDF](../../case/Growth_PM_Case_study.pdf)). The goal is to raise the share of new users who publish a first real post. A real post is one sent or published to an audience, so a web-only post counts and a test does not.

The deliverable has four parts. First, a point of view on the metric. Second, three experiments, from a safe bet to a big swing. Third, how to prioritise them. Fourth, one experiment designed end to end, with a prototype, a test design, a first-version scope and an AI workflow.

The panel is Tyler Denk (CEO), Darren Chait (CMO), Jake (very likely Jake Hurd, a cofounder), Shreya (Product) and Sisi (Design). Section 8 says who Shreya and Sisi very likely are. Right now we are only building knowledge. We have not chosen an answer.

## 2. The case numbers ([case/funnel.md](../../case/funnel.md))

beehiiv gets 10,000 signups a week, and 19.0% of them publish. Publishers become paying customers at 15.6% (297 of 1,900). Everyone else converts at 1.85%. That gap is the "8.4 times" in the case. Users who only send tests convert at 3.0% (45 of 1,500). Users who never send anything convert at 1.6%.

The case splits signups by what people say they want to do. For each group: signups a week, share of signups who publish, share of post creators who publish, share who pay, and revenue per user.

| Group | Signups a week | Publish (of signups) | Publish (of creators) | Pay | Revenue per user |
|---|---|---|---|---|---|
| No experience | 5,300 | 14.0% | 32% | 2.0% | $49 |
| Experienced | 1,400 | 25.0% | 46% | 5.5% | $82 |
| Migrating | 1,500 | 46.0% | 66% | 16.7% | $118 |
| Business | 500 | 14.0% | 35% | 1.6% | $135 |
| Just exploring | 1,300 | 3.8% | 19% | 0.5% | $45 |

The group with no experience is the biggest. Each week 1,562 of them write a post but never publish it. The migrating group is where the money is.

By product, newsletters bring 7,800 signups a week and 21.8% publish. Podcasts bring 900 and 10.6% publish. Digital products bring 1,300 and 8.1% publish.

Two what-if sums show where the bigger gain is. Take people with no experience who start a post. If they published as often as experienced writers do (46% instead of 32%), beehiiv would gain about 318 publishers a week, and the overall rate would rise from 19.0% to 22.2%. If instead more of them finished onboarding (70% instead of 64%), it would add only about 69 publishers a week. So the bigger gain is in getting started posts published, not in getting people through onboarding.

Timing matters a lot. 85% of first posts happen in the first 14 days. After day 14 the chance of a first post drops below 5%. The median time to a first post is 3 days for migrators, 6 for experienced writers, 7 for businesses and 9 for people starting from scratch.

The audience at the first send is tiny for new writers. The median is 4,800 subscribers for migrators, 250 for experienced writers, 60 for businesses and only 12 for people starting from scratch. From first post to first payment takes a median of 19 days.

57% of people sign up on a phone, but 84% of first posts are sent from a computer.

Three things go with higher publishing, but none of them is proven to cause it. Starting from a template goes with 1.6 times as much publishing. Using AI in the first draft goes with 1.3 times as much. Connecting beehiiv to an outside AI assistant, such as Claude or ChatGPT, during onboarding goes with 3 times as much. beehiiv calls this connection MCP, and the rest of this file uses that name.

beehiiv asked 1,200 people who did not publish why. 31% did not know what to write. 24% had too few subscribers. 19% were just exploring. 14% found the editor or design too complex. 12% were still setting up the website or branding.

### What the case numbers really say ([case/data](../../case/data/README.md))

These come from arithmetic on the case numbers. The ones marked "model" also assume one shared gap inside each user group.
- Who signs up explains part of the 8.4 times gap. If publishing did nothing, the mix of groups alone would still give publishers 2.2 times the paid rate, because migrators both publish and pay the most. Against people who sent a test but never published, the gap is 5.2 times, and part of that is still group mix. Confidence: high.
- One in three new paying users never published (150 of 447 a week). Migrators are 15% of signups but bring 56% of new paying users (250 of 447). Confidence: high.
- The median migrator's first send goes to 4,800 subscribers, almost twice the Free plan's limit of 2,500. So part of their "publish, then pay" link is a plan limit. Confidence: medium.
- People with no experience fall furthest behind at the last step, between a test send and a real publish (51% go on, against 64% of experienced writers). Each week 1,500 people send a test and never publish. Confidence: high.
- Just starting a post already goes with 2.2 times the average publishing rate, and finishing onboarding with 1.6 times. So the template (1.6 times) and AI (1.3 times) lifts may be smaller than plain survivorship, if they are compared with all signups. Confidence: high for the baselines.
- One extra no-experience publisher is worth about a third of what the 8.4 times suggests (model). 319 more of them a week means about 800 more paying users and $0.5 million a year, not 2,300. A smaller lift among migrators (108 more a week) brings more revenue, about $1.8 million. Confidence: low.
- Only 3.4% of people who have not published by day 14 ever do. Moving 5% of signups between groups moves the overall rate by half a point to 1.6 points with no product change. Confidence: high.

## 3. The 15 sharpest findings

1. **The default path for a first post fails for a writer with no subscribers.** The audience setting defaults to "Email and web", sent to all free subscribers. If the email audience is empty, beehiiv "blocks the post from publishing or scheduling and shows an error". The help docs say to untick email and publish to the web only. This matters because the median new writer has just 12 subscribers at the first send. We have not seen the error message ourselves. _Confidence: high for the rule. Source: [product](../../knowledge/product/README.md)._

2. **A scheduled email-only post quietly goes back to draft if its audience is empty at send time.** beehiiv does this "without notification". So the writer believes they published, but the metric says they did not. We do not know how often this happens. _Confidence: high for the rule. Source: [product](../../knowledge/product/README.md)._

3. **Signup requires a text-message code to a phone number, and there is no way to skip it.** We hit this on 2026-11-24 and it stopped our walkthrough. This step does not appear in the case funnel, so its drop-off may be hidden. _Confidence: high. Source: [walkthrough](../../knowledge/product/onboarding/desktop-walkthrough.md)._

4. **The onboarding home has no "write your first post" step.** It lists settings, import, website and design, plus "Skip onboarding". A new publication opens on the General Info settings page. The screenshot we have is undated. _Confidence: medium. Source: [product](../../knowledge/product/README.md)._

5. **Until 2026-10-19, people published real posts just to test them.** That is beehiiv's own description. It means the "first real post" metric counted tests as real posts before that date. The fix moved the Send test button next to Schedule. _Confidence: high. Source: [releases](../../knowledge/releases/README.md)._

6. **beehiiv's leadership counts three moments of value, not one.** The job post names them as "first post sent, first subscribers imported, website live". The case only measures the first. Our evidence suggests the website actually pulls new writers away from the post. _Confidence: high. Source: [role](../../case/role.md)._

7. **Tyler is publicly against AI writing.** He said "I don't think AI writing is good at all" (August 2026) and "we aren't building AI to replace human creation, we're building AI to run your business". Darren said successful publishers "are not usually producing complete newsletter content with LLMs". Yet beehiiv's own Write Access demo says "The blank page is mostly solved", and Tyler drafts in Claude himself. Any AI idea has to sit inside this tension. _Confidence: high. Source: [founder](../../knowledge/founder/README.md)._

8. **Free users cannot use AI to do anything.** On the Free plan, beehiiv's built-in AI assistant (the Agent) and the MCP connection can only read. The Lite plan can draft. Only Pro and Enterprise can send. Since 2026-06-16, letting an outside AI assistant write in beehiiv costs money. Free users outside the trial cannot open support tickets either. This is odd, because people who connect an AI assistant during onboarding publish 3 times as often. _Confidence: high. Source: [product](../../knowledge/product/README.md)._

9. **The free 14-day Pro trial covers the same 14 days in which first posts happen.** No card is needed for the trial. So most first posts are probably written on Pro, not on Free. The trial allows one post a day, and test emails go only to yourself. _Confidence: high._

10. **The 14% who call the "editor complex" probably mean the website builder.** On Reddit, complaints about the website builder outnumber complaints about the post editor 7 to 3. The post editor is the most praised part of the product. When Tyler asked people to roast beehiiv in public, about 90% of more than 200 replies were about the website builder or the Ad Network. _Confidence: medium. Source: [sentiment](../../knowledge/market/sentiment/README.md)._

11. **Some new users say beehiiv locked their account around the first send.** About 20 of the roughly 60 one-star Trustpilot reviews say this. One reads "they lock account after publishing first post". A Reddit user was banned right after their first publish. None of the exit-survey answers cover a locked account, so beehiiv's own data probably misses this. _Confidence: low to medium. Source: [sentiment](../../knowledge/market/sentiment/README.md)._

12. **Tyler says users now churn because there are too many features.** His words: "Now people churn 'cause we have, like, too many features." His fix is "the right features at the right time in their customer journey". Yet only 1 of 35 releases in the last 12 months was mainly about a new user's first steps. _Confidence: high. Source: [founder](../../knowledge/founder/README.md)._

13. **beehiiv admits Substack wins on discovery.** Its own comparison page says "Substack works if you ... want its built-in network to send you readers". Kit's free plan lets users sell paid newsletters up to 10,000 subscribers. On beehiiv, paid newsletters need Lite at $49. _Confidence: high. Source: [market](../../knowledge/market/README.md)._

14. **Signups who came in as readers convert to paid at 6.4%, against 3.7% for others.** Darren shared this in November 2026. Tyler's newsletter, Big Desk Energy, brings in about 16,000 signups and about 2,000 paying customers. Every post carries "Powered by beehiiv", so a first post is also a way to acquire new users. These numbers show a link, not a cause. _Confidence: high. Source: [cmo](../../knowledge/cmo/README.md)._

15. **beehiiv gets about 520,000 signups a year but has only 60,000+ active users and 15,000 to 20,000 paying.** Those are Tyler's numbers. The typical newsletter started in 2025 took 66 days to earn its first dollar. No activation rate is public anywhere. _Confidence: high for the inputs. Source: [metrics](../../knowledge/market/metrics.md)._

## 4. The 11 themes in the insight bank (full version: [case/insights.md](../../case/insights.md))

1. **AI help is locked on the Free plan.** We are sure about the lock but not about its effect. The tension is between AI that sets things up and teaches, which fits Tyler and the job post, and AI that writes, which goes against what Tyler and Darren say. An AI onboarding guide has existed in Claude, ChatGPT and Grok since October 2026.
2. **Checks come before any value.** These include the phone code, ID requests (government ID, LinkedIn or X) at signup, at the first payment or on large imports, and automatic pauses on sending. Kit blocks the first send until you add a mailing address. beehiiv fills in its footer for you. _Confidence: medium._
3. **A first post takes five tabs.** They are Compose, Audience, Email, Web (with about 10 optional groups) and Review. The main button says "Schedule". Ghost takes 4 steps and Substack one page. The Visual Editor has been the default since 2026-08-03. _Confidence: high._
4. **Too many features compete for the first session.** The website, digital products, community, podcast and Tip Jar all ask to be set up first, ahead of the post. Onboarding was reworked in August 2026, but we have not seen the live version. _Confidence: medium._
5. **New writers have too few subscribers.** This is where the two rules in findings 1 and 2 bite: the error on an empty email list, and the scheduled post that quietly goes back to draft. We know the rules from the help docs, but we have not seen a user hit them. Since July 2026, recommendations can bring in subscribers before any post. The Recommendation Network has more than 20 million subscribers, but a publication only shows up in it if it posted in the last 60 days.
6. **People sign up on phones but publish on computers.** The mobile editor only arrived on 2026-10-19. beehiiv told a Trustpilot reviewer "our editor does currently prioritize a desktop experience". The job post names the "mobile-to-desktop handoff" as a problem. A QR code handoff already exists for Community. _Confidence: medium._
7. **The metric itself needs questioning.** Before 2026-10-19, some people published real posts just to test them. Since 2026-11-20 an "MCP Created" badge lets first posts be split by where they were made. We do not know if publishing makes people pay, or if keen people simply do both. A second post within 30 days might predict payment better. _Confidence: high._
8. **Human help works, but free users cannot reach it.** About 12 Trustpilot reviews credit the Jumpstart webinars. In beehiiv's early days, Tyler got new users going by approving every signup by hand and sending each a personal note. _Confidence: medium._
9. **Migrators already publish, but they still need a first email.** They are 15% of signups, 46% publish and they bring $118 per user. Imported posts go to the web only and are never emailed, so the first real send is still ahead of them. Migrating to a paid plan takes about 30 steps. _Confidence: high._
10. **How leadership thinks.** "A scrappier onboarding that converts better beats a beautiful one." They want to go "from a data insight to a hypothesis to a working prototype in a day". Tyler wants results measured in dollars. Darren wants big swings. _Confidence: high._
11. **31% don't know what to write.** Templates go with 1.6 times as much publishing, and quick-start templates open in one click. Tyler's advice is to "never start from a blank page" and to use repeatable formats. beehiiv's AI can draft from podcasts and old posts, but a new writer has neither. _Confidence: medium._

## 5. Product facts that matter ([knowledge/product](../../knowledge/product/README.md))

- Current plans: Free up to 2,500 subscribers and one seat. Lite costs $49 a month (paid yearly) and goes up to 100,000 subscribers. Pro costs $95 and is marked "Most Popular". Enterprise is priced on request. beehiiv takes 0% of subscription revenue, and Stripe charges 2.9% plus 30 cents. Earlier prices were $42 and $84 (2023), then $43 and $96 (February 2026). You can only remove beehiiv branding on Pro.
- On Free you can send 4 test emails, only to yourself. Automations, including welcome emails, are paid. In the editor's "/" menu, paid items such as AI Writer, AI Image, polls and RSS sit right next to the free ones.
- Nothing rewarding shows up until after you post. The website says "No posts synced", the dashboard is empty, and "Last post performance" needs 3 posts.
- Two editors and three website builders exist side by side. The old builder is for publications created before 2025-07-15. A new, simpler "Website Builder" arrived on 2026-09-21 with a short template, colors and fonts wizard, and the drag-and-drop one is now called "Advanced Website Builder". No release post announced the new one's launch, so the "editor too complex" answers may have changed partway through the case data. Confidence: high for the dates. Source: [help-center dates](../../knowledge/product/help-center-dates.md).
- Only 7 of the 132 help articles created from 2026-05-27 to 2026-11-27 are about writing or publishing a post. 29 are about Community, 25 about podcasts and 19 about the website. Two of the 7 are new troubleshooting pages for posts that fail to publish or schedule (2026-06-25 and 2026-08-13). Why it matters: it is a second count, separate from the release posts, showing that new-user posting got little attention. Confidence: high. Source: [help-center dates](../../knowledge/product/help-center-dates.md). "Publish" can mean a post, a website, or a web-only import.
- Two help articles disagree about which time zone a scheduled post uses ([one](https://beehiivhelp.zendesk.com/hc/en-us/articles/13092095196567) says the publication's, [the other](https://beehiivhelp.zendesk.com/hc/en-us/articles/41483954973207) says the browser's).

## 6. Tyler Denk ([knowledge/founder](../../knowledge/founder/README.md))

- He is a product CEO. He writes every release post and uses the product for his own newsletter of about 131,000 readers. He is blunt, swears, leads with stories and ships at 90%. In his words: "I'd rather make a mediocre first impression today and fix it fast, so the next hundred thousand people who sign up to beehiiv get to experience the better version."
- In 51 issues he never says "activation" or "first post". He says "first impression", "friction", and customers "who can't figure out how to use the platform". Use his words, not ours.
- In October 2026 he called growth his weak spot. He said product and engineering are "cracked" (very strong) but growth and marketing are not.
- His numbers: revenue was $376K in 2022, $5M in 2023, $15M in 2024 and $27M in 2025. In 2026 it runs at about $50M a year, and the 2027 target is $90M. Monthly recurring revenue was $3M in November 2026. beehiiv has 60,000+ active users, 15,000 to 20,000 paying customers and about 130 staff, with hiring frozen since March 2026. It burns about $700K a month and has more than 3 years of runway. It sends about 6 billion emails a month, with 99.1% delivery and about 41% opens.
- On AI: 26% of paying customers use the Agent or an outside AI assistant through MCP (August 2026). Copilot, the first version of the in-app AI assistant, was used by 10% of users in its first week. He claims AI gives "5x output per employee", meaning five times as much work per person. Teams must show they tried AI before they can hire.
- His bets: "The ad network is going to be the story over the next two years." Ben Hargett and Jake Hurd each lead a big email project that launches early in Q1 2027.
- What he sees as beehiiv's defences: speed of shipping, taking 0% of creators' revenue, which he says will "never" change, no lock-in, open APIs, owned audiences (he compares beehiiv to Shopify and Substack to Amazon) and AI infrastructure. Every new account gets a referral program turned on by default.
- He likes proof that small lists can earn: "$1m ARR agency in 10 months off a list of 920 subscribers", and a farming newsletter with 2,500 subscribers making $15K a month.
- His rule for what to build, January 2026: first "preventing churn", then "unblock growth", then "maximal hype", built "working backwards from the tweet". He approved early signups by hand because otherwise "we'd be overrun with spam". Source: [mfm note](../../knowledge/founder/talks/mfm-2026-01-29.md).
- What he has done on onboarding: he approved every early signup by hand. He called 20 people who moved from Mailchimp (February 2026). He could not find the subscribe-form setting for 20 minutes (June 2026). He announced a "newly-optimized onboarding flow" (August 2026). From 2026-10-19 he ran a 6-week push to clear old bugs and shipped 40 fixes in about 2 weeks. He never writes about creating posts on a phone.

## 7. Darren Chait ([knowledge/cmo](../../knowledge/cmo/README.md))

- CMO since March 2026. Before that he was VP Marketing at Calendly and a cofounder of Hugo. He says "the best CMOs think like CFOs". In his first week he builds a funnel breakdown that includes "what activation means".
- On small fixes: "it is very hard to double a business by making a small change to a checkout flow ... that will not be enough."
- On growth loops: "It is not naturally a viral loop." "Only a small percentage of subscribers are going to become great creators tomorrow."
- On habit: "If you get going, but it's not part of your process, your habit, you're not going to retain." He praises "showing up for 148 Tuesdays".
- He asks: "Do PLG-acquired users know what they're signing up for and why they need it?" PLG means users who find and sign up for a product on their own. He sees signing up as a "platform decision", not a quick try.
- On brand he says "brand is the biggest moat you have in 2026". He also says "we don't want to rent attention" and "the newsletter itself is the demo."

## 8. The rest of the panel ([knowledge/panel](../../knowledge/panel/README.md))

- Jake is not certain. beehiiv also has a Head of Product called Jake MccGwire, quoted in the AI report of 2026-11-10 ([AI report](../../knowledge/reports/ai-in-content-2026.md)). Because the case puts Jake in Product, he is a strong second candidate. Confidence: medium.
- Jake Hurd is a cofounder. He was engineer number 4 at Morning Brew and is one of 5 authors on product.beehiiv.com. He leads an email project that has not been announced yet and launches early in Q1 2027. Expect questions on whether ideas can be built and on email infrastructure.
- Shreya is very likely Shreya Srikanth, "Product @beehiiv", with an NYU degree in Business and Technology Management and a past role as venture partner at Contrary. Expect questions on sizing and trade-offs. Confidence: medium. Source: [shreya.md](../../knowledge/panel/shreya.md).
- Sisi is very likely Sierra "Sisi" Ching, beehiiv's "Senior Product Designer + Design Lead". She was once its only product designer. Her own principles are "Co-Creating Solutions", "Documenting Systems" and "Always Asking Why", and she built a design system before. Expect "how did you check this with real users?" and "how does it fit the design system?". Confidence: medium to high. Source: [sisi.md](../../knowledge/panel/sisi.md).

## 9. The role ([case/role.md](../../case/role.md))

beehiiv's public job post for "Senior Product Manager, Growth" covers everything from signup to paid. The new PM will "take over an active roadmap of onboarding and conversion experiments on day one". The metrics are "trial start rate, activation, and paid conversion". The friction points named are "the mobile-first experience and mobile-to-desktop handoff, trial start, checkout".

The post also asks the PM to "Build agent-first onboarding ... via our MCP". It wants users to "experience our most valuable features — like automations, custom domains, and team collaboration — before they hit a paywall". The PM must "tell the difference between a mix shift and a real product regression". That means telling a change in who signs up apart from a real problem in the product. The tools are Metabase, Amplitude and FullStory. The company says it will "approach $50M in annualized revenue ... almost 100% YoY". That means it is almost doubling each year.

## 10. Release dates that matter ([knowledge/releases](../../knowledge/releases/README.md))

The MCP connection to outside AI assistants grew in steps. It launched read-only on 2026-03-24 and became free for everyone on 2026-04-30. Write access came on 2026-06-16 and later became paid. The Claude and ChatGPT connector came on 2026-09-29 and Grok on 2026-10-15. The onboarding guide came on 2026-10-19. Scheduling sends came on 2026-11-06, and publishing websites on 2026-11-19.

Other dates: Copilot launched on 2026-07-16 and was renamed Agent on 2026-08-20. The Visual Editor went into beta on 2026-07-16 and became stable on 2026-08-06. The mobile editor and the move of the Send test button both came on 2026-10-19. Recommendations were rebuilt on 2026-07-09. Tip Jar launched on 2026-11-19. The "MCP Created" badge came on 2026-11-20. The main menu changed to "Publish, Audience, Monetize, Grow" on 2026-04-02.

## 11. Market and sentiment ([market](../../knowledge/market/README.md), [sentiment](../../knowledge/market/sentiment/README.md), [metrics](../../knowledge/market/metrics.md))

- Free plans compared: beehiiv is free up to 2,500 subscribers. Substack is free but takes 10% of paid revenue. Kit is free up to 10,000 subscribers and lets you sell. Ghost has no free plan and starts at $18. Mailchimp is free up to 250 contacts.
- Substack's setup checklist asks you to connect Stripe before your launch post. Mailchimp shows a checkmark for each required field. No competitor says in public why its users don't publish.
- On Reddit we read 32 threads. 10 worry about growing an audience. 7 treat the website as something to finish before posting. 7 are about account locks and support. 6 hit plan limits before publishing. 5 feel overwhelmed. 5 were told to use Substack instead. Only 2 say they don't know what to write, and none mention phones.
- Trustpilot has 418 reviews with an average of 3.9 stars. 65% are five stars and 24% are one star.
- Public scale on beehiiv.com/about (read 2026-11-24): 188,000+ publications, more than 509 million readers, more than 99 billion emails and more than $75 million earned by creators. beehiiv was valued at $225M at its Series B. In beehiiv's 2026 report, the median paid newsletter turns 0.62% of its readers into paying ones.

### beehiiv against Kit, Substack and Ghost ([differentiation](../../knowledge/market/competitors/DIFFERENTIATION.md))

- By beehiiv's own comparison table, beehiiv is the most expensive of the four at 10,000 subscribers: $119 a month, against Kit free, Substack free and Ghost $105. Ghost is also cheaper at 100,000 ($329 against $399). beehiiv's pitch is "keep your revenue and earn from ads", which pays off only once a writer earns. Confidence: high.
- beehiiv's biggest investments of the last six months are earning money, AI, the recommendation network and the all-in-one bundle. On Free, a new writer gets the network and the bundle, AI that can only read, and no way to earn except one digital product. So the reasons to choose beehiiv mostly arrive after the first post. Confidence: high for the plan limits.
- Rivals moved onto beehiiv's ground from June to November 2026. Substack added sponsorships, podcast ads, design tools, metered paywalls and segment emails. Kit added its own AI connection (June), subscriber data and AI-built automations (2026-11-19). Ghost added automations and custom fields. Several rows on beehiiv's comparison pages are now out of date, for example "Paid subscriptions are your only option" on Substack. Confidence: high.
- Substack took the opposite side on AI. It added a tool that lets readers check whether a post was written with AI. Confidence: high.
- Ghost is a risk later in a writer's life, not at the first post. It has no free plan, and its page says publishers move from beehiiv to Ghost "when their business matures". Confidence: medium.

### What still sets beehiiv apart as the industry consolidates ([consolidation](../../knowledge/market/competitors/CONSOLIDATION.md))

- Features stopped setting platforms apart in 2026. Rivals copied beehiiv's AI connection within about three months. Mailchimp sold for about 2.9 times its revenue, and its revenue is falling. That multiple cannot be compared with Substack's or beehiiv's funding rounds, because the deal type, year, revenue measure and growth all differ. Confidence: high.
- Four things are hard to copy. A flat fee plus an ad marketplace, which Substack cannot copy without giving up its 10% cut. The largest self-serve newsletter ad marketplace. Its own email sending (Hex, 2026-11-11). And money plus fast growth while rivals are sold or slowing down. Confidence: medium.
- All four need an audience. At the beginner end, Substack's network and Kit's free plan have the stronger lasting edges. Confidence: medium.
- Beginners (no experience) are 53% of signups but about 12% of new monthly revenue, and migrators bring 70%. The strongest reason beehiiv needs beginners is as a hedge: most migrators seem to be Substack graduates, and Substack's 2026 launches aim at stopping writers from leaving. Meanwhile beehiiv's price rise, Free-plan cuts and stricter sending point away from beginners. The deciding number is not public: the share of big paying customers who started on beehiiv with no list. Confidence: medium.

### Why beehiiv charges a flat fee and Substack takes 10% ([business models](../../knowledge/market/competitors/BUSINESS-MODELS.md))

- Each company takes a share of the money it brings in. Substack takes 10% of reader payments because it supplies readers. beehiiv takes 20% to 25% of ads because it supplies advertisers, and charges by list size for its tools. Confidence: medium.
- Neither switches because the costs are uneven. A 10% cut on what readers pay beehiiv writers would bring about $1.9 million on 2025 figures, or about $3.5 million on beehiiv's 2026 forecast, about 7% of its revenue either way, and break the promise behind its migration pitch. For Substack, the cut is nearly all of its roughly $45 million, and its top 10 writers alone make more than $100 million a year. Confidence: medium.
- Each company's main pitch attacks the other's model, so pricing is now their clearest difference while features converge. Confidence: high.

### What the media said, June to November 2026 ([media](../../knowledge/market/media/README.md))

- The October price rise is the one story where tech press turned critical. At 10,000 subscribers, Lite went from $109 to $139 a month (The Verge). Writers who had left Substack for beehiiv were the named critics. Matt Brown said beehiiv is still "a steal" only for writers who sell subscriptions.
- Substack's comparison page (updated 2026-10-21) attacks beehiiv at the start: it "charges a monthly fee before you can sell a single subscription", and "more than half of new subscribers on Substack come from within the platform itself".
- Tyler in August: "I don't think AI writing is good at all, and I don't think that many people enjoy reading it." 10% of users tried Copilot in its first week. His big bet: "The ad network is going to be the story over the next two years."
- beehiiv's own report (2026-06-22): the median creator turns on a paid tier 45 days after starting (details in section 19). Its journalist program screens for publishing habit, not topic, said chief customer officer Preeya Goenka.
- On 2026-11-17 Tyler admitted beehiiv "was not loud enough about its newsletter features this year" and committed to clearing the newsletter backlog.

## 12. How other products turn free users into paying ones ([knowledge/conversion](../../knowledge/conversion/README.md))

1. Kit lets free users sell paid newsletters up to 10,000 subscribers, for a 3.5% plus 30 cents fee. beehiiv only allows paid subscriptions from Lite ($49) and only removes its branding on Pro ($95). Among 8 video tools, 6 make removing the watermark the first thing you pay for. _Grade D._
2. AI tools give a one-time pack of free credits that never refills. Runway gives 125, Gamma 400 and Async 10 (paid Async gets 450 a month). Descript moved to one-time credits on 2025-09-24, at the same time as it opened its AI agent to free users. _Grade D._
3. Duolingo folded its AI tier (Max) into its main paid plan, Super. It says this was "good for revenue" and reached about 10 times as many people. Notion moved AI up to its Business plan at $20. Both say revenue went up. _Grades B and C._
4. Gamma went from 5,000 to 50,000 signups a day after 12 people spent 3 months rebuilding "the first 30 seconds". The evidence is about signups, not payments. _Grade B, claimed._
5. Of the 92 pieces of evidence we collected, only 2 are controlled tests, and neither comes from a software company. _Measured by us._
6. Kit's first free plan (2020, landing pages only) failed within about 3 months. Its later free plan came from a survey showing that 5,000 of about 8,000 monthly trial signups had no website. Conversion then came in at 4.5% to 5%, against a plan of 3%. _Grade B._
7. Opus Clip lets free users export in full HD, but the clips expire after 3 days. The limit is time, not quality. _Grade D._
8. RevenueCat found that trials of 17 days or more converted at 42.5%, against 25.5% for shorter ones. Yet nearly half of apps use trials of 4 days or less. Stronger apps may simply choose longer trials. Apps that require payment before any use converted at 10.7% by day 35, against 2.1% for apps with a free tier. _Grade B._
9. Canva has about 31 million paying users out of 265 million monthly users, about 11.7%. At Figma, 70% of new Organization and Enterprise customers already had someone on a Professional plan. _Grade B._

## 13. How to judge the metric and the tests ([knowledge/methods](../../knowledge/methods/README.md))

- **No single test can show that publishing makes people pay.** A 10% lift in publishing is easy to see: about 1.4 weeks of signups, then 14 days of waiting. But even if the full 8.4 times gap were causal, that lift adds only about 26 paying users a week. Seeing that takes about 20 weeks of all signups plus 13 weeks of waiting. If the real effect is a third of the gap, it takes years. Only a long holdout across many changes can answer it. Confidence: high for the math. Source: [SIZING.md](../../knowledge/methods/SIZING.md).
- **Judge a change only on the people it reaches.** A 10% lift among migrators shows in 2.5 weeks among migrators, but needs about 10 weeks if judged against all signups. Confidence: high.
- **Framer used nearly the same metric and warned against reading it literally.** Its former head of growth, James Pastan: "Zero edits before publishing isn't activation. Publish, never come back, nobody visits the site… did we actually activate you?" Confidence: high that he said it (May 2026).
- **A real 2026 test where the step went up and money did not.** Everlove cut onboarding from 28 to 19 steps for 24,000 users. Completion rose 8.6 points, trial starts among paywall viewers fell 18%, and net conversion was flat. Confidence: high.
- **Side effects to guard:** first posts pulled earlier instead of added, web-only posts to nobody, account reviews and blocks, spam complaints, the same person landing in both arms on phone and computer, and moves between trial and Free.

## 14. Real first posts since May 2026 ([first-posts](../../knowledge/market/sentiment/first-posts.md))

- Of 15 newsletters from Reddit that started after 2026-05-25 and are old enough to judge, only 4 still posted in the last 30 days. 2 stopped after one post and 2 after two. The survivors post a named format every week, such as ILM Live's "The Weekend Roll-Up". Confidence: low, a small self-selected sample.
- Some new publications put up many web posts on day one, then stopped. Each counts as a "publisher". Confidence: medium.
- New users still report being blocked at the first publish. One paid $98 on day one and was banned when making the website live (2026-10-22). Users also say HTML snippets were removed from the Free plan around early October 2026, without notice. Confidence: low to medium.

- A second, larger sample comes from a public web crawl, not from Reddit: 259 beehiiv publications whose first live post came between June and October 2026 ([crawl-sample](../../knowledge/market/sentiment/crawl-sample.md)). It leans towards publications that kept going, so it cannot measure drop-off. 24% put 3 or more posts live on their first day, with a median of 10, most likely imports that were never emailed. 9% started with a "welcome" or launch post. 7 first posts were placeholders such as "new-post" plus a random code, and 4 of those went live in the 4 days after the 2026-10-19 release. Of the 37 that had only one or two posts, just 7 posted in the last 30 days. Why it matters: some "first posts" in the metric are imports, placeholders or welcome notes. Confidence: medium for the imports, low for the rest.

The case against each likely idea, with evidence, is in [case/counter-arguments.md](../../case/counter-arguments.md).

## 15. How beehiiv makes money ([knowledge/revenue](../../knowledge/revenue/README.md))

Every number there links to its live source, and a script rechecks them ([SOURCES-CHECK.md](../../knowledge/revenue/SOURCES-CHECK.md)).

- About 70% of the $50 million run rate is plan fees and about 30% is the Ad Network and Boosts. Plan fees are $3 million a month, so $36 million a year. Tyler said in June that ads and Boosts add "~$15M". Confidence: high for the inputs, medium for the split.
- The ad part is very likely counted before creators are paid. beehiiv keeps about 20% to 25% of ads and 20% of Boosts, so it keeps only $3 million to $4 million. Counted that way, revenue is about $40 million and plan fees are about 90% of it. For direct sponsorships beehiiv says it is the "Merchant of Record". Confidence: medium.
- Tyler's monthly revenue numbers are cash billed. November 2024 jumped 70% in one month from yearly plans sold at Black Friday. Confidence: medium.
- Plan prices rise with list size in 11 steps, and auto-upgrade charges the next step when a list passes its limit. So growing lists pay more without a decision. Confidence: high.
- A rough sum from the case numbers suggests about a third of plan revenue is lost each year before that growth. Confidence: low.
- Yearly plans are the stickiest revenue. Ad Network money is the least sticky: brands buy 6-week campaigns with a $20,000 minimum. Paid subscriptions sit in the creator's own Stripe, which makes leaving beehiiv easy. Confidence: medium.
- Creators earned $19 million from paid subscriptions in 2025, less than beehiiv's own $27 million. Substack's 10% would have brought beehiiv only about $1.9 million. Confidence: high.
- A Free user can earn only through one digital product. The average paying customer pays $150 to $200 a month, far above new payers in the case ($49 to $118). Confidence: medium to high.

## 16. Customer segments ([knowledge/segments](../../knowledge/segments/README.md))

- beehiiv's menus and footer name four groups: Creators & Publishers, Newsletter Businesses (75,000 subscribers and up), Media Companies and Marketing Teams. Only the creators page has a sign-up button. The other three only offer "Talk to sales". So the case's 10,000 signups a week are mostly the first group. Confidence: high. Source: [home page](https://www.beehiiv.com/).
- In beehiiv's own data on its 799 largest business accounts, software companies are 35% and media about 17% ([beehiiv for Enterprise 2026](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026)). Yet 9 of the 14 logos on the home page are media brands. Of the 11 case studies from the last 6 months, 4 are companies (3 in finance technology) and none is a newsroom. Why it matters: marketing is moving toward brands. Confidence: high for the counts.
- Our estimate (low confidence for exact shares): creators under 75,000 subscribers are about 87% of paying accounts and about 60% of plan revenue, split about evenly between those under and over 10,000. Newsletter businesses, large brands and media together are about 7% of accounts and about 35% of plan revenue. Small self-serve brands are about 6% of accounts and 4% of revenue.
- beehiiv also splits customers by the role of content. Its [Enterprise 2026 report](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026) describes "content-led businesses and businesses that use content to educate, nurture, and drive adoption of other offerings". At least 56% of its 799 largest accounts are the second kind, such as software firms and coaches. Across all payers, our estimate is the reverse: content-led customers are about 92% of paying accounts and 85% of plan revenue. Confidence: high for the 799, low for the overall split.
- A two-by-two of individual or company against content as the business or content for engagement (low confidence for all shares): individual creators who sell their content are about 73% of paying accounts and 51% of plan revenue. Individuals who use content to sell services are about 15% and 10%, a split we guessed. Media companies and newsletter businesses are about 4.5% and 24%. Companies doing marketing are about 8% and 15%. Source: [segments](../../knowledge/segments/README.md).
- In the case, migrators are 15% of signups but 56% of new paying users and 70% of new monthly revenue. A new self-serve payer brings about $95 a month, about half the average customer's $170. Confidence: high for the case arithmetic.

## 17. Biggest open questions ([case/open-questions.md](../../case/open-questions.md))

1. How many first-post attempts hit the empty-list error, or quietly go back to draft?
2. What dates does the case data cover? In particular, is it from before or after the new editor (2026-08-03), the mobile editor and the Send test move (2026-10-19)?
3. Which plan are first publishers on, the trial or Free?
4. Does connecting an AI assistant really cause 3 times as much publishing? Or do keen users simply connect one more often? Was it measured against a control group?
5. At which of the 5 tabs do people give up?
6. How many signups drop at the phone code step, and are they inside the 64% who "finished onboarding"?
7. Do account locks happen mostly in the first 14 days?
8. How does the metric count podcast episodes, digital products, community posts and website pages?

## 18. What we have not seen

We have not seen any screen after the phone code step, because it needs a phone number. We have not seen the live onboarding home after the August 2026 rework, writing on a phone, or the emails beehiiv sends new users. We have not seen the first screens competitors show new users, because Eugene chose not to sign up for other tools. We have not covered Product Hunt or G2. We have not read Tyler's YouTube talks, because YouTube blocks the cloud machine.

## 19. beehiiv's own 2026 reports ([knowledge/reports](../../knowledge/reports/README.md))

All three reports use only beehiiv's platform data and describe writers or companies that are already set up. None has any figure on new users or first posts.

- Paid newsletters ([report](https://www.beehiiv.com/blog/the-state-of-paid-newsletters-2026), 2026-06-22, "thousands" of paid publications). Here "paid" means readers paying writers, not writers paying beehiiv.
  - The median writer sets up a paid tier 45 days after starting. That is about a month after the 14-day window in which 85% of first posts happen and the free Pro trial ends. Confidence: high.
  - The median newsletter converts 0.62% of its readers and charges $10 a month or $100 a year. So 1,000 subscribers earn about $62 a month, against $49 for Lite, the cheapest plan that can sell. A writer at the medians breaks even at about 790 subscribers. Confidence: medium.
  - Creators earned $19 million from subscriptions in 2025, and beehiiv forecasts $35 million for 2026. Only 30% of earning users sell subscriptions (Q1 2026). The report also says subscriptions are about 85% of creator revenue, but that cannot include ad payouts. Counting the Ad Network and Boosts, subscriptions were about 60% in 2024 and can be at most about 74% in 2026. Confidence: high for the figures, high that the 85% uses a narrower base.
  - AI newsletters are a common paid niche (301 publications) with weak economics: 0.31% median conversion and 13.33% monthly churn. Confidence: high.
- Enterprise ([report](https://www.beehiiv.com/blog/beehiiv-for-enterprise-2026), 2026-09-23, 799 largest business accounts, 4,755 publications).
  - Even these accounts take a median of 104 days to earn their first dollar through beehiiv. Their median 36 days to 1,000 subscribers includes uploaded lists. Confidence: high.
  - Median open rates are lowest in a publication's first six months (39.96%, against 44.52% at 6 to 24 months), but small lists open well (42.5% under 1,000). Confidence: high.
  - Bought subscribers fell from about 3.5% of sign-ups in late 2024 to about 0.5% in 2026. Confidence: medium.
  - The group earned $23 million through beehiiv's tools in 24 months, at most about a third of what all creators earned. Some totals do not fit together, such as 165,490 paid subscriptions against that revenue. Confidence: low to medium.
- AI in content ([report](https://www.beehiiv.com/blog/the-state-of-ai-in-content-report), 2026-11-10, 38,416 organizations).
  - MCP calls rose from 135,111 in April to 3.7 million in October 2026, more than 10 million in total. Most calls are post settings, subscribers, automations and segments. After Claude, the top apps are Cursor and Codex, both coding tools. Confidence: high for the counts.
  - 24,233 organizations used the MCP, 23,208 the built-in AI features and 14,740 the Agent. That is more MCP users than beehiiv's 15,000 to 20,000 paying customers, so most must be free or trial accounts. Confidence: medium.
  - beehiiv says writing is only a small part of AI use but gives no number for it. Tyler's quote in the report points AI at "acquisition agents" that find new readers. Confidence: high.
  - AI bots made about 448 million requests in 30 days and sent about 58,000 visits, about 0.2% of referrals. Confidence: medium.

## Bottom line

beehiiv gets 10,000 signups a week and 19% publish a first real post. Publishers pay at 15.6%, but part of that 8.4 times gap is simply who signs up: migrators publish and pay the most, and they bring 56% of new paying users. The biggest pool of lost writers is the 1,562 people a week with no experience who start a post and never publish it. The product rules hit exactly them: an empty email list blocks the default first post, and they have a median of 12 subscribers. AI help that writes is paid, and Tyler is publicly against AI writing, so any AI idea has to work inside that tension. beehiiv's own reports show writers turn on paid subscriptions only after a median of 45 days, even its largest accounts earn their first dollar after a median of 104 days, and that 24,233 organizations used the MCP, mostly for setup and subscriber work rather than writing.
