# Run F: eighteen migrator experiments and a pick of three

> **Status, 5 December 2026:** Not used. Eugene found these experiment runs not useful on 3 December 2026 ("Yet again, it was not useful") and set his own three experiments. Kept for history. Current pages: [decisions](../../../case/decisions.md).


Written 3 December 2026. Run F of three separate runs (D, E and F), started after Eugene asked to read the case "every single line" and do the work again. Inputs: the full case PDF (read line by line with `pdftotext -layout`), [BRIEF.md](../../../BRIEF.md), [the core hypothesis](../../../case/core-hypothesis.md), [the migrator journey](../../../case/migrator-journey.md) and [the trial limit](../../../knowledge/product/subscriber-limit-on-trial.md). As briefed, this run did not open runs A to C or the earlier recommendation. One line of [INDEX.md](../../../INDEX.md) that summarises the earlier recommendation was seen near the end of drafting, after the candidates below were written. The numbers come from one script: [experiments_run_f.py](../data/experiments_run_f.py).

The two hypotheses come from [the core hypothesis](../../../case/core-hypothesis.md), section "Rebuilt on the case stages":

- **Hypothesis 1, the price.** Migrators leave because they are asked to pay before they have seen the move work. The group is the 360 migrators a week who start a post and never publish (case table 1: 1,050 minus 690). Eugene set confidence at low and the success rate at 1 in 10.
- **Hypothesis 2, the hard move.** Some migrators pay, find the move too hard, never publish and cancel. The group is about 50 a week (our model, [value per publisher](../../../case/value-per-publisher.md), rows 9 and 10). Eugene set confidence at high and the success rate at 1 in 5.

## What the case itself says about the two hypotheses

These come from reading every case line against the two hypotheses. Each one changed a design below.

1. **The case states that paying without publishing exists.** Its table note says "some convert to paid without ever publishing". Table 3 counts them: 150 a week across all segments, a third of the 447 paid accounts. Why it matters: hypothesis 2's group is real by the case's own words. Only the migrator share, about 50, is our model. Confidence: high for the 150, low for the 50.
2. **Most people who pay without publishing never even sent a test.** Of the 150, 105 never sent anything and 45 sent a test only (table 3). That is 70%. Why it matters: the stall after paying sits mostly before writing, in setup and the move, not at the Publish button. So hypothesis 2 fixes should help with the move, not with the first send. This is across all segments, because the case doesn't split table 3. Confidence: medium.
3. **Two case lines weaken hypothesis 1.** First, the median migrator sends to 4,800 readers, so at least 345 of the 690 migrator publishers send to more than the 2,500 trial limit. Only 250 migrators pay, so at least 95 a week send big lists without paying. Second, the median time from first post to paid is 19 days. Migrators are most of the publishers who pay (about 200 of 297 in our model). If most of them had to pay before they could publish, that median could not be 19 days. Why it matters: the price wall may stop fewer migrators than the trial rules suggest, so hypothesis 1 should be tested cheaply before anyone builds big for it. One caution: if the case measures the 19 days only for people who paid after publishing, the second point says nothing. Ask Jake. Confidence: medium.
4. **The trial and the publishing window are the same 14 days.** 85% of first posts happen in the first 14 days, and after day 14 fewer than 5% ever publish. The trial lasts 14 days. The median migrator publishes on day 3. The Stripe copy and the domain can each take up to 72 hours ([migrator journey](../../../case/migrator-journey.md)). Why it matters: help for a stuck migrator has to arrive by about day 5. Later than that, two waits of up to three days can push them past day 14.
5. **The exit survey cannot see either hypothesis.** Its five reasons add up to exactly 100% (31 + 24 + 19 + 14 + 12), and none is price or moving. "Too few subscribers to bother" (24%) is exactly what a migrator sees when their import is held and their audience shows almost no one. The survey is not split by segment. Why it matters: the cheapest first step is to add two answers to the survey, so beehiiv can see these two reasons at all.
6. **Of the case's three "helper" signals, only setup help fits migrators.** Using the beehiiv MCP connection (beehiiv through an AI assistant) to finish onboarding goes with 3 times the publishing. Starting from a template goes with 1.6 times. AI writing in the first draft goes with 1.3 times. Migrators write faster than anyone (median 3 days), so AI writing help fits them least. All three are associations: people who connect an AI assistant may simply be more capable. Why it matters: the AI bet for migrators is about doing the move, not about writing.
7. **beehiiv's refund rule excludes exactly hypothesis 2's group.** "All sales are final", and "non-usage of the platform" is named as not refundable ([refund article](../../../knowledge/product/articles/13092084756631-am-i-eligible-for-a-refund.md), updated 29 October 2026). Why it matters: today beehiiv keeps the money of payers who never publish. A refund promise would cost that money, but it would also give beehiiv a reason to rescue them.
8. **A lost plan costs as much as about 4.4 new publishers.** One migrator plan is $118 a month (case table 1). One more migrator publisher is worth $26.90 a month ([value per publisher](../../../case/value-per-publisher.md), row 14). Why it matters: this gives a plain kill line for any test that might trade payment for publishing.

