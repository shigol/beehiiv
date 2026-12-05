# Run E: nine experiments for each migrator hypothesis, and the three we would bring

> **Status, 5 December 2026:** Not used. Eugene found these experiment runs not useful on 3 December 2026 ("Yet again, it was not useful") and set his own three experiments. Kept for history. Current pages: [decisions](../../../case/decisions.md).


Written 3 December 2026. This is one of three independent runs (D, E and F). It did not read run A, B or C, or the earlier recommendation. It starts from a full, line-by-line read of the [case PDF](../../../case/Growth_PM_Case_study.pdf), then [core hypothesis](../../../case/core-hypothesis.md), [migrator journey](../../../case/migrator-journey.md), [trial limit](../../../knowledge/product/subscriber-limit-on-trial.md) and [BRIEF](../../../BRIEF.md).

## 1. The two hypotheses we are testing

From [core hypothesis](../../../case/core-hypothesis.md), the section rebuilt on the case stages.

| | Hypothesis 1: the price wall | Hypothesis 2: the hard move after paying |
|---|---|---|
| The claim | Migrators are asked to pay before they see the move work, and some leave | Some migrators pay, find the move too hard, never publish and cancel |
| The group, a week | 360 migrators who start a post and never publish (1,050 minus 690, case table 1) | About 50 paying migrators who never publish (our model, [value per publisher](../../../case/value-per-publisher.md), row 10) |
| Rate if fully fixed | 1 in 10 come back and publish (Eugene's assumption) | 1 in 5 publish and keep paying (Eugene's assumption) |
| Value of one person won back | $26.90 a month, one more migrator publisher | $118 a month, one migrator plan kept (case) |
| Confidence | Low | High |

The two groups can overlap, so their sizes should not be added.

## 2. Every case line we used, and how

| Case line | How we used it |
|---|---|
| Panel: Tyler (CEO), Darren (CMO), Jake and Shreya (Product), Sisi (Design) | The challenge pass below uses these roles, plus Engineering and Data. They are our lenses, not their views |
| "8.4x more likely to convert to a paid plan" | An association. Hypothesis 2 is the reverse case: people who pay and do not publish |
| A non-test post is "sent or published to an audience, not a test email to yourself" | A send to 100 engaged readers counts as a first post. We flag this as a gaming risk in idea 15 |
| "Convert to paid means upgrading from our free plan" | The trial runs on the Free plan, so paying during the trial counts as converting ([trial limit](../../../knowledge/product/subscriber-limit-on-trial.md)) |
| "Nothing is off limits: onboarding, ... pricing, anything" | Allows the pricing ideas: 5, 7 and 9 |
| "Sign up for a free account ... use that as your evidence" | Our trial account showed the 2,500 cap and what the MCP can do ([trial limit](../../../knowledge/product/subscriber-limit-on-trial.md), [MCP check](../../../knowledge/product/migration-through-mcp.md)) |
| "Directionally representative of a typical week, not exact" | Every size below is an order of magnitude, not a forecast |
| Table 1, migrators: 1,500 sign up, 1,200 finish onboarding, 1,050 start a post, 900 test, 690 publish, 250 pay, $118 a month | The groups and the money for every size |
| "Columns aren't strictly sequential: ... some convert to paid without ever publishing" | The case itself says hypothesis 2's group exists. We do not need to argue for it |
| Table 3: 150 of 447 paid accounts never published, and 105 never sent anything at all, not even a test | Nearly a quarter of all paying accounts never sent a single email. That is the clearest case support for hypothesis 2 |
| Table 2: podcast signups publish at 11% | Used lightly. Table 2 is by product and table 1 by intent, so we cannot count podcast migrators. The podcast step sits inside idea 13 |
| "85% of first non-test posts happen in the first 14 days. After day 14 ... below 5%" | Every idea must act before day 14. The trial also lasts 14 days, so the price decision and the publishing window are the same two weeks |
| Median time to first post: 3 days for migrators | A paying migrator with no post by day 5 is already late. That is the trigger in ideas 11 and 13 |
| Median audience at first send: 4,800 for migrators | Almost twice the 2,500 trial cap. This is the core of hypothesis 1 |
| "57% of signups happen on mobile, but 84% of first non-test posts are sent from desktop" | Used lightly. Exporting a list, DNS and Stripe are computer jobs, so the move plan in idea 10 goes by email where it can be opened on a computer. The two shares are not matched, so no idea rests on them |
| Median time from first post to paid: 19 days | Evidence against hypothesis 1. For a typical publisher, payment comes weeks after the first post, not before it. The held import forces the opposite order on migrators above 2,500. Idea 4 restores the normal order |
| Templates 1.6x, AI writing 1.3x | For a migrator the "template" is their old look. Writing help matters little: they arrive with content, and they start posts more than any group (70% against 46% overall). So no idea here is about writing |
| MCP users are 3x more likely to publish | The strongest association in the case. Today's MCP cannot import readers, paying readers or the domain ([MCP check](../../../knowledge/product/migration-through-mcp.md)). Idea 14 fills that gap. MCP users choose themselves, so 3x is not the effect of the MCP |
| Exit survey, 1,200 people: what to write 31%, too few subscribers 24%, exploring 19%, editor or design 14%, website or branding 12% | "Too few subscribers to bother" is literally true for a migrator whose import is held: the list shows nearly zero. Website or branding fits migrators rebuilding their look. "What to write" does not fit migrators. The survey is not split by segment, so this is a reading, not a count |
| What to bring: hypothesis, insight, change, primary metric and guardrails, lift, safe bet to big swing, prioritisation | The format of section 6 and section 7 |
| One fully designed solution: states, test design, scope, AI workflow | Section 8 |
| What we're looking for: outcome focus, rigour, honesty on what the data can tell | Every idea names its group and one guess. Section 5 lists what would prove us wrong |
| "3 to 4 hours' preparation" | Keep the story to three experiments and one design. The other 15 ideas are backup |

