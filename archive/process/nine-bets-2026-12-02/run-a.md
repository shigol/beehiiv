# Nine bets to raise first real posts within 14 days

Written 2 December 2026 for the beehiiv Growth PM case. The goal is more new users who publish a first non-test post within 14 days. Publishers pay at 15.6% and non-publishers at 1.85% ([case/funnel.md](../../../case/funnel.md)). Inside each segment the gap is smaller, about 4.7 times on our model ([case/value-per-publisher.md](../../../case/value-per-publisher.md)). So every bet below is valued with the segment gap, not the 8.4 times.

## How every bet is sized

All nine use the same five steps, so they can be compared.

1. **Start population.** A weekly count from the case, named with its source.
2. **One guess.** The share of that population the bet unblocks. It is the only invented number in each bet and is labelled "guess".
3. **Publish rate.** Unblocked people publish at their segment's rate among post creators: beginners 32%, experienced 46%, migrators 66%, business 35%, exploring 19%, everyone 41.6% ([case/funnel.md](../../../case/funnel.md), table 1).
4. **Value.** Extra publishers times the value of one extra publisher, a month: migrator $26.90, experienced $8.60, business $5.20, beginner $2.40, exploring $0.70 ([case/value-per-publisher.md](../../../case/value-per-publisher.md), row 14). Where a population mixes segments, I weight by the mix of people who started a post and never published (row 16). That gives about $9.37 for each extra publisher. One hundred extra publishers a week is one point on the overall 19.0% publish rate.
5. **Can a test read it?** A two-week 50/50 test at 80% power detects about 1.6 points on the whole population, about 1.9 points on the beginner rate and about 5.1 points on the migrator rate. By the same formula it detects about 4.6 points on the experienced rate and about 6.1 points on the business rate. Halving the effect means four times the weeks.

A caution on all of it. Row 14 values assume publishing causes the segment's paid gap, with the same 4.68 multiplier in every segment. The case data is "directionally representative" and correlational. So read every dollar figure as an upper bound. Confidence in the method: medium. Confidence in each guess: low.

## The nine bets at a glance

| Bet | Size | Segment | Extra publishers a week | Points on 19.0% | Revenue a month per weekly cohort | Readable in a two-week test? |
|---|---|---|---:|---:|---:|---|
| 1. The test email becomes the launch button | Small | Everyone who sends a test | 62 | 0.62 | $585 | No. About 6 weeks if analysed only on test senders |
| 2. Import your most engaged 2,500 now | Small | Migrators | 59 | 0.59 | $1,598 | Nearly. About 3 weeks on migrators |
| 3. A second pair of eyes on the trial | Small | Experienced and business | 35 | 0.35 | $278 | No. About 10 weeks on experienced |
| 4. Talk your first issue into your phone | Medium | Beginners | 45 | 0.45 | $109 | No. About 10 weeks on beginners |
| 5. Your first readers, from the Review screen | Medium | Beginners and business | 39 | 0.39 | $103 | No. About 15 weeks |
| 6. Connect your domain on day one | Medium | Migrators | 36 | 0.36 | $959 | No. About 9 weeks on migrators |
| 7. The trial starts when you publish | Big swing | Everyone except migrators | 77 | 0.77 | $308 | Yes overall in about 8 weeks. Better read as a staged rollout |
| 8. New Voices in the Recommendation Network | Big swing | Beginners, experienced, business | 50 | 0.50 | $203 | No. Needs a network-level design |
| 9. A Mover trial sized to the list | Big swing | Migrators | 107 | 1.07 | $2,876 | Yes. About one week on migrators |

The weeks column is my arithmetic from the effect and the detectable effect above.

---

## Small bets

Small means: days to two sprints of work, behind a feature flag, no pricing or policy change, and it can be switched off the same day.

### 1. The test email becomes the launch button

**Segment.** Everyone who sends a test and stops. The case has 1,500 test-only users a week, and they pay at 3.0% ([case/funnel.md](../../../case/funnel.md)).

**The exact moment.** The writer opens their own test email, often on a phone, and taps a link to check it.

