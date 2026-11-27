# Reddit sentiment (32 threads, 421 archived comments; verbatim quotes from raw/reddit/*.md)
Method: Reddit itself is blocked from this environment, so every thread was fetched on 2026-11-24 from public Reddit archives (Arctic Shift for posts and comments, PullPush as fallback for posts) with curl. Raw text, including each poster's own spelling, is in raw/reddit/<date>-<subreddit>-<id>.md. Every quoted string below was checked as a substring of its raw file.
Window: threads posted 2025-05-01 to 2026-10-08; comments run to 2026-10-13. Archive scores and comment counts may lag Reddit; 421 is the number of comment entries actually present in the 32 files.
Selection: started from 952 archived posts mentioning beehiiv since 2025-05 plus all of r/beehiiv; 471 candidates were ranked in raw/reddit-candidates.csv. The 32 were picked for relevance to onboarding, first post, editor, pricing, account locks, and competitor comparisons. Subreddits: r/beehiiv (25 threads) and r/Newsletters (7 threads: R5, R8, R22, R26, R28, R29, R30).
Caveats: posters are self-selected (people with a problem or a platform decision write; happy silent users do not). The archive can miss late comments and edits, and one thread (R12) has zero archived comments. Several threads or comments are promotional: tool plugs (R3, R7, R30), affiliate or partner links (R29, R30), and people fishing for DMs or cross-promos (R5, R17, R18). Staff identification below is inferred from what the poster says about themselves; nothing was verified outside Reddit. No poster says anything about phone versus desktop use (see "Not on Reddit").
Tags: onboarding / first-post / editor / website / first-subscribers / pricing / account-lock / switching / deliverability / staff-reply.

## Patterns
Counts are distinct threads among R1-R32. Small, non-random sample; indicative only. Survey percentages are the exit-survey reasons for not publishing.
1. Beginners describe the product as overwhelming and ask where to start (5 of 32: R3, R4, R21, R22, R23). Closest survey match: editor/design complex (14%) and still setting up website/branding (12%). R4 is the clearest: a signed-up writer with a 15-day clock asks for a guide that goes from "I just made an account" to "send your first issue".
2. Website and branding feel like a gate that comes before writing (7 of 32: R1, R2, R4, R6, R19, R21, R23). Matches "still setting up website/branding" (12%). Examples: a new writer sends issue one and says he will fix design before telling anyone (R1); another hires someone on Fiverr to set up the template and domain (R4); a free-plan user feels "tricked" that website customization locks (R19).
3. "I don't know what to write" is explicit in only 2 of 32 threads (R3, R30), even though it is the top survey reason (31%). Reddit mostly answers it with content-first advice (R1, R30) rather than product help. Treat this as a gap in the sample (people who cannot think of a topic rarely post a platform question), not as evidence it is rare.
4. Subscriber growth, promotion, and organic reach are the dominant worry (10 of 32: R3, R5, R6, R7, R18, R24, R26, R28, R29, R30). Matches "too few subscribers" (24%). Brand-new writers report 22, under 50, 87 or 136 subscribers after weeks and ask how to promote (R5, R6, R7); one asks what the free trial is for "if you start a brand new newsletter without any followers" (R18).
5. Plan limits and trial clocks hit before the writer has published (6 of 32: R4, R17, R18, R19, R25, R31). Partly matches "just exploring" (19%): R17 shows a person paying about $95 for 2 months who had set up DNS and sent tests but never moved the list; R31 cannot run one automation without paying.
6. Account suspension and weak support is a standalone theme (7 of 32: R9, R10, R11, R12, R13, R14, R15). Two involve brand-new newsletters (R9 "just started", R10 two weeks in) and one is a ban right after a first publish (R12). No survey reason covers this; a never-published user whose account was locked would not show up as "just exploring".
7. The first send is a fragile moment (4 of 32: R9, R10, R12, R22): a suspension before a first article send, a ban two weeks in, a ban on first publish, and a test send that never arrives. Only R22 is about the test-send feature itself and it was answered by another user, not staff.
8. Editor complaints cluster on the website/theme builder, not the post composer (7 of 32 for the builder: R4, R19, R21, R23, R27, R31, R32; 3 for the composer or templates: R20, R25, R27). One counter-voice calls the builder "one of the easiest editors" once learned (R4). Fits "editor/design complex" (14%) if "design" means website and theme.
9. Zero-budget writers are steered to Substack for organic reach, and beehiiv is recommended for monetization and automation (Substack steering in 5 of 32: R24, R26, R28, R29, R30; beehiiv-for-tools in R25, R27, R29). Platform shoppers who have not published (R26, R29, R30, R31) behave like the "just exploring" group (19%). R30's writer chose Substack.
10. Beehiiv staff or former staff speak in 8 of 32 threads (R10, R13, R14, R21, R23, R27, R31, R32), with 2 more likely (R16, R24). Confirmed staff answers point to docs, webinars, or "on our radar" (R23, R31, R32). A former employee defends account actions as ToS breaches (R10, R13, R14). See entries for exact wording.

