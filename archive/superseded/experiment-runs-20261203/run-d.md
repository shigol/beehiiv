# Run D: experiments for the two migrator hypotheses

> **Status, 5 December 2026:** Not used. Eugene found these experiment runs not useful on 3 December 2026 ("Yet again, it was not useful") and set his own three experiments. Kept for history. Current pages: [decisions](../../../case/decisions.md).


Written 3 December 2026 by run D of three independent runs (D, E and F), for Eugene. It starts from a line-by-line read of the [case PDF](../../../case/Growth_PM_Case_study.pdf), all four pages, and the two hypotheses in [core hypothesis](../../../case/core-hypothesis.md), section "Rebuilt on the case stages". It did not open runs A to C or the earlier [recommendation](recommendation.md), so it stays independent.

How it was made, in four passes: a first draft of nine ideas for each hypothesis, a challenge of every idea against the case lines and six points of view (the CEO, the CMO, Product, Design, Engineering and Data), a check of every cited fact against the repository, and a revision. The views are our own analytical lenses, not interviews.

## 1. Every case line we used, and how

| Case line, as written | What we take from it | Where we use it |
|---|---|---|
| "Columns aren't strictly sequential: some users publish without sending a test post, and some convert to paid without ever publishing" | The case itself says people pay without publishing. That is the group the hard-move hypothesis is about. It also means "started a post but never published" is a subtraction of totals, not a measured step | The hard move, all nine ideas. The sizing groups |
| Migrators: 1,500 sign up, 1,200 finish onboarding (80%), 1,050 create a post (70%), 900 send a test (60%), 690 publish (46%), 250 pay (16.7%), $118 a month | Migrators start posts more than any group and write fastest. They stall at the send, not in the editor | The groups we size: 360 who start and never publish (1,050 minus 690). The $118 plan value |
| "Conversion measured within 90 days of signup" | The 250 payers include anyone who paid once. Some may have cancelled by day 90 | Guardrail: still paying at day 90, not just "paid" |
| Table 3: publishers pay at 15.6%, non-publishers at 1.85%, "the 8.4x" | Mixed groups. Inside groups it is about 4.7 times in our model, which gives $26.90 a month for one more migrator publisher ([value per publisher](../../../case/value-per-publisher.md), row 14) | Value of each extra publisher |
| "85% of first non-test posts happen in the first 14 days. After day 14, the chance a user ever publishes falls below 5%" | The publishing window and the 14-day trial are the same two weeks. A fix that lands after day 14 is too late | Primary metric: publish within 14 days. Every idea must act inside the trial |
| "Time to first post (median): 3 days for migrators" | A migrator with no post by day 5 is already behind most migrators. That is a cheap, early trigger | Trigger for the human call and for the big swing's first test group |
| "Audience at first send (median subscribers): 4800 for migrators" | At least 345 of the 690 migrator publishers sent to 4,800 or more. Only 250 migrators paid. So at least 95 sent far above the 2,500 free cap without paying. The cap may not stop as many people as we think | Section 3, the case against the price wall. Why the safe bet must also measure the wall |
| "Device: 57% of signups happen on mobile, but 84% of first non-test posts are sent from desktop" | The move itself (export a file, Stripe, domain records) is desktop work. A migrator who signs up on a phone cannot do it there | Touchpoints are emails that open the right desktop step, not mobile screens |
| "Time from first post to paid (median): 19 days" | Payment usually comes well after the first post, not at it. In our model about 200 of the 297 publishers who pay are migrators, so at least about 50 migrators who publish and pay do so 19 or more days after the first post. Many migrators did not pay at an import wall | Section 3. Supports "publish first, pay later" designs, the medium bet above all |
| "Users who start from a template are 1.6x more likely to publish" | Association, not cause. A migrator's first post is usually the same post: "we've moved" | The "we've moved" template idea |
| "Users who use AI writing tools in their first draft are 1.3x more likely to publish" | The smallest lift in the list. Migrators already have words, so AI writing helps them least | Weighs against AI writing ideas for migrators |
| "Users who use the beehiiv MCP (via an AI assistant such as Claude or ChatGPT) to help them complete onboarding are 3x more likely to publish" | The largest association in the case, likely partly self-selection by keen users. Today's MCP cannot move readers, paying readers or the domain ([MCP test](../../../knowledge/product/migration-through-mcp.md)) | The big swing |
| Exit survey, n=1,200: "don't know what to write (31%), too few subscribers to bother (24%), just exploring (19%), editor or design felt complex (14%), still setting up website or branding (12%)" | Not split by segment. Migrators are 810 of the 8,100 who never publish, about 10%. If sampled evenly, about 120 of the 1,200 answers are theirs. So the survey mostly speaks for beginners. Two answers could still fit migrators: "too few subscribers" if a held import leaves the list empty, and "still setting up website or branding" | We do not size anything from the survey. It shapes two ideas only |
| "Nothing is off limits: onboarding, the editor, templates, AI, email, lifecycle, pricing, in-app moments, anything" | Pricing and trial rules are fair game | Five of the price-wall ideas change pricing or trial rules |
| "Assume you have Product, Engineering, Design, Data and Marketing support" | A support person or a migration specialist counts as a resource | The human call and the done-for-you move |
| "Sign up for a free account, go through onboarding yourself" | Eugene's trial account shows "Free Plan, 2,500 subs" during the trial ([trial limit](../../../knowledge/product/subscriber-limit-on-trial.md)). Onboarding asks migrators their list size in bands: 1-5k, 5-25k and up ([onboarding screens](../../raw/product/onboarding-what-are-you-building-20261201/README.md)) | beehiiv already knows at signup who will hit the cap. Anyone above 5k certainly will |
| What to bring, item 2: "the hypothesis, the insight, what you'd change, the primary metric and guardrails, and roughly how big a lift you'd expect. Range them from a safe bet to a big swing" | The exact format | Section 7 |
| What to bring, item 3: "Effort, confidence, expected impact, sequencing" | The prioritisation columns | Section 8 |
| One fully designed solution: "first-time, empty, success and error, plus any email or in-app touchpoints", "the result that would make you kill it" | Each pick needs states that exist and a kill rule | Section 9 |
| "Rigour: sensible experiment design, honest about risks and what the data can and can't tell you" | We must show where the case argues against us | Section 3 |