**What happens today.** Links in test emails return a 404 page until the post is published ([help article on test emails](../../../knowledge/product/articles/4413249011607-previewing-and-sending-test-emails-of-your-post.md), updated 1 October 2026). A first-time writer who checks their links sees what looks like a broken newsletter, at the exact moment they decide whether to send. The test email also ends there. It has no way back to the post. Confidence: high for the 404 rule, not observed live.

**Mechanism.** Two changes to the test email template. First, links in a test email open a holding page that says "This post is not live yet. Your link will work once you publish", instead of a 404. Second, the bottom of the test email gets one button, "Looks right? Publish it", which opens the post's Review screen, signed in, on whatever device the writer is using. The 19 October 2026 release already moved "Send test email" next to Schedule ([release note](../../../knowledge/releases/notes/2026-10-23_product-roundup-week-of-october-19-2026.md)), so the test is now part of the send step.

Why it is not obvious: teams optimise the editor, but for a test-only user the most-read surface beehiiv owns is their own test email. It is currently a dead end with broken links.

**Evidence.** 1,500 test-only users a week ([case/funnel.md](../../../case/funnel.md)). 57% of signups are on mobile and 84% of first posts are sent from desktop ([case/funnel.md](../../../case/funnel.md)). On Free, a writer has only 4 test emails, all to themselves ([help article on test emails](../../../knowledge/product/articles/4413249011607-previewing-and-sending-test-emails-of-your-post.md)), so each test is a scarce moment. The case does not say why test-only users stop ([case/data/README.md](../../../case/data/README.md)).

**Sizing.**

| Step | Value |
|---|---|
| Start population | 1,500 test-only users a week ([case/funnel.md](../../../case/funnel.md)) |
| Guess | 10% are unblocked |
| Publish rate | 41.6%, all post creators |
| Extra publishers a week | 62 |
| Points on 19.0% | 0.62 |
| Revenue a month per weekly cohort | $585, at the blended $9.37 |
| Each 10 points of the guess | 62 publishers and $585 a month |
| Test | Not readable on all signups in two weeks: 0.62 points against 1.6, about 12 weeks. Analyse it only on people who send a test (3,150 a week, publish rate about 52%). Then the effect is about 2.0 points against a detectable 3.5, about 6 weeks |

**Why small.** It is an email template and a holding page. No editor or sending logic changes. The 404 fix is worth shipping even if the button fails, so the test is really about the button.

**Challenges.**
- CEO (Tyler): "This is polish, not a moat." Answer: he ships at 90% to fix the "first impression" for "the next hundred thousand people who sign up" ([knowledge/founder/README.md](../../../knowledge/founder/README.md)). A 404 in the first email is the first impression.
- Engineer: "Magic links may not work in test emails, and test emails lack an unsubscribe header" ([help article](../../../knowledge/product/articles/4413249011607-previewing-and-sending-test-emails-of-your-post.md)). Answer: the button opens the app and asks for login if the link fails. It never publishes from the email itself.
- Designer: "A publish button in an email feels risky." Answer: it opens Review, where the writer still confirms.
- Data: "Test-only users may have stopped for content reasons." True. Then the guess is low, and the 404 fix still pays for itself.

**What would prove it wrong.** Few people click links in their test email, or clickers of the new button publish no more often than a holdout.

### 2. Import your most engaged 2,500 now

**Segment.** Migrators with lists above 2,500.

**The exact moment.** The import screen on the trial, when a list over 2,500 is held whole until the user pays.

**What happens today.** The trial runs on the Free plan, capped at 2,500 subscribers. An over-limit import is held whole, so the writer has no readers at all to send to ([knowledge/product/README.md](../../../knowledge/product/README.md), finding 15). The median migrator sends their first post to 4,800 readers ([case/funnel.md](../../../case/funnel.md)). Confidence: high for the rule, not observed at the over-limit screen.

**Mechanism.** When an import goes over the cap on the trial, offer a choice instead of a wall: "Import your 2,500 most engaged readers now. The rest join when you upgrade." Engagement comes from a mapped field, such as Mailchimp's member rating, or from recency. beehiiv's own migration guides already advise leaving unengaged readers out of the first 2 to 4 weeks of sends ([case/migrator-journey.md](../../../case/migrator-journey.md), step 13). So this turns beehiiv's own advice into the default for the cap.

