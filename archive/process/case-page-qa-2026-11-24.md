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
