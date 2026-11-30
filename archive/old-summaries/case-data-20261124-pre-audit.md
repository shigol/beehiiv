> Historical pre-audit copy. Do not use its superseded conclusions without the [current audit](../../knowledge/audit/README.md).

# What the case data says, and what it does not

This is a deep read of the numbers in the [case PDF](../../case/Growth_PM_Case_study.pdf). It is knowledge only. It proposes no experiments or solutions. Written 2026-11-24.

The interactive web version is at https://claude.ai/artifact/CfBnmif1qxiPjYSf3pQosb (private to Eugene unless shared). It uses beehiiv's colors and fonts, described in [design-system.md](../../case/data/design-system.md). Its source is [case-numbers.html](../../case/data/case-numbers.html), which holds the case tables and works out every figure from them when the page loads. The math is shown step by step in [CALCULATIONS.md](../../case/data/CALCULATIONS.md). The script is [calc.py](../../case/data/calc.py) and its output is [calc_output.txt](../../case/data/calc_output.txt). The seven charts are in [charts/](../../case/data/charts), made by [charts.py](../../case/data/charts.py).

Each finding says where it comes from, in one of four ways. "From the case" means it is read straight from the PDF. "Arithmetic" means simple math on the case numbers. "Model" means it also needs one assumption, which is named. "Other research" means it comes from the rest of this repo, not from the case. Confidence is high for anything read or computed exactly, medium when one assumption is added, and low for models and scenarios.

## The 12 sharpest findings

**1. Who signs up explains part of the 8.4 times gap.** Suppose publishing did nothing at all, and each person paid at their group's usual rate. Publishers would still pay 2.2 times as often as non-publishers. That is because migrators publish the most and also pay the most. A gap of about 4.7 times inside each group is enough to produce the case's numbers. On a log scale, the mix of groups explains 36% of the 8.4 times. The 2.2 and the 4.7 rest on different assumptions, so they don't multiply to 8.4. Under the model, group mix explains about 1.8 times. Five broad groups can only show part of the selection, so its true share may be larger.
Why it matters: giving every new publisher the full 8.4 times overstates the gain for most groups. For migrators it understates it.
Arithmetic for the 2.2 times, model for the 4.7 times. Confidence: high for 2.2, low for 4.7. [Chart 3](../../case/data/charts/3-the-8x-taken-apart.png)

**2. Against the closest comparison group, the gap is 5.2 times, not 8.4.** People who sent a test email but never published pay at 3.0%. Publishers pay at 15.6%. The 8.4 times compares publishers with everyone else, including 1,300 "just exploring" signups a week. Sending a test alone already goes with nearly twice the paid rate (3.0% against 1.6% for people who never sent anything). Test-only users lean towards the no-experience group, so part of the 5.2 is still group mix.
Why it matters: the people closest to publishing are a better baseline, and the gap against them is a third smaller.
Arithmetic. Confidence: high.

**3. One in three new paying users never published.** 150 of the 447 new paying users a week did not publish.
Why it matters: by design, the case metric cannot explain a third of new revenue. Something else drives those payments.
Arithmetic. Confidence: high.

**4. Migrators are 15% of signups but bring 56% of new paying users.** That is 250 of 447 a week. Between 100 and 250 of the 297 paying publishers must be migrators. If it is 200, which is the model's estimate, then publishers in the other four groups pay at only about 8%, not 15.6%.
Why it matters: the headline 15.6% may be mostly a migrator number, but the case alone can't show it. At the low end of the range (100), publishers in the other groups would pay 16%. A new writer who publishes should not be expected to pay at that rate.
Arithmetic for the range, model for the 200. Confidence: high for the range, low for 200.

**5. The median migrator's first send goes to 4,800 subscribers. That is almost twice the Free plan's limit of 2,500.** So most migrators have to pay to keep sending once the trial ends.
Why it matters: part of the "publish, then pay" link for migrators is a plan limit, not a change in how the user feels about the product.
From the case, plus the Free plan limit from beehiiv's pricing page (other research). Confidence: medium. [Chart 5](../../case/data/charts/5-audience-vs-free-cap.png)

