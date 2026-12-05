# Migrator experiments, run B: 18 ideas and the 3 we would bring

> **Status, 5 December 2026:** Not used. Eugene found these experiment runs not useful on 3 December 2026 ("Yet again, it was not useful") and set his own three experiments. Kept for history. Current pages: [decisions](../../../case/decisions.md).


Written 3 December 2026. This is one of three separate runs of the same task (A, B and C). Eugene asked for three low-hanging fruits, three medium bets and three big bets for each of the two migrator hypotheses, then a pick of three in the format the [case](../../../case/Growth_PM_Case_study.pdf) asks for. Run B did not read runs A or C before this page was pushed.

The two hypotheses come from [our core hypothesis](../../../case/core-hypothesis.md), section "Rebuilt on the case stages":

- **Hypothesis 1, the price.** Migrators stall because they must pay before they see the move work. The trial is the Free plan: it holds an import over 2,500 readers whole, and it has no paid tiers, no custom domain and no redirects ([trial limit](../../../knowledge/product/subscriber-limit-on-trial.md)). Confidence: low.
- **Hypothesis 2, the hard move.** Some migrators pay, find the move too hard, never publish and cancel. Confidence: high.

## One sizing method for all 18

The same three steps, every time. Only step 2 is a guess.

1. **Start from a case number.** Hypothesis 1: the 360 migrators a week who start a post and never publish (1,050 minus 690, [case table 1](../../../case/Growth_PM_Case_study.pdf)). Hypothesis 2: the about 50 migrators a week who pay and never publish (our [value-per-publisher table](../../../case/value-per-publisher.md), row 10).
2. **One labelled guess:** the share of that group the experiment wins back. The board's guess for a full fix is 1 in 10 for hypothesis 1 and 1 in 5 for hypothesis 2. Each experiment's guess says in one line why it sits above or below that.
3. **Case values for the rest.** One more migrator publishing is worth $26.90 a month ([value per publisher](../../../case/value-per-publisher.md), row 14). One paying migrator kept is worth $118 a month (case table 1). One more publisher is 0.07 points on the migrator publish rate (1 of 1,500).

**Sensitivity.** Every 10% of the 360 is 36 publishers, about $970 a month and 2.4 points. Every 10% of the 50 is 5 payers kept, about $590 a month and 0.3 points.

All money is a month, for one weekly cohort of migrators. Experiments inside a hypothesis overlap, and the 50 may sit inside the 360, so the numbers do not add up across rows. Confidence in every size: low, because step 2 is a guess.

## All 18 at a glance

| # | Experiment | Hypothesis | Tier | Fear it removes | Guess | Publishers a week | Money a month | Migrator points |
|---|---|---|---|---|---:|---:|---:|---:|
| 1 | Your move works or your money back | Price | Low-hanging | Paying for a move that fails | 5% | 18 | $480 | 1.2 |
| 2 | Your whole list lands, you pay to send | Price | Low-hanging | "Where are my readers?" | 5% | 18 | $480 | 1.2 |
| 3 | Show the saving, not the price | Price | Low-hanging | None, it reframes the cost | 3% | 11 | $290 | 0.7 |
| 4 | Pay after it works, card on file | Price | Medium | Paying before seeing it work | 10% | 36 | $970 | 2.4 |
| 5 | Prove you're a real mover, skip the walls | Price | Medium | Paying before seeing it work | 10% | 36 | $970 | 2.4 |
| 6 | Earn the rest of your list with a clean first send | Price | Medium | An empty audience at the send | 10% | 36 | $970 | 2.4 |
| 7 | A dress rehearsal: build everything, pay to switch on | Price | Big | Paying, and the blind switch | 15% | 54 | $1,450 | 3.6 |
| 8 | The move pays for itself, from your earnings | Price | Big | Paying twice during the move | 5% | 18 | $480 | 1.2 |
| 9 | No trial walls for movers | Price | Big | Every wall at once | 15% | 54 | $1,450 | 3.6 |
| 10 | A person for every payer who hasn't sent by day 3 | Hard move | Low-hanging | Doing the scary steps alone | 40% | 20 | $2,360 | 1.3 |
| 11 | Podcast redirect help | Hard move | Low-hanging | Listeners missing the next episode | 6% | 3 | $350 | 0.2 |
| 12 | A move receipt: what came over and what didn't | Hard move | Low-hanging | Silent losses | 10% | 5 | $590 | 0.3 |
| 13 | Paste your old address, we copy your look | Hard move | Medium | None, it saves work | 10% | 5 | $590 | 0.3 |
| 14 | The paid move with a pause timer | Hard move | Medium | Readers charged twice | 20% | 10 | $1,180 | 0.7 |
| 15 | Every old link keeps working | Hard move | Medium | Lost search traffic and links | 10% | 5 | $590 | 0.3 |
| 16 | AI moves you over | Hard move | Big | All of the above | 50% | 25 | $2,950 | 1.7 |
| 17 | A move with a way back | Hard move | Big | The one-way switch itself | 30% | 15 | $1,770 | 1.0 |
| 18 | Your own AI assistant does the move | Hard move | Big | Doing the steps alone | 20% | 10 | $1,180 | 0.7 |

