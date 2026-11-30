# Product: evidence for the path to a first post

The November 24 research archived 400 support articles and 2,979 images. Its original image review covered 119 first-publish articles, reported as 938 images. The November 30 audit read all 400 curated article notes and all section summaries, checked selected primary sources, and corrected overstatements. Current independent coverage is in [the audit manifest](../../archive/process/audit-product-coverage.json); unresolved contradictions and hypotheses are in [the product audit](../audit/product-audit.md).

High confidence means a documented rule or recorded observation, not proof of prevalence or a causal conversion effect. Help screenshots can be old even when an article was recently edited.

## Findings worth testing

1. **An empty eligible email audience can block publishing.** The documented default is Email and web with free subscribers selected. Review says an email audience with no active subscribers blocks publishing or scheduling, and suggests adding subscribers or publishing web-only. The case's median subscriber count among eventual publishers does not establish how many abandoners encounter this. We have not observed the error live. [Audience](https://www.beehiiv.com/support/article/13064033042199), [Review](https://www.beehiiv.com/support/article/31813557023255). Confidence: high for the rule, unknown for frequency.

2. **A scheduled email-only post can return to draft without notification.** Audience eligibility can change after scheduling. An email-and-web post may instead publish on the web only. Scheduling and completed publication must be distinguished; the case's event definition needs checking before deciding how these outcomes count. [Troubleshooting](https://www.beehiiv.com/support/article/41483954973207), [Review](https://www.beehiiv.com/support/article/31813557023255). Confidence: high for documented behavior.

