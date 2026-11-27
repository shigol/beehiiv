# Methods: how to judge the metric and the experiments

This area is for sparring. It holds what good growth teams say about choosing an activation metric, and what beehiiv's own numbers allow an experiment to prove. Written 2026-11-25. Sizing details and tables are in [SIZING.md](SIZING.md). The script is [power.py](power.py). Raw sources are in [archive/raw/methods/](../../archive/raw/methods/).

## 1. How good teams pick and test an activation metric

**The standard method has three steps, and the third is the one people skip.** Lenny Rachitsky's version: list candidate "aha" moments, check which one goes with retention, then run experiments that push more users to that moment and see if retention rises too. His words: "A good activation metric is causal for your retention, not just correlative." Most of the readers he quotes stopped at step two. Confidence: high. Source: [Lenny, 2022-11-08](https://www.lennysnewsletter.com/p/how-to-determine-your-activation) ([raw](../../archive/raw/methods/lenny-determine-activation.md)).

Why it matters: the case gives us step two only (publishers pay 8.4 times as often). Nothing in the case shows step three. So "first post" is still a hypothesis, and the panel may expect Eugene to say how he would test it.

**Lenny's survey gives five ways a metric goes wrong.** Too early (just finishing signup). Too late (proving the habit instead of predicting it). Not predictive, which he sets at "at least 2x" against retention or money. Not actionable, for example "takes three months to get any data". Too complicated. In the same survey, the median activation rate was 25% overall and 30% for software products. Only about 6% of teams used a time limit (median 10 days), and about 10% used a two-part milestone. Confidence: high for what the survey says. Source: [Lenny and Yuriy Timen, "What is a good activation rate"](https://www.lennysnewsletter.com/p/what-is-a-good-activation-rate) ([raw](../../archive/raw/methods/lenny-good-activation-rate.md)).

Why it matters: beehiiv's 19% sits below the 25% median, but the two are not the same kind of number, so the comparison is weak. More useful is the "too late or too slow" test. Paid conversion needs 90 days, which is exactly the "takes three months" trap. First post passes that test, because 85% happen within 14 days.

**Framer used almost the same metric as beehiiv, and its former head of growth warns against taking it literally.** James Pastan led growth at Framer, a website builder, and now works on core growth at Ramp. Framer's activation was "publishing an active site", not just publishing. In his words: "Zero edits before publishing isn't activation. Publish, never come back, nobody visits the site… did we actually activate you?" He also says: "Setup enables aha; aha with habit is activation." Confidence: high that he said it. Source: [GTM Atlas by Attio, May 2026](https://atlas.attio.com/activation-is-more-than-activity) ([raw](../../archive/raw/methods/attio-activation-more-than-activity.md)).

Why it matters: this is the closest real example to beehiiv's metric. It suggests a sharper version of "first post", such as a first post that reaches at least one real reader, or a second post soon after. It also names a way to game the metric: a web-only post to nobody counts as published.

**Pastan also names "AI voyeurism" as a new trap.** People sign up to watch the AI build something, without any intent to use the product. "That aha is on the model, not the product." Confidence: high that he said it. Same source.

Why it matters: the case says people who connect an AI assistant during onboarding publish 3 times as often. If AI ideas bring in curious visitors, the signup mix changes, and the publish rate could fall even while the AI feature works. This links to the job post's line about telling "a mix shift" from "a real product regression".