For hypothesis 2, "publishers" means payers who now publish and stay. They count as publishers and as kept plans.

## Hypothesis 1: they stall at the price

**What would make these work.** Migrators leave when asked to pay before they see the move work. There are three different reasons someone could leave at that moment: they fear wasting money, they can't see whether their readers arrived, or they think it costs too much. The three low-hanging fruits each test one reason. Why it matters: whichever wins tells beehiiv which medium or big bet to build, for little cost.

**A warning from the case itself.** At least about 145 migrators a week send to lists over 2,500 without paying within 90 days ([core hypothesis](../../../case/core-hypothesis.md), section 5). So the cap may stop fewer people than we think. Why it matters: test hypothesis 1 cheaply before building big for it.

### Low-hanging fruits

**1. Your move works or your money back.**
- Insight: today "all sales are final", and "non-usage of the platform" is named as not refundable ([refund article](../../../knowledge/product/articles/13092084756631-am-i-eligible-for-a-refund.md), updated 29 October 2026). A mover who pays and fails to move is exactly that case.
- Change: for migrators only, a full refund if the first post hasn't gone out within 14 days of paying. Shown on the held-import screen.
- Why it's not obvious: it doesn't delay the payment. It makes the payment reversible. If this works as well as pay-after-it-works, the fear is about losing money, not about paying.
- Guess 5%: it helps only those who fear wasting money, and the card is still charged up front.

**2. Your whole list lands, you pay to send.**
- Insight: an import over 2,500 is held whole, and none of it gets in ([trial limit](../../../knowledge/product/subscriber-limit-on-trial.md)). The importer also quietly drops inactive and duplicate addresses ([migrator journey](../../../case/migrator-journey.md)). So the migrator never sees whether the move worked.
- Change: process the whole list during the trial. Show "4,812 readers arrived, 37 dropped, here is who and why". Sending above 2,500 still needs a plan.
- Why it's not obvious: beehiiv gives nothing away, since sending is still paid. It turns "pay to find out" into "pay to use what you can already see".
- Guess 5%: it removes the doubt, not the price.

**3. Show the saving, not the price.**
- Insight: a paid Substack writer pays Substack 10% of revenue, and beehiiv takes 0% of paid subscriptions ([fee map](../../../knowledge/revenue/OFFICIAL-FEE-MAP.md)). Onboarding already asks list size and whether they have a newsletter.
- Change: at the wall, show the writer's own yearly saving, worked out from their public price and list size, next to the plan price.
- Why it's not obvious: for a paid writer the wall is really a saving they haven't seen. It also tests whether price is the reason at all.
- Guess 3%: only paid Substack writers have a clear saving, and words alone move few people.

### Medium bets

