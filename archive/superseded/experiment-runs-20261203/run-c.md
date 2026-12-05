# Migrator experiments, run C

> **Status, 5 December 2026:** Not used. Eugene found these experiment runs not useful on 3 December 2026 ("Yet again, it was not useful") and set his own three experiments. Kept for history. Current pages: [decisions](../../../case/decisions.md).


Written 3 December 2026. Eugene asked three separate runs to design experiments for the two migrator hypotheses: three low-hanging fruits, three medium and three big bets for each, then pick three in the format the case asks for. This is run C. It did not read runs A and B. Numbers come from the [case PDF](../../../case/Growth_PM_Case_study.pdf) and our own files, linked at each use.

## The two hypotheses

From [core hypothesis](../../../case/core-hypothesis.md), section "Rebuilt on the case stages".

| | Hypothesis 1: they leave at the price | Hypothesis 2: the move is too hard, even after paying |
|---|---|---|
| What we think | The trial blocks what a move needs: more than 2,500 readers, paid tiers, paying readers, their own web address and redirects. So migrators are asked to pay before they have seen the move work | Some pay, then meet the scary steps: the Stripe move, redirects, the podcast redirect order, and checking what did not import. They never publish and likely cancel |
| Who, a week | 360 migrators start a post but never publish (1,050 minus 690, case table 1) | About 50 migrators pay but never publish ([value per publisher](../../../case/value-per-publisher.md), rows 9 and 10) |
| Worth of each one won back | $26.90 a month, one more migrator publisher | $118 a month, one migrator plan kept |
| Our confidence | Low | High |

The two groups overlap. Some of the 50 may also be in the 360. So never add the two sizes together.

## One sizing rule for all 18

The board already sizes each hypothesis at one rate: 1 in 10 of the 360 won back, and 1 in 5 of the 50 kept ([core hypothesis](../../../case/core-hypothesis.md)). We keep those rates for medium bets. Low-hanging fruits get half the rate. Big bets get double. That is the only guess. Everything else is case arithmetic.

| Tier | Hypothesis 1 (of 360) | Hypothesis 2 (of 50) |
|---|---|---|
| Low-hanging fruit | 1 in 20: 18 publishers, about $480 a month, plus 1.2 points of migrator publishing | 1 in 10: 5 plans kept, about $590 a month, plus 0.3 points |
| Medium | 1 in 10: 36 publishers, about $970 a month, plus 2.4 points | 1 in 5: 10 plans kept, about $1,180 a month, plus 0.7 points |
| Big bet | 1 in 5: 72 publishers, about $1,940 a month, plus 4.8 points | 2 in 5: 20 plans kept, about $2,360 a month, plus 1.3 points |

Money is a month, for one weekly cohort of migrators. Points are on the migrators' 46% publish rate (each 15 migrators is 1 point of 1,500).

**If the guess is wrong:** each 1 in 20 of the 360 is worth 18 publishers and about $480 a month. Each 1 in 10 of the 50 is worth 5 plans and about $590 a month.

Why it matters: a test on all migrators can only see a lift of about 5 points, which is 75 extra publishers a week ([panel notes](../../process/pm-panel-playing-field-20261201.md)). Only a big bet on hypothesis 1 gets near that. Every other idea has to be tested on the narrow group it touches, or shipped and read before and after.

## Hypothesis 1: they leave at the price. Nine experiments

The thing that makes the price hurt is not the amount. It is paying before the move has worked, and a one-way commitment to a platform they have not seen send. The ladder below goes from cheaper ways to see it work, to changing when payment happens.

### Low-hanging fruits (1 in 20 of the 360)