### What Reddit adds or contradicts versus THEMES.md
- New: account suspension and support responsiveness (7 of 32). THEMES.md has no such theme; its "Human help during setup or migration" praise (T3, T4) sits against R11, where a free user says only the AI bot is available without a paid plan, and R4, where the fix was a Fiverr contractor.
- New: first-hand beginner voices. THEMES.md says "there is no direct voice from never-published users". Reddit has some: R4 (signed up, not yet sent), R22 (testing before launch), R31 (first newsletter not released), R12 (banned at first publish), and early-stage writers in R1, R2, R5, R6, R7. Still self-selected and still no exit-survey respondents.
- Contradicts or complicates "Easy setup, even for beginners" (4 sources in THEMES.md): R4, R21, R22, R23 are beginners or near-beginners who found it overwhelming. R4 replies from experienced users also say not to bother with segments or automations yet.
- Confirms T1: R18 echoes "who's going to subscribe to an empty newsletter" (trial value with no audience), and R26/R28/R29 repeat the Substack-organic-growth point.
- New: trial and plan gating around the website (R19) and automation (R31), plus the 2,500 subscriber price step (R17). THEMES.md has "growth tools gated by payment" from T1, T8 only.
- New: Community feature reception (R32) and the post editor change complaint (R20). THEMES.md lists neither.
- Deliverability: THEMES.md has one Kit comparison (T6). Reddit has fear of "near zero delivery" (R13), a Gmail Promotions-tab problem (R8), and a former employee saying deliverability does not differ by platform (R27).
- Not on Reddit: no discussion of mobile signup or desktop sending, nothing on the editor on phones, nothing about publishing a first post from a phone. Only incidental mentions are landing-page scroll on mobile (R6) and checking a friend's phone for the Promotions tab (R8).

## A. New writers and first post
### R1. Brand New Newsletter---Design or Content More Important (2025-05-26, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1kvjoxp/brand_new_newsletterdesign_or_content_more/ | raw/reddit/2025-05-26-beehiiv-1kvjoxp.md | Tags: first-post, onboarding, website
Summary: A just-launched writer asks whether to nail design or content. He has already sent an edition and plans to fix design and referrals before telling anyone. Most replies say content first; one says design is a one-weekend job.
- "I recently launched a newsletter and have lots to learn." (u/NotMySideHustle_1, new writer, OP)
- "I've gone through the platform and sent out my first edition already." (u/NotMySideHustle_1, new writer)
- "It's light on design and some of the core features aren't live, such as referrals..." (u/NotMySideHustle_1, new writer)
- "They’re both important but design you only have to address once (sort of)." (u/eastburrn, active publisher, about 950 subscribers per R6)

### R2. First newsletter ever - need honest feedback (2025-07-05, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1ls8uho/first_newsletter_ever_need_honest_feedback/ | raw/reddit/2025-07-05-beehiiv-1ls8uho.md | Tags: first-post, website
Summary: A first-time writer posts a launched issue for feedback. The one replier asks whether the Scale plan was needed for the fonts and graphics; the OP built titles in Canva. Shows design effort sitting outside the editor.
- "Zero newsletter experience here, so brutal honesty appreciated." (u/zCherryBlossom, new writer, OP)
- "Btw are you using scale plan? How were you able to create the fonts and graphics?" (u/bkp6, reader)
- "Regarding the titles, I use canvas actually." (u/zCherryBlossom, new writer)

### R3. I analyzed 16,271 reddit posts on newsletters: The 7 biggest pain points and best advice (2025-07-18, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1m2qid9/i_analyzed_16271_reddit_posts_on_newsletters_the/ | raw/reddit/2025-07-18-beehiiv-1m2qid9.md | Tags: first-post, first-subscribers, onboarding
Summary: A tool builder posts a self-reported analysis of newsletter pain points (promotional; he plugs newsletterhero.ai and the 16,271 figure cannot be checked). Comments add a first-hand "I don't know what to write" and organic-conversion struggles.
- "\"How do I even start?\"" (u/kjee1, OP, builder of a competing tool; paraphrased pain point in his post)
- "Writer's block and idea generation" (u/kjee1, OP, listed under content creation)
- "I don't know what to write. My field does noy have newsletters yo source idea from." (u/MAN0L2, would-be writer)
- "I just started my newsletter and I find the conversions from organic media are quite low." (u/Salty_Carrot_8866, new writer)
- "Organic growth. #1 challenge." (u/Jpreseme, writer)

### R4. I've been lost in the beehiiv dashboard for days and I'm this close to quitting (2026-07-19, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1v0qf50/ive_been_lost_in_the_beehiiv_dashboard_for_days/ | raw/reddit/2026-07-19-beehiiv-1v0qf50.md | Tags: onboarding, first-post, website, editor, pricing
Summary: A signed-up new writer cannot find a path from account to first issue, is scared of toggles, and has a 15-day clock. Replies: hire a Fiverr contractor, ignore segments and automations, send a few issues, or follow a 10-minute video. No staff reply. Best single thread for the case.
- "There's just SO much going on in the console — settings, segments, automations, monetization, a hundred toggles I'm honestly scared to touch." (u/summertimes1702, new writer, OP)
- "I just want to actually launch my first newsletter without accidentally breaking something." (u/summertimes1702, new writer, OP)
- "I have 15 days to figure it out can you help me with the resources that you used ?" (u/summertimes1702, new writer, OP)
- "I started by hiring someone on fiverr to set up my template, and my custom domain settings." (u/Fabulous-Resource, publisher)
- "Get sending a few issues, that’s the hard part." (u/bigsmoke451, 8k-subscriber publisher)
- "to publish your first post > under publish > newsletter > start writing." (u/Tricky_Trifle_994, heavy beehiiv advocate, not labeled staff)