## 3. How every idea is sized

One rule for all 18 ideas:

- **Group:** the hypothesis group from the case (360 or 50).
- **One guess:** the share of the group who publish because of the idea. A big bet gets the full rate Eugene set (1 in 10 for hypothesis 1, 1 in 5 for hypothesis 2). A medium idea gets half of it. A low-hanging fruit gets a quarter. Why: a smaller fix removes less of the wall. Without beehiiv's data we cannot tell ideas in the same tier apart, so we do not pretend to.
- **Value:** case values only. $26.90 a month for each extra migrator publisher, $118 a month for each migrator plan kept.
- **Metric:** extra publishers divided by 1,500 migrator signups.
- **Sensitivity:** each 10% of the 360 is about 36 publishers, about $970 a month and 2.4 points of migrator publishing. Each 10% of the 50 is 5 people, about $590 a month and 0.3 points.

All money is a month, for one weekly cohort of migrators.

| Tier | Hypothesis 1 (360, $26.90) | Hypothesis 2 (50, $118) |
|---|---|---|
| Low-hanging fruit | 1 in 40: about 9 publishers, about $240, plus 0.6 points | 1 in 20: about 2 or 3, about $300, plus 0.2 points |
| Medium | 1 in 20: about 18, about $480, plus 1.2 points | 1 in 10: about 5, about $590, plus 0.3 points |
| Big bet | 1 in 10: about 36, about $970, plus 2.4 points | 1 in 5: about 10, about $1,180, plus 0.7 points |

Why it matters: hypothesis 1 moves the metric about three times more. Hypothesis 2 is about the same money, but it is money from writers who have already paid, and we are more confident it is real.

## 4. The 18 ideas

### Hypothesis 1: the price wall

