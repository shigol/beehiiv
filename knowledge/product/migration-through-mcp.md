# Can a writer do the whole move through beehiiv's MCP?

Checked on 2 December 2026. The MCP connection means using beehiiv through an AI assistant. We checked each of the 15 migrator steps ([migrator journey](../../case/migrator-journey.md)) against two sources. The first is the full tool list of the beehiiv MCP connected to this project on that day. The second is beehiiv's help article [What you can do with the beehiiv MCP](https://www.beehiiv.com/support/article/41262491804439-what-you-can-do-with-the-beehiiv-mcp) (updated 4 October 2026).

## Short answer

No. The MCP can help with the build-up and the first send. It has no tool for the move itself. There is no tool to import posts, free readers or paying readers, none for the custom domain, and none for signing up or paying for a plan. Confidence: high for what the tool list contains today. The list can grow, and the help article says new tools appear after a refresh.

Why it matters: an "AI does your move" idea cannot be built on today's MCP. The three imports would need new tools first.

## Step by step

| Step | Through the MCP? | What exists |
|---|---|---|
| 0 Decide to leave | Not a beehiiv action | The MCP and beehiiv Agent can answer questions |
| 1 Sign up | No | Account creation is in the app |
| 2 Set up the look | Partly | Site theme, site pages and site publishing tools exist. The brand tool reads the publication's own beehiiv theme, not the old site |
| 3 Pay for a plan | No | No billing tool |
| 4 Set up paid tiers | Partly | `save_tier` sets name and description. Its own text says "Pricing is managed separately - use the beehiiv dashboard". No tool connects Stripe |
| 5 Rebuild sign-up forms | Yes, mostly | Subscribe forms, signup flows, welcome email and automations. Automations "must be activated from the beehiiv app". Placing forms on other sites happens outside beehiiv |
| 6 Send the last old issue | Not a beehiiv action | Happens on the old platform |
| 7 Bring old posts | No | No content import tool |
| 8 Bring readers | No | Subscription tools read and tag readers. None imports a list |
| 9 Bring paying readers | No | No Stripe copy tool. Pausing old billing happens on the old platform |
| 10 Bring the podcast | No | Shows and episodes can be created one by one. There is no feed import. The show's `redirect_uri` is for moving a show away from beehiiv |
| 11 Switch the web address | No | No domain tool. Site redirects exist, but only within the publication's own domain |
| 12 Bring sponsors | No | The help article says direct sponsorship data is read-only through the MCP |
| 13 Send the first post | Yes, on paid plans | `schedule_post` (at least 10 minutes ahead) and test sends. Free is read-only, Lite drafts only, Pro and Enterprise send |
| 14 Close the old account | Not a beehiiv action | Happens on the old platform |

The help article lists one more limit: the MCP on the Free plan is read-only. The [trial article](https://www.beehiiv.com/support/article/22101553752471-whats-included-in-a-beehiiv-free-trial) lists "AI scheduling and sending (MCP)" as a trial feature that turns off after the trial unless the writer upgrades.

## Bottom line

Today's beehiiv MCP covers the set-up around a move but not the move. Of the 15 migrator steps, it fully helps with two (sign-up forms and the first send) and partly with two (the look and paid tiers). It has no tool for the three imports, the domain, sign-up or paying. The steps writers fear most, moving paying readers and switching the domain, are all outside it.