Why it is not obvious: the usual answers are "raise the cap" or "give a free send". This keeps the cap and the reason to pay. It only stops the cap from leaving the audience at zero.

**Evidence.** 360 migrators a week start a post and never publish ([case/value-per-publisher.md](../../../case/value-per-publisher.md), row 16). Migrators are worth $26.90 an extra publisher, about 11 times a beginner (row 14). An empty email audience blocks publishing ([knowledge/product/README.md](../../../knowledge/product/README.md), finding 1).

**Sizing.**

| Step | Value |
|---|---|
| Start population | 360 migrators who started a post and never published ([case/value-per-publisher.md](../../../case/value-per-publisher.md), row 16) |
| Guess | 25% are unblocked |
| Publish rate | 66% |
| Extra publishers a week | 59 |
| Points on 19.0% | 0.59 |
| Revenue a month per weekly cohort | $1,598 |
| Each 10 points of the guess | 24 publishers and $639 a month |
| Test | 59 extra is about 4.0 points on the migrator rate of 46%, against a detectable 5.1. About 3 weeks |

**Why small.** The importer already maps fields and has an overwrite setting. This adds a sort and a limit to an existing job, plus one screen. It changes no price. It can be turned off with a flag.

**Challenges.**
- CEO: "The cap is why migrators pay. You are giving it away." Answer: they still cannot reach the other half of their list without paying, and their first send works. Guardrail: migrator paid share at day 30.
- Engineer: "Many CSVs have no engagement field." Answer: fall back to most recent signups, and say so on screen.
- Designer: "Choosing whom to leave out is scary." Answer: name it the "first send list" and show the count left waiting.
- Data: "A first send to half a list may not count as a real move." Answer: it meets the case's definition of a non-test post. Track the second post within 30 days.

**What would prove it wrong.** Few migrators take the slice, or migrator paid share at day 30 falls by more than the extra publishing is worth.

### 3. A second pair of eyes on the trial

**Segment.** Experienced writers and businesses.

**The exact moment.** The writer has a finished draft and wants a colleague, an editor or a brand owner to see the real email before it goes out.

**What happens today.** During the trial, test emails go only to the writer. External test sends need a paid plan, and the trial has one seat, the owner ([trial help article](../../../knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md), updated 19 October 2026). A shareable draft link exists, but it shows the web version, not the email. Confidence: high for the rules.

**Mechanism.** On the trial, allow test emails to up to 3 outside addresses, with a daily limit, behind a button called "Get a second opinion". Business posts often need sign-off from someone else. Experienced writers often have an editor.

**Evidence.** 408 experienced writers and 130 business users a week start a post and never publish ([case/value-per-publisher.md](../../../case/value-per-publisher.md), row 16). Experienced writers send a first post at a median of 6 days and businesses at 7 ([case/funnel.md](../../../case/funnel.md)). Waiting on someone else would fit those days, but the case does not show it. Confidence: low for the mechanism.

**Sizing.**

| Step | Value |
|---|---|
| Start population | 408 experienced plus 130 business who started a post and never published (row 16) |
| Guess | 15% are unblocked |
| Publish rate | 46% experienced, 35% business |
| Extra publishers a week | 35 (28 experienced, 7 business) |
| Points on 19.0% | 0.35 |
| Revenue a month per weekly cohort | $278 |
| Each 10 points of the guess | 23 publishers and $185 a month |
| Test | About 2.0 points on the experienced rate, against a detectable 4.6. About 10 weeks. Ship and read before and after, or run longer |

**Why small.** It is an entitlement flag with an existing rate limiter. The paid plan already has the feature.

**Challenges.**
- CEO: "External test sends are a spam route, and deliverability is our defence." Answer: three addresses and a daily cap is far below spam scale. Guardrail: spam reports and paused accounts.
- Engineer: "Abusers will create many trial accounts." Answer: count limits per verified phone, which signup already asks for.
- Designer: "The draft link already does this." Answer: an editor approves the email, not the web page.
- Data: "This population is small and slow to read." True. It is the cheapest test for the segment with the longest growth runway ([case/segment-strategic-value.md](../../../case/segment-strategic-value.md)).