## How every experiment is sized

One rule for all eighteen. Start from the case group, apply one labelled guess, and multiply by a case value. All money is a month, for one weekly cohort of migrators. Points are extra publishers out of 1,500 migrator signups.

- Hypothesis 1: the 360, times the guess, times $26.90. Each 1 in 10 of the 360 is 36 publishers, about $970 a month and 2.4 points.
- Hypothesis 2: the 50, times the guess, times $118, a plan kept. Each 1 in 10 of the 50 is 5 plans, about $590 a month and 0.3 points.
- The full fix for each hypothesis uses Eugene's rate: 10 in 100 for hypothesis 1, 20 in 100 for hypothesis 2. Smaller experiments get smaller guesses, each with a one-line reason.
- The two groups overlap, because the 50 sit among the 810 migrators who never publish. Never add the two together.

## Hypothesis 1: nine experiments on the price

| Size | Experiment | What changes | What it rests on | Guess, and why | Size a month | Strongest objection | Verdict |
|---|---|---|---|---|---|---|---|
| Low-hanging | 1. Show the 2,500 limit up front | When someone says they have a list, and on the first import screen, say the trial covers 2,500 readers, a bigger import waits whole, and the price for their size | The limit shows only at the last import step, after upload and mapping ([trial limit](../../../knowledge/product/subscriber-limit-on-trial.md), our trial account, 1 December) | 1 in 100. It informs, it doesn't remove the wall, and some may leave sooner | About $100, 0.2 points | Data: it could lower publishing, and an effect this small can't be seen | Keep, as part of the medium pick |
| Low-hanging | 2. Import the first 2,500, hold only the rest | Today an import over the limit is held whole, "including subscribers who would fit". Instead 2,500 come in now (most engaged if the file has opens, or newest) and the rest wait for a plan | beehiiv's own guides say to leave unengaged readers out of the first 2 to 4 weeks of sends ([Mailchimp guide](../../../knowledge/product/articles/19592149829399-how-to-migrate-from-mailchimp-to-beehiiv.md)). One mover cut over 2,000 of about 6,500 by hand ([Fingers](../../raw/sentiment/blog-fingers.md)) | 4 in 100. They can send now, but only to part of the list | About $390, 1.0 point | CEO: some may stay at 2,500 and never pay. Answer: Free already allows 2,500. This only removes a manual workaround | Keep, as one arm of the medium pick |
| Low-hanging | 3. Refund the first month if the first send never goes out | A promise at the paywall | Non-usage is not refundable today (finding 7) | 1 in 100. It lowers the risk of paying, not the price | About $100, 0.2 points | Finance: it refunds the about 50 payers who never publish, up to about $5,900 of first months a cohort, money beehiiv keeps today | Keep in reserve. It pairs well with the safe bet |
| Medium | 4. The whole list comes in, send to 2,500 now, pay to reach the rest | The full file imports and is visible. 2,500 are live in the trial. The rest are marked "ready" and go live with a plan, asked at the send screen | Payment moves from before they have seen anything to the moment they want to reach everyone. Median list 4,800 | 5 in 100. A bit more than experiment 2, because they also see the whole list working | About $480, 1.2 points | Engineering: readers stored but not sendable need a new status. Held imports already store the file | **Pick: the medium** |
| Medium | 5. A card on file unlocks the full move, charged at trial end | Add a card, get the full list, paid tiers and the domain in the trial | It tests the core hypothesis's own falsifier: is the wall the price, or its timing? | 6 in 100. It removes the wall for anyone who gives a card, but a card ask is a small wall too | About $580, 1.4 points | Design: to many, a card ask is still "pay before it works". Trust and safety: full sends from new accounts | Keep, as the next test once the medium reads out |
| Medium | 6. First full send free, no card | The first send may go to the whole list. Later sends need a plan | Seeing one full send land is the strongest "it works" | 7 in 100. No card, so more try it | About $680, 1.7 points | Deliverability: a send to about 4,800 from an unknown sender. About 5 visible spam reports cross beehiiv's 0.30% problem line ([migrator journey](../../../case/migrator-journey.md)) | Merge into experiment 7, behind a trust check |
| Big | 7. A migrator trial unlocked by proof of ownership | A writer who proves they own the old newsletter (a DNS record, a code on the old site, or an established Stripe account) gets a trial without the four walls: the full list, paid tiers, their own domain with redirects, and test sends to others | The trial suits starters, whose median first send goes to 12 readers. For migrators it fully blocks 3 of the 9 steps after setup and partly blocks 5 ([migrator journey](../../../case/migrator-journey.md), [trust for movers](../../../case/trust-for-movers.md)) | 10 in 100, Eugene's full-fix rate | About $970, 2.4 points | Trust and safety: new abuse paths. CEO: it removes the trial's push to pay | Keep. Build it only if the medium shows the wall matters |
| Big | 8. See your newsletter on beehiiv before you pay | Paste the old address. beehiiv builds a preview: the site in the old look, the archive, an email template and a summary of the list. Nothing is sent | Templates go with 1.6 times the publishing. "Still setting up website or branding" is 12% of the exit survey. No newsletter platform rebuilds a site from a web address (our check, 2 December, [AI moves you over](../../../case/ai-moves-you-over.md)) | 8 in 100. It shows a lot, but not the list or the payers moving | About $780, 1.9 points | Eugene's lens: the look is annoying, not scary. It shows the easy parts working | Keep, as a weaker version of experiment 7 |
| Big | 9. Pay from what you earn, for paid newsletters | No plan fee until paid readers bring money in. beehiiv takes a share until a flat plan is cheaper | Substack movers are used to paying a share | 6 in 100. Paid newsletters only | About $580, 1.4 points | CEO: beehiiv sells 0% commission on paid subscriptions against Substack's 10% ([fee map](../../../knowledge/revenue/OFFICIAL-FEE-MAP.md)). This undoes the main pitch | Drop for the panel. Keep as a bet we weighed and rejected |

