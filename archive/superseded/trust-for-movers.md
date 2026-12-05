# Trust instead of trial limits, for migrators

> **Status, 5 December 2026: superseded, moved to the archive.** The main premise is wrong. The 2,500 reader cap is beehiiv's price meter, not a spam rule: the Free plan has the same cap forever with unlimited sends, and paying releases a held import with no check of the list. So proving trust is not the lever for the cap. Experiment 2 is now a full reverse trial on Pro ([experiments page](../../case/experiments/opportunity-2-experiments.html)). The trust signals below may still matter for other walls, such as custom domains.

Written 3 December 2026, from a discussion with Eugene. Our reading, not beehiiv's stated policy.

This is Eugene's medium experiment and opportunity 2 on the board (hypothesis 2: asked to pay before they see the move work, migrators stop). Sized on the board: if 10% of the 360 migrators a week who start a post and never publish are stopped by the trial walls (Eugene's assumption), opening them gives about 36 more publishers, about $970 a month from each week's signups and 2.4 points of migrator publishing. Confidence: low to medium ([core hypothesis](../../case/core-hypothesis.md)).

## Why the trial has limits

The trial needs no credit card ([trial article](https://beehiivhelp.zendesk.com/hc/en-us/articles/22101553752471), [our note](../../knowledge/product/articles/22101553752471-what-s-included-in-a-beehiiv-free-trial.md)). It unlocks what stays inside the writer's own account (automations, segments, custom pages, Send API, webhooks, sending through the MCP connection). It blocks what reaches other people or outlives the trial: sending above 2,500 readers, test sends to others, paid subscriptions, custom domain and redirects. Our inference: these limits protect shared sending reputation and money from anonymous accounts. Confidence: medium.

## Who the limits actually hit

Beginners' median first send goes to 12 people, so the limits rarely bite them. Migrators' median list is 4,800, almost twice the cap, and a move needs payments, a domain and redirects ([funnel](../../case/funnel.md), [migrator journey](../../case/migrator-journey.md)). Migrators are 15% of signups and 70% of new revenue. They are also the easiest to trust, because they arrive with a sending history. The case adds a caution: at least 95 migrators a week sent above 2,500 without paying, so the cap may be looser in practice.

## Trust signals a migrator already gives during the move

| Signal | Strength | Could unlock |
|---|---|---|
| Old newsletter's public address and archive | Weak, anyone can paste a link | Nothing on its own |
| Proof of ownership: a code on the old About page, or a DNS record (needed later anyway) | Medium | Full import, test sends to a few people |
| Existing Stripe account, already identity-checked by Stripe, with payout history | Strong | Paid subscriptions on the trial |
| Card on file | Medium, makes abuse expensive | Domain and redirects, charged at trial end |
| A clean first send to the most engaged readers (low bounces and spam reports) | Strong, earned | The rest of the list, automatically |

Guardrails to check it is safe: spam reports, bounces and paused accounts for verified movers against today's trial ([metric](../../case/metric.md)).

It is also the first thing the big swing needs: an agent cannot finish a move the trial blocks ([AI moves you over](../../case/ai-moves-you-over.md)).

## Bottom line

The trial's limits likely exist because it needs no card, so they block what reaches other people's inboxes or money. They rarely touch beginners, whose median first send is 12 people, but block migrators at every step, whose median list is 4,800. Most steps of a move are already trust checks: ownership through DNS, identity through Stripe, and a clean first send. Unlocking by trust rather than by trial status removes friction for the 15% of signups who bring 70% of new revenue. As opportunity 2 it is sized at about $970 a month and 2.4 points, on Eugene's assumption that 10% of the 360 stalled migrators are stopped by the walls.