**4. Pay after it works, card on file.**
- Insight: the trial needs no card, so it blocks everything that reaches other people's inboxes or money ([trust for movers](../../../case/trust-for-movers.md)). A card makes abuse expensive.
- Change: a migrator who adds a card gets the full import, paid tiers, the domain and redirects in the trial. The card is charged at the first send to more than 2,500, or at trial end, whichever comes first. Cancel any time before.
- Why it's not obvious: the charge moves to the moment the move has visibly worked: the first full send.
- Guess 10%: this is the full fix the board's 1 in 10 assumed.

**5. Prove you're a real mover, skip the walls.**
- Insight: a migrator already gives strong proof during the move: a Stripe account with payout history, and DNS ownership of their domain ([trust for movers](../../../case/trust-for-movers.md)).
- Change: verified movers get the walls lifted for the trial with no card.
- Why it's not obvious: run next to number 4, it answers our core hypothesis's own test: is the wall the price, or just its timing ([core hypothesis](../../../case/core-hypothesis.md), section 8)?
- Guess 10%: the same as number 4 on purpose, because the test is which of the two wins.

**6. Earn the rest of your list with a clean first send.**
- Insight: about 5 visible spam reports on a 4,800 list cross beehiiv's 0.30% problem line ([migrator journey](../../../case/migrator-journey.md)). So the first send to a big list is risky for beehiiv too.
- Change: during the trial, import the full list and send first to the 2,500 most engaged readers. If bounces and spam reports stay low, the rest of the list unlocks for the trial automatically.
- Why it's not obvious: beehiiv's own advice is to leave inactive readers out at first. The safety step and the unlock become the same step.
- Guess 10%: it directly lets a held-import writer publish, but only for writers with an engaged list.

### Big bets

**7. A dress rehearsal: build everything, pay to switch on.**
- Insight: the fear steps all follow one pattern. A one-way switch on another platform, then a blind wait ([migrator journey](../../../case/migrator-journey.md)).
- Change: the whole new home is built before any payment: the site at a preview address with old posts, the full list, tiers mapped from Stripe read-only, and domain records checked. The writer sees it next to the old one. One payment switches it on.
- Why it's not obvious: it separates building from switching. Nothing on the old platform is touched until the writer has seen the finished result.
- Guess 15%: it removes the upfront payment and the blind switch together.

**8. The move pays for itself, from your earnings.**
- Insight: during a move the writer pays twice, the old platform and beehiiv. beehiiv already holds the payouts for its Ad Network and paid recommendations ([fee map](../../../knowledge/revenue/OFFICIAL-FEE-MAP.md)).
- Change: no upfront charge for movers. The plan is taken from their first ad and Boost earnings, and the card covers only any shortfall.
- Why it's not obvious: it uses beehiiv's own money engine as the payment method, so a migrator's audience pays for the move.
- Guess 5%: only writers whose lists earn enough. Risk: taking from subscription revenue would break beehiiv's "0% commission" promise, so keep it to ads and Boosts.

**9. No trial walls for movers.**
- Insight: the cap, paid tiers, the domain and redirects all sit in one trial ([migrator journey](../../../case/migrator-journey.md), the table "What the trial blocks").
- Change: anyone who says "I have a newsletter" in onboarding gets every Pro limit for 14 days. No card, no check.
- Why it's not obvious: it is the clean ceiling test of hypothesis 1. If it barely moves publishing, the price wall is not real.
- Guess 15%: everything a move needs, for everyone. Highest risk to deliverability and abuse.

## Hypothesis 2: the move is too hard after paying

**What would make these work.** The 50 have already paid, so price is no longer the problem. Every good migration story we found had a person helping. Kit moves writers for free with its team, and Ghost does it free with an annual plan ([migrator journey](../../../case/migrator-journey.md), sections on rivals and movers). Why it matters: the group is small, about 50 a week, so a person can reach every one of them.

### Low-hanging fruits

