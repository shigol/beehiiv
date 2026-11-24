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