## 2. The two hypotheses and the one sizing rule

**The price wall.** Migrators are asked to pay before they have seen the move work: a list over 2,500 is held whole until they pay, and paid tiers and their own web address are not in the trial. Some leave. Group: the 360 migrators a week who start a post and never publish (1,050 minus 690, case table 1). Confidence: low.

**The hard move after paying.** Some migrators pay, find the move too hard, never publish and cancel. Group: about 50 migrators a week who pay and never publish. This comes from our model, not the case, and the case allows anything from 0 to 150 ([value per publisher](../../../case/value-per-publisher.md), row 10). Confidence: high that the move is hard, low on the count.

The two groups overlap. Some of the 50 may be inside the 360. So the two never get added together.

**One rule sizes every idea.** Take the case group. Make one labelled guess: what share of the group publishes because of the change. Multiply by a case value. Then add one sensitivity line.
- Price wall: each extra publisher is worth $26.90 a month ([value per publisher](../../../case/value-per-publisher.md), row 14). Each 1 in 20 of the 360 (18 people) is about $480 a month and 1.2 points of migrator publishing.
- Hard move: each payer who publishes and keeps paying is worth $118 a month, the case's migrator plan. Each 1 in 10 of the 50 (5 people) is about $590 a month and 0.3 points.
- Points are out of the 1,500 migrators who sign up a week. Money is a month, for one weekly cohort.

## 3. What the case says against us

Three case lines cut against the price wall. We keep the hypothesis, but the first experiment has to test it, not assume it.

1. **At least 95 migrators a week send above the cap without paying.** The median migrator sends to 4,800. So at least 345 send above 2,500. Only 250 pay. Why it matters: either the cap does not bind everyone, or the illustrative numbers do not fit together. Confidence: high that the numbers clash.
2. **Payment comes after publishing, by a median of 19 days.** If migrators paid at the import, that gap would be near zero for them. Why it matters: many migrators publish first and pay later, so a wall before the first send is not where most of them pay. Confidence: medium, since the 19 days covers all segments.
3. **A small lift cannot be seen on all migrators.** With about 1,560 migrators in each arm, a test can reliably see about 5 points on a 46% base (two-sided 5%, 80% power). Most ideas below are worth 0.3 to 2.4 points on all migrators. Why it matters: each test must be read on the group it targets, such as migrators with a held import, where the same people make a much larger share. Confidence: high for the arithmetic.

