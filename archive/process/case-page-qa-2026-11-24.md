# QA of the case numbers page, 24 November 2026

Eugene asked for an accuracy check of https://claude.ai/artifact/CfBnmif1qxiPjYSf3pQosb.

## How it was checked

1. Every input table in the page (intent, product, paid by first-post status, other signals, exit survey) was compared line by line with the text of case/Growth_PM_Case_study.pdf. All match.
2. A headless browser opened the page and dumped every number it shows: 26 text fields, the labels of all 10 charts, the step table, the funnel explorer for all 6 groups, the 100-square chart, and every hover card (about 60). The script is bh/qa.js in the session scratchpad, its logic is described here.
3. Each number was recomputed in Python straight from the PDF figures, without reusing the page's code, and compared with calc.py.

## What was wrong, and the fix

- Revenue for scenarios B and D did not match between the page and calc.py. The page gave each scenario's headline revenue the ARPU of the model's extra paying users. calc.py gave the model's revenue the ARPU of the extra publishers. Both were half wrong. Now the headline uses ARPU weighted by extra publishers, and the model uses ARPU weighted by the extra paying users in each group. B is $1.82M headline and $1.42M model (was $2.28M and $1.13M in one place or the other). D is $0.55M and $0.35M. A, C and E were already right.
- "Every group loses the most ground at the last step" was not true for people just exploring, whose lowest step is onboarding (40%). The page now says every group except them.
- "Finishing onboarding goes with 1.6 times, more than the template lift (1.6)" was wrong. It equals it. The page now says starting a post beats both lifts and finishing onboarding matches the template lift.

## Rounding to know about

- The 100-square chart rounds to the nearest 100 people: 1,170 shows as 12 squares and 1,810 as 18.
- The yellow dots show 3 for 297 paying publishers.
- "+319 publishers a week" times 52 shows as 16,584 a year, because the unrounded weekly figure is 318.9.

## Second pass (Eugene: "Do again")

This pass read every claim, label and color for meaning, not only the arithmetic. Ten fixes:

1. Blue meant two things. It was the color for "no experience" and also for "case data" on five charts. Case data now has its own dark color, light lavender in dark mode.
2. The headline ring on the sizing chart was migrator orange. It is now neutral grey.
3. The audience chart drew bars on a log scale from an arbitrary start of 5, so bar length meant nothing. It is now a dot chart.
4. Hero colors now match the 100-square chart. The 5.2 is pink (publishers) and the 1,500 is lavender (test only). The 3.4% is white instead of yellow, which means paying.
5. "E wins" in sizing was wrong for paying users, where B (1,335) beats E (1,280). It now says "E beats A".
6. "That is the largest single pool" (1,562) was ambiguous, because 1,920 no-experience people never finish onboarding. It now says no other group has as many people stuck after starting a post.
7. "People sign up on a phone but publish from a computer" claimed a link the case doesn't give. It now reads "Most signups happen on a phone, most first posts on a computer."
8. "1,200 people gave one answer each" stated a guess as fact. It now says each person seems to have picked one reason.
9. "Just exploring said so at signup": that group also includes people who skipped the question. The wording is fixed.
10. The funnel's loss at the publish step is net, because 250 publishers skipped the test. It is now labelled "net". The 100-square chart now flags that its lower stages assume nested columns, which the case says are not strict.

## Third pass: an independent reviewer (Eugene: "keep going until there are no errors")

A separate reviewer saw only the case PDF and the rendered page. It recomputed every figure and found no arithmetic errors, but 2 wrong statements, 10 misleading ones and 6 minor issues. All are fixed:

- "Giving every new publisher 8.4 times overstates revenue" was false for migrators, where the headline understates it.
- The step chart's screen-reader label still said every group drops most at the last step.
- The hero's "36% of the gap" was a log share that was never explained, and it clashed with the 4.7. The hero now states the 2.2 directly. The method note explains why 2.2 and 4.7 don't multiply to 8.4.
- "The 15.6% is mostly a migrator number" was a model result. It now gives the range without a model (34% to 84%).
- Revenue is a run rate at year end, not first-year cash, which is roughly half. Relabelled.
- Scenario B's headline now uses the test-only paid rate (3.0%) as its baseline: 1,971 paying users and $1.67M, not 2,150 and $1.82M.
- "Fairest comparison" is now "closest comparison". Test-only users lean towards no-experience, so part of the 5.2 is still group mix.
- The lifts claim no longer assumes what the case compares against. The lifts chart now starts at 1 (no lift), and the baselines are no longer in the "model" color.
- One color, one meaning: model output in sizing is model-colored, the device chart uses neutral shades, and the hero stages no longer reuse group colors.
- The 3.4% is marked as our own count (the case says under 5%).
- The non-sequential columns are flagged on every chart that assumes nesting. The 6,600 "check" was an identity and is now described as one.
- Smaller fixes: "published first" became "published", phone and computer became mobile and desktop, outside facts are named, legends are in words, and ties in the step table are all marked.
- Found while fixing: the bar helper drew bars from a non-zero baseline too long (start plus value). That affected the old audience chart on its log scale, before it became a dot chart.

## Fourth pass: the independent reviewer checks the fixes

Of the 18 findings, 13 were fixed. Three were fixed only in part. The color fix was done badly: model output and case-derived numbers ended up in the same lavender grey. The reviewer also found 2 new misleading points and 5 new minor ones, but nothing numerically wrong. All are now fixed:

- Colors: solid dark is case data, a dark outline is our own arithmetic on case data, and pale is model output. The same rule holds on every chart.
- The bias in scenario B's model is now sized at about 20%. With test-only users paying 1.62 times their group's average, B is about 1,110 paying users and $1.18M. (The claim that it stays first on paying users was wrong. See the fifth pass.)
- Device chart: the case gives only the mobile share of signups and the desktop share of first posts. The other part of each bar is now labelled "everything else".
- The gap hover card no longer says the 2.2 is "this part of the 8.4".
- The sizing legend notes that B uses the gap against test-only users.
- The funnel note was rewritten as one consistent statement: all shares are ratios and all drops are net.
- Paying users are counted per weekly cohort over 90 days, so some of them pay after the year ends. The page now says so.
- The hero hover card and the "starting from scratch" label were fixed. The case's "starting from scratch" is read as the no-experience group, and the page says so.

## Fifth pass: the reviewer checks version 5

Every number still recomputes against the PDF. Three problems were left, and all are fixed:

- Wrong: the note said scenario B stays first on paying users after its correction. It does not. Corrected, B is about 1,110 paying users, behind migrators (1,280) and ahead of no-experience publishing (807).
- Misleading: the sizing chart still plotted B's uncorrected model, 1,335 paying users, which put B above migrators. The page, calc.py, CALCULATIONS.md, the area README and the static sizing chart now all use the corrected model: 1,110 fully caused, 555 half caused, $1.18M and $0.59M.
- Minor: one hover card still said test-only users "got within one click of publishing". It now matches the hero card: "They sent a test but did not publish."

## Sixth pass: the reviewer confirms version 6

All three round-3 fixes held, and nothing else depended on B's old numbers. One minor problem was left. The correction compared test-only users with all non-publishers (k = 1.62). But test-only users include more migrators (17% against 10%), so their group mix alone predicts 2.32%, and they pay 1.29 times that. With k = 1.29, B is about 1,230 paying users and $1.31M fully caused, and 615 and $0.65M half caused. That puts B level with E (1,280) within the model's error, so the page no longer says B is behind E. Page, calc.py, CALCULATIONS.md, README and the sizing chart are updated.