3. **There are five named post tabs, with shortcuts and defaults.** Compose, Audience, Email, Web and Review are available for email-and-web posts. Users can jump directly to Review; web-only hides Email and email-only skips Web. Subject and web metadata can inherit from the title. Five tabs are not five compulsory visits. [Review](https://www.beehiiv.com/support/article/31813557023255), [Audience](https://www.beehiiv.com/support/article/13064033042199). Confidence: high.

4. **Schedule and Publish now deserve a comprehension test.** The create-post guide's screenshot puts Publish now inside the scheduling dialog. Older Review screenshots show a different version. We have not tested whether intending immediate publishers struggle with the current interface. [Create-post guide](https://www.beehiiv.com/support/article/26311866535575). Confidence: medium for screenshot-based UX interpretation.

5. **Setup competes with writing, but writing controls exist.** The old import screenshot shows four setup rows and a skip link; the article says options depend on previous answers. The additional-publication guide's General Info destination is not a first-account signup observation. In Eugene's existing account on November 30, a seven-task checklist coexisted with New, Start writing and Send a test post controls. That account already had a published post and trial, so it cannot establish a clean first-user state. [Import guide](https://www.beehiiv.com/support/article/14492963813143), [additional publications](https://www.beehiiv.com/support/article/14492955390871), [live observation](onboarding/live-account-observation-20261130.md). Confidence: high for scope, unproven distraction hypothesis.

6. **Free AI access and paid account actions differ.** Agent/MCP read access and help are available on Free; account editing requires Lite, and scheduling/sending requires Pro or Enterprise. This is distinct from in-editor AI Writer access. Paid plans and trials can submit support tickets; Free users still have the Agent and bug-report route. [Agent](https://www.beehiiv.com/support/article/42007566162455), [MCP](https://www.beehiiv.com/support/article/41262491804439), [bug reports](https://www.beehiiv.com/support/article/43134706882583). Confidence: high for documented entitlements.

7. **Trial access is temporary and has exceptions.** The 14-day trial needs no card and includes selected Pro capabilities with restrictions. Signup/trial timing overlaps the case's first-post window, but actual event-level plan exposure must be measured. The current account's automation banner already explains that paid upgrade is needed to keep automations running after trial. [Trial](https://www.beehiiv.com/support/article/22101553752471), [plans](https://www.beehiiv.com/support/article/23874462928663), [live observation](onboarding/live-account-observation-20261130.md). Confidence: high for terms, unknown for cohort exposure.

8. **A standalone welcome email is available on Free.** Multi-step welcome automation is paid. Neither is required to publish a newsletter post. The help article recommends starting simple and warns against enabling both because subscribers can receive duplicates. [Comparison](https://www.beehiiv.com/support/article/38813477234071). Confidence: high.

9. **Publication has several object-specific meanings.** A web post, email send, site design, podcast episode, automation and community post are distinct. Historical content imports do not email the archive to subscribers; that does not disqualify web publication from the case metric. Value can also precede a newsletter post through subscriber acquisition, a live site or lead magnets. [Migration](https://www.beehiiv.com/support/article/14966988360215), [lead magnets](https://www.beehiiv.com/support/article/39024852575767). Confidence: high for capabilities.

10. **Editor and builder versions matter.** New workspaces use the Visual Editor from August 3, 2026; existing workspaces can differ. Legacy, Advanced and the simpler Website Builder coexist in the documentation. The earliest article creation date is not a verified product launch date, and edited articles can retain old screenshots. [Visual Editor](https://www.beehiiv.com/support/article/42007648642711), [date analysis](help-center-dates.md). Confidence: high for documented versions.

11. **Optional setup and required send information need separate treatment.** A custom domain and welcome email are optional. Email still requires footer information; beehiiv provides a default physical address rather than requiring every beginner to supply a personal one. Custom-domain warming is an ongoing process, not a reason to delay all sending for weeks. Whether users misunderstand these distinctions needs observation. [Footer](https://www.beehiiv.com/support/article/12293012097175), [Smart Warming](https://www.beehiiv.com/support/article/14976017431319). Confidence: high for rules, low for the confusion hypothesis.

12. **Migration has different constraints by platform and object.** Subscriber mapping, paid billing continuity and historical content are separate jobs. Several platforms lack a direct content importer, while CSV import has mapping, overwrite and plan-limit behavior. Count decisions and dependencies for a defined path, not an aggregate 30 steps for every migrant. [CSV import](https://www.beehiiv.com/support/article/4412705350679), [Klaviyo](https://www.beehiiv.com/support/article/22432257759255). Confidence: high.

13. **The November 24 signup session stopped at phone verification.** There was no visible skip on that route. The observation does not prove universal SMS enforcement or whether a backend account already existed. [Walkthrough](onboarding/desktop-walkthrough.md). Confidence: high for that session.

14. **Growth and engagement counts need quality controls.** Delivered is not inbox placement; opens and raw clicks can be distorted. Paid recommendation verification does not guarantee long-term retention, and failed-verification subscribers can remain on a list. [Delivery events](https://www.beehiiv.com/support/article/13844467358231), [recommendations FAQ](https://www.beehiiv.com/support/article/14194737991319). Confidence: high for documented behavior.

## Contradictions and unknowns

The [audit](../audit/product-audit.md) records unresolved conflicts about scheduling timezones, paused-subscriber eligibility, community permissions, badge notifications, survey edits and metric formulas. Do not silently resolve these in favor of a project idea. We still need a relevant pre-first-post state, a loaded current post editor, the exact empty-audience error and the case's event definitions. Embedded videos have not been reviewed in this product audit.

## Deep files

- [Article index](article-notes.md), [individual notes](articles/) and [section summaries](sections/).
- [Observed signup](onboarding/desktop-walkthrough.md) and [existing-account observation](onboarding/live-account-observation-20261130.md).
- [Archived source material](../../archive/raw/product/) and [November 30 primary-source memo](../../archive/raw/audit/product-check-20261130.md).

## Bottom line

Empty email audiences and the gap between scheduled and completed publication are credible failure modes worth measuring. The evidence does not support five mandatory screens or a total absence of writing direction. A strong project should explain a specific recoverable failure, preserve trust and measure repeat publisher value.
