# The critic's file: the strongest case against each likely idea

Written 2026-11-25 so that Claude can argue against Eugene with evidence. This is not a list of answers, and it does not choose experiments. For each likely idea it gives the best arguments against it, the evidence behind each one, and the fact that would settle the argument. Sources link to the deep files.

## 1. AI that drafts the first post

**Against it:**
- **The CEO said in public that he does not want this.** Tyler, August 2026: "I don't think AI writing is good at all, and I don't think that many people enjoy reading it." Darren said successful publishers "are not usually producing complete newsletter content with LLMs". Confidence: high. Source: [founder](../knowledge/founder/README.md).
- **The lift in the case is small and may be survivorship.** AI in the first draft goes with 1.3 times as much publishing. Just starting a post goes with 2.2 times. So people who use AI are already further along, and the 1.3 times may be less than nothing once that is removed. Confidence: high for the baselines. Source: [case/data](data/README.md).
- **Readers like AI writing until they know it is AI.** In a Bynder survey of 2,000 people in the UK and US, 56% of those with a preference picked the unlabelled AI article as more engaging. When told it was AI, 52% said they felt less engaged. Validity's survey of 1,000 US consumers found 40% would trust marketing emails less if they knew AI wrote them. Confidence: medium, these are surveys, not behaviour. Source: [MarTech, 2026](https://martech.org/consumers-like-ai-content-until-they-know-its-ai/) ([raw](../archive/raw/methods/martech-ai-content-known.md)).
- **AI posts count as "published" even when no real newsletter starts.** Several new publications in our sample put up many web posts on day one and stopped within weeks. Confidence: medium. Source: [first-posts](../knowledge/market/sentiment/first-posts.md).
- **Free users cannot use the AI that writes.** On Free, the Agent and the MCP connection can only read. The Lite plan can draft. So an AI drafting test on Free users means changing the plan, which is a pricing decision, not a product test. Confidence: high. Source: [BRIEF](../BRIEF.md) finding 8.
- **AI brings curious visitors, not writers.** James Pastan, formerly head of growth at Framer, calls this "AI voyeurism": "That aha is on the model, not the product." Confidence: high that he said it. Source: [methods](../knowledge/methods/README.md).

**What would settle it:** whether the 1.3 times holds when AI users are compared with other people who started a post. And whether AI-drafted first posts get a second post within 30 days as often as hand-written ones.

## 2. Templates or a ready-made format for the first post

**Against it:**
- **The 1.6 times lift is also below the 2.2 times survivorship baseline.** People who pick a template have already started a post. Confidence: high. Source: [case/data](data/README.md).
- **Templates already exist and open in one click.** "Template post" sits next to "Blank draft post" in the New menu, and quick-start templates exist. So the question is why 31% still say they don't know what to write. A template gives a layout, not a topic. Confidence: high. Source: [help article, updated 2026-10-28](../knowledge/product/articles/26311866535575-how-to-create-and-publish-a-post.md).
- **The top survey reason may not show up where people talk.** Only 2 of 32 Reddit threads mention not knowing what to write. Confidence: low, people without a topic don't post. Source: [sentiment](../knowledge/market/sentiment/README.md).

**What supports a narrower version:** the new newsletters that kept going all used a named weekly format, such as ILM Live's "The Weekend Roll-Up". So the useful unit may be a repeating format, not a one-off template. Confidence: low. Source: [first-posts](../knowledge/market/sentiment/first-posts.md).

**What would settle it:** the template lift among people who started a post, and whether template users post a second time more often.

## 3. Changing the Free plan (a higher limit, or more features)

