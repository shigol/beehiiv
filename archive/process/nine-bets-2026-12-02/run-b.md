# Nine bets to raise first publishing within 14 days

Written 2 December 2026. The goal from the case is the share of new users who publish a first non-test post within 14 days. Publishers pay at 15.6% (297 of 1,900) and everyone else at 1.85% (150 of 8,100). Source: case/funnel.md.

All file names below are in the repository at /home/user/beehiiv.

## The numbers every bet uses

These come from the case tables and our arithmetic on them.

- Weekly signups are 10,000, and 1,900 publish, which is 19.0%. So 100 extra publishers add 1 point. Source: case/data/README.md.
- Post creators who never published: 1,562 beginners, 408 experienced writers, 360 migrators, 130 businesses and 210 explorers, 2,670 in all. Source: case/value-per-publisher.md, row 16.
- Share of post creators who publish: beginners 32%, experienced 46%, migrators 66%, business 35%, exploring 19%, everyone 41.6%. Source: case/funnel.md, case table 1.
- Monthly value of one extra publisher: migrator $26.90, experienced $8.60, business $5.20, beginner $2.40, exploring $0.70. Source: case/value-per-publisher.md, row 14. That page calls these the most each could be, because they assume publishing causes the paid gap. So every dollar figure below is a ceiling, not a forecast.
- When a bet reaches all segments, I use $6.65 per extra publisher. That is the row 14 values weighted by the mix of the 2,670 stalled post creators ($17,700 divided by 2,670). Source: case/value-per-publisher.md, rows 16 and 17.
- 1,500 people a week send a test and never publish. Source: case/funnel.md.
- 3,620 people a week do not finish onboarding (10,000 minus 6,380). Source: case/data/README.md.
- 57% of signups are on mobile and 84% of first posts are sent from desktop. Source: case/funnel.md.
- Exit survey of 1,200 non-publishers: don't know what to write 31%, too few subscribers 24%, just exploring 19%, editor too complex 14%, website setup 12%. Source: case/funnel.md.
- Median list at first send: migrators 4,800, experienced 250, business 60, beginners 12. Source: case/funnel.md.

Why this matters: one migrator is worth about 11 beginners, but beginners hold four times as many stalled posts. A good portfolio needs bets for both, because one moves money and the other moves the share metric.

**How to read the test line.** In a two-week test split half and half, the smallest effect we can reliably see at 80% power is about 1.6 points on the overall rate, 1.9 points on the beginner rate and 5.1 points on the migrator rate. For segments the brief did not give, I used the same formula. That gives about 4.6 points for experienced writers, 3.5 points for test senders (whose publish rate is 1,650 of 3,150, or 52%) and 2.1 points for mobile signups. A test that runs k times longer shrinks the detectable effect by the square root of k. Each result also needs 14 more days to mature, because the metric is publishing within 14 days.

## Which bets overlap

Some bets reach the same people, so their gains must not be added.

- The test email button reaches the 1,500 test-only users. They are a subset of the stalled post creators that the engaged-first import, the welcome-email bet and the second-reader bet reach.
- The welcome-email bet and the format picker both reach stalled beginners. The first-readers network reaches stalled beginners and stalled experienced writers too.
- The engaged-first import and the side-by-side first send both reach stalled migrators. The first is the cheap version of the second.
- The reply-to-write bet reaches mobile signups, who sit in every other population.
- Four bets have populations that do not overlap and can be added: the engaged-first import (stalled migrators), the welcome-email bet (stalled beginners), the second-reader bet (stalled experienced and business writers) and write-first signup (people who never finish onboarding). Together that is about 315 publishers a week, 3.2 points and about $3,360 a month per weekly cohort, on four guesses.

---

# Small bets

Small means a few weeks of work for one team, no change to pricing, and a feature flag that can switch it off the same day.

## Small bet 1. A "send it to my readers" button inside the test email

**Segment.** Everyone who sends a test. In practice beginners and experienced writers, who are most of the test senders.

**The exact moment.** The test email lands in the writer's inbox. They read it, often on a phone, and like it. The only way to publish is to go back to a desktop, find the draft, open Review and press publish. Many never do.

**Mechanism.** The test email carries one button: "Looks right. Send this to my 12 readers." It opens a short mobile confirm page (audience, subject, send now or tomorrow 8am) behind a one-time link. If the audience is empty, the page offers "Publish on the web now". Nothing is sent without that confirm.