| # | Tier | Idea | What changes | Case line or fact behind it |
|---|---|---|---|---|
| 1 | Low-hanging fruit | Say the cap before the import | Onboarding already asks list size. Anyone who picks a size that can pass 2,500 sees the trial cap and their choices on the first import screen, not at the last step | The cap shows only at the last import step ([trial limit](../../../knowledge/product/subscriber-limit-on-trial.md)). The median migrator list is 4,800 |
| 2 | Low-hanging fruit | "Start with your engaged readers" guide | On the held-import screen, show how to keep the top 2,500 by the old platform's own rating (Substack's Activity rating, Mailchimp's Member Rating) and import those | beehiiv's own Substack and Mailchimp guides already say to leave unengaged readers out of the first 2 to 4 weeks of sends ([Substack guide](../../../knowledge/product/articles/14966988360215-how-to-migrate-from-substack-to-beehiiv.md), [Mailchimp guide](../../../knowledge/product/articles/19592149829399-how-to-migrate-from-mailchimp-to-beehiiv.md)) |
| 3 | Low-hanging fruit | Held-import email | A few hours after an import is held with no upgrade, one email with three ways forward: the exact price for their list, trim to engaged readers, or join a live Jumpstart webinar. Days left in the trial on top | The trial includes webinars and human support ([trial article](../../../knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md)). 85% of first posts come by day 14 |
| 4 | Medium | **Your best 2,500 now** | When an import goes over the cap, import the 2,500 most engaged readers at once and hold only the rest until upgrade | Today "partial imports not supported": the whole file is held ([import guide](../../../knowledge/product/articles/4412705350679-how-to-import-free-subscribers-and-map-custom-fields-or-tags.md)). An empty audience blocks an email post ([product notes](../../../knowledge/product/README.md)). Median first post to paid is 19 days, so most publishers send before paying |
| 5 | Medium | A card unlocks the move | At the held import: "Add a card and get your whole list, your domain and paid tiers now. You're charged on day 14 unless you cancel" | beehiiv already has an "auto-upgrade when I reach my limit" setting ([import guide](../../../knowledge/product/articles/4412705350679-how-to-import-free-subscribers-and-map-custom-fields-or-tags.md)). Tests whether the price itself is the wall, or only when it is asked ([core hypothesis](../../../case/core-hypothesis.md), section 8) |
| 6 | Medium | What you pay today, against beehiiv | At the wall, show beehiiv's price for their list next to what they pay now (a Mailchimp bill, Substack's 10%) | Price wins for movers from email tools and paid Substack writers, but loses for Kit under 10,000 and free Substack writers ([migrator journey](../../../case/migrator-journey.md), fit table) |
| 7 | Big bet | **Pay when it works** | Movers who prove the newsletter is theirs (a code on the old About page, or a DNS record they need later anyway) get the whole move in the trial: full list, domain, redirects, paid tiers. The first send goes to engaged readers first. Billing starts only after the first full send lands under beehiiv's spam line | The trial blocks what reaches other people because it needs no card ([trust for movers](../../../case/trust-for-movers.md)). Problem line for spam reports is 0.30% ([spam complaints](../../../knowledge/product/articles/13092270804631-spam-complaints-101-causes-impacts-and-solutions.md)) |
| 8 | Big bet | One free issue to the whole list | Verified movers may send their first issue to the full imported list in the trial. To keep sending above 2,500 they upgrade | The first send is the step with most at stake ([migrator journey](../../../case/migrator-journey.md)). They see it work before paying |
| 9 | Big bet | First paid month free for movers | A card at the wall, no charge for the first month on any paid plan | Gives away up to $118 a payer, a known cost. Ghost already gives free migration with an annual plan ([migrator journey](../../../case/migrator-journey.md), rivals) |

### Hypothesis 2: the hard move after paying

