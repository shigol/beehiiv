# beehiiv Growth PM case: start here

This is the knowledge base for beehiiv's Growth PM case. The case asks how to raise the share of new users who publish a first real post. It matters because publishers become paying customers at 15.6%, while everyone else converts at 1.85%. That is 8.4 times more.

We built it on 2026-11-24. The sources are beehiiv's 400 help articles, 35 product releases, 51 of the founder's newsletters, 372 of his posts on X, talks, interviews with the CMO, competitors, Reddit, Trustpilot and the pricing of 22 tools.

## How to read it

1. **[BRIEF.md](BRIEF.md)** has everything essential in one file. It takes about 10 minutes.
2. **[case/insights.md](case/insights.md)** is the insight bank. It groups the evidence into 11 themes and shows where the evidence conflicts.
3. Each area has one README for when you need more depth. The map is below, and [INDEX.md](INDEX.md) lists every file.

| Area | Main file | What is in it |
|---|---|---|
| The case | [case/funnel.md](case/funnel.md), [case/role.md](case/role.md), [case/open-questions.md](case/open-questions.md) | The case numbers, the public job post and our open questions |
| Product | [knowledge/product](knowledge/product/README.md) | The steps to a first post, taken from all 400 help articles |
| Tyler (CEO) | [knowledge/founder](knowledge/founder/README.md) | What he believes, his numbers, his own words |
| Darren (CMO) | [knowledge/cmo](knowledge/cmo/README.md) | His views and quotes |
| Panel | [knowledge/panel](knowledge/panel/README.md) | Jake, Shreya and Sisi |
| Releases | [knowledge/releases](knowledge/releases/README.md) | 12 months of launches, with dates |
| Market | [knowledge/market](knowledge/market/README.md), [metrics](knowledge/market/metrics.md) | Competitors and about 110 public numbers |
| Sentiment | [knowledge/market/sentiment](knowledge/market/sentiment/README.md) | What users say on Reddit and Trustpilot |
| Conversion | [knowledge/conversion](knowledge/conversion/README.md) | What is free and what is paid in 22 tools, plus 62 ideas |
| Methods | [knowledge/methods](knowledge/methods/README.md), [case/counter-arguments.md](case/counter-arguments.md) | How to judge an activation metric, how big tests must be, and the case against each likely idea |
| Archive | [archive/](archive/) | Raw sources, process notes and old summaries, all kept as they were |

## The sharpest findings

Details and sources are in section 3 of [BRIEF.md](BRIEF.md).

1. With the default settings, a writer with no subscribers gets an error at the very last step of their first post. An empty email audience blocks publishing. The median writer starting from scratch has just 12 subscribers at the first send.
2. If an email-only post is scheduled and its audience is empty at send time, it quietly goes back to draft. The writer thinks they published.
3. Signup requires a code sent by text message to a phone, and you cannot skip it. We hit this on 2026-11-24. The case funnel does not show this step.
4. The onboarding home lists settings, import, website and design. It does not list "write your first post".
5. Until 2026-10-19, people published real posts just to test them. That is beehiiv's own description. So before that date the metric counted some tests as real posts.
6. The job post names three moments of value: "first post sent, first subscribers imported, website live". Our evidence says the website competes with the first post for a new user's attention.
7. Tyler and Darren both say in public that AI should not write the post. Tyler said "I don't think AI writing is good at all". Yet beehiiv's own demo says "The blank page is mostly solved", and the top reason people give for not publishing is "don't know what to write" (31%).
8. Free users get AI that can only read, and they cannot open support tickets. Yet people who connect beehiiv to an outside AI assistant, such as Claude, during onboarding publish 3 times as often. We don't know if the AI causes that.
9. The 14% who call the editor too complex probably mean the website builder. On Reddit, complaints about the website builder outnumber complaints about the post editor 7 to 3. The post editor is the most praised part of the product.
10. About 20 of the roughly 60 one-star Trustpilot reviews say beehiiv locked the account around the first send. None of the exit-survey answers cover this, so beehiiv's own data probably misses it.
11. Tyler said: "Now people churn 'cause we have, like, too many features." Yet only 1 of 35 releases in 12 months was about a new user's first steps.
12. beehiiv's own comparison page admits that Substack is better at bringing writers new readers. Kit lets free users sell paid newsletters. On beehiiv you need the $49 Lite plan.
13. People who were readers before they signed up convert to paid at 6.4%, against 3.7% for others (Darren). Every post carries "Powered by beehiiv", so a first post also brings in new users.
14. beehiiv gets about 520,000 signups a year but has only 60,000+ active users and 15,000 to 20,000 paying. No activation rate is public anywhere.

## Rules

The repo is the source of truth. Everything we find, crawl or create goes here, and raw material goes in `archive/`. The working rules for Claude are in [CLAUDE.md](CLAUDE.md).

## Bottom line

This repo holds everything we know about beehiiv's first-post problem, and BRIEF.md has the essentials in one file. The sharpest single finding is that the default first post fails for a writer with no subscribers, and the typical new writer has 12. The second is that much of the 8.4 times link between publishing and paying comes from who signs up, not from publishing itself.