**Why this is non-obvious.** Most teams fix the editor. But the test email is the one moment when the writer sees the post as a reader would, and it is probably the moment of decision. 1,500 people a week reach it and stop. Signups are 57% mobile, publishing is 84% desktop, and the test email is the natural bridge between the two. Source: case/funnel.md.

**Evidence.**
- 1,500 test-only users a week, the largest named stalled group. Source: case/funnel.md. Confidence: high.
- They pay at 3.0% (45 of 1,500), against 1.6% for people who never sent anything. Source: case/funnel.md. This suggests intent, but it is an association. Confidence: medium.
- On 19 October 2026 beehiiv moved "Send test email" next to Schedule. Source: knowledge/releases/notes/2026-10-23_product-roundup-week-of-october-19-2026.md. So the team already treats the test as part of the publish moment. Confidence: high.
- The 1,500 are not proven to be ready to send. The case gives totals, not an ordered funnel. Source: case/data/README.md. Confidence: high.

**Sizing.**

| Step | Value |
|---|---|
| Start population | 1,500 test-only users a week (case/funnel.md) |
| Guess: share unblocked | **10%**, so 150 people |
| Publish rate once unblocked | 41.6%, all post creators (case table 1) |
| Extra publishers a week | about 62 |
| Points added to 19.0% | about 0.6 |
| Monthly revenue per weekly cohort | 62 times $6.65, about $415 |

Each 10 points of the guess is worth about 62 publishers and $415 a month.

**Can a test read it?** Not on the whole population in two weeks: 0.6 points is under 1.6. Restricted to test senders, the effect is about 2.0 points against a 3.5 point threshold, so the test needs about six weeks. The button click rate gives an early read within days.

**Why small.** It is one button in an email template and one mobile confirm page that reuses the Review checks. No pricing change. A flag turns it off.

**Challenges.**
- CEO (Tyler): "Is this a moat?" No. It is a speed fix, which he values: "a scrappier onboarding that converts better beats a beautiful one" (knowledge/founder/README.md). It keeps the writer as author. Confidence: medium.
- Engineer: one-time links in email are a security surface. Email scanners pre-click links. The confirm page must require a second tap and a signed-in session or a short code. The trial also allows only one post per day, so a same-day test and publish might collide (knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md). Check whether a test counts.
- Designer: a big button invites accidental sends. The confirm page must show the audience count in plain words and offer "Not yet".
- Data: test-only users may simply be people who changed their mind. Clicks without publishes would show that.

**What would prove it wrong.** Fewer than 2% of test emails get a button click, or clicks happen but the publish rate among test senders does not rise after six weeks.

## Small bet 2. Import your most engaged 2,500 readers first

**Segment.** Migrators with a list over 2,500.

**The exact moment.** The import screen during the trial. The trial runs on the Free plan, capped at 2,500 readers, and an import over the cap is held whole until the user pays. A migrator with the median 4,800 readers ends up with no audience at all. Source: knowledge/product/README.md, finding 15.

**Mechanism.** When an import is over the cap, offer a third choice beside "pay" and "cut the list": "Start with your 2,500 most engaged readers now. The rest wait until you upgrade." beehiiv sorts by the engagement column the old tool exports, or by most recent signup when there is none. The rest of the list is held in plain view, with the upgrade button beside it.

**Why this is non-obvious.** The cap looks like a pricing wall. But beehiiv's own advice is to leave inactive readers out of the first two to four weeks of sends (case/migrator-journey.md, step 13). So the engaged slice is the right first audience for deliverability anyway. The bet turns the price wall into the warming best practice, without giving anything away. The held remainder becomes a clear reason to pay, rather than a reason to leave.

**This is not a free send to the full list.** It changes no price and no cap. It changes only which readers arrive first.

**Evidence.**
- Median list at first send is 4,800 for migrators. Source: case/funnel.md. Confidence: high for senders, unknown for those who stopped.
- 360 migrators a week start a post and never publish. Source: case/value-per-publisher.md, row 16. Confidence: high.
- A held import leaves an empty audience, and an email-only scheduled post with an empty audience quietly returns to draft. Source: case/migrator-journey.md, table of what a migrator moves. Confidence: high for the rules.
- About 5 visible spam reports on a 4,800 list cross beehiiv's 0.30% problem line. Source: BRIEF.md, migrator journey paragraph. A more engaged first audience lowers that risk. Confidence: medium.
- We found no documented option to import part of a list by engagement. Confidence: medium, from help articles only.