### R5. I started an outdoor newsletter but have no idea what I'm doing (2026-08-06, r/Newsletters)
URL: https://www.reddit.com/r/Newsletters/comments/1vgocqu/i_started_an_outdoor_newsletter_but_have_no_idea/ | raw/reddit/2026-08-06-Newsletters-1vgocqu.md | Tags: first-subscribers, first-post, pricing
Summary: A writer two issues in, built from a Facebook group, asks what subscriber and open-rate numbers to hit before approaching sponsors. Replies range from "prove 8 to 12 weeks of engagement" to "5k is a first milestone"; several comments are cross-promo or self-promo.
- "2 weeks in and 136 subs, 50% open and I have a link at the end they click to get the bonus." (u/TheBrianBerg, new writer, OP)
- "I’m on Beehiiv but I’m very protective of the community as far as who gets their attention so I don’t think I want to just slap an ad in and hope people click it." (u/TheBrianBerg, new writer, OP)
- "Sometimes my ADHD brain wants to over complicate things." (u/TheBrianBerg, new writer)
- "yeah, if you want to find your own sponsors or get big brands, you'll need much bigger numbers, 5k would be a good first milestone." (u/Tricky_Trifle_994, heavy beehiiv advocate)

## B. Zero subscribers and promotion
### R6. Why is my newsletter not growing?- Feedback please (2025-05-01, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1kcbpc4/why_is_my_newsletter_not_growing_feedback_please/ | raw/reddit/2025-05-01-beehiiv-1kcbpc4.md | Tags: first-subscribers, website
Summary: A two-month-old newsletter with 22 subscribers gets about 100 clicks per post but few signups. Replies critique the landing page (loud font, form below the fold, no sample issue). A 950-subscriber writer says his page is a default beehiiv template.
- "Currently, I'm sitting at 22 subscribers." (u/Nikki_iva, new writer, OP)
- "Getting 100 clicks per post but only 11 subscribers per month is INSANELY bad conversion" (u/eastburrn, publisher, about 950 subscribers in 4 months)
- "Your sub box is below the fold. Needs to be above." (u/moremosby, publisher)
- "Landing page shouldn’t have a scroll on mobile if you’re targeting social networks to grow." (u/moremosby, publisher)
- "This is a default template on the Beehiiv newsletter platform." (u/eastburrn, publisher)

### R7. How the actual F do you promote? (2025-08-14, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1mq665v/how_the_actual_f_do_you_promote/ | raw/reddit/2025-08-14-beehiiv-1mq665v.md | Tags: first-subscribers
Summary: A writer two weeks in with under 50 subscribers cannot find where self-promotion is allowed. Replies: value-first commenting, lead magnets, Medium, recommendations from other newsletters, and "it takes years". One reply is a tool plug.
- "I’ve started my newsletter 2ish weeks ago and it seems I’ve hit a roadblock with growth. Not even 50 subs yet." (u/tulioletter, new writer, OP)
- "It takes years. Not days, weeks, or months. Most newsletters never make a dime." (u/moremosby, publisher)
- "I'm a month in and I'm at 87." (u/DeliciousBuilder0489, new writer)
- "I've actually gotten a lot of subscribers from recommendations from other newsletters." (u/DeliciousBuilder0489, new writer)

### R8. I need somebody to tell me what am I doing wrong (2026-07-20, r/Newsletters)
URL: https://www.reddit.com/r/Newsletters/comments/1v1e9an/i_need_somebody_to_tell_me_what_am_i_doing_wrong/ | raw/reddit/2026-07-20-Newsletters-1v1e9an.md | Tags: deliverability, first-subscribers
Summary: A beehiiv publisher with 3.7k subscribers sees open rate fall from about 45% to 15% and mail landing in Promotions, after a lead magnet drew 2k off-niche subscribers. Replies: clean inactive subscribers, ask for replies, add a welcome email. Not about first post but shows the list-quality risks of early growth.
- "Even after moving quite a few of them to the primary tab, the next one again lands in promotions." (u/Remarkable_Junket185, publisher, OP)
- "Got 2k subs off of that." (u/Remarkable_Junket185, publisher, about the lead magnet)
- "now my open rates are sitting at 15%." (u/Remarkable_Junket185, publisher)
- "set up a welcome email, so that any new subscriber is instructed to move the emails out of spam if it lands there" (u/Tricky_Trifle_994, heavy beehiiv advocate)