**What would prove it wrong.** Few trial users send to an outside address, or those who do publish no more often.

---

## Medium bets

Medium means: one to two months with design, new interface states, some risk to quality or trust, and a test that runs for several weeks. Still reversible, but not in a day.

### 4. Talk your first issue into your phone

**Segment.** Beginners who signed up on a phone and do not know what to write.

**The exact moment.** The first session after signup, on a phone, with an empty editor.

**What happens today.** 57% of signups are on mobile and 84% of first posts are sent from desktop ([case/funnel.md](../../../case/funnel.md)). A mobile editor shipped on 19 October 2026 ([release note](../../../knowledge/releases/notes/2026-10-23_product-roundup-week-of-october-19-2026.md)), but typing a first issue on a phone is hard. The top exit-survey reason is "don't know what to write", at 31% ([case/funnel.md](../../../case/funnel.md)).

**Mechanism.** A five-minute voice interview on the phone: "Who is this for? What happened this week that they should know? What do you think about it?" beehiiv transcribes the answers and arranges the writer's own sentences into a first draft. It adds nothing they did not say, and marks gaps for them to fill. The draft waits on the desktop, and an email says "Your first issue is ready to edit". This uses the phone for what it is good at, talking, and the computer for what 84% of first posts already use it for.

Why it is not obvious: most AI drafting writes for the user. This only edits what the user said, so the voice stays theirs. That is the line Tyler draws.

**Evidence.** AI in the first draft goes with 1.3 times the publishing rate, with an unknown comparison group ([case/counter-arguments.md](../../../case/counter-arguments.md)). Tyler criticises AI that replaces a writer's voice, but uses Claude to revise his own drafts ([knowledge/founder/README.md](../../../knowledge/founder/README.md), finding 1). Darren says successful publishers do not produce complete newsletters with language models, while supporting outlines ([knowledge/cmo/README.md](../../../knowledge/cmo/README.md)).

**Sizing.**

| Step | Value |
|---|---|
| Start population | 4,560 beginners who did not publish ([case/value-per-publisher.md](../../../case/value-per-publisher.md), row 3) times 31% "don't know what to write" ([case/funnel.md](../../../case/funnel.md)), about 1,414. The survey has no segment split, so this applies the overall share to beginners |
| Guess | 10% are unblocked |
| Publish rate | 32% |
| Extra publishers a week | 45 |
| Points on 19.0% | 0.45 |
| Revenue a month per weekly cohort | $109 |
| Each 10 points of the guess | 45 publishers and $109 a month |
| Test | About 0.85 points on the beginner rate, against a detectable 1.9. About 10 weeks |

**Why medium.** It needs speech-to-text, a prompt that keeps only the writer's words, a new mobile flow and a desktop handoff. The quality risk is real: a bad draft could put people off. It can be switched off, but it needs weeks of design and tuning.

**Challenges.**
- CEO: "I don't want AI writing people's newsletters." Answer: it is an interview and an editor, not a writer. Every sentence comes from the user's voice note.
- Engineer: "Transcription and model costs on a free user." Answer: one five-minute interview per new publication is a small, capped cost.
- Designer: "Voice in public places is awkward." Answer: offer typing the same three questions as a fallback.
- Data: "Beginners are worth $2.40 each, so this moves the share metric, not money." True. That is why it ranks below the migrator bets.

**What would prove it wrong.** Interview users publish no more than a holdout, or their second post within 30 days is rarer than for hand-written first posts.

### 5. Your first readers, from the Review screen

**Segment.** Beginners and businesses with no or very few subscribers.

**The exact moment.** The Review step, when the email audience is empty.

**What happens today.** An email audience with no active subscribers blocks publishing or scheduling. A scheduled email-only post can quietly return to draft if its audience is empty at send time ([knowledge/product/README.md](../../../knowledge/product/README.md), findings 1 and 2). Beginners who do send have a median of 12 readers, and businesses 60 ([case/funnel.md](../../../case/funnel.md)). "Too few subscribers to bother" is 24% of exit-survey answers ([case/funnel.md](../../../case/funnel.md)). Confidence: high for the rules, unknown for how often people hit them.