**6. One extra publisher from the no-experience group is worth about a third of what the 8.4 times suggests.** Under the model, one more no-experience publisher brings about 0.05 extra paying users, not the 0.14 that the headline gap implies. Raising no-experience publishing from 32% to 46% of people who start a post adds 319 publishers a week. At the headline gap that would be about 2,300 more paying users a year. Under the model it is about 800, which is about $0.5 million of new yearly revenue at their $49 average. That is about 1% of beehiiv's revenue of around $50 million.
Why it matters: a smaller lift among migrators (108 more publishers a week) is worth more revenue under the model, about $1.8 million a year. Counting publishers and counting revenue can rank the same ideas in opposite order.
Model. Confidence: low. [Chart 6](../../case/data/charts/6-sizing.png)

**7. People with no experience lose the most ground at the very last step.** Compared with experienced writers, they fall a little behind at every step, by 9% to 13%. They fall furthest behind between sending a test email and publishing for real, by 20%. On a log scale, that last step holds 39% of their whole gap with experienced writers, and 34% of their gap with migrators. Matching experienced writers at that one step would add 187 publishers a week, more than any other single step.
Why it matters: the weakest point for the biggest group is the moment the post goes to real readers, not the start of onboarding.
Arithmetic. Confidence: high for the rates. The last step is a ratio, because 250 publishers never sent a test. [Chart 2](../../case/data/charts/2-step-rates-by-intent.png)

**8. Each week 1,500 people send a test email and then never publish.** They did everything except press the final button. At least 712 of them have no experience. That is more people than publish in any single group, and almost as many as all 1,900 publishers. 87% of publishers sent a test first.
Why it matters: this is the largest group of people who were one click away.
Arithmetic. Confidence: high for 1,500 and 87%, medium for 712, which is a floor.

**9. Two of the case's "lifts" are smaller than what simply getting further already gives.** Someone who has started a post already publishes 2.2 times as often as the average signup (41.6% against 19%). Someone who finished onboarding publishes 1.6 times as often. Starting from a template (1.6 times) and using AI in a first draft (1.3 times) only happen to people who started a post. So if the case compares them with all signups, template and AI users actually publish less than other people who started a post. The MCP connection (using beehiiv through an AI assistant) goes with 3 times as much publishing "to help complete onboarding". Up to 1.6 times of that could come from simply finishing onboarding.
Why it matters: we cannot read any of these lifts until we know what group they are compared with.
Arithmetic for the baselines. The case does not give its comparison group. Confidence: high for the baselines.

**10. Only about 3% of people who have not published by day 14 ever do.** 85% of the 1,900 first posts happen by day 14, which is 1,615. The other 285 come from the 8,385 people still waiting at day 14. That is 3.4%, which fits the case's "below 5%".
Why it matters: the first two weeks are nearly the whole window. After that, almost nobody comes back to publish.
Arithmetic. Confidence: high.

**11. People seem to start paying a week or two after the free Pro trial ends, not when it ends.** The median first post comes on day 3 to 9, and paying comes a median of 19 days later. That points to roughly day 22 to 28. The Pro trial, which needs no card, ends on day 14. Medians do not add up exactly, so this is a direction, not a date.
Why it matters: the decision to pay may come when people lose Pro features or hit a limit after the trial, not at the trial's end.
From the case, plus the trial length from the help center (other research). Confidence: low.

**12. The overall rate can move with no change to the product.** If 5% of signups moved from the no-experience group to the just-exploring group, the overall rate would fall from 19.0% to 18.5%. If 5% moved from no-experience to migrating, it would rise to 20.6%. Without the just-exploring group, the rate is 21.3% today.
Why it matters: the job post for this role asks for exactly this skill: "tell the difference between a mix shift and a real product regression" ([role.md](../../case/role.md)).
Arithmetic. Confidence: high.

## Step by step, for each group

Each step as a share of the step before it ([calc_output.txt](../../case/data/calc_output.txt)):