## 4. Nine ideas for the price wall

Group: the 360. Value: $26.90 a publisher. Guess: share of the 360 who publish because of the change.

| Size | Idea | What changes | Why we think it works | Guess | Lift a week | A month |
|---|---|---|---|---|---:|---:|
| Low-hanging fruit | Warn at the list-size answer | When a migrator picks a list size above 5k in onboarding, tell them right there about the 2,500 trial limit and the choice they will face. Today the limit shows only at the last import step | beehiiv already asks list size. The wall is a surprise at the end, after uploading and mapping | 1 in 50 | 7 publishers, 0.5 points | about $190 |
| Low-hanging fruit | Bring your best 2,500 now | If a list is over the limit, import the 2,500 most engaged readers now and hold only the rest, instead of holding the whole list | Today "the whole import stays on hold... including subscribers who would fit", so the audience stays empty and the post cannot go out. beehiiv's own guides already say to leave inactive readers out of the first 2 to 4 weeks | 1 in 20 | 18 publishers, 1.2 points | about $480 |
| Low-hanging fruit | Money back if the first send fails | At the wall: pay now, full refund if the first send does not go out within the trial | Removes the "before I've seen it work" risk without changing the gate. Today "all sales are final" and non-use is not refundable ([refunds](../../../knowledge/product/articles/13092084756631-am-i-eligible-for-a-refund.md)), so this is a policy change, not copy | 1 in 50 | 7 publishers, 0.5 points | about $190 |
| Medium | Prove you own it, move it all | A code on the old About page, or the domain record they need later anyway, unlocks the full import on the trial | Ownership is checkable. Migrators arrive with a sending history ([trust for movers](../../../case/trust-for-movers.md)) | 1 in 15 | 24 publishers, 1.6 points | about $650 |
| Medium | Start the full move now, pay on day 14 | Card on file unlocks the full list, paid tiers and the custom domain during the trial. The charge comes at trial end | Unlocks all three walls at once. Payment already comes a median 19 days after the first post, so charging at day 14 moves little money | 1 in 15 | 24 publishers, 1.6 points | about $650 |
| Medium | First month free for movers | Same unlock, but the first paid month is free | Run as a third arm next to the card idea. It tells price apart from timing | 1 in 15 | 24 publishers, 1.6 points | about $650 |
| Big bet | Pay after your first full send | No charge until the first send to the whole list lands. Billing starts that day | Removes the wall fully. Pricing and fraud risk sit with beehiiv | 1 in 10 | 36 publishers, 2.4 points | about $970 |
| Big bet | Preview the move before paying | beehiiv imports posts, readers and the look into a private preview with real counts and a test send to the writer. Pay to go live | Replaces "trust us" with seeing it. Still asks for money before the first send | 1 in 15 | 24 publishers, 1.6 points | about $650 |
| Big bet | A movers' free plan | Verified movers get a free plan up to 10,000 readers. beehiiv earns from ads and paid subscriptions until they upgrade | A different business model for movers. The biggest change to revenue | 1 in 10 | 36 publishers, 2.4 points | about $970 |

## 5. Nine ideas for the hard move after paying

Group: the about 50 who pay and never publish. Value: $118 a plan kept. Guess: share of the 50 who publish and keep paying because of the change.

