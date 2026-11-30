# Cross-company patterns

> Audit note, 2026-11-30: this synthesis contains historical observations and hypotheses. See the [evidence audit](../audit/market-methods-audit.md) before treating inferred causes, denominators, current competitor capabilities or Five Whys chains as established facts.
Written 2026-11-24 (CP1, synthesis agent) from the 55 rows in [ideas/POOL.md](ideas/POOL.md). Each pattern is phrased "X works when ...; fails when ...", with the cards that support it and the cards that cut against it. Grades are after the CP1 audit ([critique.md](critique.md) §e). Most support is grade B or C: these are conditions people report, not tested laws. Knowledge phase only: no pattern here is a recommendation for beehiiv.

## 1. A generous free tier
**Works when** free users bring other users (shared outputs with a badge, invitees, word of mouth, a network) and each free user costs little to serve. **Fails when** free use carries real compute cost or can be farmed with many accounts, or when free already covers the whole job so no one needs paid.
- Supporting: A11 (Canva, B), P04 (Verna, Lee-Kumar-Gupta model, B), C03 (Duolingo, Calendly, Linktree, C), A01 (Lovable, C), A07 (Gamma badge, D), M07 (Figma, Calendly, D), P16 (iOS games, A).
- Counter: A17 (Midjourney closed trials, C), A18 (Cursor), P18 (AI cost per free user, C), P06 (hard paywall 5x, B), P21 (Equals: free spike then revenue fell, C), P04 counter (Headspace locked more and gained).

## 2. Where to draw the free line
**Works when** the gate sits on something the user needs *after* the aha and as their job grows (more setups, automations, collaboration, a pacing limit, a "superpower"). **Fails when** the gate blocks the aha itself, or bites at the moment of success in the middle of a job (usage caps that hit the invitee too).
- Supporting: C05 and C09 (Kit, Calendly, B and C), P05 and P14 (a16z, Airtable, C), C25 and P19 (Duolingo hearts, Tinder swipes, C), C04 (Duolingo moved AI down once the core tier needed it, B).
- Counter: A13 (Notion gated AI up a tier and grew ARPU, C), P04 counter (Headspace), C25 counter (Duolingo now avoids new friction), P05 counter (Slack, Asana, Airtable, Mailchimp all re-cut their line).