## Hypothesis 2: nine experiments on the hard move

| Size | Experiment | What changes | What it rests on | Guess, and why | Size a month | Strongest objection | Verdict |
|---|---|---|---|---|---|---|---|
| Low-hanging | 1. A person reaches out on day 5 to paying migrators with no real send | A named beehiiv person emails with the move in the right order and a link to book 20 minutes | Every good move story we found had a person. 12 positive Trustpilot reviews praise the setup webinars and office hours ([Trustpilot notes](../../../knowledge/market/sentiment/trustpilot.md)). The dashboard already offers a setup call, but to everyone, and only if they click ([live observation](../../../knowledge/product/onboarding/live-account-observation-20261130.md)) | 10 in 100. Half the full fix, because not everyone books | About $590, 0.3 points | CEO: people time, about 50 to 100 a week | **Pick: the safe bet** |
| Low-hanging | 2. The move in the right order, with a check after each risky step | One page and one email: last old issue, export, import, Stripe copy, pause old billing only once the copy shows the same count, podcast redirect only once every episode is in, domain, first send | The worst failures are about timing: readers "charged twice". beehiiv's podcast guide says "confirm full import before setting 301 redirect" ([podcast import](../../../knowledge/product/articles/39460221594647-importing-your-podcast-to-beehiiv.md)) | 5 in 100. Content alone, nobody to ask | About $300, 0.2 points | Design: one more checklist. The dashboard already shows seven tasks, and none is the first post | Fold into the safe bet's email |
| Low-hanging | 3. Send the move to the computer | Payers who use beehiiv on a phone get "finish your move on your computer", with a link back to where they stopped | 57% sign up on mobile, 84% of first posts go out from desktop. Files, Stripe and DNS are desktop work | 2 in 100. The case doesn't say migrators are on phones | About $120, 0.1 points | Data: device isn't split by segment, and zero switchers fits the case ([case audit](../../../knowledge/audit/case-audit.md)) | Keep, ranked last |
| Medium | 4. A live move tracker that confirms each step | One screen shows each part of the move with a check beehiiv can see: readers in against the file, paying readers against the Stripe count, episodes against the feed, the domain verified. It says when the one-way step on the old platform is safe | Every scary step is a one-way click on another platform, then a blind wait of up to 72 hours ([migrator journey](../../../case/migrator-journey.md)) | 10 in 100. It removes the blind waits, not the work | About $590, 0.3 points | Engineering: beehiiv can't see the old platform, so "old billing paused" is the writer's word | Keep. It is also the checking layer the AI agent needs |
| Medium | 5. One-click Stripe move | Replace the about 30 steps (copy customers, restricted key) with a Stripe sign-in, automatic price-to-tier mapping, and a prompt to pause old billing when the copy is done | The paid move is the hardest step and fails on timing | 6 in 100. Paid newsletters only, a share the case doesn't give | About $350, 0.2 points | Engineering: the customer copy is Stripe's own process and may need Stripe's help | Keep, inside the big swing |
| Medium | 6. A specialist moves it with you on a call | Paying migrators with no send by day 5 get a 45-minute screen share where a beehiiv person does the risky steps with them | Kit moves beehiiv users for free on its paid plans. Ghost moves people for free with a yearly plan ([migrator journey](../../../case/migrator-journey.md)) | 15 in 100. A person on the call does most of the hard part | About $890, 0.5 points | CEO: it doesn't scale to 1,500 migrators a week. Answer: offer it only to payers stuck at day 5 | This is what the safe bet's booking link leads to |
| Big | 7. AI moves you over | An agent runs the move: beehiiv's importers on beehiiv's side, the creator's own browser for the old platform, a check after every step. The creator approves each one-way step | Using the MCP connection goes with 3 times the publishing. Today its tools cannot import readers, payers or a podcast feed ([MCP live test](../../../knowledge/product/migration-through-mcp.md)). beehiiv shipped an AI setup guide in October 2026 ([release](../../../knowledge/releases/notes/2026-10-23_product-roundup-week-of-october-19-2026.md)) | 20 in 100, Eugene's full-fix rate | About $1,180, 0.7 points | Legal: Substack's terms bar sharing a login, so the agent must run in the creator's own browser ([AI moves you over](../../../case/ai-moves-you-over.md)). Engineering: an agent mistake on a one-way step repeats across many creators | **Pick: the big swing** |
| Big | 8. A move you can undo for 30 days | The old platform keeps running alongside. New signups copy both ways where the old tool has an API (Mailchimp, Kit). The domain and podcast redirect can be pointed back in one click | Eugene's lens: the pain is fear of a loss you can't undo | 15 in 100. It calms the fear, but the work stays | About $890, 0.5 points | Engineering: Substack has no public API for this, and paid billing can't be cleanly undone | Keep as "a way back" inside the big swing, not alone |
| Big | 9. Moved in 14 days or your money back | A guarantee for paying migrators, backed by a team that finishes stuck moves | Kit's free move sets the bar | 20 in 100. A person finishes the move | About $1,180, 0.7 points | Finance and CEO: a standing people cost and refunds | Keep as the fallback big swing if the agent is not ready |