| Size | Idea | What changes | Why we think it works | Guess | Lift a week | A month |
|---|---|---|---|---|---:|---:|
| Low-hanging fruit | A person calls by day 5 | Every paying migrator with no post by day 5 gets an offer of a 20-minute call with support | The median migrator posts by day 3, so day 5 is already late. 50 a week is about 10 a day, one person's job. Payers already get human support | 1 in 5 | 10 kept, 0.7 points | about $1,180 |
| Low-hanging fruit | A "we've moved" first post | A ready template for the moving announcement, sent by default to the most engaged readers | A migrator's first post is usually this post. Templates go with 1.6 times more publishing. Sending to engaged readers first lowers spam risk on the riskiest send | 1 in 10 | 5 kept, 0.3 points | about $590 |
| Low-hanging fruit | "Safe to redirect now" for podcasts | beehiiv checks the episode import is complete and then tells the writer it is safe to set the redirect at the old host, with that host's exact steps | Today the writer must guess: "Do not redirect until all episodes imported." Applies only to movers with a podcast | 1 in 25 | 2 kept, 0.1 points | about $240 |
| Medium | Send first, move payers second | Guide the move in two halves: the first post goes to free readers now, and paying readers and the domain move after | The metric needs one send, not the whole move. Today the move bunches every scary step before the first send | 1 in 5 | 10 kept, 0.7 points | about $1,180 |
| Medium | Copy the look from the old address | Paste the old site's address. beehiiv rebuilds the look before posts are imported | Imported posts take the default template, and styling can only be fixed post by post later. No newsletter platform does this today ([AI moves you over](../../../case/ai-moves-you-over.md)) | 1 in 10 | 5 kept, 0.3 points | about $590 |
| Medium | A paid move with checks | The paying-reader move shows checks at each step: payer counts match, old billing is paused, failed-card emails are on | Its worst failure is readers "charged twice", and failed-card emails start switched off on the new Stripe account ([migrator journey](../../../case/migrator-journey.md)) | 1 in 10 | 5 kept, 0.3 points | about $590 |
| Big bet | AI moves you over | An agent does the move through beehiiv's own importers and the MCP connection (using beehiiv through an AI assistant). The writer only approves codes, payment and the first send | The MCP goes with 3 times more publishing, the largest signal in the case. Today's MCP cannot move readers, payers or the domain | 2 in 5 | 20 kept, 1.3 points | about $2,360 |
| Big bet | Switch-over day with undo | All one-way switches (old billing, podcast feed, domain) run at one chosen moment, each checked, with a one-click way back for seven days | Eugene's lens: writers fear losses they cannot undo. The feed and the domain can be pointed back, so an undo is possible | 1 in 5 | 10 kept, 0.7 points | about $1,180 |
| Big bet | A free move by a person | A migration specialist does the move for anyone on a yearly plan | Kit and Ghost already give this away to win movers. Every good beehiiv move story we found had a person helping | 2 in 5 | 20 kept, 1.3 points | about $2,360 |

## 6. The challenge pass: what changed

Each idea was put to six views. The strongest objection, and what we changed:

| Idea | Strongest objection, and from whom | What we did |
|---|---|---|
| Warn at the list-size answer | Data: it may lower publishing, since some who would have cut their list and published now leave earlier | Kept as a low-hanging fruit, guardrail on onboarding completion. Not picked |
| Bring your best 2,500 now | CMO and CEO: some who would have paid at import now publish free. Data: the case clash says the cap may not bind many | Kept and picked as the safe bet. It also measures how many hit the wall, which settles the clash. Guardrail on paying by day 30 and day 90 |
| Money back if the first send fails | CEO: a refund rule invites abuse, and today's policy says sales are final | Kept as a low-hanging fruit in effort, but it needs a policy decision. Not picked |
| A clean first send unlocks the rest (first draft) | Data: for the metric it adds nothing beyond "best 2,500 now", since the first send already happens | **Cut.** Replaced by "First month free for movers", which answers a question no other idea does |
| Prove you own it | Engineering: a code on a Substack About page is easy, a domain record is not for most writers. Design: one more task before the move | Kept as a medium. Not picked, since the card idea unlocks more for less work |
| Start the full move now, pay on day 14 | Product: a card form may cut trial starts. Fix: it is offered only at a wall, never at signup | Picked as the medium |
| Pay after your first full send | CEO: fraud risk on sending to large lists from new accounts. CMO: revenue arrives later | Kept as a big bet. Only worth it if the medium shows timing matters more than price |
| A movers' free plan | CEO: changes the business model for 70% of new monthly revenue | Kept as a big bet, not picked |
| A person calls by day 5 | Data: 50 a week is too few for an A/B test on the publish rate | **Changed from a test to a start-now research step.** It runs on day one beside the picks, and every call feeds the big swing's design |
| "Safe to redirect now" for podcasts | Data: in this group it is the smallest, about 2 people a week | Kept, not picked. Eugene's earlier sizing ($1,000 a month in [safe-bet sizing](../safe-bets-sizing.md)) used a different group, all podcast movers blocked by the redirect. Both numbers stand on their own method |
| Send first, move payers second | Product: writers who publish but never finish the move may cancel later. It could buy first posts with churn | Kept as a medium, not picked. Guardrail would be finishing the move by day 30 |
| Copy the look | Engineering: rebuilding any site from a URL is fuzzy. Design: a bad copy is worse than a template | Kept. Note it acts before paying too, so it fits both hypotheses |
| AI moves you over | Engineering: Substack's terms forbid letting someone else log in as the writer, so the Substack side must run in the writer's own browser ([AI moves you over](../../../case/ai-moves-you-over.md)). It also fails in the trial without an unlock | Picked as the big swing, built after the medium, which removes the trial walls the agent would hit |
| A free move by a person | CEO: people cost scales with signups. CMO: matches Kit and Ghost, so it is defence, not difference | Kept as a big bet, not picked |