| # | Tier | Idea | What changes | Case line or fact behind it |
|---|---|---|---|---|
| 10 | Low-hanging fruit | A move plan in the right order | Right after payment, a plan built from onboarding answers (paid readers, podcast, own domain) that says which clicks happen on the old platform, and when. Also sent by email, to open on a computer | The worst failures are timing on another platform: pause old billing too late and readers are "charged twice" ([Substack guide](../../../knowledge/product/articles/14966988360215-how-to-migrate-from-substack-to-beehiiv.md)). Do not redirect a podcast before the import completes ([podcast import](../../../knowledge/product/articles/39460221594647-importing-your-podcast-to-beehiiv.md)) |
| 11 | Low-hanging fruit | A person on day 5 | Paying migrators with no post by day 5 get a personal note from support offering a 20-minute call or the next Jumpstart webinar | Migrators' median first post is day 3. The good migration stories all had a person, and 8 Trustpilot reviews name the webinar host ([Trustpilot notes](../../../knowledge/market/sentiment/trustpilot.md)) |
| 12 | Low-hanging fruit | "Who will get this?" on the first send | On the review step of the first post after an import, show how many active readers will receive it, warn when the import is still processing or held, and default to engaged readers | A scheduled email post with no active readers quietly goes back to draft ([migrator journey](../../../case/migrator-journey.md), step 10) |
| 13 | Medium | **Tell me when it's safe to click** | beehiiv already tracks its side of each one-way step: the Stripe copy, the podcast import, the domain records. When each finishes, it tells the writer "now pause billing on Substack" or "now set the podcast redirect", with the exact link, then confirms nothing went wrong | Every scary step is a one-way switch on another platform, then a blind wait: up to 72 hours for the Stripe copy, up to 72 hours for DNS, "a few days" for podcast apps ([migrator journey](../../../case/migrator-journey.md)) |
| 14 | Medium | "Help me move from Substack" in the AI assistant | Extend the MCP onboarding guide (shipped October 2026) to moves. It reads the old site, sets the look and forms, checks the move's state, and hands the writer the one-way clicks. Add tools to start an import and read its status | MCP 3x. The guide "checks what you've done, shows what's missing and walks you through the rest" ([October roundup](../../../knowledge/releases/notes/2026-10-23_product-roundup-week-of-october-19-2026.md)). It cannot import readers today |
| 15 | Medium | Rehearse the first send | A button on the first post: send to your 100 most engaged readers, see delivery and spam reports within hours, then release to everyone | About 5 visible spam reports on a 4,800 list cross the 0.30% line ([migrator journey](../../../case/migrator-journey.md)). Risk: a 100-reader send already counts as a first post, so it can raise the metric without a real move |
| 16 | Big bet | AI moves you over | An agent does the move, including the old platform's side. The writer approves each one-way click | [AI moves you over](../../../case/ai-moves-you-over.md). After payment the trial no longer blocks the agent |
| 17 | Big bet | A free human move | For paying migrators above a size or on an annual plan, a beehiiv person runs the move | Kit and Ghost move creators for free. beehiiv offers only a paid Experts Directory below Enterprise ([migrator journey](../../../case/migrator-journey.md)) |
| 18 | Big bet | One switch-over moment | beehiiv stages everything in a preview, checks it, then runs the one-way steps in the right order on a day the writer picks | The switch-over steps run together at the end of the journey ([migrator journey](../../../case/migrator-journey.md)) |

## 5. The challenge pass

Each idea was challenged from six seats. These are our lenses, not the panel's real views.

### What each seat pushed on

