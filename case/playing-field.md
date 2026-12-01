# The playing field: who, what, where and which levers

Written 1 December 2026, before any experiment is chosen. Eugene asked what we are playing with: which segments, which product, which funnel steps and which levers. Five independent lenses each read the same facts and gave a view: a revenue-first growth PM, an activation and onboarding PM, a data and experimentation PM, a lens on Tyler Denk built from his public writing, and a skeptical panel interviewer. These are analytical lenses, not real people. Their positions and disagreements are kept in [the panel notes](../archive/process/pm-panel-playing-field-20261201.md). This page is the synthesis after challenging them.

All case numbers come from the [case PDF](Growth_PM_Case_study.pdf), pages 2 and 3, which calls them "directionally representative of a typical week, not exact". Derived numbers are our arithmetic and are shown. Already settled and not reopened here: the metric (share of new publication owners who publish a non-test post within 14 days, read by segment) and that digital products are out of scope.

## 1. Product: newsletter only

All five lenses agreed. Newsletter signups are 7,800 of 10,000 a week and bring 1,700 of the 1,900 first posts. Their monthly new paid revenue is about $34.6K (380 paid times $91), against about $3.8K for podcast (34 times $112). A test on podcast alone, at 900 signups a week, could only detect a lift of about 42% relative in two weeks of enrolment (two-sided 5% significance, 80% power, our calculation). So a real podcast effect would likely never show up in a test. Confidence: high. Source: [case PDF](Growth_PM_Case_study.pdf), table 2.

Podcast stays on the field only as an add-on for migrators who bring a show along.

## 2. Segments: three in, two out

The lenses split on which segment leads. The split is the most useful thing they produced, so both sides are shown.

**What one extra publisher is worth.** A crude proxy is a segment's paid accounts divided by its publishers, times its monthly revenue per paying account. Migrators come out at about $43 a month (250 of 690 times $118). Experienced writers come out at about $18 (77 of 350 times $82). Beginners come out at about $7 (106 of 740 times $49). So a migrator publisher is worth about 6 times a beginner on this proxy, and about 10 times on our within-group model. Both are upper bounds, because some of these people would have paid anyway. Confidence: medium. Source: [case PDF](Growth_PM_Case_study.pdf), table 1, and [the 8.4x workbook](data/8x-explained.xlsx).

**How many people are left with an unfinished post.** Beginners have 1,562 people a week who created a post but did not publish (2,302 minus 740). Experienced writers have 408. Migrators have 360. This assumes every publisher created a post. Source: [case data](data/README.md).

**The recommended field:**

| Segment | Role on the field | Why |
|---|---|---|
| Migrators (1,500 a week) | The value lane | About 69% of new paid revenue ($29.5K of about $42.4K a month). The only segment where a test can also read paid conversion in reasonable time: about 2 points over 8 weeks of enrolment. A 5-point publish lift (46% to 51%) is detectable in 2 weeks. |
| Experienced writers (1,400 a week) | The overlooked lane | They already know what to write and have a median of 250 subscribers at first send, so "too few subscribers" does not apply. Only 46% of those who start a post publish. Worth about $18 a month per publisher. |
| Beginners who started a post (2,302 a week) | The volume lane | The only group large enough to move the overall rate by points. Raising their publish rate from 32% to 40% of post creators adds about 181 publishers and lifts the overall rate from 19% to about 20.8%. Low value each. |
| Business (500 a week) | Rides along with experienced writers | Too small to read: a test would need about a 48% relative lift in two weeks. |
| Exploring or skipped (1,300 a week) | Off the field | 4% publish and 0.5% pay. They told us they are not trying to publish yet. |

Why it matters: the biggest pool and the most valuable pool are different groups. Picking one without saying so is the trap the skeptic lens expects most candidates to fall into.

**The key disagreement.** The revenue lens, the Tyler lens and the data lens put migrators first. The activation lens and the skeptic put people who started a post first, with migrators as a value check. Pricing the case's own scenarios shows the trade. Getting 76% of migrator post creators to publish adds about 108 publishers a week, worth up to about $4.6K a month. Getting 46% of beginner post creators to publish adds about 319 a week, worth up to about $2.2K a month. So migrators give a third of the headcount and about twice the money. The case asks for the publish share, which favours beginners. The panel will care about money, which favours migrators. Confidence: high for the arithmetic, low for whether either lift is achievable.

**Where we landed.** Read every lane separately and report each one two ways: the publish lift inside the segment, and the money it implies. The headline is people who have already shown intent to publish a newsletter. Migrators are the value lane, not the whole story. This follows the skeptic's point that migrators already publish at 46%, so they cannot carry the share metric alone.