**Mechanism.** Replace the block with three choices on one screen. Publish on the web now. Invite your first readers with the phone's share sheet, using a ready-written message and a subscribe link. And "Send by email when your first 5 readers join", which notifies the writer when it goes, instead of quietly returning the post to draft.

Why it is not obvious: the case's 24% reads like a motivation problem. In the product it is partly a mechanical block plus a silent failure.

**Evidence.** As above. The critic's file warns that a web post nobody reads moves the metric without value ([case/counter-arguments.md](../../../case/counter-arguments.md), section 6). So the email send to real readers is the goal, and the web post is a fallback.

**Sizing.**

| Step | Value |
|---|---|
| Start population | 1,562 beginners and 130 business who started a post and never published (row 16), times 24% "too few subscribers", about 406 |
| Guess | 30% are unblocked |
| Publish rate | 32% beginners, 35% business |
| Extra publishers a week | 39 |
| Points on 19.0% | 0.39 |
| Revenue a month per weekly cohort | $103 |
| Each 10 points of the guess | 13 publishers and $34 a month |
| Test | About 0.7 points on the beginner rate, against a detectable 1.9. About 15 weeks. Better: ship and read before and after on the empty-audience error count |

**Why medium.** It changes send and scheduling logic, adds a notification and a held-send state, and touches consent rules for invited readers.

**Challenges.**
- CEO: "Audience ownership means real readers, not friends and family." Answer: the invite builds a list the writer owns. It is the first five readers of every newsletter.
- Engineer: "A held email send is a new state in the send pipeline." Answer: a scheduled send already exists. This adds a condition and a notice.
- Designer: "Three choices at the moment of sending is a lot." Answer: show only the one that fits the audience size.
- Data: "Web-only posts may inflate the metric." Answer: report email and web first posts separately, as the metric file proposes counting only posts that reach a reader other than the owner ([case/metric.md](../../../case/metric.md)).

**What would prove it wrong.** The empty-audience error is rare in event logs. Then drop the bet.

### 6. Connect your domain on day one

**Segment.** Migrators with their own web address.

**The exact moment.** Setup, before the first send, when the writer finds they cannot use their own domain on the trial.

**What happens today.** Custom domains are not available during the trial ([trial help article](../../../knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md)). Domain records can take "up to 72 hours" to verify, and warming then runs 6 to 8 weeks ([case/migrator-journey.md](../../../case/migrator-journey.md)). Eugene's judgement is that an established creator will not send to their audience from a different domain (same file, step 11). beehiiv shipped guided domain setup with one-click DNS on 19 October 2026 ([release note](../../../knowledge/releases/notes/2026-10-23_product-roundup-week-of-october-19-2026.md)).

**Mechanism.** Let trial users connect and verify their domain from day one. Sending on that domain switches on when they pay, or for one first send. The point is the clock: a wait of up to 3 days should run inside the trial while the writer does other setup, not after they pay.

Why it is not obvious: the domain looks like a paid feature to protect. In practice the wait, not the price, is what eats a 14-day trial.

**Evidence.** Migrators publish a first post at a median of 3 days, the fastest group ([case/funnel.md](../../../case/funnel.md)). A 72-hour wait fits inside that median, so a migrator who waits to pay and then verifies may miss their own timing. Confidence: medium for the rule, low for how often it bites.

**Sizing.**

| Step | Value |
|---|---|
| Start population | 360 migrators who started a post and never published (row 16) |
| Guess | 15% are unblocked |
| Publish rate | 66% |
| Extra publishers a week | 36 |
| Points on 19.0% | 0.36 |
| Revenue a month per weekly cohort | $959 |
| Each 10 points of the guess | 24 publishers and $639 a month |
| Test | About 2.4 points on the migrator rate, against a detectable 5.1. About 9 weeks |

**Why medium.** It changes an entitlement with deliverability risk, needs abuse rules for domains on free accounts, and adds support load. Turning it off later strands users who connected a domain, so it is less reversible than a flag.

