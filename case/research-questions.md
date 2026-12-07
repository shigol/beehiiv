# The ten research questions I would run first

Written 7 December 2026, for the question "if I worked at beehiiv, what would I research first to make better strategy and experiment decisions?" Five are data questions (quantitative) and five are conversations and observation (qualitative).

Sources read in full for this page: every line of the [case PDF](Growth_PM_Case_study.pdf), every number in Eugene's [Google Sheet](https://docs.google.com/spreadsheets/d/1O7uj_YCrlu0KzTm7x5SIJ-v-cX7nWGsya0jONHnh-Xo/edit) (tabs "Signup Funnel", "Step-to-Step Funnel" and "Eugene's Lab"), every frame of the [Miro board](https://miro.com/app/board/uXjVEI1dZWQ=/) (frames 0 to 7), and [decisions](decisions.md).

How the list was made. A long list was cut in three passes. Each pass looked at every question as four people would:

- **The CEO** asks: does the answer move money or the order of the work? Questions that only polish a screen were cut.
- **The PM** asks: is there a clear "if we learn A, we do X, and if we learn B, we do Y"? Questions without a fork were cut.
- **The engineer** asks: does the data already exist, and can it be pulled in a day? Questions that need new tracking first were rewritten to use events beehiiv already has (signup, import, plan change, first send, redirect detected).
- **The designer** asks: do we watch what people do, or only ask what they think? Every qualitative question watches a real account or a real task. None asks "would you use this?"

Every migrator question covers newsletter and podcast movers together, as one segment.

## The ten at a glance

Ordered by how much money and order of work each answer can change.

| # | Question | Type | What it tests | Decision it changes |
|---|---|---|---|---|
| 1 | For migrators who pay, which comes first: paying or publishing? | Data | The $26.90 a month per extra migrator publisher | Whether we size everything in publishers at all |
| 2 | Does the 2,500 cap really stop migrators? | Data | Eugene's assumption: 10% of the 360 stop at the walls | Go or no-go for experiment 2 ($970 a month) |
| 3 | How many podcast signups bring a show, and where do they stop? | Data | Eugene's assumptions: 25% bring a show, 80% start the import, 20% of them get stuck | The size of experiment 1 ($250 a month) and whether it stays first |
| 4 | Do migrators who pay to unlock their import keep paying? | Data | The $118 a month price we multiply by | How much revenue experiment 2 really puts at risk |
| 5 | Is the MCP "3x more likely to publish" real, or just keen people? | Data | The case's 3x, which the board uses for experiment 3 | How strongly we argue the big swing |
| 6 | What stopped the 360 stalled migrators, in their own account? | Talk and watch | Hypothesis 1 against hypothesis 2 | Which opportunity gets the next experiment |
| 7 | The 50 a week who paid and never published: what still blocks them? | Talk and watch | Hypothesis 1: the move is too hard, paid or not | Which step the agent in experiment 3 does first |
| 8 | Where exactly do podcast movers freeze at the redirect? | Watch | The core idea of experiment 1 | What goes into version 1 of experiment 1 |
| 9 | What did migrators who published in 3 days do differently? | Talk and watch | That the move must be done all at once | The order of steps the agent plans |
| 10 | Which steps will a migrator hand to an agent, and which never? | Watch | That people trust an agent at the scary steps | The scope of experiment 3 |

## Data questions

### 1. For migrators who pay, which comes first: paying or publishing?

**Why we ask it.** Everything we size rests on one number: one extra migrator publisher is worth $26.90 a month. That number treats publishing as the cause of paying. Our model in Eugene's Lab says about 200 of the 250 migrators who pay also published. But it also says 43 of those 200 would have paid anyway, at the rate of migrators who don't publish. And for migrators there is a second story: they pay to unlock their list, and only then publish. If that is how it goes, publishing doesn't create the payment. It follows it. Then one more migrator publisher is worth much less than $26.90, and our two experiments are sized on the wrong number.

The case gives one clue the other way: across all users, the median time from first post to paying is 19 days. But it is not split by segment, and migrators publish fastest (median 3 days), so their order may differ.

**How we answer it.** One query. For every migrator signup in the last six months who paid within 90 days, take two timestamps: the first plan upgrade and the first non-test send. Count who paid first and who published first. Then split by list size at import, under or over 2,500. The under-2,500 group is the clean read, because nobody there has to pay to reach their readers. In the same pull, count paying and not paying among migrators who published and who didn't. That gives the real gap inside the segment, which replaces our assumed 4.68 times, the same for every segment.

**What changes.**
- If most migrators under 2,500 publish first and pay later, $26.90 stands, and we keep sizing in publishers.
- If most pay first, publishing is a sign of paying, not a cause. We would size experiments in migrators who finish the move and pay, not in publishers. That helps experiment 2 (the price wall), and shrinks experiment 1's dollar value.