| Group | Finish onboarding | Start a post (of those onboarded) | Send a test (of those who started) | Publish (for each test sender) * | Publish (of those who started) | Publish (of signups) | Pay (of signups) | Paying users for each publisher ** |
|---|---|---|---|---|---|---|---|---|
| No experience | 64% | 68% | 63% | 51% | 32% | 14.0% | 2.0% | 0.14 |
| Experienced | 70% | 77% | 72% | 64% | 46% | 25.0% | 5.5% | 0.22 |
| Migrating | 80% | 88% | 86% | 77% | 66% | 46.0% | 16.7% | 0.36 |
| Business | 60% | 67% | 70% | 50% | 35% | 14.0% | 1.6% | 0.11 |
| Just exploring or skipped | 40% | 50% | 42% | 45% | 19% | 3.8% | 0.5% | 0.12 |
| Newsletter | 66% | 76% | 71% | 62% | 44% | 21.8% | 4.9% | 0.22 |
| Podcast | 52% | 62% | 59% | 56% | 33% | 10.6% | 3.8% | 0.36 |
| Digital products | 58% | 50% | 61% | 46% | 28% | 8.1% | 2.5% | 0.31 |

\* This is a ratio, not a pure step, because 250 publishers never sent a test.
\*\* All paying users in the group divided by its publishers. It is not a conversion rate, because people who never publish pay too.

What stands out:
- **The biggest loss in raw numbers is at onboarding.** 3,620 people a week never finish it. Of those, 1,920 have no experience and 780 are just exploring. Arithmetic, confidence high. [Chart 1](../../case/data/charts/1-where-signups-end-up.png)
- **For the no-experience group, the biggest pool is after starting a post.** 1,562 a week start a post and never publish it. Arithmetic, confidence high.
- **Where each week's 10,000 end up.** 3,620 never finish onboarding. 1,810 finish but never start a post. 1,170 start a post but never send anything. 1,500 send only a test. 1,900 publish. This assumes each column is part of the one before it. It matches the case's 6,600 "never sent anything" exactly. Arithmetic with one assumption, confidence medium.
- **Podcast and digital-products users more often pay without publishing.** They have 0.31 to 0.36 paying users for each publisher, against 0.22 for newsletter users. They also pay the most on average ($112 and $125). For them, a "post" is an episode, or is not defined at all. They may be paying for something other than posting. Arithmetic for the ratios, confidence high. The reason is a guess, confidence low.
- **Businesses are the opposite of migrators.** They pay the most on average ($135), but only 1.6% pay, and they have the fewest paying users for each publisher (0.11). Publishing seems to matter least for them. Arithmetic, confidence high.
- **Experienced writers "starting from scratch" have a median of 250 subscribers at their first send.** People with no experience have 12. So the experienced group brings a list from somewhere. From the case, confidence high.

## What the data does not say