**10. A person for every payer who hasn't sent by day 3.**
- Insight: the median migrator publishes on day 3 (case, page 3). A payer with no post by then is already late.
- Change: on day 3, a beehiiv person offers a 30-minute move call, and does the scary steps with them on screen.
- Why it's not obvious: 50 calls of 30 minutes is about 25 hours a week, under one person's time. Each call also records where the move broke. That record becomes the script for number 16.
- Guess 40%: they have already paid, and a person is what worked in every good story.

**11. Podcast redirect help.**
- Insight: beehiiv says "Do not redirect until all episodes imported", and the redirect is set at the old host ([migrator journey](../../../case/migrator-journey.md), step 8). Until it is live, a new episode does not reach existing listeners.
- Change: detect the old host, link straight to its redirect setting, block the redirect step until the import is complete, then check that the redirect works ([safe-bet sizing](../safe-bets-sizing.md)).
- Why it's not obvious: the risky click happens outside beehiiv, and beehiiv can check it from outside.
- Guess 6%: in this frame it only counts newsletter payers who also have a podcast. Its main value is podcast movers in case table 2, about $1,000 a month by [our earlier sizing](../safe-bets-sizing.md), which used another method. Treat the two numbers separately.

**12. A move receipt: what came over and what didn't.**
- Insight: the costliest failures are silent: dropped addresses, comped readers, iPhone-app payers, paid posts that arrive public ([migrator journey](../../../case/migrator-journey.md)).
- Change: after the move, one page compares the old platform's counts with beehiiv's, lists every reader or post that didn't come, and gives the fix for each.
- Why it's not obvious: it shows bad news on purpose. A writer who can see the gaps can close them and send. A writer who suspects gaps waits.
- Guess 10%: it helps writers stuck on doubt, not on work.

### Medium bets

**13. Paste your old address, we copy your look.**
- Insight: imported posts take the default template, and styling can only be fixed post by post afterwards ([AI moves you over](../../../case/ai-moves-you-over.md)). No newsletter platform rebuilds a site from a URL today. Mailchimp only pulls colors and fonts.
- Change: the writer pastes the old address before the import. beehiiv rebuilds the site and email template to match, so every old post lands in the right look.
- Why it's not obvious: the trap is the order. The look must be copied before the import, not after.
- Guess 10%: it saves an annoying step, not a scary one.

**14. The paid move with a pause timer.**
- Insight: the paid move is about 30 steps. Its worst failure is timing: pause old billing too late and "subscribers will be charged twice". The Stripe copy can take up to 72 hours ([migrator journey](../../../case/migrator-journey.md)).
- Change: beehiiv watches the Stripe copy, confirms "812 of 812 paying readers copied", and only then says "pause Substack billing now", with a direct link. It also warns about any reader due to renew in both places within 72 hours.
- Why it's not obvious: the fix is not fewer steps. It is telling the writer the safe moment.
- Guess 20%: the scariest step, but only paid newsletters meet it.

**15. Every old link keeps working.**
- Insight: every platform except Substack needs 301 redirects (permanent forwards) for old links. Redirects are off in the trial and on Free, and capped at 10 on Lite ([migrator journey](../../../case/migrator-journey.md), plan limits). A writer with 200 old posts needs 200.
- Change: read the old site's sitemap, match each old address to its imported post, apply the whole redirect map at the switch, and check every link. Move redirects don't count against the Lite cap.
- Why it's not obvious: the cap is a pricing choice. It quietly makes Lite unfit for anyone moving a website.
- Guess 10%: only writers with their own domain who are not on Substack.

### Big bets

**16. AI moves you over.**
- Insight: an agent with the writer's access could do every step except cancel iPhone-app subscriptions ([AI moves you over](../../../case/ai-moves-you-over.md)).
- Change: beehiiv's agent runs the move and checks each step before the next. The writer approves the payment, gives security codes, and presses the first send.
- Why it's not obvious: the new part is the checks between steps. They turn the blind waits into confirmations. Substack's terms forbid letting someone else log in as the writer (6 October 2026), so the Substack side must run in the writer's own browser.
- Guess 50%: it does the work, but the waits of up to 72 hours stay.