### 2. Does the 2,500 cap really stop migrators?

**Why we ask it.** Experiment 2 rests on Eugene's assumption that 10% of the 360 migrators who start a post and never publish are stopped by the trial walls. That gives 36 more publishers, about $970 a month. The case already argues against it. Half of the 690 migrator publishers send to 4,800 readers or more, which is about 345 people. Only 250 migrators pay at all. So at least 95 a week send to big lists without paying, although the trial holds any import over 2,500 in full. Either our reading of the cap is wrong, or the case's "audience at first send" counts readers who never received the post. We need to know which before we build anything.

**How we answer it.** Two cuts on data beehiiv already has.
1. **The 95.** For migrators who published without paying and had 2,500 or more at first send, compare list size with the number of emails actually delivered. If delivered is 2,500 or fewer, the cap works and the case number counts held readers. If delivered is above 2,500, there is a path around the cap that we don't know.
2. **Just under against just over.** Compare migrators whose import was 2,000 to 2,500 with those at 2,500 to 3,000. They are alike in every way except the wall. The gap in publishing within 14 days is the effect of the wall itself. Pool a few months of signups to get enough people in each band. In the same pull, record the last thing each stalled migrator did before going quiet: held import, domain settings, paid tiers, redirect.

**What changes.**
- A clear drop just over 2,500 means the wall stops people. Experiment 2 goes ahead, sized from the real gap, not from 10%.
- No drop means the wall is not the blocker. We drop experiment 2. This is the go or no-go check already on board frame 4.2, with a sharper method.

### 3. How many podcast signups bring a show, and where do they stop?