## 3. Trials (forward, reverse, re-offered)
**Works when** the trial window is at least as long as the time to value and the paid features are actually used inside it; reverse trials work when users will "desperately miss" what they lose. **Fails when** the trial ends before the aha, premium features go untouched, or a longer trial only delays the payment decision.
- Supporting: P09 (17+ day trials 42.5% vs 25.5%, B, observational), P01 and P20 (reverse trial, C), C01 and P12 (trials inside freemium, re-offered, C), P07 (most trial decisions on day 0, B).
- Counter: C01 (Duolingo lengthened trials, paid growth still slowed), P20 counter (the same hybrid cut one app's conversion by over 50%), P07 counter (freemium has a 6-week tail), P01 counter (only 7% of 200 products use reverse trials, little public data).

## 4. Commitment filters at the start (card up front, paid trial, friction, hard paywall)
**Works when** intent is already high (paid search, a serious problem, a known brand) and the business needs cash or wants buyers over users. **Fails when** the top of the funnel is exploratory or the value comes slowly, because most people leave at the filter.
- Supporting: P02 (card trials ~30% vs ~5x lower without, B), P10 (paid or discounted trial, C), P06 (hard paywall, B), P21 (Equals, C).
- Counter: P02 counter (up to 80% drop at the card screen; gap "wiped out" per signup), P22 (ungated products start up to 3x more visitors, B), M02 (Kit shows "no credit card required", D).

## 5. AI that produces the first result
**Works when** the AI output *is* the deliverable and its quality is obvious in seconds (a deck, an app, an edit), so the user skips learning the tool and shares what they made. **Fails when** the value also needs something AI cannot supply (an audience, the writer's own voice, a cadence), when output quality varies or looks same-y, or when the AI sits behind a paid gate before the aha.
- Supporting: A05 (Gamma: rising post-launch signups after rebuild plus viral distribution, B, not an isolated activation or paid effect), A15 (Descript agent as activation, C), P22 (instant aha lets products ungate, B), C04 (AI moved to the plan people actually buy, B).
- Counter: A05 counter (Descript: users "can't get over the hump" from a draft alone), C12 (readers pay for a voice, C), A13 copy trap (gating AI before an aha), `case/insights.md` cluster 1 (Darren: good publishers mostly don't write with LLMs; 1.3x correlation only).

## 6. Paying for output (credits, meters, top-ups)
**Works when** the unit is easy to understand, visible while working (meters, "what you have left", the next tier named) and tracks the company's real cost. **Fails when** consumption is opaque, the meter is far from any limit so it is noise, or the unit changes without notice.
- Supporting: A03 and A16 (Lovable, Gamma, Descript, Notion credits, C), M04, M05, M11 (meters and allowances on screen, D), M06 and A06 and M10 (free allowance shapes, D), A04 (top-ups, C), A20 (Lovable's frequent changes, C).
- Counter: A18 (Cursor's switch to a usage pool: confusion, apology, refunds, B), A16 counter (Descript legacy plan backlash), A06 (no result disclosed for any free-credit shape).

## 7. When the upgrade ask appears
**Works when** the ask comes at a natural pause or right after the user's own success moment, is seen by most users at least once, and is personalised or backs off after being ignored. **Fails when** it arrives before the user has seen value, repeats until it is noise, or discounts everyone so users learn to wait.
- Supporting: P08 (most apps show the paywall to under 80% of installs; moving it earlier lifted revenue, B), P19 (Tinder after the match, C), C23 (Duolingo model-picked house ads, C), C14 (Substack trial link in the welcome email, C), A10 (Notion two paths by adoption state, C), M11 (limit-hit banner names the next tier, D).
- Counter: P08 copy trap (early paywall before the aha converts cold users and raises refunds), P19 counter (early revenue can hide weak retention), C14 counter (blanket discounts train waiting).

## 8. Distribution as the reason to pay (network, fees, creator income)
**Works when** the network really delivers readers or money and the creator already earns or is about to. **Fails when** the network is small, network sign-ups are low-intent, or the creator earns too little for a lower fee or payout to matter.
- Supporting: C19 (Kit network priority, C), C16 (Patreon free members, B), C20 (Kit pays creators, C), C21 and M08 (fee cuts as the upgrade, B and D), C13 (Substack network ~25% of paid conversions, Sacra estimate, C).
- Counter: C13 counter (network readers convert lower and pull the average down), C20 counter (Medium: "we're not paying enough"), C08 (a newsletter reader never sees the tool, so the footer loop is weaker than an invitee loop, C), M08 copy trap (a fee cut means nothing to non-sellers).

## 9. Removing risk at the payment and cancel moments
**Works when** users fear being charged by surprise or losing what they built: show $0 due today, the billing date, a reminder, and on cancel offer a free or cheaper place to land with the exact delta. **Fails when** the reminder is not actually sent, the delta is overstated (reads as manipulation), or a cancel discount is offered to everyone.
- Supporting: P11 (Blinkist honest paywall +23% conversion, -55% complaints, B via a secondary blog), M01 (Canva timeline, D), C02 (Duolingo "$0.00", C), C17 (Kit, Patreon: 80% of cancellers stay free, B), M12 and M13 (Base44, Buffer, D).
- Counter: P11 counter (refunds still 3-4% median), M12 copy trap, M13 copy trap. Few outcome numbers: most support is screens.

## Not a pattern (one company, or only screens)
Human help routed by intent (C11, P23) and signup surveys (C07) each rest on one or two companies; they are in the pool but not generalised here. The goal-gradient effect (P25) has no subscription evidence.

## Bottom line

The 9 patterns share one condition. A generous free plan, a trial or a free line works when it lets users reach the moment of value first and charges for what they need afterwards, as their work grows. It fails when the gate blocks that first moment, or when free use costs real money to serve. Most support is company claims, not tests, so these are conditions people report, not proven rules.