**17. A move with a way back.**
- Insight: Eugene's lens is fear of irreversible loss. The podcast redirect and the domain can be pointed back, but writers don't know that ([migrator journey](../../../case/migrator-journey.md)).
- Change: for 30 days after the switch, one button undoes the move: the domain and podcast point back, beehiiv billing pauses, and readers export in the old platform's format.
- Why it's not obvious: instead of making the switch easier, it makes it not final.
- Guess 30%: it removes the fear behind every one-way step, but the writer still does the work.

**18. Your own AI assistant does the move.**
- Insight: migrators who used the MCP connection (using beehiiv through an AI assistant) in onboarding publish 3 times as often (case, page 3). Today the MCP has no tool to import readers, copy paying readers, import a feed or connect a domain ([MCP move test](../../../knowledge/product/migration-through-mcp.md), 2 December 2026).
- Change: add the move tools to the MCP, plus a guided "move my newsletter" skill for Claude and ChatGPT.
- Why it's not obvious: the writer's own assistant already runs in the writer's own browser and session, which avoids the Substack terms problem. It is the cheaper first step towards number 16.
- Guess 20%: the 3 times is from people who chose to use an assistant, so most of it is self-selection.

## Prioritisation

We scored each experiment on money at its guess, confidence in its hypothesis, and build effort. Three rules decided the order:

1. **Fix the certain leak first.** Hypothesis 2 has high confidence, and its group is small enough to reach by hand.
2. **Test the uncertain leak cheaply.** Hypothesis 1 is bigger, but the case's own numbers cast doubt on it. Test it with a billing change before building big for it.
3. **Build the big swing on what the first two teach.** The calls record where moves break. The price test shows whether beehiiv can let movers in before paying, which the agent needs.

| Pick | Experiment | Why this one in its tier |
|---|---|---|
| Safe bet | 10. A person for every payer who hasn't sent by day 3 | Highest money of the cheap ones, strongest evidence, no build, and it writes the agent's script |
| Medium | 4. Pay after it works, card on file | The cheapest real test of the bigger, less certain leak. Run number 5 as a second arm if possible |
| Big swing | 16. AI moves you over, with the way back from 17 built in | The most money in hypothesis 2, and no newsletter platform offers it |

To design end to end, we would pick number 4. It is a real product surface with clear first-time, empty, success and error states. It is cheap to build, and its result decides whether the bigger hypothesis is real.

**Where this differs from the current plan.** Eugene's current picks are podcast redirect help (safe), copying the look (medium) and AI moves you over (big). In this frame, podcast help reaches about 3 of the 50 stuck payers, and copying the look fixes an annoying step rather than a scary one. Both stay on the list above.

## The three picks, in the case's format

### Safe bet: a person for every paying mover who hasn't sent by day 3

- **Hypothesis:** if a beehiiv person helps paying migrators through the scary steps, more of them will publish within 14 days and keep paying.
- **Insight:** about 50 migrators a week pay and never publish ([value per publisher](../../../case/value-per-publisher.md)). Every good migration story we found had a person helping, and Kit and Ghost move writers for free with a person ([migrator journey](../../../case/migrator-journey.md)). The median migrator publishes on day 3 (case, page 3).
- **What we'd change:** on day 3 after paying, any migrator with no published post gets an in-app message and an email offering a 30-minute move call. The person does the paid move, the domain and the first send with them on screen, and logs which step stopped them.
- **Primary metric:** share of paying migrators who publish a non-test post within 14 days of paying. Today about 80% (200 of 250, our model).
- **Guardrails:** share still paying at day 90. Support hours per extra publisher. Spam reports and paused accounts on first sends.
- **Expected lift:** about 20 more payers publish and stay, 80% to 88%. About $2,360 a month per weekly cohort, and 1.3 points on migrator publishing. Guess: 40% of the stuck payers are saved. Each 10% is worth about $590 a month.
- **Test:** split paying migrators into two groups. In one, those with no post on day 3 get the offer. About 330 paying migrators in each group detect 80% to 88%.
- **Kill it if:** publishing among payers doesn't rise, or the support hours per extra publisher cost more than the $118 a month each one keeps.