1. **Which comes first.** Some people may pay first, for example for a custom domain or to import a list over 2,500, and then publish. The case gives the median time from first post to paying (19 days), but not the share who paid before publishing.
2. **The gap inside each group.** Without the paid rate for publishers and non-publishers inside each group, we cannot separate what publishing does from who publishes. The 4.7 times is a model with one shared gap, not data.
3. **What the template, AI and MCP numbers are compared with.** Are template users (1.6 times) and AI users (1.3 times) compared with other people who started a post, or with all signups? How many people use each? For the MCP connection (3 times), how many users, and on which plan? On the Free plan, MCP can only read, and cannot write or send a post (other research, [product](../../knowledge/product/README.md)). The Claude and ChatGPT connector shipped on 2026-09-29 and the onboarding guide on 2026-10-19 (other research, [releases](../../knowledge/releases/README.md)). So the MCP number may rest on a few weeks of very self-selected users.
4. **Who switches device.** 57% sign up on a phone and 84% of first posts come from a computer. We do not know the publishing rate by signup device. If phone signups publish as often as computer signups, at least 779 people a week start on a phone and publish on a computer. If they publish at a quarter of the rate, it is at least 169. The mobile editor only shipped on 2026-10-19 (other research), so this depends on the dates of the data.
5. **How the exit survey was run.** 1,200 answers is 15% of one week's 8,100 non-publishers. We do not know when it is shown, or to whom. The five answers add up to exactly 100%, so it looks like one forced choice with no "other" option. That leaves no answer for a locked account, phone verification, price or plan limits, lack of time, or choosing another platform. Our other research found several of these gates (see [BRIEF.md](../../BRIEF.md), findings 3 and 11). Also, 19% answer "just exploring", but only 15.4% of non-publishers said so at signup. So either some people with a plan later drift, or explorers answer the survey more often.
6. **"Just exploring" and "skipped" are two different groups in one row.** People who say they are exploring are mixed with people who skipped the question. Skipping a question says little about what someone wants.
7. **What counts as "published".** Do imported web posts count? Web-only posts? Podcast episodes? Digital products? Migrators' imported posts are web-only (other research). An empty email list blocks a send, and a scheduled post can quietly go back to draft (other research). Each of these could hide a real attempt.
8. **Which plan first publishers are on.** If most publish during the 14-day Pro trial, the metric partly measures trial behaviour (other research).
9. **When the data is from.** The case says "a typical week", but not which period. Was it before or after the Visual Editor (2026-08-03), and the mobile editor and the move of the test-send button (2026-10-19)? Before 2026-10-19, beehiiv says people published real posts just to test them, which would inflate the metric (other research, [releases](../../knowledge/releases/README.md)).
10. **Cut-off at 90 days.** Paying is counted within 90 days of signup. Someone who publishes on day 60 has less time to pay, given the 19-day median. This slightly understates how often publishers pay.
11. **A size check that does not fit.** 447 new paying users a week is about 23,200 a year. Tyler says beehiiv has 15,000 to 20,000 paying customers in total (July 2026, other research, [metrics](../../knowledge/market/metrics.md)). Both can only be true if many paying users leave within a year, or if the case numbers are only illustrative (the case says "directionally representative, not exact"). On revenue the case fits better. 447 times $95 is about $26.5 million of new yearly revenue each year, before cancellations. Yearly revenue grew from $30 million in June to $35 million in October (other research). Confidence: medium.
12. **A small rounding difference.** The text says non-publishers pay at 1.85%, and the table rounds it to 1.9%. With 1.9%, the gap is 8.2 times, not 8.4.

## Questions for the data team

1. How often do publishers and non-publishers pay, inside each group?
2. What share of paying users paid before their first post, by group?
3. What is the publishing rate by signup device, and how many people switch device before publishing?
4. What are the template, AI and MCP numbers compared with, how many people use each, and which plan are they on?
5. For people who sent a test and never published, what did they do after the test?
6. When is the exit survey shown, to whom, with which answer options, and what are the results by group?
7. How many first sends hit the empty-list error, and how many scheduled posts went back to draft?
8. How many people publish a second post within 30 days, and does that predict paying better than the first post?
9. Which dates does the "typical week" cover?
10. Do people who drop out at phone verification count in the 10,000 signups, or are they lost before it?

## Sizing, per week and per year

