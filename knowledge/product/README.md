# Product: what the help center says about the path to a first post

We read all 400 beehiiv help-center articles through the Zendesk API on 2026-11-24. For the 119 articles about publishing a first post, we also read the screenshots (938 images). Links below go to the articles. An article ID such as A31813557023255 means `https://beehiivhelp.zendesk.com/hc/en-us/articles/31813557023255`.

Confidence is high when a beehiiv doc says it or we measured it. It is medium when it rests on several docs or a screenshot. It is low when it rests on one indirect source.

## Findings that are not obvious

1. **With the default settings, a writer with no subscribers gets an error at the end of their first post.** The Audience tab starts on "Email and web", sent to all free subscribers. If that email audience has no active subscribers, beehiiv "blocks the post from publishing or scheduling and shows an error". The help doc says to untick every email audience and publish to the web only ([A31813557023255](https://beehiivhelp.zendesk.com/hc/en-us/articles/31813557023255)). This matters because the median writer starting from scratch has 12 subscribers at the first send, and many have none. We have not seen the error text ourselves. _Confidence: high for the rule._

2. **A scheduled email-only post can quietly go back to draft.** The audience can empty out between scheduling and sending. That happens if someone unsubscribes, a segment is recalculated, or a double opt-in is still pending. The post then goes back to draft "without notification". If email and web were both picked, it publishes to the web only ([A41483954973207](https://beehiivhelp.zendesk.com/hc/en-us/articles/41483954973207)). The writer thinks they published, but the metric counts them as a non-publisher. We do not know how often this happens. _Confidence: high for the rule._

3. **The onboarding home has no "write your first post" step.** It shows four equal rows: Finish your settings, Import content and list, Build your website, and Design your newsletter. There is also a "Skip onboarding" link ([A14492963813143](https://beehiivhelp.zendesk.com/hc/en-us/articles/14492963813143), screenshot). Creating a publication drops you into the General Info settings page, not the editor ([A14492955390871](https://beehiivhelp.zendesk.com/hc/en-us/articles/14492955390871)). So nothing on the first screens points a new user to writing. We do not know the date of the screenshot, and onboarding was reworked in Aug 2026. _Confidence: medium._

4. **The main button on the last tab says "Schedule", not "Publish".** "Publish now" is the second choice inside the dialog ([A26311866535575](https://beehiivhelp.zendesk.com/hc/en-us/articles/26311866535575), [A32747448031255](https://beehiivhelp.zendesk.com/hc/en-us/articles/32747448031255)). A first-time writer who wants to publish has to look for it. _Confidence: medium._

5. **A post goes through five tabs before it is sent.** They are Compose, Audience, Email, Web and Review. The Web tab alone has about 10 optional groups of settings. The subject, preview text, web address and page title fill in from the post title ([A14493017506583](https://beehiivhelp.zendesk.com/hc/en-us/articles/14493017506583)). By comparison, Substack does it on one page and Ghost in 4 steps. _Confidence: high._

6. **On the Free plan, AI can only read.** The beehiiv Agent and the MCP connection (using beehiiv from an AI assistant such as Claude) can only read on Free. On Lite they can draft. Only Pro and Enterprise can schedule or send ([A42007566162455](https://beehiivhelp.zendesk.com/hc/en-us/articles/42007566162455), [A41262491804439](https://beehiivhelp.zendesk.com/hc/en-us/articles/41262491804439)). Free users outside the trial cannot open a support ticket, so the Agent is their only live help ([A27066731010711](https://beehiivhelp.zendesk.com/hc/en-us/articles/27066731010711)). This matters because using MCP during onboarding goes with 3x more publishing in the case data. _Confidence: high._

7. **The free 14-day Pro trial runs during the same 14 days when first posts happen.** No card is needed. The case says 85% of first posts happen in days 1 to 14. So most first posts are probably made on the trial, not on Free. The trial allows one post a day, test emails only to yourself, and one seat ([A22101553752471](https://beehiivhelp.zendesk.com/hc/en-us/articles/22101553752471)). On Free you get 4 test emails. _Confidence: high._

8. **"Publish" means three different things.** It can mean publishing a post. It can mean publishing the website, which has its own Publish button ([A33509520853399](https://beehiivhelp.zendesk.com/hc/en-us/articles/33509520853399)). It can also mean imported posts, which go to the web only and are never emailed ([A14966988360215](https://beehiivhelp.zendesk.com/hc/en-us/articles/14966988360215)). So a user who migrates still has a first email send ahead of them. _Confidence: high._

9. **Nothing rewarding happens until after the first post.** A publication only shows up in the recommendation network if it posted in the last 60 days ([A14194737991319](https://beehiivhelp.zendesk.com/hc/en-us/articles/14194737991319)). The website says "No posts synced" until then ([A29730433807767](https://beehiivhelp.zendesk.com/hc/en-us/articles/29730433807767)). The dashboard stays empty until email posts go out, and "Last post performance" needs 3 posts ([A18794008882839](https://beehiivhelp.zendesk.com/hc/en-us/articles/18794008882839)). _Confidence: high._

10. **Two editors and two website builders exist side by side.** New workspaces open in the Visual Editor since 2026-08-03. Only an admin can switch editors, and the switch applies to the whole workspace ([A42007648642711](https://beehiivhelp.zendesk.com/hc/en-us/articles/42007648642711)). Publications created before 2025-07-15 keep the old website builder ([A13054823434647](https://beehiivhelp.zendesk.com/hc/en-us/articles/13054823434647)). Many help screenshots still show the old editor, so a new user's screen may not match the help. _Confidence: high._

11. **Optional steps look like required setup.** A custom domain needs DNS changes that take up to 72 hours, then 4 to 8 weeks of gradual warm-up for sending. There is also a welcome email (off by default), a website template and a footer address. None of these is needed for a first send on the free beehiiv address ([A13650078276375](https://beehiivhelp.zendesk.com/hc/en-us/articles/13650078276375), [A12293012097175](https://beehiivhelp.zendesk.com/hc/en-us/articles/12293012097175)). A new writer can easily think they must finish them first. _Confidence: high._

12. **Migration is a product of its own.** Moving paid subscribers from Substack takes about 30 steps across beehiiv, Substack and Stripe. Klaviyo, HubSpot, ActiveCampaign and Campaign Monitor have no content import at all ([A22432257759255](https://beehiivhelp.zendesk.com/hc/en-us/articles/22432257759255)). _Confidence: high._

13. **Signup requires a text-message code to a phone, with no way to skip it.** Our own walkthrough on 2026-11-24 stopped at screen 4 because of it ([onboarding/desktop-walkthrough.md](onboarding/desktop-walkthrough.md)). _Confidence: high, measured by us._

14. **Smaller facts.** Until 2026-08-06, posts created through the API were published right away by default. Now they are saved as drafts ([A36759164012439](https://beehiivhelp.zendesk.com/hc/en-us/articles/36759164012439)). Contributors cannot publish. Subscribe flows cannot be built on a phone, and no help doc covers writing a post on a phone ([A43660927400343](https://beehiivhelp.zendesk.com/hc/en-us/articles/43660927400343)).

## Contradictions and unknowns

- Two docs disagree on which timezone a scheduled post uses. One says the publication's default ([A13092095196567](https://beehiivhelp.zendesk.com/hc/en-us/articles/13092095196567)). The other says the browser's timezone ([A41483954973207](https://beehiivhelp.zendesk.com/hc/en-us/articles/41483954973207)). Only the live app can settle it.
- We have not seen the empty-audience error text. We do not know whether the owner counts as a subscriber. We have not seen the onboarding home since the Aug 2026 rework, or writing on a phone. All of these need a live walkthrough past the phone code.
- We did not watch the embedded videos, such as "Create Your First Post in Just 5 Minutes".

## Deep files

- [article-notes.md](article-notes.md) has one row for each of the 400 articles, with links to the article and our note.
- [articles/](articles/) has one note per article. [sections/](sections/) has one note per help section.
- [onboarding/](onboarding/) has our live signup walkthrough and screenshots.
- The raw API dumps and article text with images are in [archive/raw/product/](../../archive/raw/product/).