## 3. Funnel steps, ranked

1. **From a started or tested post to a published one.** This is where all three lanes meet and where intent is already shown. 1,500 users a week sent a test and never published. Test-only users pay at 3.0%, close to the 1.6% of people who never sent anything, so some of them were only trying the tool. Among people who sent a test, 52% also published (1,650 of 3,150). A test that assigns users at the moment of the test send gets about a 3.5-point detectable lift in two weeks, which is the best statistical power on the field. Confidence: high for counts, unknown for the order of events. Source: [case data](data/README.md).
2. **For migrators, from import to an audience you can send to.** An import over the 2,500 cap is held in full, and the cap appears only at the last import step. An email audience with no active subscribers blocks an email post. Source: [trial cap check](../knowledge/product/subscriber-limit-on-trial.md).
3. **For beginners, from finishing onboarding to starting a post.** 3,380 finished onboarding and 2,302 started a post. This is where "don't know what to write" most likely sits, but the survey is not split by segment.
4. **Signup to onboarding: off the field.** It loses 3,620 people a week, but much of that loss is low intent, and the exploring group is concentrated there.

The 14-day window is the clock for all of these, not a step. 85% of first posts happen in the first 14 days. The median beginner publishes on day 9, so help has to land between days 1 and 10.

## 4. Every lever, ranked

"Real lever" means a mechanism we can change that plausibly causes publishing. "Self-selection" means the number mostly shows who chooses the feature. The ranking weighs how real it is, how many valuable people it reaches, and whether a test can read it.

| Rank | Lever | Real or self-selection | Lane and step | Size |
|---|---|---|---|---|
| 1 | Send readiness at the last step: what happens after a test send, an empty audience, web-only publishing, an account review pause | Mostly real for experienced writers and migrators. Partly curiosity for beginners. | All lanes, test to publish | Up to 300 a week if 20% of test-only users published (a scenario, not a forecast) |
| 2 | The 2,500 subscriber cap during the trial | Real. It is a mechanical block. But see the contradiction below. | Migrators, import to send | Unknown. At most the 810 migrators a week who do not publish |
| 3 | Lifecycle email timed inside the 14 days | Real as a channel. It carries other levers rather than being one. | All lanes, days 1 to 10 | Depends on what it carries. Cheap and easy to randomize |
| 4 | "Don't know what to write" (31% of 1,200 surveyed) | A real stated pain. The mechanism is unclear: topic, format or confidence. | Beginners, onboarded to first post | About 372 respondents. Not split by segment |
| 5 | "Too few subscribers to bother" (24%) | A rational belief, not friction. A web-only post is already allowed. | Beginners, the publish step | About 288 respondents. Low value each |
| 6 | Templates (1.6 times as likely to publish) | Mostly self-selection. Templates already exist. | Beginners, first post | Testable only by making a template the default for a random half |
| 7 | Setup competing with writing: website and branding (12%) | Partly real. The seven-task checklist seen on 30 November had no first-post task. | All lanes, onboarding | About 144 respondents |
| 8 | Mobile to desktop handoff (57% of signups on mobile, 84% of first posts from desktop) | Unproven. The two totals fit zero people switching devices. | All lanes, signup to first post | Cannot be sized from the case |
| 9 | The MCP connection, using beehiiv through an AI assistant (3 times) | Almost pure self-selection: power users connect. It already ships to free users. | Experienced writers, onboarding | Small reach. Testable only by randomizing the invitation |
| 10 | AI writing in the first draft (1.3 times) | Mostly self-selection, and the weakest link in the case. AI onboarding and drafting already ship. | Beginners, drafting | Smallest measured link |
| 11 | Pricing and trial terms | Real, but it moves payment more than publishing, and it reads only at days 30 and 90. | Migrators, paying | Off as a lever. On as a guardrail |
| 12 | The podcast feed redirect at the old host | Real pain for podcast movers, but it decides whether existing listeners follow the feed. It does not block publishing a first episode. | Podcast migrators | Tiny: 95 podcast publishers a week |

Sources: [case PDF](Growth_PM_Case_study.pdf) page 3, [trial cap check](../knowledge/product/subscriber-limit-on-trial.md), [live account observation](../knowledge/product/onboarding/live-account-observation-20261130.md), [Substack migration journey](../knowledge/segments/SUBSTACK-MIGRATION-JOURNEY.md), [releases](../knowledge/releases/README.md), [founder views](../knowledge/founder/VIEWS.md).