## What the challenge pass changed

Each idea was checked against the case lines and from six views: CEO, CMO, Product, Design, Engineering and Data. These views are our lenses, not real interviews. The first draft changed in seven places:

1. **A "first send safety check" was dropped from hypothesis 2.** Table 3 shows 70% of payers who never publish never even sent a test (finding 2). The stall comes before the send. It was replaced by the desktop handoff.
2. **"Copy the look" moved from hypothesis 2 to hypothesis 1, as a preview before paying.** Under Eugene's fear lens, the look is an annoying step, not a scary one, so it doesn't explain why payers stall.
3. **The safe bet's trigger moved to day 5.** The median migrator publishes on day 3, so most payers haven't stalled yet by then. By day 5 they have, and there is still room for two waits of up to 72 hours before day 14.
4. **The safe bet had to beat what exists.** beehiiv's dashboard already offers a setup call to everyone. The change is to make it targeted (paying, no send) and to reach out first, from a named person.
5. **"Show the limit up front" and "import the first 2,500" became arms of the medium,** so the test can tell "being able to send" apart from "seeing the whole list".
6. **"First full send free" merged into the trust-unlocked trial.** A free full send from an unknown sender with no card was the riskiest idea for deliverability.
7. **"Pay from what you earn" was dropped for the panel.** It undoes beehiiv's 0% commission pitch against Substack.