## 7. The three we recommend, in the case's format

### Safe bet: bring your best 2,500 now

- **Hypothesis.** If a migrator whose list is over the 2,500 trial limit can import their 2,500 most engaged readers now, instead of having the whole list held, more will publish a first post within 14 days.
- **Insight.** Today "the whole import stays on hold until you upgrade your plan, including subscribers who would fit within your current limit" ([trial limit](../../../knowledge/product/subscriber-limit-on-trial.md)). An email audience with no active readers blocks sending. beehiiv's own migration guides already say to leave inactive readers out for the first 2 to 4 weeks. So the change matches beehiiv's own deliverability advice. It also makes the riskiest send safer: on a 4,800 list about 5 visible spam reports cross beehiiv's 0.30% problem line ([migrator journey](../../../case/migrator-journey.md)).
- **What we'd change.** At the Review and confirm step of an over-limit import, offer "Bring your 2,500 most engaged readers now. The other readers wait until you upgrade." Engagement comes from the file where it exists (for example Mailchimp's member rating), else the most recent sign-ups, else the writer chooses. After the first send, show and email "Your first issue reached 2,500 readers. Your other readers are waiting."
- **Primary metric.** Share of migrators with an over-limit import who publish a non-test post within 14 days of signup.
- **Guardrails.** Share paying by day 30 and still paying at day 90 in the same group. Spam reports and paused accounts on first sends. Share who bring the rest of the list.
- **Expected lift.** About 1 in 20 of the 360: 18 more publishers a week, 1.2 points of migrator publishing, about $480 a month per weekly cohort. Each further 1 in 20 adds the same again. Confidence: low. Its second job matters as much: it counts how many migrators really hit the wall, which settles the clash in section 3.

### Medium: start the full move now, pay on day 14

- **Hypothesis.** If a migrator who hits a trial wall can unlock the full move with a card on file, charged at trial end, more will publish within 14 days, and as many will still be paying at day 90.
- **Insight.** Three trial walls block a move: the held import, no paid tiers and no custom domain ([migrator journey](../../../case/migrator-journey.md)). The case shows payment comes a median 19 days after the first post, so most payers already pay after they see it work. The card moves the decision to after the first send without giving the move away.
- **What we'd change.** At any of the three walls, offer "Start your full move now. We'll charge your card on day 14. Cancel before then and pay nothing." A third arm makes the first month free, to tell price apart from timing.
- **Primary metric.** Share of migrators who reach a wall and publish a non-test post within 14 days of signup.
- **Guardrails.** Share still paying at day 90. Refund requests and chargebacks at day 14. Trial starts unchanged. Spam reports and paused accounts.
- **Expected lift.** About 1 in 15 of the 360: 24 more publishers a week, 1.6 points, about $650 a month. Each 1 in 20 is worth about $480 and 1.2 points. Confidence: low. It overlaps the safe bet on the cap, so the two are never added.

### Big swing: AI moves you over

- **Hypothesis.** If an agent does the move through beehiiv's own importers and the MCP connection, and the writer only approves codes, payment and the first send, more paying migrators will publish and keep paying.
- **Insight.** Writers who use the MCP to complete onboarding are 3 times more likely to publish, the largest signal in the case. Today's MCP cannot move readers, paying readers or the domain ([MCP test](../../../knowledge/product/migration-through-mcp.md)). The hard steps are one-way switches with a blind wait of up to 72 hours. An agent that checks each step turns the wait into a confirmation ([AI moves you over](../../../case/ai-moves-you-over.md)).
- **What we'd change.** Expose beehiiv's importers for readers, paying readers and podcast feeds to its agent. Add checks between steps. Run the old platform's side in the writer's own browser, never with beehiiv holding that password.
- **Primary metric.** Share of paying migrators who publish a non-test post within 14 days of signup.
- **Guardrails.** Move errors (payer counts that do not match, double charges). Support tickets per move. Still paying at day 90. Spam reports and paused accounts.
- **Expected lift.** About 2 in 5 of the 50: 20 more payers who publish and stay a week, 1.3 points, about $2,360 a month. Each 1 in 10 of the 50 is worth about $590 and 0.3 points. Confidence: low on size, medium on feasibility. Paired with the medium's unlock it could also serve the 360, but that is not added, because the groups overlap.