**Against it:**
- **The limit does not bind for the biggest group.** The median first send for people with no experience goes to 12 subscribers. The Free limit is 2,500. So raising it changes nothing for them. Confidence: high. Source: [case funnel](funnel.md).
- **The company just moved the other way.** Users say HTML snippets were removed from Free around early October 2026, without notice. Another user wrote of "the recent plan changes". Confidence: low to medium, we found no beehiiv announcement. Source: [first-posts](../knowledge/market/sentiment/first-posts.md).
- **Migrators already hit the limit, and that is part of why they pay.** Their median first send goes to 4,800 subscribers, almost twice the limit. A higher limit could remove a reason to pay for the group that brings 56% of new paying users. Confidence: medium. Source: [case/data](data/README.md).
- **Kit already gives 10,000 free subscribers and paid newsletters on Free.** beehiiv chose not to match it. Tyler mocked Kit in April 2026: "the only thing Kit has shipped in the past 2 years is a pricing change". So the founder sees pricing moves as weaker than shipping product. Confidence: medium. Sources: [market](../knowledge/market/README.md), [Tyler's X posts](../knowledge/founder/x/TOP-POSTS.md).

**What would settle it:** how many first-post attempts are blocked by a plan limit, and which plan first publishers are on (trial or Free). Both are open questions in [open-questions.md](open-questions.md).

## 4. Focusing on migrators

**Against it:**
- **They already publish at 46%.** The room left is smaller than for any other group. Confidence: high. Source: [case funnel](funnel.md).
- **They are only 1,500 signups a week, so tests take longer when judged against all signups.** A 10% lift among migrators is only a 3.6% lift overall and needs about 10 weeks to see that way. Confidence: high. Source: [methods](../knowledge/methods/README.md).
- **Rushing a first send to an imported list risks a block.** High bounces and spam complaints put a workspace under review. Large imports extend Smart Warming, which takes 6 to 8 weeks on a new domain. Confidence: high for the rules. Sources: [account reviews](../knowledge/product/articles/43764493955991-understanding-account-reviews-and-blocks.md), [Smart Warming](../knowledge/product/articles/14976017431319-smart-warming-and-how-it-applies-to-you.md).
- **It may not count as raising the publish rate.** Most migrators would have published anyway, a bit later. The 8.4 times gap is partly because migrators both publish and pay. Confidence: medium. Source: [case/data](data/README.md).

**For it, to be fair:** a smaller lift among migrators (108 more a week) brings more revenue, about $1.8 million a year, than a bigger lift among people with no experience. Confidence: low, it is a model. Source: [case/data](data/README.md).

## 5. Removing friction at signup (the phone code, identity checks, onboarding steps)

**Against it:**
- **The checks protect deliverability, which Tyler sees as a defence.** beehiiv delivers 99.1% of about 6 billion emails a month. In its early days, Tyler approved every signup by hand because "we'd be overrun with spam". Confidence: high. Source: [My First Million, 2026-01-29](../archive/raw/founder-talks/mfm-2026-01-29.md).
- **A real test shows that a shorter onboarding can raise completion and not money.** Everlove cut onboarding from 28 to 19 steps for 24,000 users. Completion rose 8.6 points. Trial starts among people who saw the paywall fell 18%. Net conversion was flat. Confidence: high. Source: [methods](../knowledge/methods/README.md).
- **The case shows onboarding is not where the most is lost.** Raising onboarding completion for no-experience users from 64% to 70% adds only about 69 publishers a week. Getting more of their started posts published adds about 318. Confidence: high. Source: [case funnel](funnel.md).

**What would settle it:** how many signups drop at the phone code, and whether they are inside the 64% who "finished onboarding".

## 6. Making web-only publishing the easy default for writers with no subscribers

**Against it:**
- **It moves the metric without creating value.** A web post nobody reads counts as published. Framer's former head of growth put it this way: "Publish, never come back, nobody visits the site… did we actually activate you?" Confidence: high that he said it. Source: [methods](../knowledge/methods/README.md).
- **The panel will ask about money, and a web post to no one does not lead to payment in any data we have.** Confidence: medium.

**What would settle it:** paid conversion for people whose first post was web only, compared with those whose first post was emailed.

## 7. Mobile writing and the phone-to-computer handoff

**Against it:**
- **The mobile editor is only 5 weeks old.** It shipped on 2026-10-19. The case data may come from before it. Confidence: high. Source: [releases](../knowledge/releases/README.md).
- **84% of first posts come from a computer, and that may be how people like to write long text.** A phone signup may just be the moment of interest, not the place to write. Confidence: low, this is a guess.
- **No Reddit thread is about writing on a phone.** Confidence: low, people who give up on a phone don't post. Source: [sentiment](../knowledge/market/sentiment/README.md).

**For it, to be fair:** the job post names "the mobile-first experience and mobile-to-desktop handoff" as a problem. Source: [role](role.md).

## 8. Any idea at all: "how do you know publishing makes people pay?"

**The hard version of this question:** even a real 10% lift in publishing adds only about 26 paying users a week if the full 8.4 times gap is causal. Seeing that in a test takes about 20 weeks of all signups plus 13 weeks of waiting. If the true effect is a third of that, it takes years. So no single test can answer it. Confidence: high for the math. Source: [methods](../knowledge/methods/SIZING.md).

**What would settle it:** a long-running holdout across all first-post changes, read after a quarter or two.

## Bottom line

Every likely idea has a strong case against it. The template lift (1.6 times) and the AI lift (1.3 times) both sit below the 2.2 times that just starting a post already brings, so they may be survivorship. AI drafting also clashes with Tyler's public words and needs a plan change on Free. Behind every idea is the hardest question: a 10% lift in publishing adds only about 26 paying users a week, which no single test can detect.