**Sizing.**

| Step | Value |
|---|---|
| Start population | 360 migrator post creators who did not publish (case/value-per-publisher.md, row 16) |
| Guess: share unblocked | **30%**, so 108 people |
| Publish rate once unblocked | 66%, migrator post creators (case table 1) |
| Extra publishers a week | about 71 |
| Points added to 19.0% | about 0.7 |
| Monthly revenue per weekly cohort | 71 times $26.90, about $1,920 |

Each 10 points of the guess is worth about 24 publishers and $640 a month.

**Can a test read it?** The migrator rate rises by about 4.7 points (71 of 1,500), just under the 5.1 point threshold. Run it for four weeks, which brings the threshold to about 3.6 points. Better still, randomize only migrators whose import is over 2,500, which cuts noise.

**Why small.** It is one option on an existing import screen and a sort on an existing column. It is fully reversible. It changes no plan limit.

**Challenges.**
- CEO: it strengthens audience ownership, which he calls a defence (knowledge/founder/README.md). His likely worry is revenue: does a migrator who can send for free ever pay? The held remainder is the answer, and day 30 paid share is the guardrail.
- Engineer: sorting by engagement needs the right column from each source platform. Substack, Mailchimp and Kit export different fields (case/migrator-journey.md). Fallback to recency is simple.
- Designer: the copy must not read like a punishment. "Start with your best readers" is the frame.
- Data: the case's own numbers strain the cap story. At least 345 migrator publishers sent to 4,800 or more, but only 250 migrators paid, so at least 95 sent above the cap without paying (BRIEF.md). Some may have paid before sending. Ask beehiiv how many migrator imports are held today.

**What would prove it wrong.** Fewer than 1 in 5 held imports exist, or migrators offered the slice still do not send, or day 30 paid share among migrators drops by more than the publishing gain is worth.

## Small bet 3. Your first post becomes your welcome email

**Segment.** Beginners, whose median list at first send is 12.

**The exact moment.** Review, when the writer has no active subscribers. The documented rule is that an email audience with no active subscribers blocks publishing or scheduling. Source: knowledge/product/README.md, finding 1. Even with a handful of readers, the thought is "why send this to nobody?". 24% of surveyed non-publishers said they had too few subscribers to bother. Source: case/funnel.md.

**Mechanism.** At Review, with zero or very few readers, show one choice: "Publish it now. It goes on your website today, and every new subscriber gets it as their welcome email." The standalone welcome email already exists on Free (knowledge/product/README.md, finding 8). The bet only makes issue one fill it.

**Why this is non-obvious.** The usual fix for "too few subscribers" is growth tools. This fix changes the meaning of the first post instead. Written for 12 people, it is wasted. Written as the welcome for every future reader, it is the most read thing the writer will ever publish. That removes the "why bother" without promising readers beehiiv cannot deliver.

**Evidence.**
- 1,562 beginners a week start a post and never publish. Source: case/value-per-publisher.md, row 16. Confidence: high.
- The empty-audience block is documented but not observed live, and its frequency is unknown. Source: knowledge/product/README.md. Confidence: high for the rule, unknown for frequency.
- The critic's file warns that a web post nobody reads moves the metric without value (case/counter-arguments.md, section 6). This bet answers that, because the post is emailed to each new reader as they join.

**Sizing.**

| Step | Value |
|---|---|
| Start population | 1,562 beginner post creators who did not publish (case/value-per-publisher.md, row 16) |
| Guess: share unblocked | **15%**, so 234 people |
| Publish rate once unblocked | 32%, beginner post creators (case table 1) |
| Extra publishers a week | about 75 |
| Points added to 19.0% | about 0.75 |
| Monthly revenue per weekly cohort | 75 times $2.40, about $180 |

Each 10 points of the guess is worth about 50 publishers and $120 a month.

**Can a test read it?** The beginner rate rises by about 1.4 points, under the 1.9 point threshold. Four weeks brings the threshold to about 1.3 points, so a four-week test can read it.

**Why small.** It reuses the existing welcome email and the existing web-only publish. It is a change of copy and one toggle on Review.

