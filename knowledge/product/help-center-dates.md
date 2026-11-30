# What the help center's dates show (checked 2026-11-27)

The beehiiv help center records when each of its 400 articles was created and last edited. We pulled the full list again on 2026-11-27 and compared it with our copies from 2026-11-24 and 2026-11-25. The raw list is in [articles-2026-11-27.json](../../archive/raw/product/zendesk-api/articles-2026-11-27.json).

## 1. The archived text matched the checked help-center versions

No article was added or removed since 2026-11-24. Six articles were edited since then, and none of the edits touch a first post. Two of them added real text: a way to pause new people entering an automation, and a note that the hiiv Slack community is moving to beehiiv's own Community feature. The other four edits changed no text we can see.

The 11 articles behind our sharpest product findings were last edited between 2026-10-01 and 2026-10-28. That is the empty-list error, the scheduled post that goes back to draft, the AI limits on Free, and the trial. The November 27 check supports text consistency with that help-center snapshot. An article update date does not establish when every statement or screenshot changed, or prove current authenticated UI behavior.

Why it matters: these are frequently cited sources. Confidence is high for the recorded document comparison, not for the age of each screenshot or a causal UX conclusion. See the November 30 product audit for corrections to the interpretations.

## 2. beehiiv wrote two new help articles about posts that fail to go out, in June and August 2026

[Troubleshooting post publishing, scheduling, and delivery issues](https://beehiivhelp.zendesk.com/hc/en-us/articles/41483954973207) was created on 2026-06-25. [Troubleshooting post scheduling and audience selection issues](https://beehiivhelp.zendesk.com/hc/en-us/articles/42697106347927) was created on 2026-08-13. These are the two articles that describe the empty-list error and the scheduled post that quietly goes back to draft.

Why it matters: support teams usually write a troubleshooting article after the same ticket keeps coming in. This hints that failed first sends were common enough in summer 2026 to need their own help pages. It is a weak hypothesis, not proof: we cannot see ticket counts, severity, affected cohorts or why documentation was commissioned. Confidence: low for what it implies. High for the dates.

## 3. The simpler Website Builder has help articles dating from 2026-09-21

There are now two current website builders, plus the old one for publications created before 2025-07-15. The new one is simply called "Website Builder". Its 11 articles were created between 2026-09-21 and 2026-11-12. The older drag-and-drop one is now called "Advanced Website Builder". beehiiv describes the new one as a way to "get a polished site live quickly from a theme and template". Its setup is a short wizard: pick a template, then colors (with "Generate with AI"), then fonts, then publish your "first page" ([getting started](https://beehiivhelp.zendesk.com/hc/en-us/articles/43660494817431), [choosing between them](https://beehiivhelp.zendesk.com/hc/en-us/articles/34513430065431)). No release post in our set announced its launch. It first appears in the [Tip Jar post of 2026-11-19](../releases/notes/2026-11-19_introducing-tip-jar.md), already as an existing builder getting updates. The article creation date is not a verified product launch date.

Why it matters: website-editor complexity and newsletter-editor complexity must be distinguished. The survey wording does not identify which editor respondents meant. Verify rollout dates, exposure and the case data window before attributing a change to this builder. Confidence: high for article dates; rollout and survey interpretation are unknown.

## 4. Only 7 of the 132 articles created in the last 6 months are about writing or publishing a post

Between 2026-05-27 and 2026-11-27, beehiiv created 132 help articles. 29 are about Community, 25 about podcasts and 19 about the website. Only 7 are about writing and publishing posts, and 3 about AI (the Agent and the MCP connection, meaning using beehiiv through an AI assistant). The 7 post articles are the two troubleshooting articles above, the Visual Editor (2026-07-16), the legacy editor (2026-08-03), sending to a random part of your audience (2026-08-04), structured data for posts (2026-08-20) and newsletter visibility settings (2026-08-31).

Why it matters: this describes documentation output by our classification. It does not measure engineering effort, prioritization or new-user impact; documentation and release posts are also not independent samples of shipped work. Confidence: high for the recorded count, low for organizational inferences.

## 5. A help article on account reviews and blocks appeared on 2026-09-25

[Understanding account reviews and blocks](https://beehiivhelp.zendesk.com/hc/en-us/articles/43764493955991) was created on 2026-09-25, in the Privacy and Policies section. Our note on it is [here](articles/43764493955991-understanding-account-reviews-and-blocks.md).

Why it matters: the document confirms that account reviews are an acknowledged product state. Publication timing and selected negative reviews do not establish an increase in incidence or the reason the article was written. Confidence: high for the article date, low for prevalence inferences.

## How we counted

We sorted each article created since 2026-05-27 by its help-center section and title. Community covers the Community sections and any title with "community". Podcast covers podcast sections and titles. Website covers both website builders. Posts covers the Writing and Publishing, Design and Formatting, and Adding Content to Posts sections. Everything else, such as integrations, recommendations and payments, is "other" (49 articles).

## Bottom line

Document timestamps help locate and compare source versions. They do not date every screenshot, prove a feature launch, or measure the frequency of a support problem. Keep the recorded article counts, but verify live behavior and rollout exposure separately before using them to explain case outcomes.