**Challenges.**
- CEO: "Domains on trial accounts invite spammers, and deliverability is the moat (Hex shipped in November)." Answer: verification only, no sending on the domain until payment.
- Engineer: "DMARC and warming state for unpaid accounts is new." Answer: warming already runs on its own after connection.
- Designer: "Explaining 'connected but not sending' is hard." Answer: show it as a countdown: "Verified. Ready to send when you choose a plan."
- Data: "Small and slow to read." True. It is a step toward bet 9, not a stand-alone win.

**What would prove it wrong.** Most migrators who stall have no custom domain, or have verified one before they stall.

---

## Big swings

Big means: a change to pricing, packaging or the network, decided with leadership, public once launched and hard to reverse, with risk to revenue or to other publishers.

### 7. The trial starts when you publish

**Segment.** Everyone except migrators. Migrators get bet 9 instead.

**The exact moment.** Signup, when the 14-day Pro trial clock starts.

**What happens today.** The trial starts at account creation ([trial help article](../../../knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md)). Beginners take a median of 9 days to their first post ([case/funnel.md](../../../case/funnel.md)). So the typical beginner uses most of their trial on setup and has little Pro time left once they have something to grow. The median time from first post to paid is 19 days ([case/funnel.md](../../../case/funnel.md)). These medians come from different groups and cannot be added. Still, the pattern suggests the trial often ends before the moment people decide to pay. Confidence: low.

**Mechanism.** Before the first real post, the account is Free with everything needed to write and send. The 14-day Pro trial starts the moment the first non-test post goes out. The Review screen says so: "Publish and unlock 14 days of Pro." Publishing becomes the way to get the trial, not something to fit into it.

Why it is not obvious: it changes the incentive, not the interface. It also lines up the trial with the window in which payment actually happens.

**Evidence.** As above. Darren warns that "with a true free trial model ... your relationship would end at the end of the trial" and prefers long nurture ([knowledge/cmo/README.md](../../../knowledge/cmo/README.md), finding 8). This bet keeps the Free plan underneath, so nothing ends.

**Sizing.**

| Step | Value |
|---|---|
| Start population | 2,310 non-migrators who started a post and never published: 1,562 beginners, 408 experienced, 130 business, 210 exploring (row 16) |
| Guess | 10% are unblocked |
| Publish rate | each segment's rate |
| Extra publishers a week | 77 |
| Points on 19.0% | 0.77 |
| Revenue a month per weekly cohort | $308, before any effect on trial-to-paid timing |
| Each 10 points of the guess | 77 publishers and $308 a month |
| Test | 0.77 points against 1.6 overall, about 8 weeks. Pricing tests leak through word of mouth, so a staged rollout by signup week may be more honest |

**Why a big swing.** It changes packaging for most signups. It is public, so it cannot be quietly reversed. Revenue timing moves. It also removes the countdown, which may be part of why 85% of first posts happen within 14 days.

**Challenges.**
- CEO: "Speed matters, and this removes urgency." Answer: a strong prompt that publishing unlocks Pro replaces the countdown. Guardrail: days to first post.
- Engineer: "Entitlements keyed to an event, not a date, touch billing." True. That is why it is big.
- Designer: "Users will publish a junk post to unlock Pro." Answer: count only posts that reach at least one reader other than the owner ([case/metric.md](../../../case/metric.md)).
- Data: "The 85% may be a trial artifact." Then this test is the way to find out.

**What would prove it wrong.** Days to first post rise, or the share who publish at all does not rise, or paid share at day 90 falls.

### 8. New Voices in the Recommendation Network

**Segment.** Beginners, experienced writers and businesses who think their audience is too small to bother.

**The exact moment.** Review, when a writer with 12 readers asks "why send this to no one?"

**What happens today.** A publication can be recommended only if it has sent at least one post in the last 60 days. Recommendations show up to four slots after someone subscribes ([case/segment-strategic-value.md](../../../case/segment-strategic-value.md), section on bets). Tyler says the network has driven more than 20 million subscriptions (same file). So publishing is already the entry ticket to free growth. No new writer is told this at the moment of deciding.

