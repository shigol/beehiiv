# Can an AI agent do the whole move for a migrator?

Written 2 December 2026 after Eugene asked: "Assuming the creator gives you access to the accounts, can 'AI moves you over' be done, technically?" This is our analysis of feasibility, not a tested build. Step numbers follow [the migrator journey](migrator-journey.md).

## Short answer

Yes, technically, for every step but one. Nothing in it needs new technology. The creator is still needed for a few minutes of approvals, and one group, readers who pay through the iPhone app, cannot be moved by anyone but the reader. Confidence: medium. The pieces exist, but we have not run a browser agent on a live Substack or Stripe account.

## How each part would run

| Part | How an agent could do it | What exists today |
|---|---|---|
| Posts, readers, paying readers, podcast feed into beehiiv (steps 7 to 10) | Call beehiiv's own importers | The importers exist in the app ([Substack guide](https://www.beehiiv.com/support/article/14966988360215-how-to-migrate-from-substack-to-beehiiv)). They are not in the MCP: our [live test](../knowledge/product/migration-through-mcp.md) found no tool for readers, payers or a feed import |
| Substack side: export, pause billing, podcast redirect, disable the domain, ask support to stop the 10% (steps 6 to 11, 14) | A browser agent logged in as the creator | Substack has no public API for these that we found. Browser agents can operate logged-in web dashboards today |
| Stripe customer copy and restricted key (step 9) | A browser agent in both Stripe accounts, or a one-click Stripe sign-in built by beehiiv to replace the key | Today the guide has the creator click "Copy all customers", accept in the receiving account and create a restricted key with a verification step |
| Domain (step 11) | Automatic DNS through the registrar sign-in | beehiiv already uses Entri for this |
| Checks between steps | The agent verifies counts, episodes and billing state before the next step | New. This is what turns the blind waits into confirmations |
| Sponsors (step 12) | Draft emails to sponsors, place sold slots, make tracking links | Drafts and link tracking settings exist in the MCP. Sponsor products need Pro |

## What still needs the creator

1. Logins and security codes. Substack, Stripe and registrars ask for two-factor or email codes, and Stripe's restricted key needs a verification step.
2. Money. Approving the plan payment, and the identity check for ad payouts.
3. The one-way buttons, by choice: the first send (step 13) and closing the old account (step 14).

## The one hard wall

Readers who pay through Substack's iPhone app are billed by Apple. beehiiv's guide says these subscriptions "can't be cancelled on the admin side in Substack", so only the reader can cancel. An agent can only email them, with the discount link the guide suggests.

## What does not get faster

The waits stay: up to 72 hours for the domain, up to 3 days for the Stripe copy (most finish in 5 to 15 minutes, per the guide), and a few days for podcast apps. Calendar time stays at days. The creator's active time drops from hours of work to minutes of approvals.

## What beehiiv would need to build

- Its own importers exposed to its agent.
- A browser-capable agent for the other platforms.
- A checking layer that confirms each step before the next.

## Risks

- Substack's terms on automated access to accounts. Not checked.
- An agent mistake on a one-way step, multiplied across many creators. The agent should prepare and check, and leave the last press to the creator.
- Evidence that a guided move lands: Kit and Ghost move creators free with a person, and every good migration story we found had a person helping (see [migrator journey](migrator-journey.md)).

## Bottom line

An agent with the creator's account access could do every step of the move except cancelling iPhone-app subscriptions, which only the reader can do. The creator would still give a few minutes of approvals: security codes, the plan payment, and the first send. The waits of up to 72 hours for the domain and up to 3 days for the Stripe copy would not shrink, but the creator's own work would drop from hours to minutes. beehiiv already owns the importers. What is missing is exposing them to its agent, browser control of the other platforms, and checks between steps.
