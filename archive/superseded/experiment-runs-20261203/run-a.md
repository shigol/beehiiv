# Migrator experiments, run A

> **Status, 5 December 2026:** Not used. Eugene found these experiment runs not useful on 3 December 2026 ("Yet again, it was not useful") and set his own three experiments. Kept for history. Current pages: [decisions](../../../case/decisions.md).


Written 3 December 2026. This is run A of three separate runs. Eugene asked for nine experiments for each of the two migrator hypotheses (three safe bets, three medium, three big bets), then a pick of three in the format the [case](../../../case/Growth_PM_Case_study.pdf) asks for. The other runs were not read before this page was pushed.

The two hypotheses come from the board frame "Migrators, by the case numbers" ([core hypothesis](../../../case/core-hypothesis.md), section "Rebuilt on the case stages"):

- **Hypothesis 1, the price. Confidence: low.** Migrators must pay before they see the move work. The trial blocks imports over 2,500 readers, paid tiers, paying readers, their own web address and redirects. 360 migrators a week start a post and never publish it.
- **Hypothesis 2, the hard move. Confidence: high.** Even after paying, the move is too hard: the Stripe move, redirects, the podcast redirect order, and checking what didn't come over. About 50 migrators a week pay and never publish.

The sums are in [experiments_run_a.py](../data/experiments_run_a.py).

## Five things we found while designing