## The three picks, in the case's format

### Safe bet: a person steps in for paying migrators who haven't sent by day 5 (hypothesis 2)

- **Hypothesis.** Some migrators pay, find the move too hard, never publish and cancel. If a named person reaches out on day 5 with the move in the right order and a 20-minute call, more of them will publish within 14 days and still be paying at day 90.
- **Insight.**
  - The case says it directly: "some convert to paid without ever publishing". That is 150 a week across all segments, a third of paid accounts. About 50 are migrators by our model.
  - 105 of those 150 never sent even a test, so they are stuck in the move, before writing.
  - After day 14, fewer than 5% ever publish. The Stripe copy and the domain can each take up to 72 hours. Day 5 is the last comfortable moment.
  - Every good move story we found had a person. Kit and Ghost give that person away for free. beehiiv already has the people and the setup call. It just waits to be asked.
- **What we'd change.** A trigger: a migrator who has paid and has no real send by day 5 after signup, or 2 days after paying if they pay later. An email from a named person with the move in order (experiment 2) and a link to book a call where a specialist does the risky steps with them (experiment 6). No product build. Marketing and support run it.
- **Primary metric.** Of those who qualify, the share who publish a non-test post within 14 days of signup. Secondary: the share still paying at day 90.
- **Guardrails.** Support hours per plan kept. Refund requests. Unsubscribes from the email.
- **Test.** Half of those who qualify get the email, half don't. From a 50% base, a 10-point lift needs about 385 people in each half. Only about 50 to 100 qualify a week, so this test can show a big effect, not a small one, and the day-90 read comes later still.
- **Kill it if** publishing doesn't rise among those who qualify, or the people time costs more than three months of the plan it saves (about $354).
- **How big.** 10 in 100 of the 50 publish and keep paying: 5 plans, about $590 a month a weekly cohort, and 0.3 points. Each 1 in 10 of the 50 is worth about $590 a month. Confidence: high that the group exists, medium that a person fixes it.

### Medium: the whole list comes in, send to 2,500 now, pay to reach the rest (hypothesis 1)