**Challenges.**
- CEO: it fits audience ownership and keeps the writer as author. His likely question is money: $180 a month is small. The honest answer is that this bet is for the share metric and the habit, not for revenue.
- Engineer: a welcome email that is also a dated post needs a rule for what new readers see once issue two exists. Default to the newest issue, or to issue one, and test it.
- Designer: "welcome email" must not sound like a setup chore. Show a preview of the post as a new reader would see it.
- Data: it counts as a published post only if the case's event definition counts web publication. That is an open question (case/data/README.md, question 4). Add a quality check: did the first post reach at least one reader who is not the owner within 30 days?

**What would prove it wrong.** Beginners offered the choice publish no more often, or their second-post rate within 30 days is lower than for beginners who published normally.

---

# Medium bets

Medium means one team for one to two months, a new surface or role, and some risk to trust, pricing or deliverability that needs a guardrail.

## Medium bet 1. Pick a repeating format, answer its questions

**Segment.** Beginners. The 31% who "don't know what to write" (case/funnel.md).

**The exact moment.** The blank editor, right after onboarding. 1,078 beginners a week finish onboarding but never start a post (3,380 minus 2,302), and 1,562 start one and stop. Source: case/data/README.md.

**Mechanism.** At the end of onboarding, the writer picks a repeating format, not a template. Examples: "Three things I learned at work this week", "One local place, reviewed", "The best five links in my niche". Each format arrives as a draft with three to five questions in the body, written by beehiiv, that the writer answers in their own words. The questions must be replaced before Review will send. Issue two of the same format is created as a draft for seven days later.

**Why this is non-obvious.** Templates already exist and open in one click (case/counter-arguments.md, section 2). A template gives a layout, not a topic. The new newsletters that kept going in our sample all used a named weekly format. Source: case/counter-arguments.md, section 2, from knowledge/market/sentiment/first-posts.md. Confidence: low. Questions keep the writer as author, which matters to Tyler, who criticizes AI replacing a writer's voice (knowledge/founder/README.md, finding 1).

**Evidence.**
- Template users publish 1.6 times as often. The denominator is unknown, so this is an association. Source: case/funnel.md. Confidence: low as a causal claim.
- The median beginner takes 9 days to a first post. After day 14, the chance of ever publishing is under 5%. Source: case/funnel.md. A format with a fixed day gives a deadline inside that window.

**Sizing.**

| Step | Value |
|---|---|
| Start population | 2,640 onboarded beginners who did not publish (3,380 onboarded minus 740 publishers, case/data/README.md) |
| Guess: share unblocked | **10%**, so 264 people |
| Publish rate once unblocked | 32%, beginner post creators (case table 1) |
| Extra publishers a week | about 84 |
| Points added to 19.0% | about 0.8 |
| Monthly revenue per weekly cohort | 84 times $2.40, about $200 |

Each 10 points of the guess is worth about 84 publishers and $200 a month.

**Can a test read it?** The beginner rate rises by about 1.6 points, under 1.9. A three-week test brings the threshold to about 1.55 points. Read the second post within 30 days as the main secondary, since habit is the point.

**Why medium.** It needs 20 to 30 formats drawn from real beehiiv newsletters, with permission. It needs a new editor block for questions that block sending until answered, an onboarding step and the auto-created second draft. About six weeks for one team.

**Challenges.**
- CEO: no AI writing, so it fits his view on authorship. He may ask whether this is a moat. It is not, but a library of proven formats from beehiiv's own winners is hard for a rival to copy quickly.
- Engineer: a block that prevents sending is a new error state in Review. It must be clear which question is unanswered.
- Designer: too many formats recreate the blank page. Show five, chosen by the topic the writer gave in onboarding.
- Data: the 31% is from a survey with unknown sampling (case/data/README.md). Compare against a template-only arm to isolate the questions from the layout.

**What would prove it wrong.** The format arm publishes no more than a plain template arm, or its second-post rate is lower.

## Medium bet 2. A second reader before the first send

**Segment.** Experienced writers and businesses.

**The exact moment.** The writer wants someone else to look before sending. A business writer often needs a boss to approve. During the trial, test emails can go only to the owner's own address, and the trial has one seat. Source: knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md. So there is no way to get a second opinion inside beehiiv.