Why it matters: the three feature multipliers in the case (MCP, templates, AI) are the least real levers on the list. They are better used as places to randomize an invitation or a default than as evidence that the feature works. The two most real levers are about the last step and the import, which the case data does not measure directly.

## 5. Wins beyond the obvious

1. **The case data contradicts our cap story.** The median migrator sent their first post to 4,800 subscribers. So at least 345 of the 690 migrator publishers sent to 4,800 or more, which is over the 2,500 cap. But only 250 migrators paid within 90 days, including non-publishers. So at least 95 migrators sent to a list above the cap without converting to paid. Possible explanations: some migrators sign up directly on a paid plan and so never "convert from free", the cap worked differently in the data period, or the illustrative numbers are loose. This is the first question to ask Jake before building anything on the cap. Confidence: high for the arithmetic. Found by the skeptic lens.
2. **The trial length equals the publishing window.** The trial lasts 14 days, and 85% of first posts happen by day 14. The cliff after day 14 may be natural decay, or it may be the trial ending. If it is the trial, part of the problem is pricing, not onboarding. Confidence: low, a question to check.
3. **The product points people at the test, not the post.** The dashboard on 30 November showed a "Send a test post" action. Its seven-task checklist covered imports, podcast, digital products, details, website, domain and welcome automation, with no first-post task. This is one existing account, not a clean signup. Source: [live observation](../knowledge/product/onboarding/live-account-observation-20261130.md). Confidence: medium.
4. **The case data may predate key releases.** The mobile editor and a move of the Send test button shipped on 19 October 2026. Review page safety checks shipped on 19 October and 13 November. If the case data is older, the mobile gap and the test-to-publish drop may already be changing. Source: [releases](../knowledge/releases/README.md). Confidence: high for dates.
5. **"We've moved" is the natural first post for a migrator.** It is something they already need to send, and it carries Tyler's own story against Substack. Confidence: low, an idea.
6. **Count a first post only if it reaches at least one reader who is not the owner.** This closes the loophole of web-only posts to nobody without changing the agreed metric. The October release notes describe users publishing posts just to test them. Confidence: medium.
7. **A paused first send looks like "never published".** Smart Warming (beehiiv's gradual sending ramp) and account reviews both hit a migrator's first big send. Source: [migration journey](../knowledge/segments/SUBSTACK-MIGRATION-JOURNEY.md).
8. **One third of paid accounts never published** (150 of 447). Any push to publish must not slow them down, so they belong in the guardrail.
9. **Timing.** Tyler says Q1 is always the best quarter for new starts. Anything live by January reaches the biggest cohort. Source: [founder views](../knowledge/founder/VIEWS.md). Confidence: medium, his summary rather than data.
10. **Acquisition mix, left off on purpose.** Signups who were readers first convert at 6.4% against 3.7% (Tyler, quoted in [CMO notes](../knowledge/cmo/README.md)). It is real, but it changes who signs up rather than whether they publish, and it is Darren's area.

## 6. What stays off the field

- Digital products, already settled.
- Podcast as a focus, apart from migrators who bring a show.
- The exploring group, and business users as a separate lane.
- Paid conversion as a primary metric. It takes 90 days and every test would be underpowered on it.
- Price changes as a lever. They stay as a guardrail.
- AI writing as a standalone bet. It is the weakest link and it collides with Tyler's view that personal voice cannot be replaced.
- Website builder work, which a rebuild team already owns.
- Anything overlapping the two cofounders' email bets that launch in early Q1 2027 ([founder notes](../knowledge/founder/README.md), finding 14).

## 7. Questions that change the field

1. How do 345 or more migrators send to over 4,800 subscribers when only 250 migrators pay? Do some start on a paid plan?
2. What period does the case data cover, before or after 19 October 2026?
3. How many migrator signups hit a held import today?
4. Does the owner count as an active subscriber, or can a brand new account with no list send an email post at all?
5. Is the drop after day 14 tied to the trial ending?
6. What is the publish rate by signup device, and how many people actually switch?

## Bottom line

Newsletter only, with three lanes read separately: migrators for value, experienced writers as the overlooked group, and beginners who started a post for volume. The steps that matter are the last one from a tested post to a published one (1,500 test-only users a week) and, for migrators, the import that is held whole above 2,500 subscribers. A migrator publisher is worth about 6 to 10 times a beginner, so 108 extra migrator publishers bring about twice the money of 319 extra beginners. The MCP, template and AI multipliers are mostly self-selection. The case's own numbers show at least 95 migrators sending above the cap without paying, which has to be explained before the cap becomes a headline.