- **Hypothesis.** Migrators with more than 2,500 readers leave because the trial asks them to pay before they have seen anything work. If the full list comes in, 2,500 can be sent to right away, and payment is asked only to reach the rest, more will publish within 14 days without fewer paying.
- **Insight.**
  - The trial is the Free plan, limited to 2,500 readers. An import over the limit is held whole, including the readers who would fit. The limit shows only at the last import step ([trial limit](../../../knowledge/product/subscriber-limit-on-trial.md)).
  - The median migrator sends to 4,800 readers.
  - beehiiv's own guides say to send to engaged readers first for 2 to 4 weeks. Sending to the 2,500 most engaged follows that advice.
  - "Too few subscribers to bother" (24% of the exit survey) is what a held import looks like.
  - Against it: at least 95 migrators a week send big lists without paying, and the 19-day median from first post to paid. The wall may stop fewer people than the rules suggest. That is why this is a cheap test and not a launch.
- **What we'd change.**
  1. Show the limit, with the price for their list size, at the list-size question and on the first import screen.
  2. The whole file imports. The 2,500 most engaged (or newest, or picked by the writer) are live. The rest show as "ready, waiting for a plan".
  3. At the send screen: "Send to your 2,500 now" or "Pick a plan and send to all 4,800".
  4. An email the next day: "Your 4,800 readers are in. 2,500 are ready for your first post."
- **Test.** Arm A: today. Arm B: import the first 2,500 only. Arm C: the full design. If too few people qualify for three arms, run A against C. Who qualifies: trial accounts whose first reader import is over 2,500. The trigger is exact and happens at import.
- **Primary metric.** Of those who qualify, the share who publish a non-test post within 14 days of signup.
- **Guardrails.** Paid conversion by day 90 among those who qualify. Spam reports and paused accounts in the first 14 days. Bounce and unsubscribe rates on the first send.
- **Kill it if** paid conversion falls by more than the publishing gain pays for. Each lost plan must be covered by about 4.4 extra publishers (finding 8).
- **Sample.** From a 40% base, a 5-point lift needs about 1,530 people in each arm. beehiiv's data tells us how many imports go over 2,500 each week.
- **How big.** 5 in 100 of the 360 publish: 18 publishers, about $480 a month, and 1.2 points. Each 1 in 10 of the 360 is worth about $970 a month and 2.4 points. Confidence: medium that the rule stops some migrators, low on how many.

### Big swing: AI moves you over (hypothesis 2, and later hypothesis 1)

- **Hypothesis.** After paying, the move is too hard for one person, because it is a chain of one-way steps on other platforms followed by blind waits. If an AI agent does the move and the creator only approves the one-way steps, more paying migrators will publish within 14 days and keep paying.
- **Insight.**
  - Using the MCP connection goes with 3 times the publishing. It is the case's strongest helper signal, and the only one about setup rather than writing. It is an association, not proof.
  - The hard steps fail on order and timing. An agent that checks each step before the next is good at exactly that.
  - beehiiv shipped an AI setup guide in October 2026, but its MCP tools cannot import readers, payers or a podcast feed yet.
- **What we'd change.** A first version for paying migrators from Substack, the one platform where the importer exists and old post links keep working. The agent imports posts, readers, paying readers and the podcast feed through beehiiv's own importers. It runs the Substack steps in the creator's own browser, never holding the Substack password. It checks each step with the move tracker (experiment 4). It asks the creator to approve each one-way step: pausing old billing, the podcast redirect, the domain and the first send. It keeps a way back where one exists: the domain and the podcast redirect (experiment 8).
- **Primary metric.** Of paying migrators offered the agent, the share who publish a non-test post within 14 days. Secondary: the share still paying at day 90.
- **Guardrails.** Double charges and lost paying readers (the Stripe count before and after). Spam reports and paused accounts. Support tickets. Flags on the old platform's account.
- **Kill it if** the agent causes any double charge in early use, or publishing doesn't rise.
- **How big.** 20 in 100 of the 50 publish and keep paying: 10 plans, about $1,180 a month, and 0.7 points. If it later reaches trial migrators too (which needs experiment 7 first), each 1 in 10 of the 360 adds about $970 a month and 2.4 points. Confidence: medium on feasibility, low on size.

## Prioritisation

