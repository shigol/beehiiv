# Can an AI agent do the whole move for a migrator?

> **Status, 5 December 2026:** this is the feasibility background for experiment 3, "beehiiv moves you", the big swing for hypothesis 1 ([experiment 3](experiments/experiment-3-beehiiv-moves-you.html), [decisions](decisions.md)). Experiment 3 is now a proof of concept with no sizing. Its v1 is two podcast steps: the agent sets the redirect on the old host, then copies the ad breaks. That v1 is the same feature as experiment 1's post-MVP "Do it for me". The whole-move analysis below is the long-term vision, not v1.

Written 2 December 2026 after Eugene asked: "Assuming the creator gives you access to the accounts, can 'AI moves you over' be done, technically?" This is our analysis of feasibility, not a tested build. Step numbers follow [the migrator journey](migrator-journey.md).

## Short answer

Yes, technically, for every step but one. Nothing in it needs new technology. The creator is still needed for a few minutes of approvals, and one group, readers who pay through the iPhone app, cannot be moved by anyone but the reader. Confidence: medium. The pieces exist, but we have not run a browser agent on a live Substack or Stripe account.

## How each part would run

| Part | How an agent could do it | What exists today |
|---|---|---|
| Posts, readers, paying readers, podcast feed into beehiiv (steps 5 to 8) | Call beehiiv's own importers | The importers exist in the app ([Substack guide](https://www.beehiiv.com/support/article/14966988360215-how-to-migrate-from-substack-to-beehiiv)). They are not in the MCP: our [live test](../knowledge/product/migration-through-mcp.md) found no tool for readers, payers or a feed import |
| Substack side: export, pause billing, podcast redirect, disable the domain, ask support to stop the 10% (steps 5 to 9, 11) | A browser agent logged in as the creator | Substack has no public API for these that we found. Browser agents can operate logged-in web dashboards today |
| Stripe customer copy and restricted key (step 7) | A browser agent in both Stripe accounts, or a one-click Stripe sign-in built by beehiiv to replace the key | Today the guide has the creator click "Copy all customers", accept in the receiving account and create a restricted key with a verification step |
| Domain (step 9) | Automatic DNS through the registrar sign-in | beehiiv already uses Entri for this |
| Checks between steps | The agent verifies counts, episodes and billing state before the next step | New. This is what turns the blind waits into confirmations |
| Sponsors (part of writing posts) | Draft emails to sponsors, place sold slots, make tracking links | Drafts and link tracking settings exist in the MCP. Sponsor products need Pro |

## What still needs the creator

1. Logins and security codes. Substack, Stripe and registrars ask for two-factor or email codes, and Stripe's restricted key needs a verification step.
2. Money. Approving the plan payment, and the identity check for ad payouts.
3. The one-way buttons, by choice: the first send (step 10) and closing the old account (step 11).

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
- Evidence that a guided move lands: Kit and Ghost move creators free with a person, and the three smooth beehiiv moves we found (Fingers, Stark Raving Dad, Niche Ranger) each had a beehiiv person helping. That is a selected sample, not a rate (see [migrator journey](migrator-journey.md)).

## Checked 2 December 2026: Substack's terms and rival AI migration

