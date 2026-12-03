# Experiment 1: help podcast movers through the redirect

Written 3 December 2026, from Eugene's three experiments (podcast redirect first, then the trust-based paywall, then AI moves you over through an MCP). The format follows the [case](../Growth_PM_Case_study.pdf) ("the hypothesis, the insight, what you'd change, the primary metric and guardrails, and roughly how big a lift"; then "test and control, who's eligible, sample size or run time, success metric, guardrails, and the result that would make you kill it") plus standard experiment practice: a minimum detectable effect, decision rules set in advance, and a plan for success and failure.

A migrator here means anyone who answers "I have one" for a newsletter or a podcast in onboarding ([onboarding screen](../../archive/raw/product/onboarding-what-are-you-building-20261201/README.md)). For podcasts, a post is an episode (case, table 2).

## The experiment, in one line

When a podcast mover's episodes have finished importing, beehiiv tells them it is now safe to redirect, shows the exact steps for their old host, and checks the old feed until the redirect works. A second version adds an agent that walks them through it.

## Why

- **Insight.** Moving a show has three steps: import the feed, set a redirect at the old host, then publish new episodes on beehiiv. beehiiv's guide says to confirm the import is complete before setting the redirect ([podcast import](../../knowledge/product/articles/39460221594647-importing-your-podcast-to-beehiiv.md)). Until the redirect is live, listening apps still follow the old feed. So a new episode on beehiiv does not reach the mover's listeners, which the case's definition needs: a post "sent or published to an audience".
- **Today's experience.** beehiiv sends the mover to a help article. The redirect happens on another company's site, and beehiiv says nothing about whether it worked.
- **Why it matters beyond the numbers.** Podcasts are 9% of signups (case, table 2) and a newer product. A mover who brings a show is a multi-product customer.

## What we change

1. **Version 1, for everyone: a guide plus a check.**
   - Guides for the top 50 hosts movers come from, each with where the redirect setting is and what it needs.
   - In the product, when the import finishes: "All 84 episodes are in. It's now safe to redirect." Then the guide for their host, found from the old feed's address.
   - beehiiv checks the old feed every few hours and says when the redirect works.
2. **Version 2, an agent, on a few hosts first.** The agent opens the right page at the old host in the mover's own browser, says exactly what to click, and confirms through the same feed check. It is the first agent of the "move it for you" idea, so it starts where success can be checked from outside.

## How it works for the mover

1. They import the show. Today's flow.
2. Import finishes. Email and in-app message: "Safe to redirect now", with their host's steps.
3. They set the redirect at the old host.
4. beehiiv's check sees the old feed point to beehiiv. Message: "Your listeners now get new episodes from beehiiv."
5. If there's no redirect after 2 days: a reminder. After 5 days: a person offers help.

## When

- **In the mover's journey:** the moment the episode import finishes. Not earlier, because redirecting before every episode is in loses episodes.
- **In our order:** first of the three experiments. It is the smallest build, and the check it needs is reused by the AI move later.

## Hypothesis

If podcast movers are told when it's safe to redirect, shown their host's exact steps, and told when it worked, more of them will publish a first episode that reaches their listeners within 14 days of signup.

## Metrics

| Type | Metric | Why |
|---|---|---|
| Main | Share of podcast movers who publish a non-test episode within 14 days of signup | The case's metric. 85% of first posts happen in the first 14 days |
| How we detect success early | Share of podcast movers whose old feed redirects to beehiiv within 7 days of the import finishing | beehiiv can read the old feed itself, so it's exact. It moves first and more than the main metric |
| Secondary | Days from import to redirect. Share still paying at day 90 | Speed of the move, and whether it holds |
| Guardrails | Episodes missing after the move. Support tickets about the redirect. Listener downloads in the first 30 days against the old host's level | The move must not lose episodes or listeners |

## Expected uplift