## C. Account locks and trust
### R9. Account due to a potential violation (2025-05-01, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1kc5ixh/account_due_to_a_potential_violation/ | raw/reddit/2025-05-01-beehiiv-1kc5ixh.md | Tags: account-lock, first-post
Summary: A brand-new climate newsletter is suspended the morning the writer needed to send an interview article; the site also showed a 500 error. Other users report 24-hour resolution or a password reset. No staff reply archived.
- "Hi, my account was suspended due to potential violation- why?" (u/Plane_Ad_6094, new writer, OP)
- "I really needed to send out an article I did as an interview with a colleague." (u/Plane_Ad_6094, new writer)
- "I’ve seen people not have responses for months, really can’t have this be the case." (u/Plane_Ad_6094, new writer)
- "I had the same issue, resolved in 24 hours." (u/VladRom89, user)
- "It’s also shut down my entire site as well. With a 500 internal server error too" (u/Plane_Ad_6094, new writer)

### R10. Account disabled - no warning no idea why (2025-06-06, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1l4krdj/account_disabled_no_warning_no_idea_why/ | raw/reddit/2025-06-06-beehiiv-1l4krdj.md | Tags: account-lock, staff-reply, first-post
Summary: A writer who started a local newsletter two weeks earlier is disabled with no stated reason; a Scale-plan payer and a 1k-subscriber free user report the same. A beehiiv voice (u/ewhite12, speaking as "our security team"; later says he is a former employee, see R13, R14) says the OP scraped and added security staff, and calls the other posters spammers.
- "Two weeks ago, i started my local newsletter. Unfortunately, last night, my account was disabled due to some violation." (u/thesalespro00, new writer, OP)
- "( we can't explain everything because of security reasons)" (u/cynic_96, Scale-plan payer, quoting an automated message)
- "I got around 850 subs in two months" (u/cynic_96, new writer)
- "You literally scrapped and added members of our security team to your newsletter without consent. That violates our terms and is an auto block" (u/ewhite12, beehiiv staff at the time, inferred)
- "Don’t feel sorry for these folks - it’s just spammers venting." (u/ewhite12, beehiiv staff at the time, inferred)

### R11. Suspended for no reason (2025-06-19, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1lfhwcw/suspended_for_no_reason/ | raw/reddit/2025-06-19-beehiiv-1lfhwcw.md | Tags: account-lock, onboarding
Summary: A writer who bulk-imported contacts is suspended and says support questioned him in an accusatory tone and went silent. A free user adds that free accounts get only the AI chat bot for support. Replies split between "this is CAN-SPAM" and "use another platform".
- "I was suspended from Beehiiv, and I believe it’s because I uploaded a large number of contacts at once from an old form." (u/tutorgpt, publisher, OP)
- "Free users can only chat with the AI bot. You have to upgrade your account if you want to submit a support ticket." (u/beedubu92, free-plan user)
- "Hate to break it to you, but it’s not even a Beehiiv thing. It’s beyond that. Read the CANSPAM regulations." (u/moccabros, user)
- "Why have an import function at all if they’re just scrutinizing their customers?" (u/moremosby, publisher)

### R12. I did nothing, just published my first post to the web and mail, instantly got banned my account (2025-08-08, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1ml7v2e/i_did_nothing_just_published_my_first_post_to_the/ | raw/reddit/2025-08-08-beehiiv-1ml7v2e.md | Tags: account-lock, first-post
Summary: One-line post: the account was banned immediately after the first publish to web and email. Zero archived comments, so no resolution or reply is known. The only archived thread where the ban is tied to the first post itself.
- "I did nothing, just published my first post to the web and mail, instantly got banned my account" (u/the-asset-formula, new writer, OP; title)
- "how to solve this problem? If you have faced the same problem, how did you fixed this? please help me." (u/the-asset-formula, new writer, OP)

### R13. Is near zero delivery a common problem in the platform? Prospective customer (2026-01-30, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1qr95m7/is_near_zero_delivery_a_common_problem_in_the/ | raw/reddit/2026-01-30-beehiiv-1qr95m7.md | Tags: deliverability, account-lock, staff-reply
Summary: A journalist weighing beehiiv against Ghost says he keeps seeing posts about delivery collapsing and asks for reassurance. Replies include a former employee and a staff account (u/buzzbuzzitsconor) explaining sender reputation and linking a KB article.
- "I have seen a distressing number of people talk about their delivery rates suddenly cratering." (u/UmweltUndefined, prospective customer, OP)
- "cant afford the prospect of surprise missed newsletters or the need to spend hours fixing something I’m not qualified to do." (u/UmweltUndefined, prospective customer, OP)
- "Former employee here, the vast majority of the folks who come here to complain are folks who were conclusively breaking the terms of service." (u/ewhite12, former beehiiv employee)
- "newsletter delivery is all about reputation and on the backend, we do our best to leverage shared, positive reputation for newer newsletters as they get their footing." (u/buzzbuzzitsconor, beehiiv staff, self-identifies with "we")
- "Never had deliverability issues." (u/MissionAlt99, 2-year user)

