# The State of AI in Content Report (beehiiv report)

beehiiv published this report on 2026-11-10 ([report](https://www.beehiiv.com/blog/the-state-of-ai-in-content-report)). It was written by Taylor Cromwell and Kanishka Kumawat, with Tyler Denk on the byline. It covers two things: how AI bots read and send traffic to newsletters hosted on beehiiv, and what writers ask AI to do inside beehiiv. AI means three things here: the built-in AI features (writing help, the AI website builder, images), the beehiiv Agent (the chat assistant inside beehiiv) and the MCP connection (using beehiiv through an outside AI assistant such as Claude).

Raw text: [jina.md](../../archive/raw/reports/ai-in-content-2026/jina.md). Every chart's numbers: [chart-data.md](../../archive/raw/reports/ai-in-content-2026/chart-data.md). Read on 2026-11-27.

## Method and sample

- **Whose data.** beehiiv's own platform data on "38,416 organizations", plus interviews and case studies ([Sources and Methodology](https://www.beehiiv.com/blog/the-state-of-ai-in-content-report)). It is not a survey. The report itself says it "is not a representative survey" and shows "associations", not causes.
- **An organization is not a user.** One organization can run several publications and use several AI tools. The report says its counts "should not be added together".
- **Three different time windows.**
  - The general usage figures are for "Sep 26-Oct 25" (the year is not written, but it is 2026).
  - Bot requests and AI referrals are for 2026-07-07 to 2026-08-06.
  - MCP call counts run month by month from April to October 2026.
  The body text calls the bot figures "the measured 30-day period" without saying which one. Why it matters: the bot numbers are from summer, before the Claude and ChatGPT connector launched on 2026-09-29 ([BRIEF](../../BRIEF.md)).
- **Results are self-reported.** Time saved ("cut the time ... in half", "about two hours a week") is what writers said. The report says these "should not be interpreted as typical".

Confidence in the usage counts as beehiiv's own numbers: high. Confidence that they describe new users: low. Every example is an established writer or a media company.

## Key numbers

| What | Number | Source |
|---|---|---|
| Organizations in the data | 38,416 | [report](https://www.beehiiv.com/blog/the-state-of-ai-in-content-report) |
| Organizations active on each AI surface (overlapping) | built-in AI features 23,208, Agent 14,740, MCP 24,233 | [chart data](../../archive/raw/reports/ai-in-content-2026/chart-data.md#table-in-the-text-active-organizations-by-ai-surface) |
| MCP calls, April to October 2026 | more than 10 million | [chart data](../../archive/raw/reports/ai-in-content-2026/chart-data.md#image-30-mcp-calls-by-feature-april-to-october-2026-total-10m) |
| MCP calls a month | 135,111 in April, 1,086,745 in July, 2,507,868 in September, 3.7 million in October | [chart data](../../archive/raw/reports/ai-in-content-2026/chart-data.md#image-5-monthly-mcp-calls-in-2026) |
| Biggest MCP call types | post settings (more than 3 times subscriber management), subscribers 1.24M, automations 0.365M, segments 0.201M, documentation 0.173M, polls 0.144M | same |
| Top AI apps using the MCP, October | Claude far ahead, then Cursor, Codex and ChatGPT (no numbers on the chart) | [chart data](../../archive/raw/reports/ai-in-content-2026/chart-data.md#image-28-top-ai-apps-connected-to-the-mcp-july-to-october-2026) |
| AI bot requests to beehiiv-hosted content, 30 days in summer 2026 | about 448 million, up from 418 million earlier in the year, more than twice the traditional search bots | [chart data](../../archive/raw/reports/ai-in-content-2026/chart-data.md#image-13-and-17-bots-and-referrals) |
| What the bots fetched | HTML pages 55.6%, images 26.9%, JSON 11.3% | [chart data](../../archive/raw/reports/ai-in-content-2026/chart-data.md#image-14-what-ai-bot-requests-fetched-crawler-window-2026-07-07-to-2026-08-06) |
| Visits sent by AI answer tools in the same 30 days | about 58,000, about 0.2% of all referrals | [chart data](../../archive/raw/reports/ai-in-content-2026/chart-data.md#image-13-and-17-bots-and-referrals) |

## Findings that matter for the case

### 1. beehiiv's own report says writing is the small part of AI use, but gives no number for writing

The report's headline is "the highest-leverage AI work isn't writing", and it calls "help me write this" "only one (small) part" of AI use ([report](https://www.beehiiv.com/blog/the-state-of-ai-in-content-report)). It never shows how many people use the AI writing assistant. It only says website building and post editing were "among the largest categories" of built-in AI use. In the MCP chart, the biggest type, "post settings", is not broken down, so drafting a post could sit inside it ([chart data](../../archive/raw/reports/ai-in-content-2026/chart-data.md#image-30-mcp-calls-by-feature-april-to-october-2026-total-10m)).

Why it matters: the case says using AI in the first draft goes with 1.3 times as much publishing ([BRIEF](../../BRIEF.md)). beehiiv's public story plays this down, in line with Tyler's "I don't think AI writing is good at all" (August 2026, [founder](../founder/README.md)). The report supports the story with words, not with data on writing. Confidence: high that the number is missing, medium on what "post settings" contains.

### 2. More organizations use the MCP than beehiiv has paying customers

24,233 organizations used the MCP ([report](https://www.beehiiv.com/blog/the-state-of-ai-in-content-report)). Tyler says beehiiv has 15,000 to 20,000 paying customers, and that 26% of them used the Agent or the MCP in August 2026 ([FACTS](../founder/FACTS.md)). That is about 4,000 to 5,000 paying customers. So by our arithmetic, most MCP organizations, roughly four in five, are on Free or on the trial. On Free, the MCP can only read ([BRIEF](../../BRIEF.md)).

Why it matters: the MCP reaches far more free and trial users than paying ones. The case says people who connect it during onboarding publish 3 times as often. This makes the MCP a channel that already touches new users at scale, even though they cannot write or send through it. Confidence: medium. "Organization" and "customer" are counted differently, and the 26% is from August while the 24,233 is from later.

### 3. MCP use took off after the Claude and ChatGPT connector

Monthly MCP calls rose from 135,111 in April to 2.5 million in September and 3.7 million in October ([chart data](../../archive/raw/reports/ai-in-content-2026/chart-data.md#image-5-monthly-mcp-calls-in-2026)). On the apps chart, Claude roughly doubles from September to October ([chart data](../../archive/raw/reports/ai-in-content-2026/chart-data.md#image-28-top-ai-apps-connected-to-the-mcp-july-to-october-2026)). The one-click Claude and ChatGPT connector arrived on 2026-09-29 ([BRIEF](../../BRIEF.md)). Cursor and Codex, both coding tools, are the second and third apps.

Why it matters: the coding tools in the top four suggest that much MCP traffic comes from technical users, not from the case's no-experience writers. Confidence: medium, because the apps chart has no scale.

### 4. What writers ask AI to do is mostly setup, checks and subscriber work

The most-used MCP types are post settings, subscriber management, automations and segments. The Agent is most often asked about branding, pages and signup forms, and about adding tags and buttons or making an email-only post visible on the web ([report](https://www.beehiiv.com/blog/the-state-of-ai-in-content-report)). Positano Media, a team of four with 22 publications, has a staff member with "no design background" rebuild a brand's site in one day with the AI website builder.

Why it matters: these are the setup steps that come before a first post, such as the website, the signup form and the welcome email. Several of them are paid on Free ([BRIEF](../../BRIEF.md)). The report shows AI is already used for this work, but only by established writers. Confidence: high for the categories, low for how much of it happens in a user's first 14 days, which the report does not show.

### 5. Every number is about established writers, and nothing is about first posts

The report has no figure on new users, first posts, onboarding or the Free plan. Its examples run 14 newsletters (EssentiallySports), 22 publications (Positano) or 300,000 readers (AI Central). The closest it comes is the advice to start drafts from "your reporting, notes, and angle".

Why it matters: it cannot be used as evidence that AI helps beginners publish. It can only show what experienced writers do once they are set up. Confidence: high.

### 6. A new name for the panel: Jake MccGwire, Head of Product

The report quotes "Jake MccGwire, Head of Product at beehiiv". He says the opportunity "most people are missing is using data to inform their content strategy and account setup", for example tags that get higher open and click rates ([quote card](../../archive/raw/reports/ai-in-content-2026/images/img22.png)). Our [panel file](../panel/jake.md) guessed the panel's "Jake" was the cofounder Jake Hurd. The case puts Jake in Product, so a Head of Product named Jake is a strong second candidate.

Why it matters: if the panel's Jake is MccGwire, his public view links AI to data and account setup, not to writing. Confidence: high that he is Head of Product, medium that he is the panel's Jake.

### 7. Tyler and Darren point AI at getting readers, not at writing

Tyler: "I know publishers who have created acquisition agents that are piping content and building funnels on Meta and other channels to acquire new readers" ([quote card](../../archive/raw/reports/ai-in-content-2026/images/img32.png)). Darren: "It used to be a pageview. Now it's about the permission to come back" ([quote card](../../archive/raw/reports/ai-in-content-2026/images/img09.png)). Darren also says "the click is now much rarer".

Why it matters: 24% of people who leave in the case's exit survey say they have too few subscribers ([BRIEF](../../BRIEF.md)). The leaders' framing of AI fits that problem better than the 31% "don't know what to write" problem. Confidence: high for the quotes.

### 8. AI search sends almost no readers

AI bots made about 448 million requests in 30 days, and AI answer tools sent about 58,000 visits, about 0.2% of referrals ([report](https://www.beehiiv.com/blog/the-state-of-ai-in-content-report)). The report warns these measure different things and are not a conversion rate. By our arithmetic the referral data held about 29 million visits in that window. Why it matters: AI discovery will not fill a new writer's list soon, so the "too few subscribers" problem stays. Confidence: medium, because Google's AI answers are counted as Google search.

## Where it agrees or disagrees with our other files

- **Tyler's MCP totals do not quite line up.** The report's monthly figures add up to about 10.2 million calls by the end of October. Tyler posted "10M+ ... 1M+ in the last week" on 2026-10-28 and "15M+ since launch" on 2026-11-17 ([FACTS](../founder/FACTS.md), [VIEWS](../founder/VIEWS.md)). Getting from about 10 million to more than 15 million in 17 days would need about 5 million calls, more than all of October. Either use jumped in November, or the counts are defined differently. Confidence: medium.
- **The 26% figure.** Tyler's "26% of paying customers use the Agent or MCP" (August) is consistent with the report only if most of the 24,233 MCP organizations do not pay (finding 2).
- **Tyler on AI writing.** The report matches his August line and his "we're building AI to run your business" ([founder](../founder/README.md)).
- **The job post.** The role asks for "agent-first onboarding ... via our MCP" ([role](../../case/role.md)). The report shows the MCP is beehiiv's fastest-growing surface, which explains why.
- **Case data.** The case's 3 times publishing lift for MCP in onboarding is not in the report. The report neither confirms nor tests it.

## Weak points in the method

1. **Three time windows** are mixed in one story (see the method section).
2. **No writing number** behind the main claim that writing is a small use (finding 1).
3. **The feature chart hides its biggest slice.** Post settings, said to be more than 3 times subscribers, is missing from the 10 million chart, and about 3.5 million calls have no label ([chart data](../../archive/raw/reports/ai-in-content-2026/chart-data.md#image-30-mcp-calls-by-feature-april-to-october-2026-total-10m)).
4. **Calls are not tasks or users.** The report says one task can make many calls. A few heavy automated users, such as Matt Shumer's agents running on his own computers, can produce a large share.
5. **The apps chart has no scale.**
6. **Hand-picked examples.** The writers quoted are among the most active users, by the report's own account in Positano's case.
7. **It is marketing.** It ends with "Get started on beehiiv today" and features plan-gated settings for Max and Enterprise.

## Bottom line

beehiiv's AI report draws on 38,416 organizations but describes only established writers, never new users or first posts. MCP calls grew from 135,111 in April to 3.7 million in October 2026, more than 10 million in total, mostly for post settings, subscribers, automations and segments. 24,233 organizations used the MCP, more than beehiiv's 15,000 to 20,000 paying customers, so most of them must be free or trial accounts. The claim that writing is a small part of AI use comes with no number for writing. AI bots made about 448 million requests in 30 days but sent only about 58,000 visits.