**First, before any experiment: one day of beehiiv's data and two new survey answers.**
- How many migrator imports go over 2,500, and how many of those never publish?
- How many paying migrators have no send by day 5 and by day 14, and how many of them cancel by day 90?
- Does the 19-day median include people who paid before they published?
- Add "I'd have to pay before I could bring my list" and "Moving my newsletter was too hard" to the exit survey.

This sizes both groups for real and replaces our two guesses.

| | Safe bet: a person on day 5 | Medium: send to 2,500 now | Big swing: AI moves you over |
|---|---|---|---|
| Effort | Low. An email, a trigger, and support time | Medium. A new reader status and a new send screen | High. An agent, importers in the MCP, a checking layer |
| Confidence | High that the group exists, medium on the fix | Low to medium. Two case lines cut against it | Medium on feasibility, low on size |
| Expected impact a month | About $590, 0.3 points | About $480, 1.2 points | About $1,180, 0.7 points, more if it reaches trial migrators |
| What it teaches | Which steps stall people, from the calls. That is the agent's script | Whether the price wall is real. That decides experiments 5 and 7 | Whether an agent can replace the person |
| Order | Run now, alongside the medium. It needs no build | Run first, and design it end to end | Build once the calls show where people stall. Start with payers, then extend to the trial if the medium proves the wall |

**Run first: the medium.** It answers the question the plan hangs on. Hypothesis 1 has the bigger group (360 against 50) and moves the case's metric most, but it has the lowest confidence, and the case's own numbers cut against it. A cheap test on an exact trigger tells us whether to build the bigger price bets. The safe bet runs at the same time, because it needs no engineering and its group (payers) is different.

**Design the medium end to end.** It holds every state the case asks for: the first-time state (the limit shown before upload), the empty state (no readers yet), the success state (the list in, 2,500 ready), the error state (a file over the limit, bad rows, a held import), and an email touchpoint. The safe bet has almost nothing to prototype, and the big swing is too large for a first prototype.

**How this differs from the three picked on 2 December.** The big swing stays. Podcast redirect help fits hypothesis 2, but it reaches only movers with a show, a group the case doesn't count. Copying the look is an annoying step, not a scary one, so it fits neither hypothesis well.

## Every case line, and how this run used it

| Case line | How it was used |
|---|---|
| "Maximum of 3 to 4 hours' preparation" and the panel of Tyler, Darren, Jake, Shreya and Sisi | Kept the picks small enough to explain. The six-view challenge uses their roles as lenses |
| "8.4x more likely to convert to a paid plan" | Not used directly. Within migrators we use the $26.90 value from our 4.68 model |
| A "non-test post" is a real post sent or published to an audience | Every primary metric counts only non-test posts |
| "Convert to paid" means upgrading from the free plan | Hypothesis 2's value is a plan kept, $118 |
| "Influence the % of new users that publish a non-test post" | Every primary metric is publishing within 14 days |
| "3 experiments", then "a functional prototype" | Three picks, and the medium named for the prototype |
| Product, Engineering, Design, Data and Marketing support | The safe bet runs on Marketing and support, with no build |
| "Nothing is off limits", including pricing | Price and billing experiments (hypothesis 1, numbers 3, 5, 6 and 9) are in scope |
| "Sign up for a free account" and use it as evidence | Our trial account: the 2,500 limit at the last import step |
| "Directionally representative of a typical week, not exact" | Sizes are given a week and called estimates |
| Table 1 note: "Columns aren't strictly sequential... some convert to paid without ever publishing" | Finding 1: hypothesis 2's group exists by the case's own words |
| Table 1, migrators: 1,500, 1,200, 1,050, 900, 690, 250, $118 | The 360 group, the $118 plan value, the 46% base |
| Table 1, other segments | Only through the $26.90 model. Not a focus |
| Table 2, by product (podcast 9%) | Used to explain why podcast help is not a pick |
| Table 3: 1,900 publishers at 15.6%, 1,500 test only at 3.0%, 6,600 never sent at 1.6% | Finding 2: 105 of 150 paid non-publishers never sent a test |
| 85% of first posts in 14 days, under 5% after | Finding 4: the day-5 trigger and the 14-day window |
| Median time to first post: 3 days for migrators | Finding 4 and the safe bet's trigger |
| Median audience at first send: 4,800 for migrators | Finding 3, and the medium's design |
| 57% sign up on mobile, 84% of first posts from desktop | Hypothesis 2, experiment 3, ranked last |
| Median 19 days from first post to paid | Finding 3: weakens hypothesis 1, with a caution |
| Templates 1.6 times, AI writing 1.3 times | Finding 6: templates support experiment 8. AI writing doesn't fit migrators |
| MCP 3 times | Finding 6 and the big swing |
| Exit survey, n = 1,200 | Finding 5: no price or moving answer. "Too few subscribers" fits a held import |
| What to bring 1: a point of view on the metric | Not redone here. See [metric](../../../case/metric.md) |
| What to bring 2: hypothesis, insight, change, metric and guardrails, lift, safe to big | The format of the three picks |
| What to bring 3: prioritisation | The prioritisation section |
| Fully designed solution: states, test design, scope, AI workflow | The reason to design the medium. Its states are listed above |
| What we're looking for: rigour, "honest about... what the data can and can't tell you" | Findings 3 and 5, and the sample-size lines |
| Format: one hour, share the designed solution the day before | Not changed here |