- **Who:** podcast movers who finish the feed import. **Assumption:** about 100 a week. The case doesn't give this, beehiiv knows it exactly.
- **Baseline:** 46% publish, the migrator rate (case, table 1).
- **Assumption:** the fix lifts their 14-day publishing by 10 points, to 56%. Eugene's view is that at least 20% of podcast movers get stuck at the redirect. If half of them get through, that's 10 points.
- **Result:** about 10 more publishers a week, about $270 a month per weekly cohort ($26.90 a migrator publisher, [value per publisher](../value-per-publisher.md)), and 0.7 points on all migrators.
- **If the guess is wrong:** each 10 points of lift is worth about 10 publishers and $270 a month.
- The money is small. The case for it is strategic: more people using several beehiiv products, and the first agent.

## Why the main metric can't be a normal A/B test

**How we calculated it.** The standard formula for comparing two shares, with a 5% false-alarm rate (two-sided) and an 80% chance of catching a real effect:

n per group = (1.96 × √(2p̄(1−p̄)) + 0.84 × √(p₁(1−p₁) + p₂(1−p₂)))² ÷ (p₂ − p₁)²

p₁ is the baseline, p₂ the share we hope for, and p̄ their average. The time to run is the number of people needed in both groups, divided by how many qualify a week, plus 14 days to see who publishes.

| Smallest lift we want to detect (MDE) | People per group | At 100 movers a week | At 300 a week |
|---|---:|---:|---:|
| 10 points (46% to 56%) | 392 | about 8 weeks, plus 2 to read | about 3 weeks, plus 2 |
| 5 points (46% to 51%) | 1,568 | about 31 weeks, plus 2 | about 10 weeks, plus 2 |

At our guess of 100 movers a week, even a large 10-point lift takes about 10 weeks to read, and a 5-point lift more than half a year.

**What we do instead.**
1. **A/B test the early signal, not the main metric.** The redirect share moves more. From 60% to 80% (if Eugene's 20 to 50% stuck is right) needs about 82 people per group, under 2 weeks at 100 a week, plus 7 days to read.
2. **Roll out host by host for the main metric.** Turn the guide and check on for a few hosts at a time, and compare publishing before and after, against hosts not yet switched on. Every mover gets it in the end.
3. **Only the in-product part can be held back from a control group.** The help articles are public, so a control group could find them. That's another reason to test the in-product message and check, not the articles.

## Decision rules, set before we start

- **Success:** the redirect share rises by at least 15 points, with no rise in missing episodes. → Ship to all hosts. Use the feed check in the AI move. Start the agent on the next hosts.
- **Mixed:** the redirect share rises, but publishing doesn't. → The redirect wasn't the block. Stop investing here and ask the movers what stopped them.
- **Failure:** the redirect share doesn't rise. → Guides aren't enough, so test the agent version or a person, or stop if movers don't want it.
- **Kill it if** missing episodes or lost listeners rise in the test group.

## Risks

- **Redirecting too early** loses episodes. The message only appears once the import is complete.
- **Hosts differ and change their screens.** The guides need an owner, and the agent must fail safely. If the check sees no redirect, it says so.
- **Listening apps can take days to follow the redirect.** We measure the feed itself, which beehiiv can see at once.
- **Small group.** About 100 a week is our guess. If it's far smaller, even the early signal takes long, and we rely on the host-by-host rollout and interviews.

## Questions for Eugene

1. Is this the layout you want for all three experiments, and on the board as one frame each?
2. Agent as version 2 on a few hosts, after the guide and check? Or both at once?
3. Is "podcast movers who finished the feed import" the right group, or do you want everyone who answered "I have one" for a podcast?

## Bottom line

The experiment tells podcast movers when it's safe to redirect, shows their host's steps, and checks the old feed until the redirect works, with an agent as the second version. At a guessed 100 movers a week and a 10-point lift, it adds about 10 publishers and $270 a month per weekly cohort. Its value is mainly strategic. A normal A/B test on publishing would need 392 people per group, about 10 weeks for a 10-point lift and more than half a year for 5 points. So we A/B test the redirect share, which needs about 82 per group, and roll out host by host for the main metric.
