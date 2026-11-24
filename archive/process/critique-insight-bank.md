# Critique round 1 of the insight bank

Written 2026-11-24 (Tbilisi) against [insights.md](../../case/insights.md) v2 and [funnel.md](../../case/funnel.md). One round, four hats, then 5 Whys on the weakest claims. No experiments are proposed here (Eugene: "do not lock on the answer yet"). Fixes already applied to insights.md are marked **Fixed**.

## The biggest gap found: the top exit reason had no cluster
The exit survey (n=1,200) ranks the reasons people didn't publish. Mapping them to the clusters shows the largest one was missing:

| Exit reason | Share | Cluster before | Status |
|---|---|---|---|
| Don't know what to write | 31% | none | **Fixed:** new cluster 11 |
| Too few subscribers to bother | 24% | 5 | covered |
| Just exploring | 19% | 4 (partly), 10 (Darren's "know what they're signing up for") | thin |
| Editor or design felt complex | 14% | 3 | covered, but the editor is the most praised step in reviews, so this needs care |
| Still setting up website or branding | 12% | 4 | covered |

Evidence that was in the repo but unused: templates give 1.6x publishing (case), quick-start templates open in one click (S1), Tyler's "never start from a blank page" and repeatable formats (S2), AI drafts from podcast transcripts and posts (S3).

## CEO hat (Tyler: moat, narrative, "the next hundred thousand people")
- **Strong:** clusters 1, 5 and 7 tie to things Tyler already owns (AI infrastructure, the Recommendation Network, the Oct test-send fix). He will hear them as "we already started this".
- **Weak:** the bank says little about *why first posts matter to the moat*. Every published post carries "Powered by beehiiv" and feeds the Recommendation Network, which needs a post in the last 60 days. That makes publishing an acquisition loop, not only a conversion step. Worth one line in cluster 10.
- **Risk:** cluster 1 (AI is paywalled) can read as "give away paid features". Tyler's stated constraint is no take rate, not free everything, and revenue is ~$50M with headcount frozen. Any argument here needs a dollar view (Tyler wants numbers in dollars).
- **Missing:** the competitive frame. Substack wins zero-to-one writers with its reader network, and beehiiv's own comparison page concedes it. The bank should say plainly whether the no-exp segment is a segment beehiiv wants to win, or one Substack will keep.

## PM hat (Jake, Shreya: is the evidence decision-grade?)
- **Every multiplier is a correlation** (8.4x, 1.6x, 1.3x, 3x). The bank marks cluster 1 "H" because the plan gating is a vendor fact, but the *link* to publishing is a self-selected correlation. Split the confidence: gating H, effect L.
- **No-exp is the volume lever**, and migrators are the value lever. The what-if math shows no-exp publish-given-create at 32% is where ~318 extra publishers a week sit. The bank lists segments per cluster but doesn't rank clusters by how many users they touch. A rough sizing column would help the panel.
- **Cluster 5's zero-subscriber block is the sharpest fact we have**, but we have not seen the screen. Until we see what a 0-subscriber user meets at Review, it is a documented rule, not an observed experience.
- **Failed attempts hide in the number.** The case counts web-only posts, so the definition is not in doubt. The open point is how many writers try to publish and fail: the empty-audience error on the default settings, or the silent revert to draft at send time. (Corrected after Eugene's pushback; the earlier "first question for the panel" framing was wrong.)
- **Data vintage.** The case doesn't date its data. Three releases (Visual Editor Aug 3, mobile editor and test-send move Oct 19) may already have shifted the baseline.

## Engineer hat (what is cheap, what is hard, what we might have wrong)
- **Plan-gating facts conflict across sources.** Releases say MCP became free for all in April and could write posts in June; the help center says Free is read-only and writing needs Lite or above; S3 notes paid-only write since 2026-06-16. Likely all true at different dates, but the bank should cite the current rule with its date. Check the pricing page.
- **The timezone conflict** (A13092095196567 vs A41483954973207) is small but it is the scheduled-post path, the default button on Review. A post scheduled for the wrong hour, or silently reverted to draft, looks like "I published and nothing happened".
- **Event data we'd need** for clusters 3, 4 and 6 is presumably already logged (tab reached, website builder touched, device at each step). The "MCP Created" badge proves beehiiv tags creation surface. Ask, don't assume.
- **Trust and safety (cluster 2) is owned by another team** with fraud incentives. Any idea that loosens phone verification or account locks fights a spam problem we can't see.

## Designer hat (Sisi: what does the first hour feel like?)
- **We haven't seen the product past signup.** The walkthrough stopped at SMS. Everything after is reconstructed from help screenshots of unknown date. This is the largest quality gap in the bank.
- **The onboarding home has no "write" row** (help screenshot). If the live app still looks like that, the first screen tells a writer to set up, not to write. It was reworked in Aug 2026, so it may not.
- **"Schedule" is the primary button, "Publish now" is secondary.** For a nervous first-timer, that adds one decision at the last step. Small, but it lines up with the test-post behaviour in cluster 7.
- **Mobile:** 57% sign up on a phone and land in a desktop-first product. We have no mobile screens at all.

## 5 Whys on the weakest claims
**A. "AI help causes publishing" (cluster 1, the 3x).**
1. Why do MCP users publish 3x more? They used an AI assistant during onboarding.
2. Why did they? They already use Claude or ChatGPT daily, so they are likely more technical and more motivated.
3. Why does that matter? Motivated users publish anyway, so 3x is partly who they are.
4. Why can't we separate it? The case gives no control group.
5. Root: **the 3x is unproven as a cause.** Treat it as a hypothesis worth a test, not a finding.

**B. "Too few subscribers" (cluster 5) is a mindset problem.**
1. Why do 24% say too few subscribers? Median no-exp audience at first send is 12.
2. Why does it stop them? Writing for 12 people feels pointless, and with 0 the product blocks the email send.
3. Why is the block there? Likely deliverability and spam safety, not UX.
4. Why don't they publish to the web instead? Unknown. Maybe they don't know they can, or web-only doesn't feel like "publishing".
5. Root: **part of this is a product rule, not a mindset.** It needs the live screen and the metric definition.

**C. "The 8.4x makes first post the right north star".**
1. Why do publishers pay 8.4x more? They got value and committed.
2. Why did they publish? Many arrived committed (migrators: 46% publish, 16.7% pay).
3. Why does that weaken the claim? Pushing uncommitted users to publish may not lift paid conversion as much.
4. Why might it still hold? Test-only users (3.0%) beat never-sent (1.6%), so even partial action correlates with paying.
5. Root: **the metric is a good leading indicator for committed users, unproven for nudged ones.** Darren's "second post" or cadence view may be a better target. This is a POV question for the deck.

## Changes made to insights.md from this round
- **Fixed:** added cluster 11, "Don't know what to write" (31%).
- **Fixed:** added the exit-survey map to the at-a-glance table.
- **Fixed:** cluster 1 confidence split (gating H, effect on publishing L).
- **Fixed:** cluster 10 gets the publishing-as-acquisition line.
- Open questions moved to [open-questions.md](../../case/open-questions.md).