**Mechanism.** A "Get a second look" button in the editor creates a private preview link for up to three named people. They can read the post as a subscriber would and leave comments, without an account. When one of them approves, the writer gets a notice with a "Publish now" button.

**Why this is non-obvious.** Nobody lists "approval" as an activation blocker for creators. But experienced writers stall at half their post creators (408 of 758), and businesses at 65% (130 of 200), the two highest stall rates outside explorers. Source: case/data/README.md. Both groups are used to editors and sign-off. The trial removes exactly that.

**Evidence.**
- External test sends are blocked during the trial. Source: knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md. Confidence: high.
- The test modal on paid plans allows up to 10 addresses, so beehiiv already accepts external tests as safe on paid accounts. Source: knowledge/releases/notes/2026-10-23_product-roundup-week-of-october-19-2026.md. Confidence: high.
- How many stalled writers wanted a reviewer is unknown. Confidence: low.

**Sizing.**

| Step | Value |
|---|---|
| Start population | 538 experienced and business post creators who did not publish (408 plus 130, case/value-per-publisher.md, row 16) |
| Guess: share unblocked | **20%**, so 82 experienced writers and 26 businesses |
| Publish rate once unblocked | 46% experienced, 35% business (case table 1) |
| Extra publishers a week | about 47 (38 experienced, 9 business) |
| Points added to 19.0% | about 0.5 |
| Monthly revenue per weekly cohort | 38 times $8.60 plus 9 times $5.20, about $370 |

Each 10 points of the guess is worth about 23 publishers and $185 a month.

**Can a test read it?** The experienced rate rises by about 2.7 points against a 4.6 point threshold. It needs about six weeks. Ship it and read link usage before and after as the early signal.

**Why medium.** A preview link with comments for people without accounts is a new surface. It needs anti-abuse rules, since external sends are blocked on the trial for a reason. It touches plan entitlements. Six to eight weeks.

**Challenges.**
- CEO: he cares about speed and about spam. A link, not an email, avoids using beehiiv's sending reputation. He may also see it as a step toward teams, which sells Pro.
- Engineer: links leak. Expire them after seven days and limit them to three viewers.
- Designer: comments on a newsletter preview are a new pattern. Keep it to a single thread per post at first.
- Data: approval may delay rather than unblock. Watch days to first post as a guardrail.

**What would prove it wrong.** Fewer than 10% of stalled experienced writers create a link, or link users publish at the same rate as non-users after six weeks.

## Medium bet 3. Reply to write: start issue one from your phone's email

**Segment.** Mobile signups, across all segments.

**The exact moment.** A person signs up on a phone, which is 57% of signups. 84% of first posts are sent from desktop. Source: case/funnel.md. Between those two facts sits a gap of days, where the idea fades.

**Mechanism.** The welcome email to a phone signup asks one question: "What is issue one about? Reply with rough notes, bullets or links." beehiiv turns the reply into a draft. It formats headings and links but keeps every word the writer wrote. The draft is waiting in the mobile editor and on desktop, with a "pick up where you left off" email the next morning.

**Why this is non-obvious.** The mobile editor shipped on 19 October 2026 (knowledge/releases/TIMELINE.md). But writing a newsletter in an app you installed an hour ago is still hard. Email on the phone is the one writing tool every future newsletter writer already uses daily. The bet uses the inbox as the first editor.

**Evidence.**
- Mobile 57% of signups and desktop 84% of first posts. These shares do not measure handoff, and zero switchers fits the totals. Source: case/data/README.md. Confidence: high for the limit.
- The role names "the mobile-first experience and mobile-to-desktop handoff" as a problem. Source: case/counter-arguments.md, section 7, from case/role.md. Confidence: high.
- No Reddit thread is about writing on a phone, but people who give up on a phone don't post. Source: case/counter-arguments.md. Confidence: low.

**Sizing.**

| Step | Value |
|---|---|
| Start population | 5,700 mobile signups a week (57% of 10,000, case/funnel.md) |
| Guess: share unblocked | **3%**, so 171 people |
| Publish rate once unblocked | 41.6%, all post creators (case table 1) |
| Extra publishers a week | about 71 |
| Points added to 19.0% | about 0.7 |
| Monthly revenue per weekly cohort | 71 times $6.65, about $475 |

Each 10 points of the guess is worth about 237 publishers and $1,580 a month. This bet is the most sensitive to its guess, because the population is the largest.

