# beehiiv price ladder by subscriber count (live, 2026-11-27)

Extracted from the JavaScript bundle behind https://www.beehiiv.com/pricing (file 3mwxkqjzdjgf6.js, fetched 2026-11-27). Raw line:

```
let t=[1e3,2500,5e3,1e4,25e3,5e4,75e3,1e5,15e4,2e5,25e4],
r={free:[0,0,null,...],lite:[49,69,95,119,169,249,329,399,null,null,null],pro:[95,129,169,199,299,399,499,599,689,779,869]},   // r = annual billing, $ a month
i={free:[0,0,null,...],lite:[59,79,109,139,199,299,389,469,null,null,null],pro:[109,149,199,239,349,469,589,699,799,899,999]}, // i = monthly billing
n=[null,39,78,128,180,255,355,400,600,620,2300]   // n = "Ad monetization, Avg. $/mo" shown on the plan cards
```

| Subscribers | Lite yearly | Lite monthly | Pro yearly | Pro monthly | "Avg. ad monetization" shown |
|---|---|---|---|---|---|
| 1,000 | $49 | $59 | $95 | $109 | (none shown in data; card text says $39) |
| 2,500 | $69 | $79 | $129 | $149 | $39 |
| 5,000 | $95 | $109 | $169 | $199 | $78 |
| 10,000 | $119 | $139 | $199 | $239 | $128 |
| 25,000 | $169 | $199 | $299 | $349 | $180 |
| 50,000 | $249 | $299 | $399 | $469 | $255 |
| 75,000 | $329 | $389 | $499 | $589 | $355 |
| 100,000 | $399 | $469 | $599 | $699 | $400 |
| 150,000 | not offered | | $689 | $799 | $600 |
| 200,000 | not offered | | $779 | $899 | $620 |
| 250,000 | not offered | | $869 | $999 | $2,300 |

Note on the last column: the array has a null in first position, and the static page shows "Avg. $39/mo" at the default 1,000-subscriber setting. So the exact index mapping is ambiguous by one step. Read it as "beehiiv shows an average ad income that rises from about $39 to $2,300 a month with list size".

The demo form in the same bundle routes leads by list size: under 10,000 subscribers go to self-serve signup, 10,000 to 99,999 get "Book a newsletter strategy session", 100,000+ go to "enterprise" (file 0yccer0h4y5l3.js).