## 8. Prioritisation

| | Effort | Confidence it works | Expected impact | Order |
|---|---|---|---|---|
| Safe bet: best 2,500 now | Low: one import rule and two screens | Low on the wall, high that an empty list blocks sending | 18 publishers, about $480 a month | First. It is cheap, and it tells us whether the price wall is real |
| Calls by day 5 (research, not a test) | Low: a trigger and one person | High that we learn | About 10 kept, about $1,180 a month if 1 in 5 | Same day as the safe bet. Every call shapes the big swing |
| Medium: pay on day 14 | Medium: billing and trial rules | Low | 24 publishers, about $650 a month | Second, only if the safe bet shows the wall matters. If it does not, skip it and move effort to the hard move |
| Big swing: AI moves you over | High: new importer tools, checks, browser work | Medium on feasibility | 20 kept, about $2,360 a month | Third, built in slices. Slice one is beehiiv's own importers in the MCP, which helps every assistant user at once |

Why this order: the safe bet is the only test that both lifts the metric and checks the shakiest assumption in the plan. The big swing has the largest upside per person but needs the trial walls gone first, or the agent stops where the writer stops.

## 9. If the safe bet is the one we design end to end

The case asks for first-time, empty, success and error states, touchpoints and a kill rule. A sketch, not the full design:

- **First-time.** A migrator uploads 4,800 readers. Review and confirm shows: "Your trial holds 2,500 readers. Bring your 2,500 most engaged now, or upgrade to bring everyone."
- **Empty.** The file has no engagement field. The screen says so and offers the 2,500 most recent sign-ups, or the writer uploads their own cut.
- **Success.** 2,500 imported. The post editor opens with the audience filled and a "we've moved" template ready.
- **Error.** The file is over the limit even after cleaning, or fewer than 2,500 valid addresses remain. Plain messages with a way forward, never a silent hold.
- **Touchpoints.** An email after the first send: "Your first issue reached 2,500 readers. Your other 2,300 are waiting." It opens on desktop, where 84% of first posts are sent.
- **Test design.** Eligible: migrators with an over-limit import. Half get the choice, half get today's full hold. Success: publish within 14 days. Kill it if publishing does not rise, or if the share still paying at day 90 falls.

## 10. Facts checked for this page

Checked against the repository on 3 December 2026: all case numbers against the PDF text. The whole-list hold and the hidden cap ([trial limit](../../../knowledge/product/subscriber-limit-on-trial.md)). Onboarding list-size bands ([onboarding screens](../../raw/product/onboarding-what-are-you-building-20261201/README.md)). "All sales are final" ([refunds](../../../knowledge/product/articles/13092084756631-am-i-eligible-for-a-refund.md)). The 0.30% spam line, the "2 to 4 weeks" advice, "charged twice" and the rival offers ([migrator journey](../../../case/migrator-journey.md)). What the MCP can and cannot do ([MCP test](../../../knowledge/product/migration-through-mcp.md)). $26.90 and the 50 ([value per publisher](../../../case/value-per-publisher.md), rows 10 and 14). The 5-point detectable lift ([panel notes](../../process/pm-panel-playing-field-20261201.md)). The Substack terms ([AI moves you over](../../../case/ai-moves-you-over.md)).

Not checked live: the over-limit screen itself, and whether Substack's export carries an engagement field.

## Bottom line

The case cuts against the price wall: at least 95 migrators a week send above the 2,500 cap without paying, and payment comes a median 19 days after the first post. So the safe bet, letting migrators bring their 2,500 most engaged readers now instead of holding the whole list, both lifts publishing (about 18 a week, $480 a month) and measures whether the wall is real. The medium, a card on file charged on day 14, unlocks all three trial walls for about 24 publishers and $650 a month, and runs only if the safe bet shows the wall matters. The big swing, AI moves you over, aims at the about 50 payers who never publish, worth about $2,360 a month if 2 in 5 are saved, and needs the trial walls gone first. Calls to every paying migrator with no post by day 5 start alongside as research, since 50 a week is too few to test.