**Substack's terms limit who may act in the account, not clicking itself.** Its [Terms of Use](https://substack.com/tos) (last updated 6 October 2026) bar "any processes that run or are activated while you are not logged into Substack" and anything that "crawls, scrapes, or spiders any page, data, or portion of Substack (through use of manual or automated means)". Neither clearly covers an agent clicking Export, Pause billing or Redirect feed inside the creator's logged-in session: it is logged in, and the export is Substack's own feature. The clause that matters is account security: the terms forbid "allowing someone else to log into Substack as you, or sharing your account or password with someone", and say the account is "for your own personal or organizational use, and not on behalf of or for the benefit of any third party". So beehiiv's own agent holding a creator's Substack login on beehiiv's servers looks like account sharing and is against the terms. An agent running in the creator's own browser and session, such as an AI browser extension, is closer to the creator using a tool: a grey zone, not a clear ban, and Substack could still block it. Its [Developer API](https://substack.com/api-tos) (8 January 2026) returns only public profile data and forbids using it "to replicate, substitute for, or materially compete with core features of the Substack platform". Raw copies: [terms](../archive/raw/substack/terms-of-use-2026-10-06.txt), [API terms](../archive/raw/substack/developer-api-terms-2026-01-08.txt). Confidence: high for the wording, low for how Substack would enforce it. This is not legal advice. A first reading on 2 December overstated the scraping clause. Eugene's question corrected it.

Why it matters: the Substack part should run inside the creator's own browser, never with beehiiv holding the Substack password, while beehiiv runs and checks everything on its own side. Full autonomy is safer to pitch for Stripe, the domain and beehiiv itself.

**No platform sells an AI migration that we found.** One sign that the idea is in the air: a community-made [Claude skill for migrating to Ghost](https://skills.lc/thinkmorestupidless/claude-marketplace/thinkmorestupidless-claude-marketplace-plugins-ghost-skills-ghost-migrate-skill-md) from Substack and others. It is a third-party instruction set, not a Ghost product, and it still points large publications to Ghost's human concierge. Confidence: medium. One extended web search, not an exhaustive review.

## Checked 2 December 2026: does "paste your old address, get your site" exist?

> **Status, 5 December 2026:** Eugene dropped this medium bet on 3 December. The medium bet is now experiment 2, a full reverse trial on Pro ([experiment 2](experiments/opportunity-2-experiments.html)). The findings below are kept as facts.

Eugene's medium bet of 2 December: the creator gives a URL, and beehiiv analyses it and builds a site that looks the same.

- **beehiiv: no.** Its [AI website builder](https://www.beehiiv.com/features/ai-website) works from "simple text prompts". It can take "Image References" ("Upload images to inform layouts, components, and copy that matches your brand"), and its design system pulls "design context from your website", meaning the beehiiv site. There is no URL input. The help center's "Generate with AI" palette also works from the builder, not from an outside site. The latest website update in beehiiv's feed is the 20 November roundup (two builders, AI website publishing), with no URL import. The MCP's `derive_brand_spec` reads only the publication's own beehiiv theme. Confidence: high.
- **Mailchimp: partly.** Its [Brand Kit](https://mailchimp.com/help/use-brand-kit-creative-assistant/) "will automatically add fonts from your website or landing pages" and "automatically add colors from your website". That is brand tokens for emails, not a rebuilt website. Confidence: high for the wording.
- **Outside newsletters:** general website builders already advertise generating a site from a URL ([Hostinger guide](https://www.hostinger.com/ph/tutorials/how-to-generate-website-from-url)). So the technology is ordinary. Among newsletter platforms we found nobody who rebuilds the old site. One extended search, not exhaustive.

Why it matters: the idea is new for newsletter platforms but not new technology. It also fixes a trap in the journey: imported posts take the default template, and styling can only be fixed post by post after import, so a look copied before the import saves every old post.

## Bottom line

An agent with the creator's account access could do every step of the move except cancelling iPhone-app subscriptions, which only the reader can do. The creator would still give a few minutes of approvals: security codes, the plan payment, and the first send. The waits of up to 72 hours for the domain and up to 3 days for the Stripe copy would not shrink, but the creator's own work would drop from hours to minutes. beehiiv already owns the importers. What is missing is exposing them to its agent, browser control of the other platforms, and checks between steps. Substack's terms (6 October 2026) forbid letting someone else log in as the creator, so the Substack side is the weak point: the agent there should run in the creator's own browser, and beehiiv should never hold the Substack password. This page is background for experiment 3, whose v1 covers only two podcast steps: the redirect and the ad breaks.