- **CEO:** does it give away the reason migrators pay? Migrators are 250 of 447 paid accounts. Ideas 7, 8 and 9 put that at risk. Idea 4 keeps it: the rest of the list still needs a paid plan.
- **CMO:** does it keep beehiiv's own promise? The migrate page says "your audience is live" after import. Ideas 4, 7 and 8 make that true in the trial. Idea 6 can backfire: for Kit under 10,000 and free Substack writers, beehiiv costs more.
- **Product:** is the cause real? Two case lines weaken hypothesis 1. First, the median first post comes 19 days before paying. Second, at least 145 migrators a week send to big lists without paying ([core hypothesis](../../../case/core-hypothesis.md), section 5). So the first hypothesis 1 experiment must also measure how big the wall is.
- **Design:** what does the writer see in the empty and error states? Idea 4 needs a plan for a file with no rating column. Idea 13 needs a state for "the Stripe copy failed".
- **Engineering:** what already exists? Import status, the Stripe migrations table, domain record checks and the auto-upgrade setting all exist. Ideas 4, 5 and 13 mostly rewire them. Ideas 7, 14, 16 and 18 need new systems.
- **Data:** can it be read? Hypothesis 2's group is about 50 a week, so its tests need a trigger (paid, no post by day 5) and take a long time. Hypothesis 1 tests should randomise at the moment an import goes over the cap, not at signup, or the effect drowns in people the wall never touched.

### What changed after the challenge

| # | Strongest objection | Verdict |
|---|---|---|
| 1 | A warning alone moves the decision earlier, it does not create publishers | Keep as part of idea 4's first screen, not as its own test |
| 2 | Content only. Most people will not edit a CSV | Merged into idea 4, which does it for them |
| 3 | An email cannot fix a hold | Keep as the email touchpoint of idea 4 |
| 4 | Some writers will stay at 2,500 and never pay | Keep. **Pick, safe bet.** The day-90 still-paying guardrail answers this |
| 5 | Two pricing tests on the same trigger compete | Keep as a third arm of idea 4's test. It tells us whether the wall is the price or the timing |
| 6 | Shows beehiiv losing for some migrators | Drop for now |
| 7 | Abuse by spammers posing as movers. Revenue risk | Keep. **Pick, big swing.** Run only if idea 4 shows the wall is real |
| 8 | A first full send from an unwarmed account is the riskiest moment | Fold into idea 7, which sends to engaged readers first |
| 9 | Costs up to $29,500 a weekly cohort (250 payers times $118) | Drop. Too expensive for a low-confidence hypothesis |
| 10 | Exists in part: a seven-task checklist and help articles | Keep as the base layer of idea 13 |
| 11 | Does not scale. But at about 50 a week it does, and each one pays $118 | Keep as a cheap parallel test |
| 12 | The October release already added review-step checks such as the DMARC warning | Keep only the empty-audience part, inside idea 4's success state |
| 13 | Needs status events from three systems | Keep. **Pick, medium.** The statuses already exist |
| 14 | MCP users choose themselves, so 3x is not the effect | Keep as the next step after idea 13. It is beehiiv's own direction: MCP appears in 18 of 35 recent releases |
| 15 | Can inflate the metric with tiny sends | Keep, but count a first post only when it reaches more than 100 readers in the experiment |
| 16 | Group of 50, and it cannot run before payment until the trial is unlocked | Keep as the big bet for hypothesis 2, after idea 7 proves a trust unlock |
| 17 | People cost. Kit and Ghost show it works as a sales tool | Keep as a fallback to idea 16 |
| 18 | Most of the value is in idea 13 at a fraction of the work | Drop |

### Why the held import stops people: five whys, stopped where evidence ends

1. Why do some migrators start a post and never publish? One reading: their email audience is empty. Another: they lost interest. Test: count held imports among the 360.
2. Why is the audience empty? Because an import over 2,500 is held whole. Another reading: they cut their list and gave up halfway. Test: held imports later deleted.
3. Why is the whole import held? Because "partial imports not supported". This is a documented rule, so the chain is solid to here.
4. Why do they not pay to release it? We do not know. Price, timing and doubt about the move are all possible. Idea 4's three-arm test separates price from timing.
5. We stop here. Anything further is a guess.

## 6. The three experiments, in the case's format

### Safe bet: Your best 2,500 now (hypothesis 1)