**Why we ask it.** Experiment 1 is worth about $250 a month. That comes from 900 podcast signups a week (case), times 25% who bring an existing show (Eugene's assumption), times 52% who finish onboarding (case), times 80% who start the import (Eugene's assumption), times 20% who get stuck (Eugene's assumption), times half of the stuck who get through after the fix (our assumption). Each assumption cut in half halves the value. Experiment 1 goes first because it is more certain than experiment 2, not because it is worth more.

**How we answer it.** A funnel query on the podcast import. Count RSS imports started, imports finished, redirects detected and first new episodes, each within 14 days of signup. Add the time between import and redirect, and the share of imported shows over 5,000 downloads a month, because new episodes pause above that on the Free plan. Split by old host, to find the hosts where the redirect fails most.

**What changes.**
- Near or above Eugene's numbers: experiment 1 stays first, and we write the host guides for the hosts that fail most.
- Far below: experiment 1 shrinks, and experiment 2 may go first if question 2 supports it.
- Many big shows hitting the 5,000-download pause: that wall joins the design of experiment 1, not only its risks list.

### 4. Do migrators who pay to unlock their import keep paying?

**Why we ask it.** The $26.90 multiplies a gap in paying by $118 a month, as if every payer keeps paying. The board's own guardrail says some pay just to unlock their import, then cancel. The case can't show this: it only says who paid at some point. The answer changes two things. It changes what a migrator payer is really worth. And it changes what experiment 2 risks. If payers who unlock leave soon anyway, letting people move first loses little real revenue.

**How we answer it.** A cohort query. Mark migrator payers who upgraded within two days of a held import as "paid to unlock". Compare them with other migrator payers on the share still paying at day 30, 90 and 180.

**What changes.**
- Paid-to-unlock payers drop away much faster: $26.90 is too high, and experiment 2 is safer than we think. We can run its 50/50 phase sooner.
- They stay as long as the others: the wall is a strong money machine, and experiment 2 puts real revenue at risk. We keep the 10% holdout and the day-90 money check.

### 5. Is the MCP "3x more likely to publish" real, or just keen people?

**Why we ask it.** The board backs experiment 3 with the case line that people who use the MCP connection (using beehiiv through an AI assistant) to finish onboarding are 3 times more likely to publish. People who set up an MCP connection are probably more technical and more committed to start with. If they would have published anyway, the 3x says nothing about what an agent adds.

**How we answer it.** A matched comparison. Pair each MCP user with non-MCP users from the same segment, with a similar list size and the same onboarding speed. Compare publishing within 14 days. Then read what the MCP users actually asked the assistant to do, to see which steps they hand over.

**What changes.**
- The gap mostly holds after matching: a strong argument for starting the move in the assistant.
- The gap mostly disappears: we stop quoting the 3x. Experiment 3 then stands on the pain of the move alone: 12 steps and up to 72 hours of waiting.

## Talk and watch questions

### 6. What stopped the 360 stalled migrators, in their own account?

**Why we ask it.** The board says it plainly: the case doesn't say at which wall migrators get stuck. The exit survey can't tell us either. Its five reasons are about writing, few subscribers, exploring, the editor and branding. None is about moving or price, so the migrator's problem is invisible in it. One more reason is possible and not on our board: some migrators may be parked on purpose, waiting for their old plan to renew or for a sponsor deal to end. That is timing, not a product problem.

**How we answer it.** Interview 12 to 15 migrators who signed up 15 to 45 days ago, started a post and never published. Recruit both newsletter and podcast movers, with lists both under and over 2,500. Open their account timeline on screen and walk through their last session together: "Here you imported your list. What happened next?" Add a short talk with beehiiv's support and migration team about the most common migration tickets.

**What changes.**
- Most point to a wall they would pay through later: hypothesis 2 gains weight, and Eugene's 10% is raised.
- Most point to a scary step (paid readers, redirect, domain): hypothesis 1 gains weight, and experiment 3 grows.
- Many are parked on purpose: we take them out of the pool, and test a reminder timed to their old plan's renewal date instead.

### 7. The 50 a week who paid and never published: what still blocks them?

**Why we ask it.** By our model, about 50 migrators a week pay and still never publish. They have already cleared the price wall. So they are the cleanest test of hypothesis 1: "the move is too hard, paid or not". The step they are stuck at is the step the agent in experiment 3 should do first.

**How we answer it.** Interview 8 of them, with their account event trail open. Ask them to show us where they stopped. Count which step comes up most: paying readers, the podcast redirect, the domain, or the first send.

**What changes.**
- One step clearly leads: it becomes version 1 of experiment 3. Today version 1 is the podcast redirect, then the ad breaks.
- Most are parked on purpose: hypothesis 1 loses its best evidence, and we say so on the board.

### 8. Where exactly do podcast movers freeze at the redirect?

**Why we ask it.** We plan to ship experiment 1 without an A/B test. That makes watching real people before launch our only check. We assume the fear is losing listeners. It may instead be not finding the redirect setting at the old host, or not trusting the "Check now" result.

**How we answer it.** Moderated sessions with 6 to 8 podcasters who host elsewhere today. They go through the experiment 1 flow, then open their real old host and find the redirect setting, but stop before saving it. Note every pause, every "what's going on?" moment, and every time they leave to search.

**What changes.**
- They find the setting but fear the switch: we strengthen "this is a copy, you can point it back" and the check after the redirect.
- They can't find the setting: we move "Do it for me" (beehiiv sets the redirect) from after version 1 into version 1, or write host guides first.

### 9. What did migrators who published in 3 days do differently?

**Why we ask it.** The median migrator publishes 3 days after signup, the fastest of all groups. Our journey map says the switch happens all in one go. The fast movers may have found a shorter path, such as publishing a "we've moved" post before moving paid readers or the domain. If a partial move is normal, the agent should plan it that way, and the trial walls matter less.

**How we answer it.** Interview 8 to 10 migrators who published within 3 days. Rebuild the order of their steps from their account events. Then ask what they left for later, and why.

**What changes.**
- Most published before the scary steps: the agent's plan, and the onboarding, put the first post early and the one-way switches after.
- Most moved everything first: the plan keeps the full move before the first send, and the walls in question 2 matter more.

### 10. Which steps will a migrator hand to an agent, and which never?

**Why we ask it.** Experiment 3, "beehiiv moves you", has no sizing on purpose. Its value depends on one thing: will people let an agent touch the steps that can lose money? Those are moving paid readers, the redirect and the domain. Asking "would you use an agent?" gets polite yeses, so we watch instead.

**How we answer it.** A pretend agent with 10 movers: a person plays the agent through the creator's own AI assistant. The person proposes each step and asks for approval. Record where people approve, where they want to see a preview first, and where they take over.

**What changes.**
- People approve the redirect and ad breaks: version 1 of experiment 3 holds as written.
- People take over at the scary steps: the agent does the safe, slow work (imports, checks), and the scary steps stay a guided click by the creator.

## What none of these needs

None asks engineers anything we can check ourselves in the product or the help center. All five data questions use events beehiiv already logs: signup, import, plan change, first send and redirect detected. The talk and watch questions can run in two weeks, at the same time as the data pulls.

## Bottom line

The most important question is the first: for migrators who pay, does paying come before publishing? The $26.90 a month per extra migrator publisher, and so the $250 and $970 sizes of experiments 1 and 2, all assume publishing causes paying. The second question is the go or no-go for experiment 2: the case already shows at least 95 migrators a week sending to big lists without paying, against a cap of 2,500. Questions 3 and 4 test Eugene's 25%, 80% and 20% for podcast movers and the $118 a month we multiply by. The five talk and watch questions decide which hypothesis gets the next experiment, and what the agent in experiment 3 does first.