**Mechanism.** Reserve a "New Voices" slot in the network's post-signup recommendations for publications that sent their first real post in the last 14 days, matched by topic. Publishers who show the slot get credits or a share of resulting paid recommendations. At Review, the writer sees: "Publish now and your newsletter joins New Voices this week."

Why it is not obvious: "too few subscribers" (24% of exit-survey answers, [case/funnel.md](../../../case/funnel.md)) is usually treated as a reason not yet to publish. This makes it the reason to publish today.

**Evidence.** Darren says signups who were readers first pay at 6.4%, against 3.7% for others ([knowledge/cmo/README.md](../../../knowledge/cmo/README.md)). The Recommendation Network merged recommendations and Boosts on 9 July 2026 ([knowledge/releases/TIMELINE.md](../../../knowledge/releases/TIMELINE.md)). Confidence: high for the rules, low for how many readers a slot moves.

**Sizing.**

| Step | Value |
|---|---|
| Start population | Non-publishers among beginners (4,560), experienced (1,050) and business (430) (row 3), times 24% "too few subscribers", about 1,450 |
| Guess | 10% are unblocked |
| Publish rate | each segment's rate |
| Extra publishers a week | 50 |
| Points on 19.0% | 0.50 |
| Revenue a month per weekly cohort | $203, before any network growth |
| Each 10 points of the guess | 50 publishers and $203 a month |
| Test | About 0.7 points on the beginner rate. An individual test cannot see the network spillover. Use a staged rollout by topic or by week |

**Why a big swing.** It changes a network that other publishers rely on and that earns paid-recommendation revenue. Bad matches hurt recommending publishers' trust. Once creators expect the slot, removing it is a public step back.

**Challenges.**
- CEO: "This is our moat and the Morning Brew playbook. Don't dilute it with weak newsletters." Answer: it is the moat working for new writers, and readers subscribe to the writer, which keeps audience ownership.
- Engineer: "Matching and quality filters for brand-new publications are hard." Answer: start with a topic tag and a first-post quality check.
- Designer: "A promise of readers sets an expectation." Answer: show a range from past weeks, not a guarantee.
- Data: "Network effects break the test." True, so measure at the cluster level.

**What would prove it wrong.** New Voices slots get few subscribes, or recommending publishers switch the slot off.

### 9. A Mover trial sized to the list

**Segment.** Migrators.

**The exact moment.** Signup, when someone says they already have a newsletter and gives a list size.

**What happens today.** Onboarding already asks list size for an existing newsletter ([BRIEF.md](../../../BRIEF.md), section on onboarding). Then the trial blocks what a move needs: the 2,500 cap, paid subscriptions, custom domains and site redirects are all off ([trial help article](../../../knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md), [case/migrator-journey.md](../../../case/migrator-journey.md)). 300 migrators a week do not finish onboarding, and 360 start a post and never publish (same file).

**Mechanism.** A 30-day Mover trial for people who say they are moving. A card is taken up front. The plan is priced for their stated list size. It includes the full import, paid subscriptions, the domain and redirects. The first charge comes at day 30, with a reminder at day 25. This is a different deal for a different customer: someone moving a business is not testing whether they like newsletters.

Why it is not obvious: the case treats the trial as one thing. For a migrator, the trial is the main blocker.

**Evidence.** Migrators are 15% of signups and 55.9% of paid accounts ([case/data/README.md](../../../case/data/README.md)). One more migrator publisher is worth $26.90 a month ([case/value-per-publisher.md](../../../case/value-per-publisher.md), row 14). The paid-reader copy and the domain each take up to 72 hours ([case/migrator-journey.md](../../../case/migrator-journey.md)), so a 14-day trial leaves little slack. Confidence: high for the rules, low for the guess.

**Sizing.**

| Step | Value |
|---|---|
| Start population | 810 migrators who did not publish ([case/value-per-publisher.md](../../../case/value-per-publisher.md), row 3) |
| Guess | 20% are unblocked |
| Publish rate | 66% |
| Extra publishers a week | 107 |
| Points on 19.0% | 1.07 |
| Revenue a month per weekly cohort | $2,876 |
| Each 10 points of the guess | 53 publishers and $1,438 a month |
| Test | About 7.1 points on the migrator rate, against a detectable 5.1. Readable in about one to two weeks |