- **Hypothesis:** if a migrator whose import goes over the trial cap can bring their 2,500 most engaged readers in at once, more of them will publish a first post within 14 days, without fewer paying by day 90.
- **Insight:** today an import over 2,500 is held whole, so the median migrator, at 4,800 readers, ends the import with an empty list, and an empty list blocks an email post. Yet the normal path in the case is to publish first and pay later: the median is 19 days from first post to paid. beehiiv's own guides already tell movers to leave unengaged readers out of the first 2 to 4 weeks. The trial cap and that advice point the same way. The product just does not connect them.
- **What we'd change:** at the import's review step, when the file is over the cap, offer "Bring your 2,500 most engaged readers now. The rest wait for an upgrade." Rank by the old platform's rating column (Substack Activity, Mailchimp Member Rating). Then point straight to the first post, sent to those readers. One email if the rest stay held.
- **Primary metric:** share of migrators whose import went over the cap who publish a non-test post within 14 days of signup.
- **Guardrails:** share still paying at day 90 in the same group. Revenue per triggered migrator from plans still active at day 90. Spam reports and paused accounts on first sends.
- **Expected lift:** about 18 more migrator publishers a week (guess: 1 in 20 of the 360), about $480 a month per weekly cohort, migrators from 46% to about 47%. Each 10% of the 360 is worth about $970 a month and 2.4 points. Confidence: medium that it helps those it reaches, low on how many it reaches.

### Medium: Tell me when it's safe to click (hypothesis 2)

- **Hypothesis:** if beehiiv tells a paying migrator exactly when to make each one-way click on their old platform, more paying migrators will publish within 14 days and keep paying.
- **Insight:** the case says outright that some users "convert to paid without ever publishing". 105 of 447 paying accounts never sent anything at all. For a migrator, the scary steps all share one shape: a click on the old platform, then a blind wait. Pause Substack billing too late and readers are charged twice. Redirect the podcast too early and listeners miss episodes. beehiiv already knows when its side finishes. The writer does not.
- **What we'd change:** after payment, a move plan built from onboarding answers. beehiiv watches its own status for the Stripe copy, the podcast import and the domain records. When each is done, an in-app and email alert says "Now pause billing on Substack. Here's the page." Afterwards it confirms the next renewal charged once. Paying migrators with no post by day 5 also get a person (idea 11) in both arms, so we measure the alerts alone.
- **Primary metric:** share of paying migrators who publish within 14 days of signup.
- **Guardrails:** still paying at day 90, refund and double-charge tickets, spam reports and paused accounts.
- **Expected lift:** about 5 more publishers who keep paying (guess: 1 in 10 of the 50), about $590 a month per weekly cohort, migrators up 0.3 points. Each 10% of the 50 is worth about $590 a month. Confidence: high that the problem is real, medium that alerts are enough.

### Big swing: Pay when it works (hypothesis 1)