**Can a test read it?** The mobile signup rate rises by about 1.25 points against a 2.1 point threshold. About six weeks. The reply rate is visible within days.

**Why medium.** It needs inbound email parsing, sender checks so nobody can inject a draft into another account, formatting rules and image handling. Six to eight weeks.

**Challenges.**
- CEO: the words stay the writer's, so it respects authorship. He ships fast, and a first version can be a plain-text draft in a week.
- Engineer: reply spoofing is a real risk. Only accept replies that pass sender checks and match a one-time address per user.
- Designer: replies with signatures and quoted text are messy. Strip them, and show the writer what was kept.
- Data: mobile signups may differ in intent from desktop signups. Read by segment, since the segment mix of mobile users is unknown.

**What would prove it wrong.** Fewer than 5% of phone signups reply, or reply drafts are published no more often than empty drafts.

---

# Big swings

A big swing changes how the product or the network works. It takes a quarter or more, touches trust, pricing or the network, and is hard to undo once users rely on it.

## Big swing 1. First readers from the network for every first issue

**Segment.** Beginners and experienced writers.

**The exact moment.** The writer thinks "nobody will read this". 24% of non-publishers say so (case/funnel.md). The median beginner first send goes to 12 people.

**Mechanism.** beehiiv already shows up to four recommendations to every new subscriber of a publication that turns them on (knowledge/releases/notes/2026-07-09_recommendations-reimagined.md). The bet adds a "New voices" slot, opt-in for host publications, that features first and second issues from new writers in the same topic. It is quality-gated by a light review. Before publishing, the writer sees: "Publish issue one and it can be shown to new readers in your topic this week." Readers who subscribe belong to the writer.

**Why this is non-obvious.** It routes value from the strongest segment to the weakest. Migrators keep attracting new subscribers, each of whom sees recommendations. A publication can be recommended only after it has sent a post in the last 60 days (case/segment-strategic-value.md). So publishing becomes the entry ticket to free growth, and the bet makes that ticket visible and real before the first send.

**Evidence.**
- The Recommendation Network has driven more than 20 million subscriptions, by Tyler's account. Source: case/segment-strategic-value.md. Confidence: high that he said it, not audited.
- Signups who were readers first pay at 6.4% against 3.7%. Source: knowledge/cmo/README.md. Confidence: medium, an association.
- Experienced writers start at 250 readers under a 2,500 cap, the longest expansion runway. Source: case/segment-strategic-value.md. Confidence: low, a hypothesis.

**Sizing.**

| Step | Value |
|---|---|
| Start population | 1,970 beginner and experienced post creators who did not publish (1,562 plus 408, case/value-per-publisher.md, row 16) |
| Guess: share unblocked | **20%**, so 312 beginners and 82 experienced writers |
| Publish rate once unblocked | 32% beginners, 46% experienced (case table 1) |
| Extra publishers a week | about 138 (100 beginners, 38 experienced) |
| Points added to 19.0% | about 1.4 |
| Monthly revenue per weekly cohort | 100 times $2.40 plus 38 times $8.60, about $565 |

Each 10 points of the guess is worth about 69 publishers and $280 a month. The sizing leaves out the main prize, which is list growth after the first post and the move toward paid plans as lists grow.

**Can a test read it?** The beginner rate rises by about 1.9 points, right at the threshold. But a plain A/B test is unsafe here, because treated writers compete for the same recommendation slots as control writers. Use a switchback test by topic or by week, read over six to eight weeks.

**Why a big swing.** It changes the Recommendation Network, which host publications care about. It needs a quality review, topic matching, host opt-in and a reader experience. It is hard to undo once hosts and new writers depend on it. A quarter of work.

**Challenges.**
- CEO: he calls beehiiv Shopify and Substack Amazon, meaning Substack has a feed (knowledge/founder/README.md). A "New voices" slot could look like a feed. The answer: readers subscribe to the writer, who owns them. This is his Morning Brew cross-promotion playbook, not a feed.
- Engineer: topic matching on a first issue is thin data. Start with the topic chosen at onboarding.
- Designer: hosts must trust what appears under their brand. Let hosts preview and veto.
- Data: interference between writers breaks a normal test. Measure host subscriber satisfaction and unsubscribes as guardrails.

