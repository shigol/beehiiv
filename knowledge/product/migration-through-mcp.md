# Can a writer do the whole move through beehiiv's MCP?

Checked on 2 December 2026. The MCP connection means using beehiiv through an AI assistant. We checked each of the 15 migrator steps ([migrator journey](../../case/migrator-journey.md)) against two sources. The first is the full tool list of the beehiiv MCP connected to this project on that day. The second is beehiiv's help article [What you can do with the beehiiv MCP](https://www.beehiiv.com/support/article/41262491804439-what-you-can-do-with-the-beehiiv-mcp) (updated 4 October 2026).

## Short answer

Rechecked the same evening against each tool's own description, not only its name. The MCP cannot move the three things that make up the business: readers, paying readers and the web address. There is no tool to import a reader list, copy paying readers or connect a domain, and none for signing up or paying. But an AI assistant can do more of the rest than the first pass said. It can copy the old look by hand, recreate old posts as drafts, and set up sponsor products and tracking. Confidence: medium. This is from the tool descriptions. We did not run any of them on a real account.

Why it matters: an "AI does your move" idea can already cover much of the set-up and the first send. The scary middle, readers, payers, podcast feed and domain, needs new tools first.

## Step by step

| Step | Through the MCP? | What exists |
|---|---|---|
| 0 Decide to leave | Not a beehiiv action | The MCP and beehiiv Agent can answer questions |
| 1 Sign up | No | Account creation is in the app |
| 2 Set up the look | Yes, by hand | No "copy my old site" tool, but an assistant can read the old site and set it: `save_publication_settings` takes a name and a logo from a public image URL, `save_site_theme` takes colors and fonts, `save_post_template` and `save_post_template_theme` build the email template |
| 3 Pay for a plan | No | No billing tool |
| 4 Set up paid tiers | Partly | `save_tier` sets name and description. Its own text says "Pricing is managed separately - use the beehiiv dashboard". No tool connects Stripe |
| 5 Rebuild sign-up forms | Mostly | Subscribe forms, signup flows, the welcome email and automations. Form display rules go live "when it is published from the website editor", and automations start as drafts: "going live, pausing, and publishing stay human actions". Tracking pixels (Meta, Google, TikTok) can be set with `save_site_settings` |
| 6 Send the last old issue | Not a beehiiv action | Happens on the old platform |
| 7 Bring old posts | Partly, by hand | No importer. `save_post` creates draft posts from HTML, so an assistant can recreate old posts one by one. "Promotion/publish remains a human action". Old comments and stats cannot be recreated |
| 8 Bring readers | No | Subscription tools read and tag readers. None adds or imports them |
| 9 Bring paying readers | No | No Stripe copy tool. Pausing old billing happens on the old platform |
| 10 Bring the podcast | Partly | Shows and episodes can be created, but "audio is uploaded through the dashboard". There is no feed import. The show's `redirect_uri` is for moving a show away from beehiiv |
| 11 Switch the web address | Partly | No domain tool. The Google Search Console code can be set with `save_site_settings`, and site redirects with `save_site_redirect`, but only within the publication's own domain |
| 12 Bring sponsors | Partly | `save_sponsorship_product` creates the ad formats sold to sponsors, and link tracking settings are in `save_publication_settings`. Sold slots can be placed into drafts. Sponsorship deals themselves are read-only, as the help article says |
| 13 Send the first post | Yes, on some plans | `schedule_post` books a send at least 10 minutes ahead, and test sends exist. The help article says Free is read-only, Lite drafts only, and Pro and Enterprise send. The trial includes it |
| 14 Close the old account | Not a beehiiv action | Happens on the old platform |

The help article lists one more limit: the MCP on the Free plan is read-only. The [trial article](https://www.beehiiv.com/support/article/22101553752471-whats-included-in-a-beehiiv-free-trial) lists "AI scheduling and sending (MCP)" as a trial feature that turns off after the trial unless the writer upgrades.

The first pass on 2 December said only 2 steps were supported and that nothing could copy the look. That was wrong: it judged tools by name, not by what they accept.

## Bottom line

Today's beehiiv MCP cannot move readers, paying readers or the web address, and cannot sign up or pay. Of the 15 migrator steps, it can do 3 (the look, forms, the first send) mostly or fully, and 5 partly (tiers, posts, podcast, domain extras, sponsors). Several of those still need a human press in the app: publishing a post, switching on an automation, publishing a form. The scary middle of the move, readers, payers and the domain, is entirely outside it.