There are three ways to value an extra publisher. The headline way gives every extra publisher the full gap of 13.8 points. The model way uses the gap inside each group, assuming publishing causes all of it. The cautious way takes half of the model. Revenue is the extra paying users times the group's average monthly revenue times 12. That is the yearly run rate once the year's users have arrived, not cash earned in the first year, which would be roughly half. Nobody is assumed to cancel. Scenario B moves test-only users, who already pay 3.0%, so its headline uses a gap of 12.6 points instead of 13.8. The full table is in [CALCULATIONS.md](../../case/data/CALCULATIONS.md#5-sizing).

| If... | Extra publishers | Overall rate | Extra paying users a year: headline, model, half | Revenue run rate after a year, model |
|---|---|---|---|---|
| A. No-experience publishing rises from 32% to 46% of those who start a post | 319 a week, 16,600 a year | 22.2% | 2,285, 807, 403 | $0.47 million |
| B. 20% of the 1,500 test-only users publish | 300 a week, 15,600 a year | 22.0% | 1,971, 1,230, 615 | $1.31 million |
| E. Migrator publishing rises from 66% to 76% of those who start a post | 108 a week, 5,600 a year | 20.1% | 774, 1,280, 640 | $1.81 million |
| C. No-experience onboarding rises from 64% to 70% | 72 a week, 3,800 a year | 19.7% | 518, 183, 91 | $0.11 million |
| D. One more point overall, spread like today's non-publishers | 100 a week, 5,200 a year | 20.0% | 717, 355, 177 | $0.35 million |

The exact numbers matter less than this: **the order flips**. Counted in publishers, A beats E three to one. Counted in paying users and revenue under the model, E beats A. The metric the case asks us to move and the revenue it stands for can disagree. Model, confidence low.

## Through each panel member's eyes

- **Tyler, the CEO:** most new revenue comes from migrators (56% of new paying users, $118 a month on average). A big win in the no-experience group (319 more publishers a week) is worth about $0.5 million a year under the model. That is about 1% of around $50 million. Tyler wants dollars ([founder](../../knowledge/founder/README.md)).
- **Darren, the CMO:** the overall rate depends on the mix of signups. 13% of signups are just exploring or skipped the question, and only 0.5% of them pay. Who you bring in moves the metric as much as onboarding does. Darren builds the funnel in his first week and defines "what activation means" ([cmo](../../knowledge/cmo/README.md)).
- **Jake and Shreya, product:** the widest gap is at the last step after a test send, and 1,500 people a week stop right there. The metric misses a third of paying users.
- **The data team:** the 8.4 times mixes up who signs up with what publishing does. We need the gap inside each group, and the comparison group for the template, AI and MCP numbers, before we can estimate any lift.
- **Engineering:** how events are defined decides the number. What counts as published? How are imports and web-only posts logged? Are the empty-list error and the quiet return to draft tracked?
- **Sisi, design:** 57% sign up on a phone and 84% publish from a computer. The median new writer sends to 12 people. The last step is where the most ground is lost.

## Five whys on the biggest pool: no-experience users who start a post but never publish (1,562 a week)

1. Why don't they publish? They fall furthest behind at the last step, after a test send. 51% of them go on, against 64% of experienced writers. (Arithmetic)
2. Why there? That is the moment the post goes to real people. The median new writer has 12 subscribers, and "too few subscribers to bother" is 24% of exit answers. (From the case)
3. Why so few subscribers? They start from nothing. Experienced writers who also start "from scratch" arrive with a median of 250. (From the case)
4. Why would that stop a send? Our other research found that an empty email list blocks the send with an error, and the default audience is email plus web ([BRIEF.md](../../BRIEF.md), finding 1). The case data cannot show how often this happens.
5. Why don't we know how often? No exit answer covers it, and the case shows no error counts. That is question 7 for the data team.

The same pool through who, what, when, where and why. Who: people with no experience, 56% of all non-publishers. What: a post they started but never sent to anyone. When: a median of 9 days to a first post, and 85% of all first posts happen by day 14. Where: most people sign up on a phone (57%) and publish from a computer (84%). Why: what to write (31%) and too few readers (24%), in their own words, plus gates the survey does not list.

## How this was checked, three times

1. **Every number against the PDF.** Every input was pulled again from the PDF text with `pdftotext` and matched. All columns in both funnel tables add up to their totals (10,000, 6,380, 4,570, 3,150, 1,900 and 447). The average revenue weighted by paying users is $94.76 by intent and $95.11 by product, which matches the stated $95. Table 3 adds up (1,900 + 1,500 + 6,600 = 10,000, and 297 + 45 + 105 = 447). The 1,650 publishers who sent a test and the 250 who did not match the 3,150 test senders and the 6,600 who never sent anything.
2. **Every assumption named.** These findings rest on an assumption. Each column is part of the one before it (finding 8 and "where each week's 10,000 end up"). One shared gap inside every group (findings 1, 4 and 6, and the sizing). Medians can be added (finding 11). Every signup gets the trial (finding 11). The survey has no "other" option (inferred from the answers adding up to 100%).
3. **A second read for anything missed.** The PDF was read again line by line. This added: "skipped" is merged with "just exploring", "post" is not defined for digital products, paying is only counted for 90 days, the 1.85% against 1.9% rounding, the size check against Tyler's count of paying customers, and the fact that the two tables do not map one to one (newsletter is 7,800 by product, while the three newsletter groups by intent add up to 8,200).

## Bottom line

The case numbers say less about publishing causing payment than the 8.4 times suggests. Group mix alone would give publishers 2.2 times the paid rate, and against people who sent a test, the gap is 5.2 times. One in three new paying users never published, and migrators bring 56% of new payers. So one extra publisher with no experience is worth about a third of what the headline implies.