**What would prove it wrong.** Hosts do not opt in, or New voices readers unsubscribe at a much higher rate than other recommended readers, or the promise does not raise publishing in the switchback test.

## Big swing 2. Write first, sign up at publish

**Segment.** Everyone, with the largest effect on beginners and explorers.

**The exact moment.** Signup and onboarding. 3,620 people a week never finish onboarding, 36% of signups. Source: case/data/README.md. A recorded signup on 24 November stopped at a phone code with no visible skip (knowledge/product/README.md, finding 13).

**Mechanism.** A new visitor lands straight in the editor with a draft started from their topic. They write first. Phone verification, the email check and the onboarding questions move to the moment they press Publish. That is when beehiiv actually needs them, because that is when email goes out.

**Why this is non-obvious.** Teams usually shorten onboarding. This reverses it. The checks protect sending, so they belong at the send, not at the door. Someone who has already written issue one has a strong reason to finish verification.

**Evidence.**
- 3,620 do not finish onboarding: 1,920 beginners, 420 experienced, 300 migrators, 200 businesses, 780 explorers. Source: case/data/README.md. Confidence: high.
- Cutting onboarding steps can raise completion without raising money. Everlove cut 28 steps to 19 and saw completion rise 8.6 points while net conversion stayed flat. Source: case/counter-arguments.md, section 5. Confidence: high for that case.
- Tyler approved every early signup by hand because "we'd be overrun with spam". Source: case/counter-arguments.md, section 5. Confidence: high.

**Sizing.**

| Step | Value |
|---|---|
| Start population | 3,620 people who do not finish onboarding (case/data/README.md) |
| Guess: share unblocked | **10%**, so 362 people |
| Publish rate once unblocked | Each segment's post creator rate (case table 1) |
| Extra publishers a week | about 122 (61 beginners, 19 experienced, 20 migrators, 7 business, 15 explorers) |
| Points added to 19.0% | about 1.2 |
| Monthly revenue per weekly cohort | about $890, of which $530 comes from the 20 migrators |

Each 10 points of the guess is worth about 122 publishers and $890 a month.

**Can a test read it?** The overall rate rises by about 1.2 points, under 1.6. About four weeks. Assignment must happen on the device before an account exists.

**Why a big swing.** It changes identity, anti-abuse and account creation. Drafts must live before an account exists and merge into it later. Trust and safety must hold at the send. Deliverability is beehiiv's defence, with a new sending engine shipped on 11 November 2026 (knowledge/releases/TIMELINE.md). A quarter of work, and hard to undo once marketing pages point to it.

**Challenges.**
- CEO: speed and first impressions are his words (knowledge/founder/README.md). But spam is his oldest fear. The answer is that no email can go out before verification, so the risk to sending does not change.
- Engineer: anonymous drafts invite bots and abuse of storage and AI credits. Cap drafts per device and require verification for images.
- Designer: the segment question moves to the end, and some people will skip it. The metric needs a rule for unknown segments (case/metric.md).
- Data: moving onboarding questions changes how people answer them, which moves people between segments (case/metric.md, risk 3). Read the overall rate first.

**What would prove it wrong.** Many more people write, but the share who complete verification at publish is so low that publishers do not rise. Or spam reports on first sends rise.

## Big swing 3. A side-by-side first send for migrators

**Segment.** Migrators.

**The exact moment.** The switch-over. The migrator must send their last issue on the old tool, which our journey work calls "the point of no return", then send their first beehiiv issue with no way to tell whether it did better or worse. Past statistics do not transfer. Source: case/migrator-journey.md, steps 6 and 13.

**Mechanism.** The migrator's first beehiiv issue goes to a random half of their list. The other half gets the same issue from the old tool. beehiiv shows a side-by-side report a few days later: delivered, clicks, unsubscribes and spam reports. Then "move the other half" is one step. For the median list of 4,800, half is 2,400, which fits under the 2,500 trial cap. Source: case/funnel.md, knowledge/product/README.md.

**Why this is non-obvious.** It turns the scariest step, the first send, into an experiment the migrator controls. It removes the point of no return. It also gives back the baseline the move destroys. And it works inside the trial cap with no price change.