1. **Paying at the wall is itself a one-way step.** beehiiv's [refund article](https://www.beehiiv.com/support/article/13092084756631-am-i-eligible-for-a-refund) (updated 10 December 2025, [our note](../../../knowledge/product/articles/13092084756631-am-i-eligible-for-a-refund.md)) says all sales are final, and "non-usage of the platform" is not refundable. So a migrator who pays at the held import bets money on a move they have not seen work, with no way back. Why it matters: Eugene's lens is fear of irreversible loss, and here the loss is money. Confidence: high for the policy wording.
2. **The paid move fails silently by default.** On the new Stripe account beehiiv creates, emails about failed and expiring cards are both off by default ([troubleshooting article](../../../knowledge/product/articles/39165102555927-troubleshooting-paid-subscription-issues.md)). The same article says payment failures are higher after a move. One Reddit writer (25 October 2026) found that "the paid subscription quietly ends" ([migrator journey](../../../case/migrator-journey.md)). Why it matters: a one-setting change protects the payers a migrator fears losing most. Confidence: high for the default, low for how often it costs a payer.
3. **Most experiments for hypothesis 1 can't be read on all migrators.** Winning back 1 in 10 of the 360 adds 2.4 points to the migrator rate. Detecting that on all migrators needs about 13,500 of them in a 50-50 test. Enrolling only migrators who start a post cuts it to about 6,000. Why it matters: the test must enrol people at the paywall, not at signup, or the effect is lost in the crowd. Confidence: high for the arithmetic.
4. **Hypothesis 2 is too small for an A/B test.** About 50 payers a week never publish. Winning back 1 in 5 of them is about 4 points among the 250 paying migrators, and detecting that needs about 3,100 paying migrators. Why it matters: hypothesis 2 bets must be shipped and read before and after, or tested on a wider group. Confidence: high for the arithmetic.
5. **The big bet for hypothesis 2 depends on fixing hypothesis 1.** An agent that moves you over cannot finish a move the trial blocks: no paid tiers, no paying readers, no domain, and a held import over 2,500 ([trust for movers](../../../case/trust-for-movers.md)). Why it matters: the price fix comes first in the order, even though its confidence is lower. Confidence: high for the trial rules ([trial article](https://www.beehiiv.com/support/article/22101553752471-whats-included-in-a-beehiiv-free-trial), updated 19 October 2026).

## How every experiment is sized

One method for all 18, the same as on the board:

- **Start from the group the hypothesis names.** 360 for hypothesis 1 (1,050 start a post minus 690 publish, [case table 1](../../../case/Growth_PM_Case_study.pdf)). About 50 for hypothesis 2 ([value per publisher](../../../case/value-per-publisher.md), rows 9 and 10).
- **One labelled guess:** the share of that group who publish because of the experiment. Each guess has a one-line reason.
- **Value.** One more migrator publisher is worth $26.90 a month. One paying migrator kept is worth $118 a month, the case's migrator plan ([value per publisher](../../../case/value-per-publisher.md)).
- **Each 10% of the group is worth:** for hypothesis 1, 36 publishers, about $970 a month and 2.4 points of the migrator rate. For hypothesis 2, 5 publishers, about $590 a month and 0.3 points.

All money is a month, for one week of signups. The two groups overlap: some of the 50 are inside the 360. So totals across hypotheses should not be added.

## Hypothesis 1: they leave at the price

| Tier | Experiment | What we change | Guess, and why | Extra publishers a week | Money a month |
|---|---|---|---|---:|---:|
| Safe | **1. Show the price on day one** | Split the "1-5k" list-size answer at 2,500. Anyone above it sees at signup: "Your list fits Lite at this price. Set everything up free. You pay when you bring your readers in." Today the cap first shows at the last import step ([trial limit](../../../knowledge/product/subscriber-limit-on-trial.md)) | 3%. It removes the surprise, not the price. Some may leave earlier instead | 11 | about $290 |
| Safe | **2. Move guarantee** | At every migration paywall: "If your move doesn't work, we refund you in full within 30 days." Refund only if no full send ever went out, so it can't buy a free send | 5%. It removes the risk of paying, but the price stays | 18 | about $480 |
| Safe | **3. A person calls when an import is held** | When an import is held and there's no upgrade within a day, a migration specialist offers a short call. Every good public move story had a person helping ([migrator journey](../../../case/migrator-journey.md)) | 5%. Reaches only held imports, and only those who answer | 18 | about $480 |
| Medium | **4. Pay at the send, not at the import** | Import the whole list on the trial. Readers are visible, can be segmented and the first issue can be scheduled. The cap moves to the Send button for audiences over 2,500 | 10%. Eugene's 1 in 10 for this group. Readers already inside beehiiv make leaving cost more | 36 | about $970 |
| Medium | **5. A card unlocks the whole move** | For migrators, adding a card unlocks the full list, paid tiers, the domain and redirects during the trial. Charged on day 14, cancel any time | 8%. Everything opens, but asking for a card up front loses some | 29 | about $780 |
| Medium | **6. First full send free** | Eugene's design of 1 December: one send to the whole list for free, pay from the second ([safe bets sizing](../safe-bets-sizing.md)) | 12%. They see the whole move work, send included, before paying | 43 | about $1,160 |
| Big | **7. Pay after it works** | No payment until the first full send is delivered with low spam reports and bounces. Trust comes from proofs the move needs anyway: the domain's DNS record, an identity-checked Stripe account, and a clean first send to the most engaged readers ([trust for movers](../../../case/trust-for-movers.md)) | 20%. Payment leaves the path until success | 72 | about $1,940 |
| Big | **8. Paying readers pay for the plan** | For paid newsletters, paid tiers work on the trial. The plan fee comes out of the first reader payments on the Stripe account beehiiv creates. The writer never pays out of pocket. Open engineering question: can beehiiv take that fee through Stripe? Not checked | 5%. Only paid newsletters can use it | 18 | about $480 |
| Big | **9. Sender passport** | Connect Mailchimp by signing in instead of uploading a file. beehiiv reads the list with each reader's engagement ([Mailchimp's member rating](https://mailchimp.com/developer/marketing/api/lists/list-members/llms.txt)). A clean history unlocks the full import on the trial, and the first send goes to the most engaged readers first. beehiiv's own [Mailchimp guide](../../../knowledge/product/articles/19592149829399-how-to-migrate-from-mailchimp-to-beehiiv.md) already tells writers to bring the member rating over by hand. Kit's API not checked | 15%. One step both proves trust and does the import, but only for some source platforms | 54 | about $1,450 |

What makes these more than tweaks:

- Experiments 4, 5 and 6 are one lever at three strengths. Run together as arms of one test, they tell apart the three reasons people leave: the surprise, the timing or the price itself. That is the falsifying test our [core hypothesis](../../../case/core-hypothesis.md) asks for in section 8.
- Experiment 2 changes a policy, not the product. It needs no engineering.
- The case itself weakens this hypothesis: at least 95 migrators a week send above 2,500 without paying ([trial limit](../../../knowledge/product/subscriber-limit-on-trial.md)). Experiments 2 and 3 also count held imports, which settles that clash.

## Hypothesis 2: the move is too hard, even after paying

| Tier | Experiment | What we change | Guess, and why | Extra publishers a week | Money a month |
|---|---|---|---|---:|---:|
| Safe | **1. Podcast redirect help** | Eugene's safe bet. Detect the old host from the feed, deep link to its redirect setting, then check the old feed until the redirect is live, and say so. beehiiv's guide says "do not redirect until all episodes imported" ([podcast import](../../../knowledge/product/articles/39460221594647-importing-your-podcast-to-beehiiv.md)) | 4%. Only podcasters among paying migrators. Its main value sits in the podcast segment, about $1,000 a month ([safe bets sizing](../safe-bets-sizing.md)) | 2 | about $240 |
| Safe | **2. A move receipt** | After each import, one plain list: readers in, readers dropped and why (inactive or duplicate) with a download, paying readers matched to tiers, iPhone-app and gifted payers not moved, paid posts that arrived public. Today the importer drops addresses quietly ([migrator journey](../../../case/migrator-journey.md)) | 10%. It turns silent losses into a short list to fix | 5 | about $590 |
| Safe | **3. Safe settings for the paid move** | Turn on the failed-card and expiring-card emails by default on the Stripe account beehiiv creates. Tell the writer the moment the Stripe copy finishes: "Pause billing on Substack now", with a link. Today the copy takes up to 72 hours and pausing too late charges readers twice | 6%. Only paid newsletters | 3 | about $350 |
| Medium | **4. Copy the look from the old address** | Eugene's medium bet. Paste the old address, beehiiv builds the site and email template before posts import. No newsletter platform does this today ([AI moves you over](../../../case/ai-moves-you-over.md)) | 10%. It removes the "so many decisions" step before the move. It eases annoyance, not fear | 5 | about $590 |
| Medium | **5. One switch-over flow with checks** | One screen orders the one-way steps. Each opens only when beehiiv has checked the step before: feed imported, then the podcast redirect. Stripe copy done, then pause old billing. DNS verified, then redirects. Then the first send to the most engaged readers | 20%. Eugene's 1 in 5 for this group. It sets the order, which is where the worst failures happen | 10 | about $1,180 |
| Medium | **6. Old links redirected for you** | Read the old site's sitemap, match each old post address to its imported post, and create every redirect at once. Lite allows only 10 redirects today ([redirect limits](../../../knowledge/product/articles/35125612289303-website-redirect-options.md)), so these would not count against the cap. Substack doesn't need it, its post addresses already match | 6%. Only writers off Substack with their own domain | 3 | about $350 |
| Big | **7. AI moves you over** | Eugene's big swing. An agent runs the whole move, checks each step and leaves the one-way presses to the writer ([AI moves you over](../../../case/ai-moves-you-over.md)) | 40%. The writer approves, the agent does the work | 20 | about $2,360 |
| Big | **8. A way back** | For 30 days, one button undoes beehiiv's side of the move: domain records reset, the podcast feed redirected back to the old host, readers and posts exported. The writer gets a checklist for the old platform | 20%. It removes the fear, but not the work | 10 | about $1,180 |
| Big | **9. Free done-for-you move** | A beehiiv person does the move for every paying migrator. Kit does this free on its paid plans, and Ghost with an annual plan ([migrator journey](../../../case/migrator-journey.md)) | 30%. A person does it, but must be booked and waited for | 15 | about $1,770 |

What makes these more than tweaks:

- Experiment 3 is the cheapest change on this page: one default setting and one alert. It protects the money a migrator fears losing most.
- Experiment 8 turns one-way steps into two-way steps. That speaks straight to fear of irreversible loss. beehiiv controls only its own side, so the old platform still needs the writer's hands.
- Experiment 9 is also the manual first version of experiment 7. A person doing the move with the agent's checklist shows which steps the agent must handle before any code is written.
- All nine also help the migrators who publish anyway but lose payers, readers or old links on the way. That value doesn't show in the publish rate.

## Our three, from safe bet to big swing

### Safe bet: the move guarantee (hypothesis 1, experiment 2)

- **Hypothesis.** If paying at a migration wall comes with a full refund when the move doesn't work, more migrators will pay at the wall and publish within 14 days.
- **Insight.** beehiiv's refund policy makes paying a one-way step: all sales are final, and not using the product is not refundable. The migrator is asked to pay at the last import step, before seeing the move work. Kit and Ghost lower this risk with a free move done by a person.
- **What we change.** One line and one link on every migration paywall (held import, paid tiers, custom domain). A refund rule for support: full refund within 30 days if no send to the full list ever went out. No engineering beyond the copy and a flag on the account.
- **Primary metric.** Share of migrators who publish a non-test post within 14 days of signup ([metric](../../../case/metric.md)), for migrators who reach a paywall.
- **Guardrails.** Refund rate. Share still paying at day 90. Spam reports and paused accounts.
- **Expected lift.** About 18 more publishers a week, 1.2 points on the migrator rate, about $480 a month. Each 10% of the 360 is worth about $970 a month.
- **Kill it if** the upgrade rate at the wall doesn't rise, or refunds cost more than the extra upgrades bring.
- **Why this one.** It costs almost nothing, ships in days, and its first by-product is the number beehiiv must know anyway: how many migrators hit a paywall and leave. If that number is small, hypothesis 1 is wrong and we stop there.

### Medium: pay at the send, not at the import (hypothesis 1, experiments 4 and 6 as arms)

- **Hypothesis.** If migrators can bring their whole list in and set up the first issue on the trial, and pay only when they send to more than 2,500, more will publish within 14 days. Paid conversion by day 90 will not fall.
- **Insight.** Today the whole import is held, even the readers who would fit under 2,500 ([trial limit](../../../knowledge/product/subscriber-limit-on-trial.md)). A held import leaves an empty audience, and an empty audience blocks an email post. Migrators write fastest of anyone, with a median of 3 days to the first post ([case](../../../case/Growth_PM_Case_study.pdf)). They stall before the send, not in the editor.
- **What we change.** Three arms, a third each: today's held import, the cap moved to the Send button, and the first full send free. The three arms tell apart surprise, timing and price.
- **Primary metric.** Share of migrators who start a post and publish within 14 days.
- **Guardrails.** Share still paying at day 90, and revenue per migrator signup from plans still active at day 90. Spam reports, bounces and paused accounts in the first 14 days, because a bigger first send from a new account is riskier ([migrator journey](../../../case/migrator-journey.md)).
- **Expected lift.** For "pay at the send", about 36 more publishers a week, 2.4 points on the migrator rate, about $970 a month. For "first send free", about 43, 2.9 points, about $1,160.
- **Test size.** About 3,000 migrators who start a post in each arm, to see a 1 in 10 win-back. Run time follows from beehiiv's real count, not from a calendar.
- **Kill it if** day-90 paid share drops in either arm more than publishing rises, or spam reports cross beehiiv's 0.30% problem line.

### Big swing: AI moves you over (hypothesis 2, experiment 7)

- **Hypothesis.** If an agent does the move and checks each step, and the writer only approves, more paying migrators will publish within 14 days and fewer will cancel by day 90.
- **Insight.** The hard steps fail on timing and on blind waits, not on skill: pausing old billing at the wrong moment charges readers twice, and redirecting a podcast too early loses episodes ([migrator journey](../../../case/migrator-journey.md)). These failures happen on other platforms, where beehiiv can't see them. Users who complete onboarding through beehiiv's MCP connection (using beehiiv through an AI assistant) are 3 times as likely to publish ([case](../../../case/Growth_PM_Case_study.pdf)). That is mostly self-selection, but it shows the channel exists.
- **What we change.** Start as a done-for-you move by a person who follows the agent's checklist (experiment 9). Then build the agent on beehiiv's side: its own importers, Stripe and the domain. On Substack, the agent runs in the writer's own browser, because Substack's terms forbid letting someone else log in as the writer ([AI moves you over](../../../case/ai-moves-you-over.md)).
- **Primary metric.** Share of paying migrators who publish within 14 days. Then the share of all migrators, once the trial no longer blocks the move.
- **Guardrails.** Share still paying at day 90. Double charges and refunds. Readers lost between the old list and the new one.
- **Expected lift.** About 20 of the 50 payers who never publish, 1.3 points on the migrator rate, about $2,360 a month. Paired with "pay at the send", it also reaches the 360, which this sizing does not count.
- **Test design.** 50 a week is too few for an A/B test. Read it before and after on paying migrators, then A/B it on all migrators once the trial walls are lifted.

## Prioritisation

| | Move guarantee | Pay at the send | AI moves you over |
|---|---|---|---|
| Effort | Low: copy and a refund rule | Medium: moving the cap check from import to send | High: an agent, browser control and checks between steps |
| Confidence | Low. Hypothesis 1 is unproven, and the case shows 95 or more migrators sending big without paying | Low to medium. Same hypothesis, but three arms find the real reason | Medium. The pain is well documented. The agent is untested |
| Lift, a week | 18 publishers, about $480 a month | 36 to 43 publishers, about $970 to $1,160 a month | 20 publishers, about $2,360 a month |
| Order | First. It measures the size of hypothesis 1 | Second, if the first shows many leave at the wall | Third. Starts at once as a manual move, and the agent follows once the trial no longer blocks it |

The rule behind the order: run first whatever tells us which hypothesis is real, at the lowest cost. The safe bet does that. The big swing can start right away in its manual form, because it needs no change to the trial for migrators who have already paid.

Together the three could add about 74 publishers a week, close to the 75 needed to move migrators from 46% to 51% ([core hypothesis](../../../case/core-hypothesis.md)). They overlap, so the real sum is lower.

## How this compares with Eugene's three

Eugene picked podcast redirect help, copying the look from a URL and AI moves you over ([brief](../../../BRIEF.md), decision of 2 December 2026). All three are in the list above. Our sizing puts the podcast help and the look copy among the smallest for migrators who pay, at about $240 and $590 a month. The podcast help is still worth about $1,000 a month in the podcast segment. We agree on the big swing. We would add the two price experiments ahead of it, because the agent can't finish a move the trial blocks.

## Challenged from several viewpoints

- **CEO.** Migrators bring 250 of the 447 paying accounts a week, so any price change risks today's revenue. Every price experiment keeps the payment and only moves it later, and guards on day-90 revenue.
- **Data.** Every guess is ours. beehiiv can replace both group sizes in a day: held imports that never upgraded, and paying migrators with no post by day 14.
- **Deliverability.** Letting full lists in during the trial makes the first send bigger, from a new account. That is why "pay after it works" asks for a clean send to engaged readers first, and why every arm guards spam reports.
- **Design.** The guarantee and the receipt are words and lists, not new screens. The switch-over flow is the only new surface below the big swing.
- **Engineering.** Two open questions decide feasibility: whether the import cap can move to the send, and whether beehiiv can take a plan fee through the writer's Stripe account.

## What beehiiv's data would settle

1. How many migrators hit a paywall (held import, paid tiers, custom domain), and how many of them never publish.
2. How many paying migrators have no post by day 14, and how often they cancel by day 90.
3. How 95 or more migrators a week send above 2,500 without paying.

## Bottom line

We designed 18 experiments, nine for each migrator hypothesis, all sized from the same two groups: 360 migrators a week who start a post and never publish, worth about $970 a month for each 10% won back, and about 50 who pay and never publish, worth about $590 a month for each 10%. Our three are the move guarantee as the safe bet (about $480 a month), paying at the send instead of the import as the medium bet (about $970 to $1,160), and AI moves you over as the big swing (about $2,360). The guarantee goes first because it costs almost nothing and counts how many migrators really leave at the price, which the case's own numbers put in doubt. beehiiv's refund policy makes paying at the wall a one-way step, and the Stripe account it creates starts with failed-card emails switched off. The hard-move group is too small for an A/B test, so its bets are read before and after.