## What we checked in the repository

- The 2,500 limit, the whole-import hold and the limit at the last step: [trial limit](../../../knowledge/product/subscriber-limit-on-trial.md).
- What the trial blocks (3 of 9 steps fully, 5 partly), the about 30-step Stripe move, the 72-hour waits, Kit's and Ghost's free moves, and the 0.30% spam line: [migrator journey](../../../case/migrator-journey.md).
- Send to engaged readers first for 2 to 4 weeks: [Mailchimp guide](../../../knowledge/product/articles/19592149829399-how-to-migrate-from-mailchimp-to-beehiiv.md).
- "Confirm full import before setting 301 redirect": [podcast import](../../../knowledge/product/articles/39460221594647-importing-your-podcast-to-beehiiv.md).
- No refunds for non-usage: [refund article](../../../knowledge/product/articles/13092084756631-am-i-eligible-for-a-refund.md).
- 12 positive Trustpilot reviews about setup help: [Trustpilot notes](../../../knowledge/market/sentiment/trustpilot.md), count table.
- The dashboard's setup call and seven tasks: [live observation](../../../knowledge/product/onboarding/live-account-observation-20261130.md).
- MCP tools can't import readers, payers or feeds: [MCP live test](../../../knowledge/product/migration-through-mcp.md).
- 0% commission on paid subscriptions: [fee map](../../../knowledge/revenue/OFFICIAL-FEE-MAP.md).
- $26.90 and the 200 and 50 split: [value per publisher](../../../case/value-per-publisher.md), rows 9, 10 and 14.
- Every number in this page: [experiments_run_f.py](../data/experiments_run_f.py).

## Questions for Jake

1. Does the 19-day median from first post to paid include people who paid before they published?
2. How many migrator imports go over 2,500 a week, and what happens to them?
3. How do 95 or more migrators a week send above 2,500 without paying?
4. Can we see table 3 and the exit survey for migrators only?

## Bottom line

The case itself says some people pay without ever publishing: 150 a week, a third of paid accounts. 105 of them never sent even a test, so the stall after paying sits in the move, not at the send. Two case lines, at least 95 migrators a week sending big lists without paying and a 19-day median from first post to paid, suggest the price wall stops fewer migrators than the trial rules imply. The three picks are a person stepping in on day 5 for paying migrators who haven't sent (about $590 a month, 0.3 points), letting the whole list in with 2,500 sendable now and payment asked only to reach the rest (about $480 a month, 1.2 points), and AI moves you over (about $1,180 a month, 0.7 points). Each 1 in 10 of the 360 stuck migrators is worth about $970 a month and 2.4 points, and each 1 in 10 of the 50 stalled payers about $590 a month.
