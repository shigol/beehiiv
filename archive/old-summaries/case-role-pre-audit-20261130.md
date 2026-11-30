> Historical pre-audit snapshot. Relative file links have been relocated to their original targets. Use the current case file and knowledge/audit/README.md for decisions.

# The role: beehiiv "Senior Product Manager, Growth" (public job posting)

Source: https://4dayweek.io/job/senior-product-manager-growth-at-beehiiv-d6b33fcc ("Posted 28 days ago", read 2026-11-24 13:42 UTC). Raw verbatim text: [archive/raw/panel/job-sr-pm-growth-4dayweek.md](../raw/panel/job-sr-pm-growth-4dayweek.md). Quotes below are verbatim. This is context for how the panel will judge the case, not an answer to it.

## What the posting says the job is
- Scope: "from the moment someone signs up to the moment they become a paying customer—signup, onboarding, activation, upsells, and trial-to-paid conversion." "It's yours, end to end." The surface "hasn't had a single owner before".
- Day one: "you'll take over an active roadmap of onboarding and conversion experiments on day one." (So experiments already exist; the panel may know which ones.)
- Metrics they name: "trial start rate, activation, and paid conversion".
- **Their own list of first "aha" moments: "first post sent, first subscribers imported, website live".** The case picks only the first.
- **Named friction points: "the mobile-first experience and mobile-to-desktop handoff, trial start, checkout"** (matches the case's 57% mobile signup vs 84% desktop first posts).
- **"Build agent-first onboarding: define how users set up beehiiv through AI agents (via our MCP) as well as in-app, including AI-assisted onboarding inside the product."**
- Upsell idea in their words: let users "actually experience our most valuable features — like automations, custom domains, and team collaboration — before they hit a paywall".
- Win-back: "Turn signups that didn't convert in their trial — including high-value and returning accounts — into paying customers".
- Working style: "an AI-native operator who can go from a data insight to a hypothesis to a working prototype in a day", "without waiting on a designer for every experiment", "Define success metrics and event tracking up front for every experiment".
- **Their taste line: "a scrappier onboarding that converts better beats a beautiful one that doesn't."**
- Analytics bar: "break a blended number down by cohort, channel, and device, and tell the difference between a mix shift and a real product regression". Tools named: Metabase, Amplitude, FullStory.
- Partners: Growth & Marketing (Darren), "PMs who own core product surfaces (editor, website, monetization)", product designers for "higher-ambiguity problems" (likely Sisi's lens).

## Company facts stated in the posting
- "As we approach $50M in annualized revenue and continue to grow almost 100% YoY". "~260 people, remote-first with an NYC HQ" (company profile line on 4dayweek; conflicts with Tyler's 130 and beehiiv.com/about's 129, see [metrics.md](../../knowledge/market/metrics.md)).
- Values: "There's no room for B players", "Maniacal sense of urgency ⚡: speed is our superpower.", "Say what you think with positive intent", "User-obsessed", "Ego comes second, winning comes first".

## Related public postings found (not read in full)
- VP Growth: https://dynamitejobs.com/company/beehiiv/remote-job/vp-growth (raw: archive/raw/panel/job-vp-growth.md)
- Product Designer (mid-level): https://app.joinrise.co/jobs/beehiiv-product-designer-mid-level-ulhk (page renders client-side; no text captured)

## How the posting maps to the insight clusters
Knowledge only, no choices. Cluster numbers refer to [../../case/insights.md](../../case/insights.md). "Agrees" or "contradicts" means compared with what our evidence or Tyler's public words say.

| Posting line (verbatim) | Cluster(s) | What our evidence says | Agrees / tension |
|---|---|---|---|
| "first post sent, first subscribers imported, website live" (the three first "aha" moments) | 4, 5, 9 | No-exp users get pulled into website setup before writing (S1, S4, Reddit 7 of 32). Imports are the migrator path (cluster 9). The case metric counts only the first. | **Tension:** leadership counts "website live" as activation, while our evidence shows the website competing with the first post for no-exp users. |
| "the mobile-first experience and mobile-to-desktop handoff" | 6 | 57% of signups are mobile, but 84% of first posts come from desktop. The mobile editor shipped only 2026-10-19. | Agrees: they already see this gap. |
| "Build agent-first onboarding ... via our MCP ... including AI-assisted onboarding inside the product" | 1, 11 | MCP-assisted onboarding gives 3x (case). On Free, the Agent and MCP are read-only, and write access is paid (S1, S3). Copilot got 10% adoption in week one, for education, debugging and analysis (talks). | Agrees with Tyler when AI sets up and teaches. **Tension** when AI writes: "I don’t think AI writing is good at all" and "We’re not trying to replace writers" (Tyler, Aug 2026), and Darren says good publishers mostly don't use LLMs. The Write Access demo says "The blank page is mostly solved" (S3). So the company is split between AI running the business and AI drafting content. |
| "a scrappier onboarding that converts better beats a beautiful one that doesn't" | 3, 4, 10 | Tyler ships at 90% and fixes in public. His fix for "too many features" is "the right features at the right time" (talks). | Agrees with Tyler's speed culture. Pairs with staged exposure, not more surface. |
| "let users actually experience our most valuable features ... before they hit a paywall" | 1, 2, 8 | Free users lack AI write access and support tickets, and Reddit shows plan limits and trial clocks biting before a first publish (6 of 32). | Agrees with the evidence: gates arrive before value. |
| "Turn signups that didn't convert in their trial — including high-value and returning accounts" | 7, 9 | Test-only users convert at 3.0% against 1.6% (case). Migrators are the highest-value segment. | Neutral: a second population next to first-post activation. |
| "trial start rate, activation, and paid conversion"; "tell the difference between a mix shift and a real product regression" | 7 | Case questions: is the 8.4x causal or selection? Are some "real" posts tests? | Agrees: they will probe metric rigour. |
| "from a data insight to a hypothesis to a working prototype in a day" | 10 | Tyler: "speed is our superpower" culture, AI 5x per employee, headcount frozen. | Agrees. |
| "take over an active roadmap of onboarding and conversion experiments on day one" | all | We don't know which experiments are running. The Aug 2026 onboarding rework and the Oct "Send test" move are the visible ones (S2, S3). | Open: the panel may already be testing ideas we would propose. |
| "Collaborate closely with the PMs who own core product surfaces (editor, website, monetization)" | 3, 4, 10 | The editor has a dedicated owner (S2). The email-focused cofounder bets launch Q1 2027 (Jake Hurd, Ben Hargett). | Context: first-post work crosses the editor PM's turf. |

## Where the posting sits against Tyler's "AI runs the business, humans create" stance
- **Agrees:** agent-first setup (domain, import, settings, website via MCP or Agent) is AI doing admin. This is Tyler's "bull case": "five days of her week doing admin work and two days actually creating content".
- **Agrees:** AI-assisted onboarding that educates ("user education, debugging and analysis") matches how Copilot is positioned today.
- **Tension:** cluster 11's top exit reason ("don't know what to write", 31%) invites AI drafting. That clashes with Tyler's "I don’t think AI writing is good at all", but matches beehiiv's own Write Access marketing ("The blank page is mostly solved") and Tyler's personal Claude drafting routine (S3). The posting is silent on AI writing content.

## Bottom line

The job post covers everything from signup to the first payment, and the PM inherits running experiments on day one. It names three moments of value, "first post sent, first subscribers imported, website live", while the case measures only the first. It also asks for "agent-first onboarding" through the MCP connection, which fits Tyler when AI does setup but clashes with him when AI writes the post. Its taste line, "a scrappier onboarding that converts better beats a beautiful one", tells you how the panel will judge polish.