- **Hypothesis:** if a migrator who proves the newsletter is theirs gets the whole move during the trial, and pays only after the first full send lands well, more will publish within 14 days, and as many will be paying at day 90.
- **Insight:** the trial blocks what reaches other people because it needs no card ([trust for movers](../../../case/trust-for-movers.md)). Migrators already give stronger proof than a card: a domain record, an existing Stripe account, a sending history. The trial treats a writer with 4,800 readers like an anonymous signup.
- **What we'd change:** ownership check by DNS record or a code on the old site. Then the full list, domain, redirects and paid tiers unlock in the trial. The first send goes to engaged readers. If spam reports stay under 0.10%, the rest of the list follows. Billing starts after that send.
- **Primary metric:** share of migrators who publish within 14 days of signup.
- **Guardrails:** still paying at day 90, revenue per migrator signup at day 90, spam reports, paused accounts and abuse reports among verified movers.
- **Expected lift:** about 36 more migrator publishers a week (guess: 1 in 10 of the 360, Eugene's full rate), about $970 a month per weekly cohort, migrators from 46% to about 48%. Each 10% of the 360 is worth about $970 a month and 2.4 points. Confidence: low. It rests on the weaker hypothesis.

On the whole metric these are small: even the big swing moves all signups from 19.0% to about 19.4%. That follows from migrators being 15% of signups. They were chosen for value at stake, not for share ([playing field](../../../case/playing-field.md)).

## 7. Prioritisation

| | Safe bet: best 2,500 | Medium: safe to click | Big swing: pay when it works |
|---|---|---|---|
| Effort | Low to medium. Split one import into two jobs, rank by a mapped field, reuse the existing release on upgrade | Medium. Status events exist. Add alerts, a plan screen and a renewal check | High. Ownership check, new billing trigger, abuse review, staged sending |
| Confidence it lifts publishing | Medium for those it reaches | Medium | Low |
| Size, a month per weekly cohort | About $480, plus 1.2 points | About $590, plus 0.3 points | About $970, plus 2.4 points |
| What it teaches | How big the price wall really is, and whether price or timing matters (third arm with a card) | Whether paying non-publishers are a move problem | Whether trust can replace the trial's limits |
| Risk to revenue | Low. The rest of the list still needs a plan | None. They already pay | High |

**Order:**

1. **Run the safe bet first.** It is the cheapest, it can be undone, and it answers the question hypothesis 1 rests on. Three arms at the held import: today's hold, best 2,500 now, and a card unlocks everything (idea 5).
2. **Run the medium alongside it.** It touches only migrators who have already paid, a different moment, so the two do not compete for the same people.
3. **Run the big swing only if the safe bet says yes.** Go ahead if held-import migrators publish more when let through and day-90 paying does not fall. If the card arm wins, the wall is timing, and pay when it works is the right shape. If neither arm helps, hypothesis 1 is weak, and the big bet should move to hypothesis 2: AI moves you over (idea 16), first for writers who have already paid, where the trial no longer blocks an agent.

**How this compares with the 2 December picks.** Eugene's earlier big swing, AI moves you over, is here the big bet for hypothesis 2 and the next step after the medium. We put pay when it works first because it moves the metric three times more and because an agent cannot finish a move the trial blocks. The podcast redirect help lives inside the medium as one of its alerts.

## 8. If we design one end to end: the safe bet

**Key states for the prototype**

- **First time:** the import's review step. "Your file has 4,812 readers. Your trial holds 2,500." Two buttons: "Bring my 2,500 most engaged now" and "Upgrade to bring everyone".
- **Empty:** the file has no rating column. Fall back to the newest sign-ups, and let the writer pick another column.
- **Success:** "2,500 readers are in. 2,312 are waiting." Next action: "Write your 'we've moved' post to these readers."
- **Error:** fewer than 2,500 valid addresses after clean-up. Import them all, and say how many were dropped and why.
- **Email:** sent if the rest are still held a day later, with the price for the full list and days left in the trial.

**Experiment design**

- **Who is eligible:** migrators in the trial whose import goes over 2,500.
- **Test and control:** randomise at that moment into three arms: today's hold, best 2,500 now, and add a card to unlock everything.
- **Sample:** about 390 a group to see a 10-point lift, about 1,560 to see 5 points. These counts hold for any starting rate, because they assume the hardest case of 50%.
- **Success:** 14-day publishing up by at least 5 points in an arm.
- **Kill it if:** publishing rises less than 5 points with the full sample, or day-90 still-paying falls by more than 3 points, or spam reports on treated first sends pass beehiiv's 0.10% acceptable line.

**What it takes to ship**

- **In the first version:** the split import, ranking by a mapped rating column, the choice screen, and one email.
- **Cut:** smart ranking from opens or clicks, choosing a custom segment, and mobile screens.
- **Questions for engineering:**
  - Can one upload become two imports?
  - Does releasing the held part after the domain is connected count as a big import that extends Smart Warming? Imports of 200 or more that grow a list by over 50% after the domain is connected do ([Smart Warming](../../../knowledge/product/articles/14976017431319-smart-warming-and-how-it-applies-to-you.md)).
  - What does an older help screenshot showing a 1,000 limit mean for the cap in the case's data?

**AI workflow:** this run read the case and the repository with Claude, checked every rule against saved help articles, and sized all 18 ideas with one rule. Once in the seat, the same assistant would draft the prototype and read the experiment's results through the beehiiv MCP.

## 9. Facts checked for this page

| Fact | Where we checked it |
|---|---|
| Trial runs on the Free plan, capped at 2,500 | [trial limit](../../../knowledge/product/subscriber-limit-on-trial.md), [trial article](../../../knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md) |
| "Partial imports not supported", the whole import is held | [import guide](../../../knowledge/product/articles/4412705350679-how-to-import-free-subscribers-and-map-custom-fields-or-tags.md) |
| An auto-upgrade setting exists | Same guide, and [scheduling article](../../../knowledge/product/articles/42697106347927-troubleshooting-post-scheduling-and-audience-selection-issues.md) |
| Substack and Mailchimp guides advise leaving unengaged readers out for 2 to 4 weeks, with a rating column in each export | [Substack guide](../../../knowledge/product/articles/14966988360215-how-to-migrate-from-substack-to-beehiiv.md), [Mailchimp guide](../../../knowledge/product/articles/19592149829399-how-to-migrate-from-mailchimp-to-beehiiv.md) |
| Trial: test emails only to yourself, segments up to 3, webinars included, no card needed | [trial article](../../../knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md) |
| Empty email audience blocks publishing | [product notes](../../../knowledge/product/README.md) |
| Must pause old billing to avoid double billing. Stripe copy up to 72 hours | [Substack guide](../../../knowledge/product/articles/14966988360215-how-to-migrate-from-substack-to-beehiiv.md), [paid import](../../../knowledge/product/articles/12231121444759-how-to-import-paid-subscribers.md) |
| Confirm the podcast import before the redirect | [podcast import](../../../knowledge/product/articles/39460221594647-importing-your-podcast-to-beehiiv.md) |
| Spam lines: 0.10% acceptable, 0.30% problem | [spam complaints](../../../knowledge/product/articles/13092270804631-spam-complaints-101-causes-impacts-and-solutions.md) |
| MCP onboarding guide and one-click domain setup shipped in October 2026 | [October roundup](../../../knowledge/releases/notes/2026-10-23_product-roundup-week-of-october-19-2026.md) |
| MCP cannot import readers, payers or the domain | [MCP check](../../../knowledge/product/migration-through-mcp.md) |
| Refunds: non-usage is not refundable | [refund article](../../../knowledge/product/articles/13092084756631-am-i-eligible-for-a-refund.md) |
| 8 Trustpilot reviews name the webinar host | [Trustpilot notes](../../../knowledge/market/sentiment/trustpilot.md) |
| 150 of 447 paid accounts never published, 105 never sent anything | Case table 3, [case data](../../../case/data/README.md) |

## 10. Questions only beehiiv's data can answer

1. How many migrator imports go over the cap each week, and how many of those writers never publish? This sizes hypothesis 1.
2. How many paying migrators have no post by day 14, and do they cancel by day 90 more often? This sizes hypothesis 2.
3. How do at least 145 migrators a week send to big lists without paying?
4. The exit survey split by segment.

## Bottom line

We drew nine ideas for each hypothesis and sized all 18 with one rule: the case group, one labelled guess by tier, and case values of $26.90 a publisher and $118 a plan. The safe bet is "your best 2,500 now": an import over the trial cap brings in the most engaged 2,500 at once instead of holding everything, worth about $480 a month and 1.2 points of migrator publishing. The medium is "tell me when it's safe to click" for paying migrators, worth about $590 a month and 0.3 points. The big swing is "pay when it works", worth about $970 a month and 2.4 points, and it runs only if the safe bet shows the price wall is real. Two case lines weaken the price wall: publishers usually pay a median 19 days after their first post, and the case itself says some convert to paid without ever publishing, with 105 of 447 paying accounts never sending anything.