**Pushing people to the activation moment can lose money further down.** Everlove, a couples app, tested a shorter onboarding (19 steps against 28) on 24,000 users from 2026-06-14. Completion rose by 8.6 points, from 78.1% to 86.7%. But trial starts among people who saw the paywall fell 18%, and net conversion was flat (3.35% against 3.11%, not significant). Confidence: high, it is a controlled test. Source: [RevenueCat, 2026](https://www.revenuecat.com/blog/growth/everlove-onboarding-experiment) ([raw](../../archive/raw/methods/revenuecat-everlove-onboarding.md)).

Why it matters: it is a recent, real A/B test where a step metric went up and money did not. It is the best single example for the panel of why "more first posts" needs a money guardrail.

**Facebook's "7 friends in 10 days" is the famous case, and the people who made it say the number mattered less than the method.** Mode's Benn Stancil says it came from cohort data, then from testing whether pushing people toward it moved retention. Pastan adds that, taken literally, you could block people until they hit seven friends. Confidence: medium, secondhand summaries. Sources: [Mode summary](https://echai.ventures/startingup/r/facebook-s-aha-moment-was-simpler-than-you-think--f-r009) ([raw](../../archive/raw/methods/mode-facebook-aha-simpler.md)), [Caroline Frost](https://carolinefrost.github.io/2021/11/01/how-to-build-an-activation-metric) ([raw](../../archive/raw/methods/frost-build-activation-metric.md)).

**Teams that check usually find that the real moment is about coming back, not doing a thing once.** A UXCam piece puts it this way: assumed moments tend to be "the user did the thing", while checked ones tend to be "the user came back, or went deeper". It also warns about survivorship: if you only study users who stayed, any action they share looks important. Confidence: low, this is a vendor blog. Source: [UXCam](https://uxcam.com/blog/why-most-teams-have-the-wrong-aha-moment/) ([raw](../../archive/raw/methods/uxcam-wrong-aha.md)).

Why it matters: the case already shows survivorship. Just starting a post goes with 2.2 times the average publishing rate. So the template lift (1.6 times) and the AI lift (1.3 times) may be smaller than plain survivorship. See [case/data](../../case/data/README.md).

**Tyler has his own three-part rule for what to build, and onboarding fits only one part.** In January 2026 on My First Million he said he ranks work by "preventing churn" first, then "unblock growth", then "maximal hype", which he builds "working backwards from the tweet". Confidence: high, it is his own words in a transcript. Source: [My First Million, 2026-01-29](https://www.mfmpod.com/how-i-went-from-0-to-1m-in-12-months/) ([raw](../../archive/raw/founder-talks/mfm-2026-01-29.md)).

Why it matters: a prioritisation in his own terms will land better. A first-post experiment is "unblock growth". It also needs a story that would make a good tweet.

## 2. What an experiment can prove at beehiiv's size

All numbers assume a 50-50 split, 95% confidence and 80% power. Full tables are in [SIZING.md](SIZING.md).

**Publishing is easy to test. Paying is almost impossible to test.** With 10,000 signups a week, a 10% relative lift in publishing (19% to 20.9%) needs about 14,000 signups, which is 1.4 weeks. Then you wait 14 days for first posts to land, so about 4 weeks in all. A 10% relative lift in paid conversion needs about 70,000 signups (7 weeks), then a 90-day wait. Confidence: high, our own math on the case numbers.

**Even a real publishing win will not show up in paid conversion within any normal test.** Say a test adds 190 publishers a week, which is the 10% lift above. If publishing causes payment at the full gap in the case, that is about 26 more paying users a week, a 5.8% relative lift. Proving that takes about 20 weeks of all signups plus 13 weeks of waiting. If the true effect is a third of the headline, as our model in case/data suggests, it would take about 178 weeks. Confidence: high for the math, low for the size of the true effect.

Why it matters: this is the strongest answer to "how do you know publishing drives revenue?". No single test can tell. The honest answer is a long-running holdout: keep a small share of signups out of every first-post change for a quarter or two, and compare paid conversion at the end. Lenny's advice says the same thing in other words: "As you accumulate winners, you will monitor your later-stage metric".

**Judge a change only on the people it touches, or a real win can look like nothing.** Take a change that only reaches migrators. If it lifts their publishing by 10% (46% to 50.6%), that is 69 more publishers a week. Measured among migrators, it shows up in 2.5 weeks. Measured against all signups, it is only a 3.6% lift, and it needs about 10 weeks. The same goes for people with no experience. A 10% lift among them is only a 3.9% lift overall, so it needs about 9 weeks instead of 3.8. Confidence: high.

**Small lifts in one group are slow to prove.** A 10% relative lift among people with no experience (14% publish) needs 3.8 weeks of their signups. A 5% lift needs about 15 weeks. Confidence: high.

**How many tests fit in a year.** One surface, like the post flow or onboarding, can run about 9 tests a year in a row if each must detect a 5% lift, or about 37 if each must detect 10%. Tests on different surfaces can overlap. Confidence: medium, it ignores holdouts and ramp-up.

## 3. Side effects to guard against

These are specific to beehiiv. Each comes with its source.

1. **Pulling posts earlier, not adding new ones.** The median first post for no-experience users comes on day 9. A change that nudges people could just move a day-20 post to day 5. Read the result at day 14 and again at day 30. Source: [case funnel](../../case/funnel.md).
2. **Empty publishes.** A web-only post counts as published even if nobody reads it. Watch the share of first posts that are web only, and the share that reach at least one reader. Pastan's warning above applies. Source: [BRIEF](../../BRIEF.md) section 1.
3. **Account reviews and blocks.** Since September 2026 beehiiv has a help article listing what puts a workspace under review: high spam complaints, high bounces, suspicious links, billing issues and "sign-up or sending activity inconsistent with your stated audience or business location". More first sends to imported lists means more reviews. Watch review and block rates per arm. Source: [help article, updated 2026-10-12](../product/articles/43764493955991-understanding-account-reviews-and-blocks.md).
4. **Deliverability.** beehiiv delivers 99.1% of about 6 billion emails a month, and Tyler treats this as a defence. Smart Warming slowly raises volume on a new custom domain, which takes 6 to 8 weeks, and a large import extends it. Watch spam complaints and bounces per arm. Source: [help article, updated 2026-10-23](../product/articles/14976017431319-smart-warming-and-how-it-applies-to-you.md).
5. **Phone and computer.** 57% sign up on a phone, but 84% of first posts come from a computer. If the test assigns people by device or browser, the same person can land in both arms. Assign by account. Source: [case funnel](../../case/funnel.md).
6. **Change in who signs up.** If marketing changes during a test, both arms see the same new mix, so the test stays fair. But comparing this month with last month does not. The job post asks for exactly this skill. Source: [role](../../case/role.md).
7. **Trial against Free.** The 14-day Pro trial overlaps the 14 days when first posts happen. A change that moves people between trial and Free changes what tools they have, including AI. Watch trial starts per arm. Source: [BRIEF](../../BRIEF.md) finding 9.

## Bottom line

"First post" is still a guess at an activation metric, because the case shows only that publishers pay more, not that pushing people to publish makes them pay. The closest real example is Framer, whose former growth head warned that a publish nobody reads "isn't activation". A 2026 controlled test at Everlove shows the risk: onboarding completion rose 8.6 points and net conversion stayed flat. So any first-post test needs guards for money, empty web-only posts, account blocks and deliverability.