### Medium: pay after it works

- **Hypothesis:** if migrators can move everything before they are charged, more will publish within 14 days, with no fewer still paying at day 90.
- **Insight:** the trial holds a list over 2,500 whole, and blocks paid tiers, the domain and redirects ([trial limit](../../../knowledge/product/subscriber-limit-on-trial.md)). The trial needs no card, which is likely why it blocks what reaches other people ([trust for movers](../../../case/trust-for-movers.md)). The price appears only at the last import step.
- **What we'd change:** migrators who add a card unlock the full import, paid tiers, the domain and redirects in the trial. The card is charged at the first send to more than 2,500 readers, or at trial end. A second arm, if possible: verified movers (Stripe or DNS) get the same with no card.
- **Primary metric:** share of migrators who publish a non-test post within 14 days of signup, read only on migrators who meet a wall. beehiiv can count them.
- **Guardrails:** share still paying at day 90 (people may now pay later or not at all). Spam reports, bounces and paused accounts in the first 14 days. Chargebacks.
- **Expected lift:** about 36 more publishers a week, 46% to 48.4% on all migrators, about $970 a month per weekly cohort. Guess: 1 in 10 of the 360. Each 10% is worth about $970 a month.
- **Kill it if:** publishing among walled migrators doesn't rise, or day-90 paying share falls.

### Big swing: AI moves you over, with a way back

- **Hypothesis:** if an agent does the move and checks each step, and the writer can undo the switch for 30 days, almost every paying migrator will publish.
- **Insight:** the hard part is not the number of steps. It is a few one-way switches on other platforms, each followed by a wait of up to 72 hours ([migrator journey](../../../case/migrator-journey.md)). An agent can do every step except cancel iPhone-app subscriptions ([AI moves you over](../../../case/ai-moves-you-over.md)).
- **What we'd change:** beehiiv's agent runs the import, the paid move with its pause timer, the redirects, the domain and the podcast. It checks each step before the next. The Substack side runs in the writer's own browser. The writer approves, gives codes and presses send. A 30-day undo covers the domain, the podcast and billing.
- **Primary metric:** share of paying migrators who publish a non-test post within 14 days of paying.
- **Guardrails:** share still paying at day 90. Spam reports and paused accounts. Agent errors on one-way steps, which must be zero. Undo rate.
- **Expected lift:** about 25 more payers publish and stay, 80% to 90%. About $2,950 a month per weekly cohort, and 1.7 points on migrator publishing. Guess: half of the 50 are saved. Each 10% is worth about $590 a month.
- **First version:** the agent only prepares and checks. The person from the safe bet presses the one-way buttons with the writer.

## What would prove us wrong

- **Hypothesis 1:** number 9 (no walls at all) barely moves publishing among walled migrators. Then the price wall is not why they stall.
- **Hypothesis 2:** the calls in number 10 find most stuck payers were never trying to move, for example they paid for ads or a second newsletter. Then the hard move is not why they stall.

## Bottom line

Each of the two migrator hypotheses gets nine experiments, sized one way: a case group, one guess of the share won back, and case values of $26.90 per extra migrator publisher or $118 per paying migrator kept. Run B would bring three. The safe bet is a person for every paying migrator with no post by day 3, about $2,360 a month and 80% to 88% of payers publishing. The medium bet is pay after it works, about $970 a month and 46% to 48.4% of migrators publishing. The big swing is AI moves you over with a 30-day way back, about $2,950 a month and 80% to 90% of payers publishing. All sizes rest on one guess each, and the case's own numbers cast doubt on the price hypothesis, so it is tested cheaply first.