**1. Your 2,500 most engaged readers now, the rest when you pay.**
- Today: an import over 2,500 is held whole. Not one reader gets in until they pay or cut the file by hand ([trial limit](../../../knowledge/product/subscriber-limit-on-trial.md)). With an empty audience, a scheduled email post quietly goes back to draft ([post flow article](../../../knowledge/product/articles/31813557023255-options-on-the-review-page-of-the-post-flow.md)).
- Change: a third button at the held import. beehiiv brings in the 2,500 most engaged readers now and keeps the rest waiting. Ranked by an engagement field when the export has one (beehiiv's own Mailchimp guide already says to bring the member rating). Otherwise the writer picks.
- Why it could work: beehiiv itself advises leaving inactive readers out of the first 2 to 4 weeks of sends ([migrator journey](../../../case/migrator-journey.md), step 10). One Substack mover cut over 2,000 of about 6,500 readers by hand before importing ([Fingers](../../raw/sentiment/blog-fingers.md)). This turns a dead end into a real first send, and the waiting readers become the reason to pay.
- Fear it removes: "Where are my readers?"

**2. A card on file unlocks the whole move, charged when the trial ends.**
- Today: the trial needs no card and blocks the full import, paid tiers and the custom domain ([trial article](https://beehiivhelp.zendesk.com/hc/en-us/articles/22101553752471), updated 19 October 2026).
- Change: movers can add a card on day one. That lifts the three blocks at once. The charge comes at day 14 unless they cancel.
- Why it could work: a card makes abuse expensive, which is likely why the trial has limits at all ([trust for movers](../../../case/trust-for-movers.md)). It also answers our own test of the hypothesis: if a card that is not yet charged works as well as no payment at all, the wall is timing, not price ([core hypothesis](../../../case/core-hypothesis.md), section 8).
- Fear it removes: "I have to commit before I've seen it."

**3. A move guarantee: no first send by day 14, your money back.**
- Today: "All sales are final." Non-usage is named as not refundable ([refund article](../../../knowledge/product/articles/13092084756631-am-i-eligible-for-a-refund.md), updated 29 October 2026).
- Change: a migrator who pays for the move and has not sent a first issue 14 days after paying gets an automatic refund.
- Why it could work: it is a policy change, with no build. It moves the risk of a failed move from the writer to beehiiv. The cost falls only on payers who never publish, about 50 a week, who likely cancel anyway (hypothesis 2).
- Fear it removes: "I pay and it doesn't work."

### Medium (1 in 10 of the 360)

**4. Prove you own the old newsletter, and the move unlocks.**
- Today: every mover gets the same anonymous trial as someone just exploring.
- Change: the writer proves ownership. A code on the old About page, a DNS record they will need later anyway, or a connected Stripe account with payout history. Proof unlocks the full import and paid tiers on the trial, with no card.
- Why it could work: a migrator already gives these trust signals during a normal move ([trust for movers](../../../case/trust-for-movers.md)). Migrators are 15% of signups and 70% of new revenue, so a separate trust path is worth its build ([value per publisher](../../../case/value-per-publisher.md)).
- Fear it removes: being treated like a spammer before doing anything.

**5. Try it on a slice of your readers.**
- Today: on the trial, test emails go only to the writer ([migrator journey](../../../case/migrator-journey.md), trial table).
- Change: a random tenth of the list, about 480 of a median 4,800, moves first, which fits under the cap. They get the first issue from beehiiv. Everyone else gets it from the old platform the same day. beehiiv shows opens and clicks side by side, from numbers the writer types in from the old platform.
- Cost to the writer: they must leave that tenth out of the old platform's send once, which is extra work.
- Why it could work: it is the only way to see the move work before paying, and it needs no change to the cap. Migrators lose all past statistics in the move, so today they have nothing to compare against ([migrator journey](../../../case/migrator-journey.md), "Everything a migrator moves").
- Fear it removes: "Will it land in spam? Will they still open?"

**6. A clean first send releases the rest of the list.**
- Today: a held import stays held until payment, whatever the first send shows.
- Change: builds on idea 1. After the first send to the most engaged 2,500, beehiiv checks bounces and spam reports. If both are under its limits, the rest of the list is released for the trial. Payment comes at day 14, after they have seen it work.
- Why it could work: a clean send is the strongest trust signal, and it is earned inside the product ([trust for movers](../../../case/trust-for-movers.md)). It also makes the first big send safer: a median list of 4,800 crosses beehiiv's 0.30% spam line at about 5 visible reports ([migrator journey](../../../case/migrator-journey.md), "Hard work against real risk"). beehiiv's new sending engine, Hex, paces each inbox provider and screens lists ([Hex note](../../../knowledge/releases/notes/2026-11-11_meet-beehiiv-hex.md), 11 November 2026), so the staged send fits how beehiiv already sends.
- Fear it removes: "Please let this work" at the first send.

### Big bets (1 in 5 of the 360)

**7. Pay after it works.**
- Change: for movers, the trial becomes a move window. Everything is unlocked. Payment is triggered by the first full send, not by a step on the way. Ownership proof (idea 4) or a clean slice send (idea 6) stand in for the card.
- Why it is big: it changes the business model of the trial and moves revenue later for every migrator, including the 250 a week who pay today.
- Fear it removes: paying for something unproven.

**8. See your new home before you sign up.**
- Change: on beehiiv's migrate page, a writer pastes their newsletter's address. Before any account, beehiiv builds a private preview of their site with their public archive in their own look. It also lists what will move, what will not, and the exact price.
- Why it could work: the proof comes before the signup, not after the price. It reaches the 300 migrators a week who drop out before onboarding ends too ([funnel](../../../case/funnel.md)), which this sizing does not count. No newsletter platform does this today. beehiiv's AI website builder works from typed prompts and images, not from a URL ([AI moves you over](../../../case/ai-moves-you-over.md), checked 2 December 2026).
- Fear it removes: "Is this still my publication?"

**9. Your readers pay for your plan.**
- Change: for paid newsletters, the plan fee is taken from the paid subscription money beehiiv collects, not charged to the writer's card. If readers pay less than the plan, the writer owes nothing for that month.
- Why it could work: beehiiv already creates the writer's new Stripe account during a paid move ([migrator journey](../../../case/migrator-journey.md), step 7), so the money passes through a system beehiiv set up. The price is never paid out of pocket before the move works. It is still a flat fee, not a cut, so it keeps beehiiv's "no take rate" story. Whether beehiiv's Stripe setup allows this is our guess, not checked with beehiiv.
- Risk: it only helps paid newsletters, and it is a real pricing change that Tyler and Darren would own.

## Hypothesis 2: the move is too hard, even after paying. Nine experiments

The common shape of every scary step is a one-way click on another platform, then a blind wait of up to 72 hours ([migrator journey](../../../case/migrator-journey.md)). The ladder goes from showing what happened, to beehiiv doing the move.

### Low-hanging fruits (1 in 10 of the 50)

**10. An import receipt.**
- Today: beehiiv quietly removes inactive and duplicate addresses, with no list of who ([CSV article](../../../knowledge/product/articles/12234932545047-common-concerns-with-importing-a-csv-file-into-beehiiv.md)). The marketing promises a move "without losing a single contact" ([migrator journey](../../../case/migrator-journey.md), "Where beehiiv's own pages disagree").
- Change: after each import, one page that adds up. For example: "4,800 in your file, 4,612 now live, 188 left out. Here they are and why." For paying readers: "312 in Stripe, 298 matched to a tier, 14 pay through Apple and need the discount link."
- Why it could work: checking what did not import is one of the four hard parts of the hypothesis. A count that matches lets the writer stop checking and send.

**11. The podcast redirect, done in the right order.**
- Today: the guide says not to redirect until every episode has imported, and apps follow "within a few days" ([podcast import](../../../knowledge/product/articles/39460221594647-importing-your-podcast-to-beehiiv.md)).
- Change: beehiiv detects the old host, says when the import is complete, deep links to the old host's redirect setting, then checks the old feed until the redirect is live. This is Eugene's safe bet from 2 December.
- Size: it reaches podcast movers, not the 50. It keeps its own sizing: about 40 publishers and about $1,000 a month ([safe bets sizing](../safe-bets-sizing.md)).

**12. A person calls paying movers who have not sent by day 5.**
- Change: a paying migrator with no first send by day 5 gets a 30-minute move call offer. Day 5 because the median migrator sends by day 3 (case, other signals).
- Why it could work: every good move story we found had a person helping. Kit and Ghost give that person away for free ([migrator journey](../../../case/migrator-journey.md), "What rivals offer"). The group is small: about 50 a week, so about 25 hours of calls a week at most. That is affordable against $118 a month each.

### Medium (1 in 5 of the 50)

**13. A guard for the paid-reader switch.**
- Today: about 30 steps. Pause old billing at the wrong moment and readers are "charged twice". The Stripe copy "may take up to 72 hours". Emails about failed and expiring cards start switched off on the new Stripe account, and payment failures are higher after a move ([paid troubleshooting](../../../knowledge/product/articles/39165102555927-troubleshooting-paid-subscription-issues.md)).
- Change: beehiiv watches the copy, tells the writer the exact moment to pause old billing, with a link to that setting, then checks the first renewals for double charges. Failed-card emails are on by default for moved accounts.
- Why it could work: the worst failure of the hardest step is timing, not skill ([migrator journey](../../../case/migrator-journey.md)). A guard that owns the timing removes it.

**14. Move tools in the AI assistant connection.**
- Today: through the MCP connection (using beehiiv through an AI assistant), a writer cannot import readers, copy paying readers, import a podcast feed or connect a domain ([MCP check](../../../knowledge/product/migration-through-mcp.md), 2 December 2026).
- Change: expose beehiiv's own importers and the move checks as MCP tools.
- Why it could work: users who use the MCP during onboarding are 3 times more likely to publish (case, a correlation). The job post names agent onboarding through MCP ([role](../../../case/role.md)). It is also the first build step of idea 16.

**15. Copy the look from the old address.**
- Change: paste the old address, and beehiiv sets the logo, colors, fonts and email template before the posts are imported. This is Eugene's medium bet from 2 December.
- Why it could work: imported posts take the default template, and styling can only be fixed post by post afterwards. A look set first saves every old post ([AI moves you over](../../../case/ai-moves-you-over.md)). 12% of non-publishers say they are still setting up the website or branding (case exit survey).
- Honest note: on the fear scale, the look is annoying, not scary ([migrator journey](../../../case/migrator-journey.md), feelings on the board). So it fits hypothesis 2 less well than ideas 13 and 14.

### Big bets (2 in 5 of the 50)

**16. AI moves you over.**
- Change: an agent runs the whole move and checks each step before the next. The writer gives security codes, the payment and the last press on one-way steps. The Substack side runs in the writer's own browser, because Substack's terms forbid letting someone else log in as the writer ([AI moves you over](../../../case/ai-moves-you-over.md)).
- Why it could work: every step but cancelling Apple payers can be done this way. The writer's own time drops from hours to minutes, though the 72-hour waits stay. No platform sells an AI move that we found.

**17. Ninety days of move watch, with a promise.**
- Change: for 90 days after the switch, beehiiv watches the silent failures and alerts the writer. Lost or double-charged payers, failed cards, old signup forms still feeding the old tool, Substack still taking its 10% on moved subscriptions, and broken old links. Anything beehiiv's own steps caused, beehiiv fixes or pays for.
- Why it could work: the most expensive failures of a move are silent and never show in the metric ([migrator journey](../../../case/migrator-journey.md), "Hard work against real risk"). They are likely what turns a payer into a cancellation by day 90, which is the guardrail Eugene added on 3 December ([metric](../../../case/metric.md)).

**18. A free human move for every paying migrator.**
- Change: what Enterprise gets today, a migration team, staged imports and status imports, offered to every migrator who pays ([migrator journey](../../../case/migrator-journey.md), "What rivals offer").
- Why it could work: it matches what Kit and Ghost already give away. It is also the honest benchmark for idea 16: if an AI move does not beat a human move on first sends and cost, it should not ship.

## Challenging the list

**Five Whys on the 50 who pay and never send.**
1. Why no first send? They will not send "we've moved" until the switch is done. Competing reason: life got in the way. One Reddit writer paid for two months and never moved a 14,000 list, blaming family and a holiday ([raw thread](../../raw/sentiment/reddit/2025-05-20-beehiiv-1kr7z9j.md)). Test: ask them on the day-5 call (idea 12).
2. Why is the switch not done? A step is waiting, up to 72 hours for Stripe or the domain, or they fear a one-way click.
3. Why the fear? They cannot see whether it worked. The click happens on the old platform.
4. Why can't beehiiv help? Below Enterprise the move is self-serve, and support answers in 12 to 36 hours ([migrator journey](../../../case/migrator-journey.md)).
5. We stop here. We have no interviews, so the root cause is not proven. Ideas 12 and 13 test it cheaply.

**What argues against hypothesis 1.** At least 345 migrator publishers send to 4,800 readers or more, but only about 200 paying migrators publish. So at least about 145 migrators a week send above the cap without paying ([core hypothesis](../../../case/core-hypothesis.md), section 5). The cap may stop fewer people than the rules suggest. Confidence that the numbers clash: high. Why: unknown.

**The money risk of every hypothesis 1 idea.** Moving payment later can lose payers who would have paid today. Idea 1 gains about $480 a month. It loses money if more than 4 of the 250 migrators who pay each week decide 2,500 readers are enough and never pay ($480 divided by $118). Ideas 1 and 6 keep the rest of the list behind payment for this reason.

**Lenses, briefly.** These are our analytical views, not real interviews.
- Data: hypothesis 2 is too small to test on the publish rate. Read it on paying migrators with no post by day 14, and their cancellations by day 90.
- Engineering: ideas 1, 3 and 12 need almost no build. Ideas 7, 9 and 16 touch billing or other platforms.
- Design (Sisi): ideas 6 and 13 have the richest states to prototype: first-time, empty, success and error.
- CEO (Tyler): he stresses audience ownership and no lock-in ([brief](../../../BRIEF.md)). Ideas 1, 6 and 10 show the writer their whole audience is safe.

## Our three, in the case's format

We pick one per tier and build them as one ladder. The safe bet tests the doubtful hypothesis cheaply. The medium is the trust layer the big swing needs, because an agent cannot finish a move the trial blocks ([trust for movers](../../../case/trust-for-movers.md)).

| | Safe bet | Medium | Big swing |
|---|---|---|---|
| Experiment | 1. Your 2,500 most engaged readers now | 6. A clean first send releases the rest | 16. AI moves you over |
| Hypothesis | Migrators over the cap leave because a held import leaves them with zero readers. Given 2,500 real readers now, more will send | Migrators will send to everyone if they can see a first send land before they pay | Paying migrators stall on the scary steps. An agent that does and checks each step gets them to the first send |
| Insight | The import is held whole, and an empty audience quietly sends a scheduled post back to draft. beehiiv already advises leaving inactive readers out at first | The first big send carries the most risk, and the trial gives no way to rehearse it | Every scary step is a one-way click on another platform followed by a blind wait. Every good move story had a helper |
| What we'd change | A third button at the held import: the most engaged 2,500 now, the rest after payment | A clean first send to the engaged 2,500 releases the rest for the trial. Payment at day 14 | An agent with importers in the MCP, browser control in the writer's own browser, and a check after each step |
| Who's eligible | Migrators whose import goes over 2,500 on the trial | Same group, after their first send | Migrators who pay, or who state paid readers, a domain or a podcast |
| Primary metric | Non-test post within 14 days, among eligible migrators | Same, plus share whose first send reached the full list | Paying migrators with a first send by day 14 |
| Guardrails | Migrators paying at day 90. Spam reports and paused accounts | Same, plus bounces and spam on the second send | Cancellations by day 90. Agent errors on one-way steps. Spam reports |
| Expected lift | 18 more publishers a week, plus 1.2 points of migrator publishing, about $480 a month | 36 more, plus 2.4 points, about $970 a month | 20 more plans kept, plus 1.3 points, about $2,360 a month |
| Kill it if | Fewer migrators pay by day 90 | Spam reports or paused accounts rise for migrators | It does not beat the day-5 call (idea 12) on first sends |

## Prioritisation

1. **First, one data pull, before any build.** Count migrators who hit a paid wall and never upgraded, and how many of them published. Count paying migrators with no post by day 14, and their cancellations by day 90. This tells us which hypothesis is real ([core hypothesis](../../../case/core-hypothesis.md), section 6).
2. **Run the safe bet first.** It is the cheapest build, and its result tells us whether hypothesis 1 is worth the medium and big bets on price.
3. **Ship two things without a test.** The import receipt (idea 10) and the day-5 call (idea 12) reach too few people for an A/B test. They are cheap, and the calls double as the interviews we lack.
4. **Then the medium, then the big swing.** The big swing needs the trust layer from the medium and the MCP tools from idea 14.

**Where this differs from Eugene's current picks.** His safe bet, the podcast redirect (idea 11), reaches podcast movers, not newsletter migrators. His medium, copying the look (idea 15), removes an annoyance more than a fear. We keep his big swing. If he keeps his own three, ideas 1 and 6 still fit as the first step of "pay after it works".

To design end to end, we would pick the medium. It contains the safe bet, and it has every state the case asks for.

## Bottom line

Run C designed 18 migrator experiments, nine for each hypothesis, all sized with one rule. Medium bets use the board's rates, 1 in 10 of the 360 migrators who never publish and 1 in 5 of the 50 who pay but never publish. Low-hanging fruits use half that rate and big bets double. A test on all migrators can only see about 75 extra publishers a week, so only a big bet on price, about 72 publishers and $1,940 a month, comes near being readable. Our three are the most engaged 2,500 readers now (about $480 a month), a clean first send that releases the rest (about $970), and AI moves you over (about $2,360 a month in plans kept). The case's own numbers, at least about 145 migrators a week sending above the cap without paying, are the main reason to test the price hypothesis cheaply before building on it.