**Evidence.**
- 810 migrators a week do not publish: 300 never finish onboarding, 150 never start a post and 360 start one and stop. Source: case/migrator-journey.md and case/value-per-publisher.md, row 3. Confidence: high.
- Movers fear loss. beehiiv's migrate page asks four loss questions. Source: case/migrator-journey.md. Confidence: high for the page.
- Kit and Ghost move creators for free with a person. Source: BRIEF.md. Confidence: medium.
- Open rates are unreliable because of automated opens (BRIEF.md), so the report must lead with clicks and unsubscribes.

**Sizing.**

| Step | Value |
|---|---|
| Start population | 810 migrators who did not publish (case/value-per-publisher.md, row 3) |
| Guess: share unblocked | **15%**, so 122 people |
| Publish rate once unblocked | 66%, migrator post creators (case table 1) |
| Extra publishers a week | about 80 |
| Points added to 19.0% | about 0.8 |
| Monthly revenue per weekly cohort | 80 times $26.90, about $2,160 |

Each 10 points of the guess is worth about 53 publishers and $1,440 a month.

**Can a test read it?** The migrator rate rises by about 5.3 points, just over the 5.1 point threshold. Four weeks is safer.

**Why a big swing.** The full version needs connectors to split and suppress readers on Substack, Mailchimp and Kit, a comparable report across two senders, and syncing of new signups that still arrive through old forms. Substack has no public API, so part of it may need a guided manual step. A quarter or more. Once marketing promises "try it on half your list", it is hard to take back.

**Challenges.**
- CEO: it plays to two of his defences, shipping fast and no lock-in, and it takes share from rivals directly. His challenge is speed: a manual version, with a guided CSV split and a report, can ship in weeks.
- Engineer: two sends of the same issue risk a reader on both lists getting it twice. Deduplicate on the email address.
- Designer: if beehiiv loses the comparison, the report must say so honestly, or trust is gone. That is also the bet's risk.
- Data: small lists make the comparison noisy. Show ranges, not winners, below about 1,000 readers a half.

**What would prove it wrong.** Migrators offered the split do not send sooner, or the half on the old tool makes them stay there longer, which would show as slower full moves and a lower 90-day paid share.

---

# What I would do first

| Rank | Bet | Size | Extra publishers a week | Points | Monthly revenue per weekly cohort |
|---|---|---|---:|---:|---:|
| 1 | Engaged readers first import | Small | 71 | 0.7 | $1,920 |
| 2 | Button in the test email | Small | 62 | 0.6 | $415 |
| 3 | Side-by-side first send | Big | 80 | 0.8 | $2,160 |
| 4 | First post as welcome email | Small | 75 | 0.75 | $180 |
| 5 | Repeating format with questions | Medium | 84 | 0.8 | $200 |
| 6 | Write first, sign up at publish | Big | 122 | 1.2 | $890 |
| 7 | Reply to write from phone email | Medium | 71 | 0.7 | $475 |
| 8 | New voices network slot | Big | 138 | 1.4 | $565 |
| 9 | Second reader before the send | Medium | 47 | 0.5 | $370 |

Every row rests on one guess, and the revenue is a ceiling. Sources for each row are in its section above.

**Portfolio logic.** I start with the two cheapest bets that touch the most money and the most people. The engaged-first import aims at migrators, who hold the most value per publisher at $26.90. The test email button aims at the largest named stalled group, 1,500 people. Both ship in weeks and switch off in a day. The engaged-first import is also the cheap test for the side-by-side send. If migrators start sending once the cap stops being a wall, the big swing is worth building. If not, we saved a quarter. The welcome-email bet and the format picker are for the share metric, because beginners move it most and are worth least each. Write-first signup and the network slot have the largest point gains, but both touch trust and the network, so I would start them with research: how many drop at the phone code, and whether hosts will opt in. The second-reader bet goes last because its population is the smallest. It would move up if beehiiv's data showed many experienced and business writers stalling with a draft that someone else needs to approve.

## Bottom line

The nine bets range from about 47 to 138 extra publishers a week, which is 0.5 to 1.4 points on the 19.0% publish rate. Revenue ranges from about $180 to $2,160 a month per weekly cohort, and those figures are ceilings. The two migrator bets are worth the most money because one migrator publishing is worth $26.90 a month against $2.40 for a beginner. Four bets have populations that do not overlap and add to about 315 publishers, 3.2 points and $3,360 a month per weekly cohort. Only the side-by-side first send clears its two-week detection threshold, and most bets need four to six weeks to read.