### R14. Beehiiv deactivated my account with 1,500 subscribers — has this happened to anyone else? (2026-07-30, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1vavgbf/beehiiv_deactivated_my_account_with_1500/ | raw/reddit/2026-07-30-beehiiv-1vavgbf.md | Tags: account-lock, staff-reply
Summary: A publisher with about 1,500 subscribers is deactivated by the compliance team with no warning. A former employee says false positives are rare; the staff account clarifies that the ban driver is adding emails without consent (the former employee's text omitted "without"). Two more users report the same lock.
- "My beehiiv account was suddenly deactivated after the compliance team said my account activity did not align with their Acceptable Use Policy." (u/Loose_General4018, publisher, OP)
- "did not receive any warning before the account was closed" (u/Loose_General4018, publisher, OP)
- "I used to work for beehiiv and there are exceptionally few false positives." (u/ewhite12, former beehiiv employee)
- "Adding emails with their owners consent is probably the biggest." (u/ewhite12, former beehiiv employee; a typo for "without", corrected below)
- "hey there! jumping in that yes, the OP here meant \"Adding emails WITHOUT someone's consent\"" (u/buzzbuzzitsconor, beehiiv staff)
- "the folks who have abused the system or broken policies do tend to post about it more than the VAST majority of adherent accounts who grow and use beehiiv every day." (u/buzzbuzzitsconor, beehiiv staff)

### R15. Account suspended for Fraud, Deception & Sanctioned Entities (2026-10-08, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1x0it4z/account_suspended_for_fraud_deception_sanctioned/ | raw/reddit/2026-10-08-beehiiv-1x0it4z.md | Tags: account-lock
Summary: A six-month-old newsletter is suspended under a fraud category; the OP says he has several beehiiv accounts and cannot prove innocence. Two comments, no staff reply.
- "I have multipe beehiiv account, but I don't think that should be reason for account restriction and I am not getting opportunity to prove that I have done any thing like this." (u/anshushivam, publisher, OP)
- "I was operating this newsletter for past 6 months." (u/anshushivam, publisher, OP)
- "B) switch to Substack, kit, or ghost" (u/The_Taluca, user)
- "notice how they didn’t respond." (u/shitshow_McKraken, user)

## D. Pricing and paywalls
### R16. Switching from free to paid? (2025-05-07, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1kgxvzk/switching_from_free_to_paid/ | raw/reddit/2025-05-07-beehiiv-1kgxvzk.md | Tags: pricing
Summary: A third-issue newsletter with 7,000 subscribers asks whether to go paid. Replies: add a paid tier rather than convert, test before polling, and do not sell ad removal alone. One reply (u/buzzbuzzitsconor) comes from a handle that identifies as beehiiv staff in R31 and R14; likely staff here but unlabeled.
- "We are only on our third issue (just over 7000 subscribers) and have been debating whether or not to switch to a paid subscription for our newsletter." (u/No_Airline_2829, publisher, OP)
- "People say they’ll pay. Doesn’t mean they will." (u/Honeysyedseo, user)
- "try to bring them over to beehiiv so you can 'own' their contact info instead of depending on a platform." (u/buzzbuzzitsconor, likely beehiiv staff)

### R17. Is anyone actually making real money with Beehiiv? (2025-05-20, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1kr7z9j/is_anyone_actually_making_real_money_with_beehiiv/ | raw/reddit/2025-05-20-beehiiv-1kr7z9j.md | Tags: pricing, switching
Summary: Long thread (77 comments over 14 months) on whether beehiiv pays. Large publishers say little revenue comes from beehiiv's own ad tools; smaller ones report $200 to $700 a month. A 2026 comment shows a person paying about $95 a month who never moved a 14,000-person list. A promo-style reply plugs a research call (u/Investkaur1) and u/SanDiegoGolfer says "our Boost network" (possible staff, unconfirmed).
- "I’m getting close to the 2,500-subscriber mark on Beehiiv, and as many of you know, that’s when the monthly cost jumps quite a bit." (u/malrett, publisher, OP)
- "But almost none of that comes from beehiiv." (u/extrapointsmb, 33k-subscriber publisher)
- "The CPMs you get selling your OWN ads will be better than beehiivs by an order of magnitude." (u/extrapointsmb, 33k-subscriber publisher)
- "We raised over $4000 in ad clicks in one month, but they gave us $0 payout without giving any reason for it whatsoever." (u/Crypto_Voyant, publisher; unverified claim)
- "SO I am ridiculously paying double for my emails (Beehiiv AND mailerlite)" (u/markaritaville, migrator who has not migrated)
- "What about our Boost network? Boosts are not talked about as much as they should be, as there is huge potential for revenue there alone" (u/SanDiegoGolfer, possible beehiiv staff, inferred from "our")

### R18. free trial after signup (2025-05-27, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1kwp933/free_trial_after_signup/ | raw/reddit/2025-05-27-beehiiv-1kwp933.md | Tags: pricing, onboarding, first-subscribers
Summary: A new writer cannot tell whether the free trial still applies when upgrading to Scale; checkout shows $49 due today. A second user asks what trial features are worth to a newsletter with no subscribers. A third commenter says they are doing "research" and asks for a DM.
- "is free trial still available after signing up? I followed the steps to upgrade to Scale and it just says:" (u/yellowchilli, new writer, OP)
- "it's really confusing.." (u/yellowchilli, new writer, OP)
- "if you start a brand new newsletter without any followers, what’s the point in having the free trial bells and whistles if you don’t have any subscribers?" (u/ignaciolasvegas, user)
- "even with a trial you cannot access boost to get followers, afaik." (u/yellowchilli, new writer)

### R19. Just found out Beehiiv nukes your website customization options after your first 30 days as a user (2025-05-28, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1kximmi/just_found_out_beehiiv_nukes_your_website/ | raw/reddit/2025-05-28-beehiiv-1kximmi.md | Tags: pricing, website, onboarding
Summary: A free-plan user loses website editing after the 30-day trial and feels the plan page oversold customization. Others say it was disclosed up front, that the lowest paid tier is $49 a month, and that the free plan only lets you edit the name and subheading.
- "I get it - Beehiiv needs to make money somehow. But I feel a little tricked because they make it sound like you can customize your website with the free plan." (u/FamiliarAd4667, free-plan user, OP)
- "I can't even change the text colour on the main website page." (u/FamiliarAd4667, free-plan user, OP)
- "it was communicated to me by Beehiiv upfront when I signed up for the service, so cant really be mad about it." (u/Aware-Gene-1473, user)
- "The lowest paid tier that allows you customize is $49 per month." (u/Some_Body684, user)

## E. Editor and test sends
### R20. The New Markdown Editor Sucks (2025-07-16, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1m1g1e1/the_new_markdown_editor_sucks/ | raw/reddit/2025-07-16-beehiiv-1m1g1e1.md | Tags: editor
Summary: An established publisher says a new markdown-style editor turned a 2-minute paste-and-format job into 20 minutes and threatens to cancel. Two sympathetic comments, no staff reply.
- "Beehiiv really dropped the ball on this one. I used to be able to simply copy/paste my text and set the font size." (u/cryptosystemtrader, publisher, OP)
- "Now it's an effing nightmare and what used to take me 2 mins is not taking 20 mins." (u/cryptosystemtrader, publisher, OP)
- "What happened? I have to work on this week's edition tomorrow. Now i'm scared" (u/Enashka_Fr, publisher)

### R21. Customisation is driving me crazy (2025-08-05, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1mieqc3/customisation_is_driving_me_crazy/ | raw/reddit/2025-08-05-beehiiv-1mieqc3.md | Tags: editor, website, onboarding, staff-reply
Summary: A beginner cannot work out why a post preview and the website show different text colours; the answer is that email design and web design are separate settings. Her follow-up asking where the website setting lives has no archived answer.
- "I recently changed my theme's colours (which took like 10 tries because the changes wouldn't load)" (u/merionsart, new writer, OP)
- "I'm a noobie and I'm finding the UI a bit overwhelming, with many different channels for customisation." (u/merionsart, new writer, OP)
- "One is your email design, the other is your web design. The designs are set separately for now." (u/ewhite12, beehiiv staff at the time, inferred)
- "I was trying to find the setting in the website design page, but I couldn’t find it. Can I ask where it is?" (u/merionsart, new writer)

### R22. I have big issues with my mail Beehiiv (2026-02-27, r/Newsletters)
URL: https://www.reddit.com/r/Newsletters/comments/1rfre2w/i_have_big_issues_with_my_mail_beehiiv/ | raw/reddit/2026-02-27-Newsletters-1rfre2w.md | Tags: editor, first-post, deliverability, onboarding
Summary: A pre-launch writer finds that real sends reach a second Gmail but the editor's test email never arrives. Two other users diagnose spam, filters, and DNS; none is staff and no resolution is archived. The OP also says she does not understand what the domain setting does.
- "I'm going to launch a cultural newsletter soon so i'm testing the options on beehiiv with my second google account" (u/Embarrassed-Age888, new writer, OP)
- "that's why the test email function was created but for me that function doesn't work whatever adress mail I put nothing works IDK what to do" (u/Embarrassed-Age888, new writer, OP)
- "I actually don't really understand what the domain name is supposed to do" (u/Embarrassed-Age888, new writer)
- "If normal sends deliver but tests do not, it is probably a product workflow issue, not deliverability." (u/Scared_Eggplant4892, experienced user, not staff-labeled)

### R23. Website editor blues (2026-09-04, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1w7kkfd/website_editor_blues/ | raw/reddit/2026-09-04-beehiiv-1w7kkfd.md | Tags: editor, website, staff-reply, onboarding
Summary: A user rebuilds a site from the "Nova" template after finding no global font control and then hits colour and featured-section bugs. A beehiiv knowledge-base manager replies with the support article and asks for a bug ticket; the OP says he will stop opening tickets.
- "There seems to be no way to change fonts globally." (u/Uosi, publisher, OP)
- "Your creators should be focused on implementing their visions and creating content, not trying to navigate a byzantine UI." (u/Uosi, publisher, OP)
- "What good are 10,000 modular features if it takes 10,000 hours to use them?" (u/Uosi, publisher, OP)
- "The way that you’re describing (changing the theme) IS how you change fonts globally." (u/BeeLenient, beehiiv staff, "I manage the knowledge base for beehiiv")
- "I’m sorry this is happening. It’s not the intended experience." (u/BeeLenient, beehiiv staff)
- "And I’m not opening any more beehiiv support tickets." (u/Uosi, publisher)

## F. Switching and competitor choice (Substack, Kit, Ghost, LinkedIn)
### R24. Why are AI Newsletters on beehiiv moving to Substack? (2025-07-21, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1m57wi5/why_are_ai_newsletters_on_beehiiv_moving_to/ | raw/reddit/2025-07-21-beehiiv-1m57wi5.md | Tags: switching, pricing, staff-reply
Summary: Why large ad-supported AI newsletters left for Substack. Reasons offered: ad-network income falling, Substack's app and network effects, cost, and a paid publisher's login and paywall problems. A handle offering an @beehiiv.com email to fix the login issue appears to be staff.
- "Substack is a social network that happens to send email. Beehiiv is an email newsletter platform." (u/heyJordanParker, user)
- "Biggiest reason I see in the Slack is beehiivs Ad network is not what its used to be or people just not getting sent enough Ad deals." (u/evil326, publisher)
- "I've been having severe issues when my subscribers log in, and sometimes they can't access the content, and other times the paywall doesn't work properly." (u/Sago261, paid-newsletter publisher)
- "I can help determine what's going on with the login issue" (u/flyingGrandma, likely beehiiv staff, replies with a beehiiv.com email address)

### R25. Is beehiiv that bad already compared to substack? (2025-08-07, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1mjzdpz/is_beehiiv_that_bad_already_compared_to_substack/ | raw/reddit/2025-08-07-beehiiv-1mjzdpz.md | Tags: switching, pricing
Summary: A new writer asks if beehiiv is worse than Substack. Replies are mostly positive; the concerns are cost without monetization tools and AI writers moving for community and distribution.
- "It's not bad at all. The only ones commenting only share their negative experience. Majority of beehiiv users are very happy" (u/Sheguey-vara, user)
- "The 30 day trial helps, but then you can use it for free until 1k subs." (u/decebaldecebal, new writer)
- "Really like it but it’s a tad expensive if you aren’t using those." (u/princess_chef, migrator from Substack)
- "Their main feedback is beehiiv lacked community, distribution and app features." (u/BackgroundResult, AI writer)
- "I'm currently loving it so idk why other creators are not." (u/barbariccopywriter, new writer, OP)

### R26. Starting niche B2B newsletter - LinkedIn, Beehiv, or something else? (2026-07-07, r/Newsletters)
URL: https://www.reddit.com/r/Newsletters/comments/1upqzmt/starting_niche_b2b_newsletter_linkedin_beehiv_or/ | raw/reddit/2026-07-07-Newsletters-1upqzmt.md | Tags: switching, first-subscribers, onboarding
Summary: A pre-launch writer with no ad budget asks where to start. Several say start on Substack for organic reach; others say beehiiv and use LinkedIn for traffic. One names the "own your list" point against LinkedIn Newsletters.
- "I have no budget right now to plow into ads to grow subs, so I'm going for organic growth" (u/Western-Ad-5800, would-be writer, OP)
- "No newsletter platforms are even close to beehiiv but start with Substack if you don’t have budget to promote your newsletter." (u/ankydv, user)
- "For organic growth with no ad budget, Substack is probably the easiest starting point." (u/hlassiege, user)
- "Beehiiv is excellent for analytics and growth tooling, but its value really shows once you're actively running referral programs or paid campaigns." (u/hlassiege, user)

### R27. Anyone used Ghost before? How does it stack up against Beehiiv? (2026-07-22, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1v3a4f0/anyone_used_ghost_before_how_does_it_stack_up/ | raw/reddit/2026-07-22-beehiiv-1v3a4f0.md | Tags: switching, editor, website, staff-reply
Summary: A current user asks about Ghost. A former employee says beehiiv wins on every dimension and deliverability does not vary by platform; other users split on cost and the web builder. Another says Ghost has no help with growth and discovery.
- "Deliverability doesn’t change meaningfully from platform to platform." (u/ewhite12, former beehiiv employee per R13 and R14)
- "Bottom line, there’s a reason why the world’s fastest growing media brands are switching to beehiiv’s and not ghost, beehiiv wins across every dimension." (u/ewhite12, former beehiiv employee)
- "They are expensive for what you get, and the web builder is very clunky." (u/moremosby, publisher)
- "I went with beehiiv and love it but who knows maybe beehiiv will jack up prices and enshittificate at some point." (u/Eldona, user who demoed both)
- "i also didn't feel that ghost provided much help with growth/discovery, so if you're not able to bring your own audience, you're going to feel really stuck, having a website/newsletter with 0 readers." (u/Tricky_Trifle_994, heavy beehiiv advocate)

### R28. Switching from Substack to Beehiiv (2026-07-31, r/Newsletters)
URL: https://www.reddit.com/r/Newsletters/comments/1vbonnt/switching_from_substack_to_beehiiv/ | raw/reddit/2026-07-31-Newsletters-1vbonnt.md | Tags: switching, pricing, first-subscribers
Summary: A paid political newsletter migrated from Substack in April and sees no net growth and about three times the paid downgrades. Replies say Substack's discovery drove growth that beehiiv lacks. The OP says he was not part of the decision.
- "we haven't experienced any net growth." (u/DanClarkAlbanyNY, migrator, OP)
- "three times as many downgrades per week as we did on Substack" (u/DanClarkAlbanyNY, migrator, OP)
- "beehiiv doesn't really have that the same way substack does" (u/Alarmed_Mine8645, user)
- "Substack has superior organic reach." (u/PithyCyborg, publisher)

### R29. Which platform is best for start building a newsletter media company? (2026-08-07, r/Newsletters)
URL: https://www.reddit.com/r/Newsletters/comments/1vi8tc5/which_platform_is_best_for_start_building_a/ | raw/reddit/2026-08-07-Newsletters-1vi8tc5.md | Tags: switching, onboarding
Summary: A UK pre-launch publisher compares Beehiiv, Substack, Kit, Ghost and Mailchimp. Most say beehiiv; dissent comes from a Ghost migrator and "Substack for no budget". Several replies are affiliate: a partner link, a commission disclosure, and a review link.
- "If you have money to advertise or the means to promote your newsletter, only then consider using Beehiiv." (u/PithyCyborg, publisher)
- "I recently moved to Ghost because I don't trust Beehiiv's VC-backed future." (u/Elvis_Fu, migrator away from beehiiv)
- "I think beehiiv is the best platform because it has the best options for segmentation, automation and monetisation." (u/Lisa-Writes, three-platform tester)
- "Moved that publication to beehiiv and it has grown quicker." (u/Lisa-Writes, migrator from Substack)
- "My partner link gives you a 14-day trial + 20% off for 3 months" (u/Simple-Leadership606, affiliate)
- "Disclosure: I may earn a commission if you later choose beehiiv." (u/JapanLegible, affiliate)

### R30. substack, beehiiv or ghost? (2026-08-08, r/Newsletters)
URL: https://www.reddit.com/r/Newsletters/comments/1viu7wx/substack_beehiiv_or_ghost/ | raw/reddit/2026-08-08-Newsletters-1viu7wx.md | Tags: switching, first-post
Summary: An author starting a blog-style newsletter weighs three platforms and ends up choosing Substack. Advice: platform matters less than audience plan and a week-one content system. One reply ends in a tool plug (viralhunt.io).
- "I've got a gold medal in overthinking" (u/noveltea_, would-be writer, OP)
- "It doesn’t matter if the substack bubble bursts, it’s a newsletter platform. 90% of your engagement will come off the platform." (u/StuffonBookshelfs, user)
- "Before you pick a platform, do a gut check on what you'd actually write week one, because that decides more than the tool does." (u/TeslaLegacy, user; later reply plugs a paid tool)
- "I get you. I think I'll make the leap via substack and just see where it goes from there." (u/noveltea_, would-be writer, OP)

## G. Breadth and features
### R31. Am I missing features? Not liking (2025-10-26, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1ogmybe/am_i_missing_features_not_liking/ | raw/reddit/2025-10-26-beehiiv-1ogmybe.md | Tags: onboarding, pricing, first-post, staff-reply
Summary: A writer who has not yet released a first issue says SEO and partner features are underwhelming, comments seem missing, and she is considering Substack. A staff account answers each point and invites her to a live "Jumpstart" session for newer users. Another user says one automation requires payment.
- "We haven’t released the first newsletter yet so it wouldn’t be too bad." (u/Affectionate_Eye4073, new writer, OP)
- "Want community/comments but turned on commenting and still can’t see it. Feels very one sided talking at the reader." (u/Affectionate_Eye4073, new writer, OP)
- "commenting should def be possible and this feature is on our radar" (u/buzzbuzzitsconor, beehiiv staff, self-identifies with "our")
- "i host them live and they're geared for newer users." (u/buzzbuzzitsconor, beehiiv staff, about Jumpstart sessions)
- "Can’t even do a single automation without paying." (u/3dgarrr, new writer)

### R32. I'm just not getting the Community feature yet (2026-08-13, r/beehiiv)
URL: https://www.reddit.com/r/beehiiv/comments/1vn937h/im_just_not_getting_the_community_feature_yet/ | raw/reddit/2026-08-13-beehiiv-1vn937h.md | Tags: onboarding, editor, staff-reply
Summary: A publisher tries the new Community feature and cannot see how members would find it, return to it, or want to. The OP tags two staff handles; u/buzzbuzzitsconor (beehiiv staff) replies with tactics and a webinar, and takes badge-colour, auto-feed and comment-editor feedback back to the team. A former employee tells the OP he has not built a community.
- "I don't understand how someone would find it, how they would navigate their way back to it, or most of all why they'd want to." (u/hauteimpact, publisher, OP)
- "It’s not just you." (u/PathToAutonomy, user)
- "What is offered that makes people want to come back?" (u/buzzbuzzitsconor, beehiiv staff)
- "As far as dynamic updates of something like \"Latest Posts\" with an auto-updating feed-- VERY cool idea. Not something that is native right now but let me think on this." (u/buzzbuzzitsconor, beehiiv staff)
- "The text editor for comments needs serious work and fast." (u/hauteimpact, publisher)
- "the website builder is something like Geocities tied to ChatGPT" (u/deez-legumes, user)

## Bottom line

In 32 Reddit threads, the most common worries are growing an audience (10), the website as a gate before writing (7) and account locks with weak support (7). Plan limits or trial clocks hit before the first post in 6 threads. Only 2 threads say "I don't know what to write", even though it is the top survey reason at 31%, because people with no topic rarely post platform questions. None mention writing on a phone.