**Why a big swing.** It is a new plan state with card-up-front, billing and refund rules, and a new signup branch. A card can scare away some migrators at signup. Once public it is a pricing commitment.

**Challenges.**
- CEO: "Speed and the 0% take are our pitch. A card at signup slows people down." Answer: show the card only to people who say they are moving. Guardrail: migrator onboarding completion, today 80%.
- Engineer: "This is a billing project." Yes. Bets 2 and 6 test the two biggest parts first.
- Designer: "People lie about being migrators to get more." Answer: they pay at day 30, so it is not a free gift.
- Data: "Card-up-front changes who signs up as a migrator." Answer: track migrator share of signups as a guardrail, since the metric file warns that onboarding changes can move people between segments ([case/metric.md](../../../case/metric.md)).

**What would prove it wrong.** Migrator onboarding completion falls by more than the publishing gain, or refunds at day 30 are high.

---

## Overlaps: do not add these together

- **Bets 2, 6 and 9 share one population**, the 360 migrators who start a post and never publish. Bet 9 contains bets 2 and 6. Use 2 and 6 as cheap tests of the parts of 9.
- **Bets 5 and 8 share the "too few subscribers" group.** Both act on the 24% survey reason for beginners and businesses.
- **Bet 7 overlaps bets 1, 3, 4, 5 and 8** for everyone except migrators.
- **Bet 1 overlaps bets 2, 3 and 6**, since test-only users include migrators, experienced writers and businesses.
- **Bets 4 and 5** use different survey reasons, 31% and 24%. If the survey is single-choice they are separate people. The case does not say ([case/data/README.md](../../../case/data/README.md)).

A set that does not double count: bet 9 for migrators, bet 7 for everyone else. Together that is about 184 extra publishers a week, 1.8 points, and about $3,180 a month per weekly cohort, on two guesses.

## What I would do first, in order

1. **Bet 2, the engaged import.** It has the most money of the small bets ($1,598 a month), can be read in about 3 weeks and is a direct test of whether the cap blocks the first send.
2. **Bet 1, the test email.** It is the cheapest, touches every segment and fixes a 404 that should be fixed anyway.
3. **Bet 9, the Mover trial.** Start pricing and billing design now, so it is ready once bet 2 shows whether trial walls matter. It is the only bet that is both the largest by money ($2,876) and readable in two weeks.
4. **Bet 6, domain on day one.** Run it only if bet 2 shows trial walls matter and bet 9 needs more evidence.
5. **Bet 7, the trial starts when you publish.** The largest effect outside migrators. It needs leadership agreement, so start the conversation early.
6. **Bet 3, second opinion.** Cheap, but slow to read.
7. **Bet 4, the phone interview.** The best beginner idea for the share metric and the mobile gap, and the most work to do well.
8. **Bet 8, New Voices.** Strategic, but it needs the network team.
9. **Bet 5, first readers.** First measure how often the empty-audience error happens. If it is rare, drop the bet.

**The portfolio logic.** Money sits with migrators, and the share metric sits with beginners. So I run two ladders. The migrator ladder goes from a two-week import test (bet 2), to a domain test (bet 6), to a new trial (bet 9). Each step tells me whether the next is worth building. The beginner ladder is slower and cheaper per person. It aims at the share metric and uses the phone and the network. Bets 1 and 7 sit across both. One cheap, readable test in each ladder starts in the first month, and the two pricing swings start as conversations, because they take leadership time, not engineering time.

## Bottom line

Migrators drive the money. Bet 9, a Mover trial, adds about 107 publishers a week and $2,876 a month per weekly cohort, and a two-week test can read it. Bet 2, importing the most engaged 2,500 readers, adds about 59 publishers and $1,598 a month for small effort. Beginner bets move the share metric but are worth about $2.40 a publisher, so each adds roughly $100 to $300 a month. Every bet rests on one labelled guess, and the dollar figures are upper bounds because they assume publishing causes the paid gap.
