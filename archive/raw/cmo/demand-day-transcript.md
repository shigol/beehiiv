# Raw extract

URL: https://docs.google.com/document/d/1fml1aycolRE1FiByLnaBZa_6zooLOmHPYaphoBY1wMw/export?format=txt
Fetched: 2026-11-24 11:28 UTC
HTTP: 200
Method: direct fetch, verbatim visible text (scripts/styles stripped)

---

﻿Demand Day Summit by Demand Collective, Nov 12, 2026: full transcript
Auto-transcribed, so expect some errors in names and terms. Timestamps are from the raw recording, not the YouTube video.
Video: https://youtu.be/cLIeNtnJdO0
[0:00:00] Welcome, everyone.
[0:00:09] Welcome.
[0:00:12] As you're joining, put in the chat who you are and what got you excited about this.
[0:00:18] Should be a good opportunity to meet fellow demand gen nerds who are spending three hours
[0:00:24] on a perfectly good Tuesday listening to other people talk about demand gen.
[0:00:30] So I want to see who's coming.
[0:00:36] James and Jordan, good to see you guys.
[0:00:39] Let's go.
[0:00:49] All right.
[0:00:50] Well, welcome, everyone.
[0:00:52] Thanks for joining.
[0:00:53] I encourage people to treat this as much of an interactive session as possible.
[0:00:58] post in the chat, meet friends, connect with other demand gen nerds, and feel free to ask a lot of
[0:01:04] questions. The speakers can stay after their sessions too. Answer them, and I can always
[0:01:08] point you in the direction of other content that could be useful. But yeah, thank you all for
[0:01:14] joining. I'm going to share a couple of things, and then we can get into our first session.
[0:01:18] so here we go
[0:01:24] so the I wanted to share a little bit before we start about why we do these events
[0:01:34] and the kind of purpose of demand collective I started the community because of people like
[0:01:44] Kevin and what I mean by that is I think two things are true the first is that when I was in
[0:01:49] house doing demand gen and all the people I talked to we want to learn from people not companies so
[0:01:54] like our peers doing the work not like vendors coming up with playbooks and so I want to learn
[0:02:02] from people not companies and then also some of the smartest people like Hannah who's about to
[0:02:06] speak in our next session and many of the speakers today are are too busy doing the work to be
[0:02:11] sharing that stuff publicly on the internet and I've learned a lot from people who do share publicly
[0:02:16] but there's lots of people like Hannah or like Kevin here who are doing amazing demand gen work
[0:02:21] but aren't sharing it publicly and I personally want to learn a lot from them and so that's like
[0:02:25] why I started this community and why we do everything is to learn from these types of people
[0:02:29] and to kind of dig dig dig for the gold that they you know wouldn't be compelled to share and I'll
[0:02:37] do everything I can to like force them to come up on stage and share in front of a bunch of people
[0:02:40] what's working for them with no real benefit to them.
[0:02:43] So that's why we started this.
[0:02:44] If you like this event and this type of content,
[0:02:47] there's a lot more that you might find useful.
[0:02:49] So we write a newsletter.
[0:02:50] It's at demandcollective.substack.com.
[0:02:52] I'll put it in the chat where every single week
[0:02:55] I interview people like these
[0:02:56] and share what's working for them.
[0:02:57] We've done something like 60 plus deep dives so far.
[0:03:01] So you can just give it to Claude
[0:03:02] and have it run some analysis
[0:03:04] and figure out what's useful to you.
[0:03:06] um so yeah please check out our newsletter and then i just wanted to show the agenda
[0:03:14] quickly you can take a screenshot of this if you want it it's all it's in the luma page
[0:03:18] as well um so i'll leave it up for a sec for you to take a screenshot and then we'll go ahead and
[0:03:26] get into our first session lauracid's ai first marketing team how they build agents to run ads
[0:03:30] a website content and more with the incredible Hannah Owen. There is lots of talk about AI
[0:03:38] and marketing. I personally love to see examples of people actually using it and how they're using
[0:03:42] it. And so that's what we have today. Hannah's going to open up the curtain and bring us inside
[0:03:47] her AI first marketing tapes. So Hannah, I'll hand it over to you. Thank you.
[0:03:50] hi everyone super super excited to to chat today um
[0:03:58] eric it says i can't share that's a faux pas don't you think
[0:04:05] i mean i could walk through it i could walk through it but i think people would have a hard
[0:04:11] time following along uh okay one sec this is weird
[0:04:16] oh you should be able to now okay cool
[0:04:24] any luck yes i see it i'm just setting it up real quick
[0:04:34] cool
[0:04:41] all right i think you all can share it i'm gonna assume you can
[0:04:46] or you can see it. Awesome. Cool. So I'm Hannah. I am from Laura Key. I work in growth marketing
[0:04:54] there. I've been in like B2B tech growth marketing demand gen, whatever we feel like calling it for
[0:05:01] the day for the past 10 years or so. I'm going to walk through how we have systems set up in
[0:05:09] marketing. And then I'll dive into one specifically for paid ads as an example.
[0:05:19] So before I came to Laura Key, I kind of thought about AI, what I would call like the normal way,
[0:05:25] the way a lot of people think about it. You know, you go to chat GPT or Claude,
[0:05:30] you ask a question, you ask for insights or trends from a certain data source, Google sheet.
[0:05:36] you're kind of asking it, guiding it along the way. And when I joined Laura Key, they were like,
[0:05:43] hey, there's so much more you can do. That's kind of like the old way to think about it.
[0:05:49] And so our whole team, just for reference, works out of Cloud Code. Everything connects to it,
[0:05:55] all of our tech that we use, everything. When we consider new tech, the first question is,
[0:06:01] can I hook it up into clog code? And that's so you don't have to open every tool. You're working
[0:06:07] in one area, your terminal. I use warp, but same thing. And that's what I would call stage two.
[0:06:15] You connect everything and you work inside of one view. And it makes everything a lot faster.
[0:06:24] And I would say likely a lot of the people here and most marketers probably in B2B tech are moving
[0:06:30] into stage two and trying to get to stage three, which is the delegate stage.
[0:06:36] And this is where our CEO at Luriki, his name Steve, has really pushed us saying like,
[0:06:41] we need to build systems, agents, teams of agents, co-workers that take things off your
[0:06:48] plate that you don't actually need a person to do, whether it's because it's scheduled
[0:06:53] or an automated thing that can be done.
[0:06:56] And then it surfaces those things that have already been done while you weren't working for when you log on and you can check them, make your decisions, obviously do your due diligence.
[0:07:10] So that was my inflection point.
[0:07:15] Just to like get this part out of the way, the safety part of it.
[0:07:19] We have a lot of guardrails at Laura Key, people much smarter than me set that up so that we're following all the rules that we need to follow.
[0:07:29] I feel like a lawyer or a doctor, but like obviously just check with your security team before you start doing these things.
[0:07:35] I am not the expert there.
[0:07:39] But generally, when you have your agents working, they propose things to you, like I said, and then you approve them and review them.
[0:07:48] any keys like security keys, API keys, secrets stay out of that code. I would put it in a password
[0:07:58] manager, like one password or something so that it's very safe. Customer data has its own rules.
[0:08:04] Like I said, there's people much farther than me that set that up so that we aren't doing anything
[0:08:09] with data we're not supposed to. And then publishing things, for instance, you know,
[0:08:15] publishing to your CEO's or leadership's personal profile or even, you know, your company, social
[0:08:22] channels, things like that, having a checkpoint in there so that anyone can go through their review,
[0:08:29] pull if they need to. So what are the systems that we've built at Lower Key?
[0:08:36] We have our website. We have AEO, a content system, daily ops and paid ads. And like I said,
[0:08:46] I'll dive into paid ads a little more. But these are the systems that we have working across the
[0:08:54] marketing team. Everyone on the marketing team is a part of this. A lot of times when building a
[0:08:59] system, there is multiple people involved. And so I can't take credit for all of these. I did not
[0:09:05] build all of these, but our team has been great about working on them. And at Lorkey in general,
[0:09:11] we work in public. And so we can ask engineers or people from product or really anyone,
[0:09:19] even our CEO will give us input on systems and outputs that we have.
[0:09:26] So diving into our website system, we kind of have the old way and the new way. So animation
[0:09:34] and images. And I'm sure a lot of you feel this pain still sometimes creative was really hard
[0:09:40] for AI. It would make up your logo. It would do a lot of crazy things. And so building
[0:09:49] a way to surface product related images was a big ask. So this includes static images,
[0:09:59] but also animations. So we have a cloud skill that reads code from our product and first design.
[0:10:07] And these makes the animations grounded in the real product. So we don't have to like ask or wait
[0:10:13] on for product or engineering to create something for us or give us access to something that we need.
[0:10:20] The same is true, like down the list. So keeping, you know, one brand system, we're able to
[0:10:28] use the product, which has its own kind of brand system. And then we have our marketing brand
[0:10:33] system and we're able to create these images for ads or emails or whatever it might be.
[0:10:39] So that it's accurate and reflecting. For AEO, this is a big one. I know a lot of people talk
[0:10:48] about this and everyone, we're still all figuring it out. We use Peak AI specifically to track
[0:10:56] prompts across different AI platforms and against our competitors. When a topic shows as weak,
[0:11:03] an agent picks it up, reads the pages that the engine is citing, and then writes a brief.
[0:11:12] Then a human steps in and approves the brief or goes back to it and says, hey, you need to
[0:11:18] fix XYZ. Then the articles get drafted as a V1. Again, you work with the agent to kind of make
[0:11:26] sure what we're saying is accurate. We're not surfacing anything that's incorrect or old.
[0:11:32] And then once that gets approved, it gets published. An agent publishes it to our CMS
[0:11:37] and submits it to Google. And so once it's automated, it's largely, or once it's set up,
[0:11:44] it's largely automated. The check is we have a field on our meeting booker that says,
[0:11:53] how did you hear about us? And oftentimes that's where people are citing the actual AI. Usually
[0:11:59] it's Claude or ChatGPT saying that's how they heard about us. And so that's a good way to track
[0:12:06] that. But you can also see in PKI, like how often you show up, what place you show up compared to
[0:12:11] your competitors. Our content machine or marketing machine, as we call it. This is just one example.
[0:12:23] You can do this for lots of different types of content, but this was a more simple version that
[0:12:28] we could walk through. But it surfaces different things that you would want in your content
[0:12:35] calendar. So for instance, this is a new person joining the team that we would want to announce
[0:12:41] through social of the leader and also the Lorakeet social channels. So it picks that up,
[0:12:50] drafts the image as well as the text to go along with it. It surfaces that to the manager or the
[0:13:00] person that that person reports to so that they can share it as well. We make edits. Usually we
[0:13:08] share, you know, like a fun fact about them. And then once it's approved, it is scheduled.
[0:13:19] We use Buffer, like I said, it's scheduled in Buffer. You can also, you know, deny it,
[0:13:25] ask it to go back and change things.
[0:13:27] Sometimes AI can surface some weird insights.
[0:13:31] But this all happens in a place where everyone is.
[0:13:34] So for us, that's Slack
[0:13:36] and makes it really easy to go back and forth.
[0:13:42] And I saw some questions.
[0:13:44] I'll share my deck.
[0:13:45] I can't speak for everyone else.
[0:13:50] Reports.
[0:13:50] Action recordings will be shared.
[0:13:52] in breaking news this webinar will be recorded okay go ahead
[0:13:57] um reports is another type of content that we have a system built around it's
[0:14:04] separate a little bit from the marketing machine um but this is uh where we surface um
[0:14:12] if insights are going to be really relevant to us or important or if people aren't talking about it
[0:14:18] yet. So it's like, hey, you have a lot of customers asking these types of questions,
[0:14:24] like maybe we should do a survey on this and write a report. It connects, it does the survey
[0:14:31] and gains the insights and then connects to our design system. So everything's on brand, obviously.
[0:14:37] It surfaces the like key takeaways based on the data that you get. And then helps design the PDF,
[0:14:47] the blog, the long form page, we don't get anything. So people can request a PDF and it
[0:14:53] sends that and also designs the email and sets up the entire system. You can see an example of this
[0:14:59] on our website, which is laurakeetcx.ai slash content. It has several reports in there. You
[0:15:06] can see an example. And this has been really helpful. Reports are very like trendy right now,
[0:15:12] I guess I would say people want to surface insights that are relevant to them. And with AI,
[0:15:19] it has become a much lower barrier to do so. This is a fun one. This is the first thing that I built,
[0:15:28] first system I built at Lorikey. And it was really just to help me stay on track.
[0:15:35] So I have a daily ops system. It has a morning briefing. It also has an end of day summary.
[0:15:41] And this is how I track like everything I'm doing, where I've stopped for the day and where I need to pick up. Also, Laura Key is across the globe. So a lot of my coworkers live in Australia, which is the exact opposite time zone, essentially, as me.
[0:15:57] So when I'm sleeping, they're working.
[0:16:00] And a lot of times we hand things off.
[0:16:01] And so this is a good way to give them context of what I've been doing.
[0:16:05] If they need to pick something up or if they have a question, they can surface that data
[0:16:09] on their own.
[0:16:12] So it logs what I finished the day before, what I need to prioritize, what's coming up,
[0:16:20] what's been assigned to me, anything that's blocked.
[0:16:23] It also surfaces that in a Slack channel.
[0:16:26] so anyone can see like what I'm doing or up to.
[0:16:30] And like I said, it tracks work across different projects, tactics, campaigns.
[0:16:36] I specifically, or Laura Kate specifically uses linear,
[0:16:39] but you could do this in pretty much any like tracking project management tool, I would guess.
[0:16:45] And then this can be helpful around review time
[0:16:48] because then it's like tracked what you've done.
[0:16:50] It also has the success of that as well.
[0:16:53] So I really like this.
[0:16:55] It's helpful for me.
[0:16:56] All right. So I just went through like a lot of different systems, gave you a general overview of them, but I'm going to dive into the paid ads team. This is my favorite thing I built. And so we have about six ad channels that we use and logging into each one, figuring out the insights of each thing, the changes you need to make.
[0:17:19] that can take a lot of time. So I wanted to really take my time on actually what I wanted to make,
[0:17:25] the decisions that I wanted to make versus like figuring out the data behind that.
[0:17:32] So how I built this, which I think can be helpful for anything, not just paid ads, but
[0:17:38] it's what I call data dumping or vomiting, however you want to say it. I use Granola,
[0:17:45] You can use Whisperflow.
[0:17:46] And then I think Claude has its own like native voice to text thing in there.
[0:17:53] And I just talked through it.
[0:17:55] Like I would explain it to a coworker in depth, like my ideas, what I've seen, what's interesting.
[0:18:01] And all of the insights, different companies that have done something similar.
[0:18:09] And then start that off as like the foundation of building it.
[0:18:15] So the team is organized under a shared brain, and then there's an agent for each channel.
[0:18:23] And then there's a team lead of all of them. And the team lead is like the really important part.
[0:18:27] I think a lot of people probably built an agent or tried to build an agent. But having the manager
[0:18:33] surface everything to you as one person, it's just like people, right? It's a lot easier to
[0:18:39] work with one person than it is to try and, um, chase after six people. So, um, the team lead is
[0:18:45] the, the, the biggest, um, learning here. I can't take credit for that. An engineer, uh, recommended
[0:18:51] it to me and it's been awesome. Um, so that team lane manages all the reports from the different
[0:18:57] channels. And then, uh, every Thursday I get a recommendation to me on all the channels,
[0:19:04] changes I should make big things I need to look at if something's wrong or something's going really
[0:19:10] well it offers ideas but I am the one who approves it doesn't do anything and then
[0:19:17] in terms of budget I have it set where it can't change budget I will have to go in and do that
[0:19:24] or I do it separately so with outside of the paid ads team and then every learning and every
[0:19:32] like response I give. It keeps that and then learns it for next time. So I never have to give
[0:19:37] the same thing over and over again. I was in the beginning finding myself having to do that a lot.
[0:19:44] And so that was something I added in. Like I said, every channel keeps its own memory
[0:19:52] specifically to that channel so that they only worry about themselves. Each channel is totally
[0:19:57] different. So, you know, like Reddit compared to Google, completely different. And it's been
[0:20:02] really helpful having them be the expert in their own channel. This is an example of the report.
[0:20:12] We use Notion. Cloud outputs really well to Notion. But it gives me insights and proposals
[0:20:19] and ranks them based on the change it would make for what the goals are. So meetings or MQLs or
[0:20:27] whatever your goals are. And then it also gives me an overview to spend to make sure that I'm
[0:20:34] keeping spend top of mind. So I'm not going over or completely under when I'm making changes.
[0:20:46] Something to take away is just remember that like AI can't compete with your brain. You are the
[0:20:53] expert, you've learned things over a long period of time. And AI can sound super confident,
[0:21:00] but if you test it on that, a lot of times it can come back with a wild insights. Everyone knows
[0:21:08] you could dump a million dollars into something and get a lot of leads, but like, would they be
[0:21:12] good leads, right? So always be checking, you're the expert, you're the leader of your team.
[0:21:23] Our CEO talks about meat brain and meat hands, which is when you're doing things manually on your own. And that has been really helpful to think about like what you're actually going to do manually versus what you're going to let your agents run.
[0:21:37] um so you know let your agents run things like pulling data um analyzing data giving you um
[0:21:46] suggested insights or things that it thinks you should do um and then any basically anything it
[0:21:54] can run without you being involved like you not having to be there then you want to make sure that
[0:21:59] you're um reading those insights and takeaways making sure they make sense um any call like I
[0:22:06] said that moves a budget, ideas for new experience or experiments. So these are some things that
[0:22:16] haven't worked yet. Agents can't fix missing data or incorrect data. So if your CRM isn't correct,
[0:22:24] or if your tracking isn't correct, it's not going to be able to provide you the insights that you
[0:22:28] actually need. Local jobs. In the beginning, I set everything up on my laptop and quickly learned
[0:22:36] that if my laptop wasn't on or if it was closed, it wasn't going to run. So making sure you learn
[0:22:44] how to do a routine or have cloud agents is going to be helpful. But when you're going from zero to
[0:22:52] one, a local job is totally fine. Local meaning on your laptop. And then tools without an API or
[0:23:00] MCP are quite fragile. Usually you're like doing a workaround or using like a Chrome window and
[0:23:06] that can break and it really needs you to be like there during the entire process. And so
[0:23:10] making sure that you're always on your tools if they don't have an API or MCP,
[0:23:17] letting them know that that's very important to you. And this is the last slide. So mistakes that
[0:23:25] I made, I would say in the beginning, I had to add in a step to ensure that when I was
[0:23:33] launching new campaigns that I had to check to make sure that the conversion for that
[0:23:39] campaign was set up correctly.
[0:23:40] You can launch a campaign, but if you're not tracking the right thing, your agent's not
[0:23:45] going to know what your goal is.
[0:23:48] Like I said in the last slide, building things to run on my laptop if I was traveling or
[0:23:54] if it was closed or, you know, if something happened, um, the, uh, run would fail. And so
[0:24:00] I would have to redo it. Um, and then the last mistake I made was, um, I trusted a rebuild without
[0:24:08] checking it. So I had an agent rebuild a report from copy that was approved. Um, but it dropped
[0:24:16] a stat and sometimes it can make mistakes. And, um, so just making sure that you're triple checking
[0:24:22] things, especially when it's content like a report or data heavy.
[0:24:28] All right.
[0:24:29] That was everything.
[0:24:29] I'm sure there's questions in the chat and I, when I get off stage, I will go answer all
[0:24:34] those, but thank you everyone.
[0:24:38] Great job.
[0:24:39] That was, that was, that was awesome.
[0:24:41] Super concise, very detailed.
[0:24:44] Let's get some ratings in the chat for Hannah.
[0:24:47] It was a one out of 10 score for this session.
[0:24:50] Thank you.
[0:24:52] I hope that stars.
[0:24:55] Let's go.
[0:24:55] Lots of 11 out of 10s.
[0:24:57] 10 out of 10s.
[0:24:58] Amazing.
[0:24:59] Sweet.
[0:24:59] Well, thank you, Hannah.
[0:25:00] I'm dropping Hannah's LinkedIn in the chat here, everyone.
[0:25:03] I'd encourage you to connect with her.
[0:25:05] Hannah's also in our Slack community, private Slack group for in-house demand gen leaders.
[0:25:10] And if you want to ask her more questions about AI builds or compare notes with her,
[0:25:14] then I'd recommend joining the Slack to do that as well.
[0:25:18] I'm going to go ahead and
[0:25:19] pop hand it down to an
[0:25:21] attendee here
[0:25:24] okay that was a great session
[0:25:29] we got a lot of other
[0:25:32] great sessions coming
[0:25:33] I don't know if you noticed but
[0:25:35] this whole thing was free
[0:25:38] you didn't have to pay any money for all these sessions
[0:25:39] the reason it's free is because of our
[0:25:42] amazing sponsors so in order to
[0:25:43] keep it free I have to give them a quick plug
[0:25:45] and ask for you guys to become leads one time
[0:25:47] and then the rest of the session will be free.
[0:25:50] So I'm going to share a little bit about our sponsors.
[0:25:52] If you are interested in any of these,
[0:25:53] just respond to this poll
[0:25:54] and I'll follow up with you
[0:25:56] to get you in touch with them.
[0:25:58] I will follow up.
[0:26:00] So you don't need to worry
[0:26:03] about getting pitch slapped or anything.
[0:26:04] I'll make sure that the intro
[0:26:06] is as useful as possible.
[0:26:09] So here's the poll.
[0:26:10] Our sponsors are CaliberMind,
[0:26:12] which they've solved attribution
[0:26:13] for any type of enterprise complexity,
[0:26:16] attribution and marketing analytics.
[0:26:17] Docket are the best inbound AI agents and avatars to engage website visitors 24 seven.
[0:26:23] If you're on qualified or another alternative, you should definitely check out Docket for a couple of reasons I can share if you're interested.
[0:26:31] Scratch, optimize your site and content for high agents browse.
[0:26:35] Vector, they're like a modern AI first, six cents or demand base.
[0:26:40] ABM that finally works the way you thought it would.
[0:26:43] Super interesting with a bunch of the modern signals and white box scoring that you look for out of ABM.
[0:26:47] And then finally, Wildcard, insanely, insanely personalized one-to-one AVM and gifting that's impossible to ignore.
[0:26:54] They will do deep research on your target prospects and send them ridiculously personalized gifts.
[0:27:00] And those gifts usually convert to like 40% to booked meetings.
[0:27:03] So if you have a list of cold accounts you need to get into with really high ACVs, check out Wildcard.
[0:27:08] These are our sponsors.
[0:27:09] Go ahead and fill out the poll if you'd like an intro.
[0:27:12] And now we're on to our next session.
[0:27:17] which is how ChainGuard got marketing to work for their I don't trust marketers,
[0:27:24] ICP, which is CISOs, and engineering leaders,
[0:27:27] a very low-trust audience that takes a lot of high-quality marketing to break through,
[0:27:33] and they've done a lot of that really high-quality marketing.
[0:27:35] They're growing incredibly quickly, and Molly and Jonathan are really, really smart.
[0:27:39] So I'm excited.
[0:27:40] Bring them on stage right now, and then we'll hand them the mic.
[0:27:47] What's up, Molly?
[0:28:03] Hi.
[0:28:04] How's it going?
[0:28:06] Good.
[0:28:06] How are you?
[0:28:07] I'm excited for this session.
[0:28:10] It seems like the people are excited, too.
[0:28:13] A lot of similar ICP...
[0:28:15] I don't know how you would phrase that.
[0:28:20] Anyways, all right.
[0:28:21] I will give the mic to you guys.
[0:28:22] Thank you.
[0:28:23] Take it away.
[0:28:25] All right.
[0:28:28] Let me go ahead and share my screen here.
[0:28:41] All right.
[0:28:42] Cool.
[0:28:42] So thank you all for joining us today.
[0:28:46] I'm Molly McCarthy.
[0:28:47] I'm the Senior Integrated Campaigns Manager at Chain Guard.
[0:28:50] I have Jonathan joining me here too as well.
[0:28:53] If you want to introduce yourself, Jonathan.
[0:28:54] Hi, everyone.
[0:28:55] I'm Jonathan Santiago down in San Antonio, Texas.
[0:28:59] And I help lead field marketing for Chain Guard.
[0:29:04] Yeah, so together, Jonathan and I are going to share some tips and tricks that we found
[0:29:09] along the way here that do get the attention of some of the hardest people to get attention
[0:29:15] of, CISOs and engineering leaders.
[0:29:22] I've been with Chain Guard here for about two and a half years.
[0:29:24] We've seen some pretty incredible growth over that time.
[0:29:28] We have over 700 customers today, some really cool logos and a lot of really cool logos
[0:29:32] that we are unable to share as well.
[0:29:35] But it hasn't necessarily been easy.
[0:29:37] It's come with a lot of experimentation and a lot of different marketing tactics to reach this audience.
[0:29:48] As I said prior, CISOs are some of the hardest people to get in front of, and not just because of their personality traits, but something that like Chain Guard's brand is around being secure by default.
[0:30:01] a CISO is skeptical by default. So they're very hard to not only get them to respond,
[0:30:07] but actually trust what's coming out of your mouth or out of your marketing as well.
[0:30:14] And I think Hannah, you know, talked a lot about, you know, the AI of it all right now.
[0:30:19] A lot of things that don't work, as we all know, just sending and creating a cloud prompt,
[0:30:24] a cloud email isn't going to get their attention. Neither are is the personalization of variables
[0:30:30] enough anymore. And we're also finding it doesn't even really matter to talk to the role in general,
[0:30:35] where we've seen a lot of success is really building our outreach and our marketing around
[0:30:43] like the specific account, their tech stack, the moment. If you're familiar with security,
[0:30:49] honestly, even if you're not, it's become pretty mainstream, all of the supply chain attacks and
[0:30:54] things that have been going on. It's really important to talk to what's going on, but also
[0:30:58] not ambulance chasing. So we've really tried to walk that fine line of, you know, being in the
[0:31:05] moment and reaching out. And then we'll talk to a lot of our ridiculously personal one-to-one
[0:31:10] that isn't necessarily quick, but it is a quality over quantity approach that really does work for
[0:31:18] us. And today we're going to talk to how we've done this in four different ways. I'm going to
[0:31:24] pass it to Jonathan to talk through some in-person and virtual events that we've done.
[0:31:29] I'll take it from there to talk about some really cool personalized gifting we've done.
[0:31:35] And then I'll wrap it up with how we've tied a lot of this together with our first ABM program
[0:31:40] here at Chain Guard that we've seen a lot of success with. So I will pass it over to you,
[0:31:46] Jonathan. Amazing. Thank you, Molly. So I wanted to highlight a couple of our field marketing
[0:31:52] events. These two were really fun to do this year. The first one was an in-person one. It was
[0:31:59] very relevant to this year, you know, World Cup. So we did a World Cup little roadshow.
[0:32:07] And to do this, you know, to do any type of event, it comes down to like three big things,
[0:32:13] strategy, planning, and execution. So let's get into it. We knew we wanted to break into these
[0:32:19] tier one accounts. We kind of listed our big four tier one cities. We wanted to do these around.
[0:32:27] And it's very hard, you know, to go after these key decision makers within our ICP. We're not the
[0:32:34] only ones, you know, going after these people. So we wanted to come up with a creative event,
[0:32:39] which is why we went with World Cup. So we took this marquee event, you know, we wanted them to
[0:32:46] have executive face time as well. And World Cup, for those of you who don't know, it happens like
[0:32:53] different places every four years. So the last time it happened in the US, I believe was like 32
[0:32:59] years ago. So truly like a once in a lifetime experience for some of these soccer fans,
[0:33:04] they may not get to attend a World Cup event, you know, again, in their life, unless they travel
[0:33:10] outside the country. And a big key piece of this was launching early. So all those details combined
[0:33:19] really helped us get the right people in the room. Pre-event, you know, we worked with our
[0:33:26] executives as well as their sales teams to do nominations in waves, as well as like ghost
[0:33:34] invites from our executives. So it felt more peer-to-peer, it felt more natural, less salesy.
[0:33:40] As people registered, you know, we wanted to make this event special.
[0:33:45] We weren't the only ones with World Cup suites.
[0:33:48] You know, a lot of other companies out there have that as well.
[0:33:51] So we wanted to add some like a little extra cherry on top.
[0:33:55] So we sent everybody like a VIP mailer pre-event.
[0:34:00] And so this served as like our big chain guard branding moment.
[0:34:03] It was like a little purple pictured there, a soccer box with an official World Cup ball, as well as like a little branded chain guard charger.
[0:34:16] So this also included a note from our executives who were attending the different World Cup matches.
[0:34:25] And it wasn't anything salesy. It was more of, hey, we'll see you at the pitch. We'll see you at the suite.
[0:34:30] Can't wait to meet you in person.
[0:34:32] so again it felt natural not too pushy and a lot of people you know they felt obligated to attend
[0:34:41] or to reply to these since they were getting a gift out of it and just post event for these
[0:34:48] we also followed up with ghost notes again from the executives who attended thanking everybody
[0:34:54] and ceasing the AE so post event it felt again natural like we're handing off the conversation
[0:35:01] instead of the event happening, a couple days passes,
[0:35:05] and then now we have like AEs, BDRs trying to reach out
[0:35:08] to these different folks that attended.
[0:35:13] So again, as I mentioned, you know, you look at some of the pictures here,
[0:35:19] the World Cup suites, you don't really see a lot of branding,
[0:35:23] and that was intentional.
[0:35:24] You know, we didn't want this to feel like another vendor event.
[0:35:28] We wanted this to feel very peer-to-peer.
[0:35:33] Our executives were there as well, and we kind of just let the photos speak for themselves.
[0:35:39] The brand really showed up in the details before and after, not the agenda day of.
[0:35:46] If you go to the next slide, we get some people posted it, highlighting some really cool stuff.
[0:35:53] So we didn't ask anyone to post anything or take any pictures.
[0:35:56] Everything was very organic.
[0:35:58] So when you put together a really detailed event, you know, people feel or people feel inclined to, you know, take pictures.
[0:36:10] And again, it was a once in a lifetime thing.
[0:36:14] The pre-event mailers, as I kind of mentioned before, kind of held people accountable.
[0:36:19] When somebody gets a physical gift, you know, they feel like they should at least take a call.
[0:36:24] So we did have like a lot of pre-event meetings beforehand.
[0:36:27] And even if they couldn't make the event, they still were taking the meeting, which was great.
[0:36:33] And based on all those details packaged together, this was our highest net new PG in-person event of the year.
[0:36:43] So if you go to the next slide, more about branding.
[0:36:48] So for me, I try to do a lot of branding.
[0:36:53] It does matter.
[0:36:54] Again, you don't know what people are going to take pictures of and post online.
[0:36:58] So you want all the details.
[0:37:01] You want every touch to be photo worthy.
[0:37:05] But that said, you don't have to break the budget, so to speak.
[0:37:09] I know for F1 in Austin recently, there was a lot of different packages we could have done.
[0:37:15] And we decided to go with the brand rails.
[0:37:17] That's something that's right in front of our guest that they're going to see all day for all three days.
[0:37:22] chain guard when they look down. At a golf event recently, we did custom cigars. Again,
[0:37:30] it's something different. We wanted to stand out. A lot of people hand out golf balls or little
[0:37:34] plushies. Not everyone's handing out cigars. So we wanted to add that little detail, mix it up.
[0:37:41] Don't be afraid to try new things is what I'm saying. We do a lot of celebrity chef dinners
[0:37:46] as well. Again, we took one piece and that one piece was, hey, this time we want to do branded
[0:37:54] aprons. Everyone's wearing their aprons. A lot of people take pictures with the different
[0:37:58] celebrity chef at these events. So in some ways it's kind of free branding as they take that
[0:38:04] picture, as they post their pictures online. And then the last thing again is that executive note.
[0:38:10] So this is probably one of the more cost-efficient things to do.
[0:38:17] A note from an executive means a lot to some people.
[0:38:20] Again, it's very peer-to-peer.
[0:38:23] You don't have to sell them there.
[0:38:25] It's more of let's connect and have a conversation like two humans.
[0:38:29] And then if you go to the next slide, I'm going to highlight a virtual event we did recently.
[0:38:36] so a lot of people say you know virtual events are dead like nobody's doing those anyone anymore
[0:38:44] it's not covid uh but my opinion on that is i think like boring virtual events are dead so we
[0:38:50] wanted to do a virtual event with the twist um so not everybody can attend the world cup matches
[0:38:57] the f1 game or the football games uh so we wanted to do a virtual event um and this virtual
[0:39:06] event had a 30-minute guided tequila tasting as well as a 30-minute fireside chat with a highlighted
[0:39:12] customer speaker. To get the people in the room, you know, we send different personal invites based
[0:39:19] on their titles with a variety of messaging. We also, internally, we love a little competition.
[0:39:26] So we spiff both our AEs and our BDRs, you know, the highest person or the person with the most
[0:39:34] registrants based on for AE and BDR.
[0:39:39] They were able to get a kit as well as like a little cash prize.
[0:39:43] So it did stem a lot of competition internally.
[0:39:48] Everybody likes to see their name on the leaderboard.
[0:39:49] Everybody likes to compete, especially those sales titles.
[0:39:54] And as a result, you know,
[0:39:56] this was our highest NetNew PG virtual event of the year.
[0:40:01] and I'll go a little bit more into the details as to why.
[0:40:06] I think the biggest thing here is there's three ingredients
[0:40:10] and you need all three.
[0:40:12] The most important is the customer speaker.
[0:40:15] It's one thing to have sales speak.
[0:40:17] It's one thing to have an exec speak.
[0:40:19] It's a whole nother thing to have a customer speaker
[0:40:23] highlight where they were and where they are afterwards
[0:40:27] after buying your product.
[0:40:29] So that was super important to us. A relevant topic that applies to the titles you're going after. I know SolarWinds have their secured by design and we're more don't start left or don't shift, start left.
[0:40:45] um so these are two things that resonate you know with the titles we're going after
[0:40:50] and by you know including solar winds um topic as well we kind of show where we fit
[0:40:58] in their stack instead of you know just pitching uh our product um you know what got people in the
[0:41:05] room obviously it's a virtual event um but getting something out of it so they got a kid straight to
[0:41:12] their door. It was very interactive. You know, our mixologist, he made a lot of fun techie jokes
[0:41:17] throughout. He felt people make people feel comfortable for those who didn't drink. You know,
[0:41:22] we had mocktails as well. So a lot of people stayed and asked questions beyond the full hour as well.
[0:41:32] Yeah, if you go to the next slide, we'll see here that internally, you know, again,
[0:41:39] and we're all about competition.
[0:41:41] So we have an internal Slack channel
[0:41:44] that kind of tracks all the meetings
[0:41:46] from every event we do.
[0:41:49] So in terms of budget,
[0:41:51] this is probably, again,
[0:41:52] the most cost efficient thing you can do.
[0:41:54] It probably has the highest impact.
[0:41:57] And it's just highlighting internal stuff,
[0:41:59] getting everybody on the same page,
[0:42:01] rep name, account, persona,
[0:42:04] and one line that worked maybe
[0:42:06] as they're like getting these meetings.
[0:42:09] momentum built before the event, BDRs, you know, as someone who started their career as a BDR as well,
[0:42:16] it's one of the hardest jobs out there, right? You're cold calling all day, smile, dial. So they
[0:42:22] rarely get like public recognition. So this kind of gave them a stage, this highlighted their hard
[0:42:29] work, and it really kind of encouraged them to do more of it. They also shared like what was working.
[0:42:36] So, you know, it's one thing to meet weekly or have sales enablement calls, but it's even better to just paste what is working.
[0:42:44] What's the message that's resonating with people, say, day of if they got three meetings?
[0:42:49] That way people can quickly apply it.
[0:42:53] Again, biggest thing for field, and I feel like the biggest highlight, if you take one thing away, is to, again, plan early and lean into a variety of events.
[0:43:03] I know here highlighted Pat, he wanted initially this guy to go to our Nuggets game, couldn't work out for him. So he was invited to our DevSecOps on the rocks. I always tell the BDRs, you know, try to give them that choice of, hey, does this event work or this one? That way they feel obligated to say like, oh, F1 won't work, but the virtual event will. Nowhere are they saying no. So they are going to something. It's leading to something.
[0:43:33] But yes, so that same playbook works beyond tequila.
[0:43:37] And we'll go into the next slide and I'll hand it back to Molly.
[0:43:43] Yeah, so as Jonathan was kind of saying, it's great to have some of these events.
[0:43:49] Always in your back pocket for when the in-person events like don't work for someone you're trying to invite.
[0:43:55] We'll do segment specific events.
[0:43:57] I don't know about you guys, but at a lot of companies I've been at, the commercial team doesn't necessarily always get a whole lot of marketing love and dollars.
[0:44:05] So every so often we'll put together events for them that are specific to their segment.
[0:44:10] Bringing in customers, as Jonathan said, is so important.
[0:44:13] Nobody sells better for your company than a customer.
[0:44:17] So we'll do low cost virtual events that they can lean into.
[0:44:22] I also recommend experimenting with events that don't have alcohol.
[0:44:26] alcohol is so tried and true devsec ops on the rocks is was a hit and our whiskey events continue
[0:44:31] to be as well but do things that are timely like summer and grilling we did a smash burger event
[0:44:37] with the food network chef this summer actually did it alongside jonathan um i've never seen a
[0:44:42] more engaged chat box um and people really appreciated being invited to something different
[0:44:47] so don't be afraid to experiment and try other really cool virtual events because like jonathan
[0:44:52] said virtual events might be dead when they're boring, but when you do add a fun element,
[0:44:59] it gets the attention of those that you're trying to invite.
[0:45:05] The third campaign I want to speak to quickly is Wildcard. I'll explain some of these campaigns and
[0:45:10] what all these pictures are, but we do partner very closely with Wildcard, and we've seen a lot
[0:45:17] of success with them. So we have gotten about a 25% meeting conversion rate and our opportunities
[0:45:23] usually start around 175K. I will say we're usually targeting some pretty large enterprise
[0:45:30] companies. So a lot of times these opportunity values increase tremendously as conversations go on.
[0:45:40] How we've done this is we actually went to wildcard because we originally
[0:45:45] tried a holiday mailer last year that didn't go so well. We were shipping to houses of our
[0:45:52] recipients. And again, we're selling to security. There were a handful of people who didn't
[0:45:57] necessarily appreciate getting that random gift to their doorstep. So we did bring in wildcard
[0:46:06] because they do it with such a thoughtful approach. And it isn't just a one size fits all
[0:46:11] gift, they're researching every single person that you are wanting to target. And they're giving us
[0:46:18] something I always think of what Alice, the gifting vendor used to say is, what do they do
[0:46:23] in their five to nine, not during their nine to five. And that's kind of what wildcard does,
[0:46:29] is they figure out like, what is that person's personal interest? What are they passionate about?
[0:46:33] And every single gift is unique. So I really can't, I'm not trying to sell for wildcard,
[0:46:39] but they really are, have opened doors for us at some of the largest accounts that we have never
[0:46:44] once been able to get a response from. And some of these are, for example, this was to somebody
[0:46:52] in Europe in Switzerland. He's really into Honda Japanese bikes. And I feel like this is a good
[0:46:57] example of your gifts don't have to be extravagant. They don't have to cost you a million dollars.
[0:47:02] He was super impressed that we knew of a screwdriver that was specific to Japanese
[0:47:07] bikes. So that got a response there. We reached out to another banking executive who actually
[0:47:14] responded to us before the AE even had a chance to reach out to her about these really high-tech
[0:47:20] goggles that we sent her and that she just said she's never been asked for 20 minutes in such a
[0:47:26] great and cool way. And this is my personal favorite, somebody who both loved John Deere
[0:47:33] and custom lamps. And so we tied those together and sent him a John Deere lamp. This person got
[0:47:40] on a call, the CISO, basically saying, he's like, congratulations, I only take two to three vendor
[0:47:45] meetings all year round, and you are one of them. I've never basically had such a cool way for
[0:47:51] someone to reach out to me. So really cool and thoughtful gifts go a long way. Which also leads
[0:48:01] me too. We've had a handful of tactics that work out really well for us. In Q2, we started to see
[0:48:08] a lot of success within banks. And so we wanted to package all this together because leadership said
[0:48:13] we're going to be targeting banks. So that is what we did. We put together a handful of tactics that
[0:48:19] are tried and true, but the sales team generally had to go through a whole lot of stopgates,
[0:48:23] had to get a lot of approvals to make any of this happen. So we selected a handful of accounts to
[0:48:28] go after with kind of all facets of marketing, out of home, digital events, outbound, direct mail.
[0:48:37] So basically, we threw the kitchen sink at them. It was very manual. It has been manual for the
[0:48:41] last eight weeks, but we've seen a lot of success. And the AEs love when they are selected for
[0:48:47] programs like this. We really hype this up because it is something from our CEO down that has gotten
[0:48:54] so much support and they have had access to tactics that they wouldn't have had prior.
[0:49:01] So we leaned into our investor team. You can see an example of an email here who got us connected
[0:49:07] with a massive EMEA bank that we hadn't been able to break into. Our field CISO got us into a top 10
[0:49:14] U.S. bank talking about mythos. Thought this was just like a funny slack from our AE who was over
[0:49:19] the moon excited about getting that response in a matter of minutes. We did wild card gifting.
[0:49:26] We've actually just brought in user-led for one-to-one ads and custom landing pages. We just
[0:49:32] started that about a month ago and have seen probably close to 300,000 impressions now and
[0:49:38] more than 2,000 clicks into these custom landing pages and ads. And we have meetings with at least
[0:49:44] 16, again, from what I put in this, made this slide, 16 out of 33 accounts. So we're continuing
[0:49:50] this into Q4. And I know I'm a couple minutes over, so I'm going to wrap it up by just saying,
[0:49:57] you know, we have found a lot of success tapping into CISOs, CIOs, CTOs, and some of the hardest
[0:50:05] to reach titles with a variety of different tactics. And not one thing works for each person,
[0:50:11] but kind of figuring out what does speak to them and always having something in your back pocket
[0:50:15] for the sales team to tap into and just working really closely alongside them
[0:50:21] is going to be crucial in getting anything really over the finish line here.
[0:50:29] And yeah, that's all we have for you. Really appreciate you guys joining. Same as Hannah,
[0:50:35] we will run over to the comments to answer any questions you guys have for us following
[0:50:41] our time together here.
[0:50:45] Sweet. Thank you, Molly and Jonathan. That was great.
[0:50:47] Appreciate you jumping in the comments because there are lots of
[0:50:49] questions here.
[0:50:51] I think people were
[0:50:52] inspired by what you guys are doing.
[0:50:56] So yeah, thank you.
[0:50:58] Thank you very much.
[0:50:59] I'll move you down to
[0:51:01] attendee.
[0:51:07] I want to hear one
[0:51:08] give me your
[0:51:11] your favorite takeaway from Malay and Jonathan's session in the chat.
[0:51:16] I'm curious. There was a lot there. So I'm curious what, uh,
[0:51:22] I'm curious what it was.
[0:51:28] Yeah. Take you on marketing. It's good.
[0:51:31] On board with that. Yeah. Wildcard suite. Agreed.
[0:51:35] If you have enough high, if you have a high enough ACV,
[0:51:38] it's like push button, get meetings, which is crazy. Yeah.
[0:51:40] breadth of experimentation totally yeah five nine nine nine five that's great sweet all right well
[0:51:50] happy some of these things were were useful all right um we got kind of a gear shift we went from
[0:51:58] you guys hear that that's a gear shift that's what i should have done okay we got a gear shift
[0:52:04] We're going from a very enterprise, high polish celebrity chef dinners to Matt creating basically an Instagram page where he's posting multiple AI generated videos a day and getting 21 million views.
[0:52:23] And I think it's in, let me make sure I get this right.
[0:52:26] 21 million views in 30 days on short form by just like hacking around.
[0:52:31] So this is going to be really cool.
[0:52:34] this one is a little less like,
[0:52:36] here's exactly what's working for me in B2B marketing,
[0:52:38] but it is like,
[0:52:39] there's this really cool thing happening right now
[0:52:41] where you can get a bunch of reach on short form.
[0:52:44] And that used to be hard because it was hard to make AI
[0:52:47] or to make videos.
[0:52:48] But now with AI,
[0:52:49] you can make AI videos and get a bunch of reach.
[0:52:51] So we don't really have a conclusion of like
[0:52:52] how this applies to B2B marketing,
[0:52:54] but it's like 100% worth digging into and learning about.
[0:52:58] So I think there's something really interesting here.
[0:52:59] And Matt has spent a bunch of his personal time
[0:53:01] experimenting, making AI videos, and posting them on short form for no reason other than learning
[0:53:07] and experimenting. And very kindly, he's offered to share all of those learnings with us today.
[0:53:13] So Matt, thank you. I appreciate it. And I'll give you the stage. Hand the mic.
[0:53:18] Yeah.
[0:53:19] All right. How's everybody doing today? Let me see if I can get the right one here.
[0:53:28] Cool. See my screen? I think the audio should play here.
[0:53:31] Cool.
[0:53:33] Yeah, first up, shout out to Tiana and Chain Guard.
[0:53:36] That was awesome to see.
[0:53:39] Chain Guard made me realize how poor I've been in budget.
[0:53:41] But it's just awesome what you can do.
[0:53:45] So because of that, being scrappy is a big thing for me.
[0:53:50] And that's why I go down these deep rabbit holes
[0:53:51] of these random things.
[0:53:52] But I'm going to kick this off, and hopefully the audio
[0:53:55] plays for this.
[0:54:01] Is it supposed to be fine?
[0:54:13] Yeah, is it not playing?
[0:54:15] I'm just saying to press to roll tape.
[0:54:19] Hang on.
[0:54:21] We got a bunch of marketers here.
[0:54:23] We get it.
[0:54:25] Every time, yeah.
[0:54:29] Let me see if I can be sure.
[0:54:31] I might have to restart.
[0:54:38] So, I'll hop right back in.
[0:54:41] I think share settings and then audio.
[0:54:47] Yeah.
[0:54:50] Yeah, no audio.
[0:54:59] Let's see.
[0:55:16] No dice.
[0:55:20] Let's see.
[0:55:21] Do you want to drop a link to it in the chat?
[0:55:24] Is that the easiest thing?
[0:55:26] Sorry, now you're muted, Matt.
[0:55:29] Am I back now?
[0:55:42] Yeah, you're back.
[0:55:44] Yeah, okay.
[0:55:45] I haven't used Zoom in forever, so I apologize, everybody.
[0:55:48] But can you at least see my slides here?
[0:55:53] Uh-huh.
[0:55:54] Yeah.
[0:55:55] Good to go?
[0:55:56] Okay.
[0:55:56] All right, well, we'll kick it off there.
[0:56:00] I'll drop the video for everybody to watch.
[0:56:03] I kind of figured the audio wouldn't work because that's just my luck usually.
[0:56:06] But hey, everybody, that was going to be an ad that I created for a company that has software
[0:56:15] that answers phones for plumbers.
[0:56:17] I made it with AI.
[0:56:18] My question was if you would stop and watch that in your feed at night, but I'll send
[0:56:23] it over later and I'd love to get everybody's take on it.
[0:56:26] Hey, everybody. I've been doing demand and growth for about 10 years.
[0:56:31] Being scrappy is a big thing for me.
[0:56:33] I don't really have anything to sell or pitch today,
[0:56:36] so I'm doing fractional work right now,
[0:56:38] which for me is a fancy way of saying unemployed.
[0:56:41] But I'm actually really enjoying the chance to go deep
[0:56:44] on specific problems and things for clients,
[0:56:47] and that's what I'm going to talk about today.
[0:56:50] So this talk is I got 21 million views on short form in 30 days.
[0:56:54] Here's everything I've learned.
[0:56:55] And because I've been in the sea for 10 years, I know everybody here has held to a number.
[0:57:02] And you're probably saying, who cares about that many views?
[0:57:05] Like any pipeline.
[0:57:06] I just want to say this up top.
[0:57:08] So it's just in your mind throughout.
[0:57:13] Views aren't pipeline, but you can't get pipeline without attention.
[0:57:17] So just keep that in mind.
[0:57:19] Sorry.
[0:57:20] Go on the press to roll tape video.
[0:57:25] This is crazy.
[0:57:26] No worries.
[0:57:27] No worries.
[0:57:29] This is how everyone knows it's live.
[0:57:31] This is the real, the real, real.
[0:57:55] All right, there we go.
[0:58:17] Let's go.
[0:58:18] Wonderful.
[0:58:19] You're muted though.
[0:58:24] unmuted all right let's go great start here okay so let's jump in three things
[0:58:30] for today I want to dial into is what I did to get 21 million views with a side
[0:58:35] account with nothing to sell second I'll talk about what I learned and how that's
[0:58:40] applicable to B2B so I'll share seven lessons about distribution that y'all
[0:58:44] can steal and three is how I did it I'll walk you through the process with
[0:58:48] prompts from start to finish. So just to start with the proof, so this is straight out of
[0:58:55] Instagram Insights, March 23rd, April 21st, 21,331,000 views. 93.6% of those were from
[0:59:05] non-followers, so reached about 8.4 million accounts. There's the receipt directly from
[0:59:12] Instagram analytics. So back in February, I started building a side account that just posted
[0:59:20] really silly AI video clips, no brand or product or offer. I ran it mostly as an experiment,
[0:59:26] basically just like a distribution lab. So I'm sure everybody here has probably asked themselves
[0:59:31] or worse been asked by your CEO, like we should do more short form or how can we get more eyeballs
[0:59:36] without spending more money or my favorites, like, how do we go viral?
[0:59:41] So this was my personal test to see if I can manufacture virality within 90 days.
[0:59:47] Just to reiterate, there was no product or offer or brand or audience in mind.
[0:59:53] My full focus was really just on the distribution part of this.
[0:59:58] And also to get better at prompting AI video, which was a big goal for me.
[1:00:03] So the method that I took for this experiment was I spent February batching about 60 clips using Sora, rest in peace.
[1:00:13] They're each about 15 seconds long, and I would just like curate and create every night after I put my kids to bed.
[1:00:20] You could probably guess I have a touch of ADD, so this was the way that I kept consistency.
[1:00:25] If I had to wake up and ask, like, what do I post today, it would have died within five days.
[1:00:33] The last week of Feb I launched.
[1:00:35] So every Sunday night I had like a main week folder
[1:00:38] with day folders on my laptop
[1:00:39] and I would literally drop the analytics in
[1:00:41] plus the three daily videos for each.
[1:00:45] I posted by hand with no scheduler,
[1:00:48] three times a day, 9 a.m. noon and 6 p.m.
[1:00:52] And then I would cross post the same click
[1:00:55] to Instagram, YouTube and TikTok on the same day.
[1:00:58] So I had a bit of an internal struggle if I should actually show some of the videos,
[1:01:05] because again, it was an experiment, and some of them would be considered, I guess, a little
[1:01:09] risque, but in the name of experimentation.
[1:01:15] If you've seen these, then I wouldn't be surprised if someone here has seen these at least once.
[1:01:21] But these were the basic style that I was posting.
[1:01:24] These are five of the ones that got over a million views each.
[1:01:27] noticed a few things up front. Each has sort of like the gimmicky, like 80s, 90s feel. And the
[1:01:32] format was weird on purpose. I have a weird sense of humor. So everything played from that angle.
[1:01:38] Kind of wanted people to say like, was that real? Or like, what show was that from?
[1:01:43] So every one of these is AI, 15 seconds long max. So for the first 30 days, it did literally
[1:01:51] nothing. I mean, the whole first month added up to maybe like 1500 views. Posting three times a
[1:01:56] by hand the clips were 12 views each give or take um kind of like my linkedin post now
[1:02:03] but i actually deeply enjoyed the videos so that kept me going and didn't kill my my darlings as
[1:02:09] they say um and then i had one real catch so the algorithm started finding people i like never
[1:02:16] targeted but it was a specific sense of humor um and it was super interesting to be on the other
[1:02:21] side of the virality because you can see how the algorithm works basically groups people by like
[1:02:27] primary interests so like one day there would be like tattoo artists and the next day a bunch of
[1:02:32] chefs and then under there underneath that like common sense of like humor and i think that's
[1:02:39] what it picked up basically served in these videos um so instagram went from my worst to my best
[1:02:46] and then went parabolic for about two weeks.
[1:02:49] And then I started posting once a day
[1:02:51] and then stopped posting on TikTok and shorts.
[1:02:55] So within three months, it was roughly 30 million views.
[1:03:02] I stopped posting in May.
[1:03:04] It's still growing.
[1:03:07] It's around like 45,000 followers now.
[1:03:12] If I judged on month one, I would have killed it that dead month.
[1:03:16] 90 posts, that's hard to keep going. But the weirdest thing started happening where
[1:03:21] my friends were sending me my own videos.
[1:03:26] But I felt like Batman because I had this secret. I literally didn't want anybody to
[1:03:31] know that I was doing this because I wanted to see if I could do it fully organic.
[1:03:34] But it made me think of this new thing called the GC test.
[1:03:39] So would somebody send it to their friends in a private group chat or in a Slack without
[1:03:44] being paid to. And that led me to start thinking about how to really make this sense for B2B
[1:03:49] creative, but I'll get to that in a second. Just to quickly throw this out there, because I'm still
[1:03:56] stoked about it. Despite all the views and followers, to be honest, my biggest crowning
[1:04:00] achievement was, I don't know if anybody here knows Incubus, my favorite band of all time,
[1:04:04] but Brandon Boyd followed me. I remember bragging to my wife about that one. She was like, okay.
[1:04:10] um and then no big deal but howie mandel the man reposted me um literally my 15 seconds of fame
[1:04:20] um but was it what was interesting like when i would just sit down and like do deep deep dives
[1:04:25] i would see like vps and c-level execs at huge companies following this account and liking it
[1:04:31] um other famous people uh marketers and that's what also got my mind running about like
[1:04:36] organic distribution through short form videos. So everybody's doom scrolling on the couch at
[1:04:42] night. How do you get their attention? So I'll come back to that. But the big thing that I took
[1:04:50] from it is that you can get ridiculous distribution on short form right now with no ad spin. The
[1:04:56] bottleneck used to be good video because good video was slow and expensive, but AI makes good
[1:05:02] video cheap. So most of that bottleneck is gone. And just to say, like Eric mentioned it, like,
[1:05:09] I don't totally know what this means for B2B yet. And AI may or may not work for your machine. I
[1:05:15] know there's a lot of skeptical people out there when it comes to that sort of stuff.
[1:05:20] But what I learned is what I do think is relevant here, which is like your buyer doesn't have a B2B
[1:05:26] feed. They have one feed and everything they care about is in it. So like the IT director gets a
[1:05:32] text from their spouse, calendar alert, somebody's dog in a sweater picture, a sketch, a drama ad,
[1:05:39] and then your ebook promo all in the same thumb scroll in like 30 seconds. So how do you stand
[1:05:47] out against that? Here's the seven takeaways from my experiments that I think can help you if you
[1:05:55] want to go down this route as an experiment as well. Number one, batch before you start. So
[1:06:01] consistency is the name of the game with this. Like I said, I had 60 clips in the bank before I
[1:06:06] started posting anything. So batch those up front. Two is the volume, like how you and the algorithm
[1:06:13] learn. Three posts a day were giving me more at-bats and was helping the algorithm find the
[1:06:18] audience basically uh three spend the majority of your time figuring out what that first half
[1:06:25] second is because it literally decides if they're going to stay or click away um my best clips
[1:06:31] opened on you know chaos or something you recognize instantly or in like a weird character
[1:06:35] in a weird situation um the worst ones were just a slow build people gone before the joke showed up
[1:06:42] um yeah i picked this like sort of vibe because it's very familiar for people like me
[1:06:50] um if you grew up in the 80s or 90s the very like lo-fi 80s 90s soap opera sort of stuff
[1:06:57] um or you've seen like 50s school psa's um at least once i would imagine um so you know what
[1:07:03] you're looking at instantly and um there's a study that showed like the mere exposure effect
[1:07:08] so people like what they've seen before.
[1:07:11] So I went with that familiarity side.
[1:07:15] Five, honestly, cheaper beats polished, in my opinion.
[1:07:18] There's a lot of polished AI video out there
[1:07:20] that falls into this like uncanny valley sort of situation
[1:07:23] with like really shiny skin, which is really weird.
[1:07:26] But I love this feel because it's purposely like not great.
[1:07:31] There's a study that showed a psychologist
[1:07:36] basically played people a tape of a quiz show contestant who was like perfect and then he
[1:07:41] spilled coffee on himself and it made people like him any like even more so um small flaws
[1:07:47] i think will make people like more and just kind of leaning into that imperfection and
[1:07:52] slightly self-deprecating stuff um every platform taught me something different so really diving into
[1:08:00] how the algorithm sees things.
[1:08:06] The common things across all three were the strong one to two first seconds,
[1:08:11] because swipeaways are the biggest negative.
[1:08:14] Content that gets watched to the end or looped,
[1:08:17] and shares rank higher than likes by far.
[1:08:20] So optimizing for the GC test, basically.
[1:08:23] YouTube shorts had longest tail because old shorts kept getting served,
[1:08:28] so the main signal was viewed versus swiped away.
[1:08:30] um tiktok will show your videos to like a very small batch of viewers and then completion rate
[1:08:37] and rewatches really matter um shares comments and likes also count but quick swipe away will
[1:08:42] basically shelve that forever um instagram leads hardest on sins deep prioritizes reposted
[1:08:49] watermarked content um but those dm shares are most important and then seven this took me a while
[1:08:57] to figure out, but like, don't ever delete anything that doesn't work. Every post is training the
[1:09:03] algorithm on who to show you to. And when you delete one, you throw all of that training data away.
[1:09:13] Okay, so part three, how I actually made the ad, and I'll show you the five steps here.
[1:09:21] so I use a few tools like Runway that do this but just to show you like how this actually works in
[1:09:28] the background first is generate images until you have like the exact vibe for what you want
[1:09:33] this is the office I landed on I'll show that I'll share the video after this I made one for
[1:09:38] Demand Collective and for Eric so you can see the final result of this but second build character
[1:09:45] sheets like video game models each one has like a front a back and a close-up so the same person
[1:09:51] looks like the same person in every shot that's linda derrick and brad um generate an image with
[1:09:58] the character using the photos as the reference so they're literally in the scene and then use
[1:10:04] that frame as the reference to generate the video itself and then run variations until one is right
[1:10:11] So close-ups, far shots, different scenarios,
[1:10:14] then take the last frame of that clip
[1:10:16] and use it as the starting frame for the next shot.
[1:10:19] That's how you get a full video cohesive across shots.
[1:10:24] This can get fairly expensive over time,
[1:10:25] so you can test with something like Protea or FAL,
[1:10:28] which has really cheap image and video gens,
[1:10:31] and using open-source models like Minimax or LTX 2.5.
[1:10:35] Quality-wise, the top-of-the-line standard right now
[1:10:37] is TDance 2.5.
[1:10:39] so if you want to go all in on it
[1:10:43] C dance is the way to go
[1:10:45] yeah I don't know
[1:10:48] do you have a link to this one?
[1:11:00] it's like half playing audio
[1:11:01] for me at least
[1:11:02] I don't know if it's similar
[1:11:03] but we can drop the link in the chat
[1:11:04] yeah we'll drop the link for it
[1:11:06] it's a banger
[1:11:07] So here's the prompt for that ad. Just to call out top three things really quick.
[1:11:15] Set the vibe first. Don't be very general. You have to be as specific as possible. So
[1:11:24] I name a year and the exact scenario, even going as far as to what camera it's shot on
[1:11:30] to get the perfect vibe. Otherwise, you'll just get mush and not at all what you want
[1:11:35] for that um the second is like you have to literally be a director with these like direct
[1:11:42] how they should act like trembling lips uncomfortable tight close-ups um lots of
[1:11:48] like script writing resources out there to help you with that and um third like i can't remember
[1:11:54] where i heard it but um but one time i heard something that's like all creativity is just
[1:12:00] taking two completely different but familiar ideas and like smushing together so i call that
[1:12:05] taking a left turn um in that scenario if you want to listen to it um we all know the pain and
[1:12:11] suffering of attribution and fighting sales for deal sources uh that's one idea and then the other
[1:12:16] idea is like a paternity test which i think everybody here who grew up on mori knows that
[1:12:22] probably vividly familiar with that so when you combine them combine them you get like a familiar
[1:12:28] your drama in and over the top twist. So that's how you manufacture virality. Easy peasy. And
[1:12:37] then that's how you can pass the GC test as well. So just so everybody knows, I have the videos on
[1:12:45] this like website that I threw up. There's no form or you don't have to comment, please send it.
[1:12:53] you can just go get it.
[1:12:55] I'll also, Eric, I'm sure will drop the links here.
[1:13:00] But yeah, so, you know, I asked
[1:13:02] if you would have watched that video at the top,
[1:13:04] I would have asked if you stopped scrolling,
[1:13:05] but it was a completely irrelevant ad to you
[1:13:09] about plumbers and voicemail,
[1:13:10] but just like the drama of it
[1:13:11] probably would have kept you there just to watch it.
[1:13:15] And again, like views aren't pipeline,
[1:13:18] but you can't get pipeline without attention.
[1:13:20] So make something worth going looking for.
[1:13:24] Yeah, that's it.
[1:13:26] I think I just barely hit this despite the technical issues.
[1:13:29] But if anybody has questions or wants some more advice, just connect with me on LinkedIn.
[1:13:34] I appreciate it.
[1:13:35] Thanks, everybody.
[1:13:37] Yeah, that was great.
[1:13:39] Very concise, too, because we had a delay at the beginning.
[1:13:42] Yeah, this is so cool.
[1:13:45] I would love to continue this conversation.
[1:13:47] So if anyone's kind of nerded out by this or like inspired DM me,
[1:13:52] I want to,
[1:13:53] I want to stay close if anyone's doing anything interesting with AI video,
[1:13:57] even complete failures, you know, trying stuff that's not working,
[1:14:00] but it's definitely an interesting place.
[1:14:04] So I just had a quick question, Matt, which is the,
[1:14:08] and maybe you hit on this and I, and I missed it,
[1:14:11] but how do you like come up with the video ideas?
[1:14:16] Did you touch on that?
[1:14:17] Yeah, yeah. I basically just think of like, so what I do is think through the pain points. If you want to do this for your customers, right, just dig through like recorded calls or pain points that they talk about. And then that becomes like the setting or the scene or like the main idea.
[1:14:34] and then just go watch some random daytime soap opera or something completely separate.
[1:14:42] And then I think about like, how can I marry those two ideas to like a script that makes sense?
[1:14:48] And then I honestly, I use AI to help kind of generate a lot of that, the talk track and stuff.
[1:14:55] Okay, sweet. Yeah, I think what I'm learning from this is we have like three,
[1:14:59] we've had three sessions so far and three situations where I'm like,
[1:15:03] it would be sweet to do a deep dive on all of these.
[1:15:06] We'll have you back and do a deep dive where people can come up with their
[1:15:09] own ideas and we can get,
[1:15:10] get them from no AI video strategy to some experiments to, to run.
[1:15:15] So thanks Matt.
[1:15:16] You guys should connect with Matt on, on LinkedIn and,
[1:15:18] or he's also in the Slack community. So hit him up there.
[1:15:21] Matt, I'll move you down to an attendee.
[1:15:24] I will.
[1:15:26] So for this next session, we got Jake Newby and Jake Newby presenting.
[1:15:29] Sean, are we both Jake Newby?
[1:15:31] I guess we're Jake Newby.
[1:15:32] I think I used Jake's link.
[1:15:34] Sorry, this is not Jake Newby.
[1:15:38] Yeah, so this one is very exciting.
[1:15:41] I think we'll be able to get started early.
[1:15:44] You guys are running a one-to-one ABM play
[1:15:48] that's converting 30% of ice cold enterprise targets
[1:15:50] at a 37x type to spend.
[1:15:54] If you guys are, I don't know,
[1:15:55] if you're a demand collective OGs,
[1:15:57] you're probably familiar with the lendio team jake came on at a previous demand day summit
[1:16:01] and we did a newsletter with him about their linkedin ads play so yeah they're doing really
[1:16:07] interesting stuff and they're a great balance if some of the chain guard stuff was a little
[1:16:11] um high budget the lendio team is a little bit scrappier but still doing really sophisticated
[1:16:16] interesting stuff we can learn from so thank you guys for doing this i'm excited i'll i'll hand the
[1:16:20] mic over to you and we can get started two minutes or let's go yeah thanks for having us eric uh
[1:16:25] Let me get queued up with cloud design here.
[1:16:30] Can you guys, is this look good?
[1:16:32] Sweet.
[1:16:34] Cool.
[1:16:34] Well, thanks for the intro.
[1:16:35] Yeah, excited to be here.
[1:16:36] My name is Jake Newby and I'm joined with Sean White.
[1:16:40] We are, as Eric said, on the Lendio growth marketing team.
[1:16:45] And we are responsible for pipeline and demand gen and lifecycle for one part of our business,
[1:16:55] half of our business. And so, yeah, this presentation is going to be about a gifting
[1:17:00] experience that we ran a few months back that converted 30% of our tier one enterprise logos
[1:17:07] to pipeline, not even just meetings, but actual pipeline. So a quick high level just to set the
[1:17:14] stage. Lendio is a small business marketplace. We connect small businesses who are looking for
[1:17:21] capital with lenders who can give them that capital to help them grow their business.
[1:17:26] The side of the business that Sean and I sit on is selling an embedded lending solution
[1:17:31] for platforms that have small business customers that want to offer a lending application inside
[1:17:38] their product to then offer capital to their end users.
[1:17:43] And so that is the frame in which we'll talk about kind of our ICP and who we're going
[1:17:48] after.
[1:17:49] But Sean, I think you're kicking us off.
[1:17:51] So go for it.
[1:17:53] Cool.
[1:17:53] What's up, guys?
[1:17:54] Like Jake said, Sean, Lifecycle Market Manager here at Lendio.
[1:17:59] Most gifting campaigns are a bribe.
[1:18:02] It's kind of a bold claim, especially in light of maybe some of the previous conversations
[1:18:07] we've had today.
[1:18:08] But I'll explain our thought process.
[1:18:10] So when it comes to gifting, typically it feels very transactional, kind of blunt.
[1:18:15] We realize that the posture and the expectation of the prospect when they get on the demo
[1:18:20] is everything.
[1:18:21] A lot of ABM campaigns are gated and feels like, I don't know, pretty, I guess, kind of stale.
[1:18:29] You know, you book the demo and the gift is yours.
[1:18:31] The gift arrives with a 15 minute book meeting, ask attached.
[1:18:35] Either way, the prospect who takes the meeting is there because they feel bad and it's more of a guilt factor and it really has anything to do with your product.
[1:18:43] So we wanted to try something of ungating it with no strings.
[1:18:48] So it kind of changes the narrative of the first conversation when the sales team gets on the call.
[1:18:53] And it takes the pressure off the sales from shifting the value of the meeting to be about the gift that they received or they're going to get to the value being about the product.
[1:19:03] So instead of the typical play of getting behind the demo, we wanted to use the gift as a way to educate and warm up the prospects before they even got on the call.
[1:19:11] So, and just, sorry, real quick, but just to clarify your, that impetus for this was more seeing the, like, that you get a free pair of AirPods if you take this demo or like they get incentive, we would call them incentive based demos.
[1:19:27] Yes, exactly. Yeah. Much better way to explain it. Yeah. And I'll get into that. So check next slide.
[1:19:35] like I said, you know, we've all seen the typical play of the setting an AirPods for a demo,
[1:19:42] which it works great. You know, it's like, it's affordable. It's a value. We know that like the
[1:19:47] person would likely act on that. But we've, I think we've just found that it cheapens the brain.
[1:19:52] It doesn't drive the right intent. The gift is the guilt and ask is their time. You know,
[1:19:58] Bernie Sanders knows everybody wants headphones, but we wanted to, wanted to change it a little
[1:20:03] bit and take the same kind of idea, but uses a way to educate. So I'll explain what that is. Next
[1:20:08] slide. Okay. So high level of the gift, um, pretty straightforward. Jake will go into details of
[1:20:14] exactly how we did all this. Um, and I was just want to say, this was a pretty clever idea that
[1:20:19] I'd love to take credit for, but Jake came up with this. I'm pretty sure this was just like
[1:20:22] a shower thought that Jake came up with on a weekend. Uh, this typical Sean being the most
[1:20:27] humble person you'll ever meet in your entire life, by the way, this was literally all Jake.
[1:20:31] Okay, so what this gift was, a pair of custom branded AirPods, a handwritten card from AE with QR code to podcasts.
[1:20:39] The podcast was the main center of this gift, obviously.
[1:20:43] We basically took like a 60-minute business case and a bunch of data and external signals and compressed it down into a five-minute podcast or a five-minute pitch, essentially, about that specific company, why they're a fit, what their priorities are right now, what their customer needs are, how Landio organically fits into that narrative.
[1:21:01] and instead of the gift like asking for a meeting it they would explain why a meeting would be worth
[1:21:08] your time you get the idea um jake will go into this further but the cloud wrote the brief for
[1:21:12] each account notebook lm turned it into the podcast handwritten made the car and clay found
[1:21:16] the address so it's pretty straightforward a common tech stack that we all have jake next slide
[1:21:21] okay so high high level overview of the campaign uh this i think a common theme you'll hear
[1:21:29] throughout this entire presentation
[1:21:31] and all day today is the sales and marketing alignment is key.
[1:21:35] I think it's what made this whole campaign super effective,
[1:21:39] not just from driving pipe, but also internally.
[1:21:42] The sales buy-in was a huge piece of this,
[1:21:44] but the gift was the main piece of this whole campaign.
[1:21:47] But the reason why I think it was so successful
[1:21:49] was all the warmup and the additional components to this.
[1:21:51] So from the beginning, buy-in with a sales team,
[1:21:55] they helped us select the audience.
[1:21:57] three to four weeks of ads prior to them receiving the gift.
[1:22:01] The gift came from the AE, the comms are from the AE,
[1:22:04] all the air coverage from an email perspective.
[1:22:07] And by the time they got on the demo,
[1:22:08] it was the person they'd been seeing all along,
[1:22:10] which I'll explain the psychology behind that.
[1:22:15] Okay, so this is a really important piece of this,
[1:22:18] is who we decided to target.
[1:22:22] We, like I said, worked super closely with sales.
[1:22:25] because we wanted them to have buy-in from the very beginning.
[1:22:29] So we looked across all of our target accounts
[1:22:31] and saw that this specific vertical of home services
[1:22:34] was likely to be our highest value deals,
[1:22:36] given that these platforms serve a large number of small businesses.
[1:22:39] That'd be a good fit for Lendio.
[1:22:41] So we collabed to pick the 10 accounts.
[1:22:44] We started small and chose 32 contacts across their executive team.
[1:22:50] One really important piece of this, which is a little unorthodox,
[1:22:53] is that we intentionally chose ice cold accounts on purpose
[1:22:57] that had zero engagement, hardly any outbounding.
[1:23:00] We had no relationship with them prior.
[1:23:03] And the main reason for that was just we wanted to see
[1:23:05] if a campaign like this could actually wake up
[1:23:07] these inactive accounts and kind of a newer vertical as well.
[1:23:12] One other unorthodox component of this is,
[1:23:15] I think this was mentioned earlier in another presentation
[1:23:18] that C-suite is really hard to get a hold of
[1:23:21] and a really hard job title to get any sort of engagement from.
[1:23:24] But we intentionally went after them for a couple of reasons.
[1:23:27] Number one, we know that, you know,
[1:23:29] all the decision-making power obviously lies with them.
[1:23:31] But I think the most important narrative there
[1:23:33] is that the decision would be coming from the top down
[1:23:35] and not the bottom up.
[1:23:37] We didn't have to guess who was going to be making the decision.
[1:23:41] So we sent it to every single member of the C-suite
[1:23:43] that we could find, not just one,
[1:23:45] knowing that if one of them got it,
[1:23:47] it was likely to be forwarded to another.
[1:23:49] So if the CFO happened to get the gift and it wasn't relevant to them, it would probably be forwarded to the CEO or maybe a department head who is part of our buying process.
[1:24:00] And at the very least, they would think it was annoying but clever, and they potentially have a small exchange of words about Lendio, which would be a huge one.
[1:24:07] I think another big important piece of the C-suite is given that these gifts weren't gated, we didn't have addresses.
[1:24:15] We were willing to gamble on the fact that most C-suite are in office.
[1:24:19] these days. And obviously, headquarter addresses are really easy to find. And so we sent the gift
[1:24:24] directly to the HQ of each C-suite addressed to them, and it totally worked. And then Jake,
[1:24:30] next slide. Okay, like I said, part of the reason this campaign was so effective is that we had
[1:24:37] three to four weeks of warmup from an ad perspective, but also, you know, comms from the AE.
[1:24:42] um jake ran linkedin and ctv as aimed directly at the executive and department heads who would
[1:24:51] be weighing in on the purchase and the creative was targeted specifically to this vertical home
[1:24:55] services um vector was super helpful in showing us which contacts were engaging which ones were
[1:25:00] warm prior to us even sending um the gifts which was really helpful i think one important thing i
[1:25:05] want to call out here is the ae was the face they saw on the ads that was sharing vertical specific
[1:25:12] content that paralleled with the podcast. So the conversation would feel pretty familiar,
[1:25:18] even though the podcast was catered specifically to each company, there were similar
[1:25:21] angles being taken given that it was vertical specific. But I think more importantly is that
[1:25:25] they were getting familiar with the face, the voice, the angle coming from one specific person.
[1:25:31] Jake, next slide. So on top of the ads, we also had email coverage. But I think the important
[1:25:37] thing to call out here is that the AE was in the ads. They were in the person, you know, the emails
[1:25:45] were coming from also the, who the handwritten card was signed by. And then also when they booked
[1:25:53] a demo is the person that already got on a call. So by the time they got on the demo, they were
[1:25:59] felt like it was like a second conversation or a completely warm handoff. But I think one important
[1:26:04] thing here to call out with the emails is, you know, one to two days before they got the gift,
[1:26:08] we started warming them up with our sequences by sending an email that had a picture of the
[1:26:13] gift we were actually sending. The day it got sent, we sent a tracking link and then obviously
[1:26:18] they got the gift. And then I think one important piece for all the follow-up comps after is that we
[1:26:23] hosted these podcasts on a link that we could easily share. So not only did we send it to
[1:26:27] everybody in the C-suite via email and the gift that they got in person, but also we could share
[1:26:32] with any other target job title within the company,
[1:26:35] which was honestly all of those components
[1:26:37] between the ads, the gift itself,
[1:26:40] and these comms I think is what made it so effective,
[1:26:43] which is awesome.
[1:26:44] And I think I'll hand it up to Jake
[1:26:46] to talk about how much it crushed.
[1:26:50] Yeah, that's awesome.
[1:26:51] So tease some of this on the first slide,
[1:26:54] but you can kind of take a look
[1:26:55] at some of the results here.
[1:26:56] So the total campaign was about $8,000 in spend.
[1:26:59] this is a 30% like target to pipeline rate. So, you know, typically I think in a gifting campaign,
[1:27:09] I don't know what you guys see, but anywhere from 20 to 30% for getting meetings is great,
[1:27:14] but like 30%, like actually turning into pipeline is, was really, really awesome for us,
[1:27:19] especially at our, our ACB, you know, even just one of these closing can, can be a pretty awesome
[1:27:26] ROI. So super stoked about this. Outside of the actual monetary results of this,
[1:27:33] this was one of the things I think was really important from this campaign, which is
[1:27:37] we had all of these responses from the C-level individuals that we were targeting from CEOs,
[1:27:43] CFOs, CGOs, CPOs across the board. And so you can read some of those here. But the important
[1:27:50] part about this was like, when you talk about like getting sales and marketing aligned and
[1:27:56] And that relationship, like in my opinion, like this is one of the best ways that you can help that relationship or like sales will know that you are doing the right things is when they see their prospects coming back and saying like, this was awesome marketing.
[1:28:10] Thank you for this. Let's connect next week, like all from marketing's efforts.
[1:28:15] And so this was such a huge win from this campaign just internally for our teams that I think is really important with this.
[1:28:23] oh and then one other thing I was going to call it on this slide so Sean mentioned
[1:28:28] like if one C-level person you know got the campaign they may share it this is like one
[1:28:34] of the examples of like we're now we're not just hitting like you know one champion or one person
[1:28:40] in the account like this build exact like this is the same company where we're having a conversation
[1:28:45] with the CPO and the CGO both responding to what we sent to them and getting two people at that
[1:28:51] level active and in conversation with our sales team, which is really great. Okay, so this is a
[1:28:59] high level of what the tech stack looked like. And then I'll go into some of these. So everything
[1:29:04] starts in Claude. We basically tell Claude which company, what the company name is, what the URL is.
[1:29:11] Claude goes and does deep research, which I'll explain in just a second, and then outputs a brief.
[1:29:16] And then we take that brief, we bring it to Notebook LM.
[1:29:20] Notebook LM turns it into a five-minute podcast.
[1:29:22] And then handwritten, which Sean talks about, is how we automated some of the handwritten
[1:29:28] notes with the QR code that links back to the podcast that we create in Notebook LM.
[1:29:33] Vector sits on top of all of the ads we run ahead of time.
[1:29:37] And then also after this campaign, if we're seeing anybody come to the website from that
[1:29:42] company, it's just another signal for our team to know.
[1:29:45] and then obviously partnering with the sales teams
[1:29:47] that they can reach out to the right people
[1:29:49] at the right time.
[1:29:52] So this is basically how Claude generates the brief.
[1:29:57] So everything starts with context around what Lendio is,
[1:30:00] what our solution is, the types of businesses we serve,
[1:30:04] who's a good fit, who's not,
[1:30:05] all of those great things that we trained Claude on one time.
[1:30:09] And then we basically trained Claude on the different ways that our sales team would approach companies or the pitch for companies based on existing solutions that the company has.
[1:30:24] So, for example, like, does the company we're targeting already offer business capital to their SMBs?
[1:30:30] So a competitor solution to us.
[1:30:32] No.
[1:30:33] Okay, then write the pitch this way.
[1:30:35] If they do, you can still write a pitch for us, but just pitch it in this other way.
[1:30:38] And if Claude can't tell, then pitch it in both ways so that we have coverage on each side.
[1:30:45] So that context basically drives the brief that we create.
[1:30:49] And so this is the structure.
[1:30:51] We now give Claude the company name, the URL.
[1:30:55] It checks HubSpot and Fathom for any kind of context in history.
[1:30:58] It does web research under these kind of like context layers that we have here.
[1:31:03] Then it picks the angle of how to sell or how to pitch in the podcast.
[1:31:08] generates the brief, and then we move it over to Notebook LM. And then in Notebook LM,
[1:31:14] this is kind of how we prompt Notebook LM to give us consistent results for what this podcast
[1:31:20] actually sounds like. And it all comes down to just structuring a prompt. And so everything
[1:31:26] starts with, you can see like I have the setup here. We say aim for five to six minutes, two
[1:31:31] hosts. We're talking to the C-suite. Don't say these types of words, say these types of words.
[1:31:37] and then like we insert mandatory opening lines
[1:31:40] or mandatory lines throughout
[1:31:42] that we want the AI to basically to hit every time.
[1:31:46] So every single podcast opens with,
[1:31:48] this episode was made specifically
[1:31:49] for the leadership team at Target Company
[1:31:52] and talks about their target,
[1:31:54] their customer count, yada, yada, yada.
[1:31:56] So it's that specific.
[1:31:57] And then we basically just create the structure
[1:32:00] of what we want the podcast to be.
[1:32:03] So it should be around context
[1:32:04] as to why we're reaching out,
[1:32:06] the capital gap, which is like basically the problem statement or the problem that we're
[1:32:12] trying to fill with our solution, how Lendio fills that, and then what it's worth to the
[1:32:19] company.
[1:32:19] Again, we're targeting C-suite people.
[1:32:21] So like we keep this very much focused on business cases, outcomes for the company that
[1:32:28] we're wanting to partner with, et cetera.
[1:32:30] And then the last sentence in all of these is very much focused on, like, if you want to, like, discuss this further, you know, contact RAE, and it gives an option to do that.
[1:32:44] And so this is what the output is.
[1:32:46] I don't know if the audio will play, but if you get the slides after, you can definitely play this.
[1:32:51] This is the full example of one of them.
[1:32:53] But you can see opening line.
[1:32:55] This episode was made specifically for the leadership team at Subcontractor Hub.
[1:32:59] talks about their customer base.
[1:33:02] It builds kind of a business case
[1:33:04] and talks about real scale.
[1:33:05] Like it sizes up the opportunity for them
[1:33:07] if they were to partner with Lendio.
[1:33:09] And then it talks about,
[1:33:11] this is like where it talks about,
[1:33:13] you know, you're going to get either pitch A
[1:33:15] or pitch B based on what we found on your company
[1:33:17] and what you offer today.
[1:33:19] And then here's that closing line.
[1:33:20] Eric at Lendio is the right person to talk to,
[1:33:22] reach out to him directly, et cetera, et cetera.
[1:33:25] So again, like this is how we're personalizing all of this.
[1:33:28] and we just frame it. It's like totally about their business, but we're educating them about
[1:33:32] how our solution can help their business and framing it up in that way. So the elephant in
[1:33:40] the room as we're doing this is like, this is a hard thing to scale, right? Our perspective on
[1:33:47] that is it's a good thing that it's like not the most scalable solution. And so like the question
[1:33:52] that we ask ourselves is like, if you were a prospect, would you want to feel like you're
[1:33:56] part of a scalable ABM process or scalable ABM, like go to market motion. People can tell when
[1:34:04] they're getting automated stuff that isn't super personalized, like everybody knows, knows what
[1:34:09] that feels like. And so for us, like we know that most marketers chase the most scalable things.
[1:34:16] And so there's a few people who will take the time to actually like get all these pieces together
[1:34:21] and deliver this to their, their target account list. And so that likely makes it something that
[1:34:26] your prospects haven't seen. And the validation for this kind of like hypothesis around all this
[1:34:31] was the responses back that we were getting from the C-suite around like, oh, this is really great
[1:34:36] marketing. I haven't seen anything like this. And so like, that's kind of where we're trying to play.
[1:34:43] But at the end of the day, people want to be treated like people as individuals,
[1:34:46] not like, you know, a number on a list. So this is one, one last piece on this.
[1:34:53] there's pieces of this that scale,
[1:34:58] there's pieces of it that don't scale.
[1:35:00] And that's exactly where we're trying to be.
[1:35:02] So like, if you think about like a spectrum
[1:35:05] of like a fully scalable AVM motion
[1:35:07] where everything's automated
[1:35:09] and you can pump through thousands of accounts through it,
[1:35:11] your engagement likely is going to be on the lower end
[1:35:15] of accounts actually interacting with it
[1:35:18] because it's less personalized.
[1:35:20] And then there's the other end of the spectrum,
[1:35:21] which is like, it's fully manual. We're doing very custom things, very personalized stuff.
[1:35:25] And you may have really great engagement, but you may only be able to do it to a small fraction of
[1:35:30] your target account list. And so like what we're trying to do is say, okay, what are the things
[1:35:34] that we can do that are scalable, the pieces of it that can scale with some pieces that don't,
[1:35:40] so that we can get higher than kind of an automated engagement rate that we may find,
[1:35:45] but still have really great penetration into the list, right?
[1:35:50] So can we get 40% engagement,
[1:35:53] but be able to do it at a higher penetration
[1:35:56] than if we were going fully manual for everything?
[1:35:58] So that's kind of the concept behind this.
[1:36:01] And then for next steps,
[1:36:03] we are running this in the next week or two
[1:36:06] to 25 more accounts.
[1:36:09] And so 15 of those are going to be in the payments
[1:36:12] and point of sale space.
[1:36:13] 10 are going to be in the home service space, just like this last one that we did.
[1:36:18] And yeah, hoping to see the same results at a little bit bigger scale.
[1:36:22] So that is it.
[1:36:24] Take away here, delight and educate.
[1:36:26] Don't bribe.
[1:36:27] And yeah, run gifting campaigns with an educational component that actually teaches your prospects
[1:36:33] about your solution and doesn't just guilt them into meetings.
[1:36:39] Wonderful job.
[1:36:42] Yeah, that was great.
[1:36:43] I want to, I'm curious if this is, if this,
[1:36:46] if everyone's going to copy this or this is inspiring a similar play.
[1:36:51] So put in the chat, if this is inspiring something similar, this is great.
[1:36:58] Yeah. I don't even, there are a couple of questions, Jake and Sean,
[1:37:01] if you guys would be down to stay. Yeah, for sure. Yeah, for sure.
[1:37:06] Tactics and yeah, I'm just looking at some other stuff.
[1:37:11] Yeah. Overall, this is great. Thank you guys so much.
[1:37:12] That was just such a beautifully simple,
[1:37:16] but very well done and well thought through
[1:37:18] and well executed gifting play
[1:37:20] that should spur a lot of ideas for people.
[1:37:23] I'm excited for the next demand day
[1:37:24] where we can double click on how you guys
[1:37:26] have, you know, 5x this or something.
[1:37:30] Or maybe you tried and the ABM isn't scalable.
[1:37:32] And maybe it all breaks.
[1:37:34] Yeah, maybe that option is wrong.
[1:37:35] Yeah, yeah.
[1:37:37] I mean, one thing that's hilarious
[1:37:38] that Jake didn't call out
[1:37:39] is he's mailing everything to his house
[1:37:41] and packaging it all up and sending it to each prospect as well.
[1:37:44] So when it comes to scalability, it's like that's the level.
[1:37:47] That's the level.
[1:37:48] Yeah.
[1:37:49] You know what the hardest part about scaling this is?
[1:37:51] The hardest part is getting Apple to let you buy like 100 AirPods at one time.
[1:37:57] Like that's the hardest part of this.
[1:37:58] I've been waiting like five days for them to send me an invoice just to buy that many AirPods.
[1:38:03] That's good to know.
[1:38:04] I didn't know.
[1:38:05] And you can't be doing like knockoff AirPods to these.
[1:38:07] No, it's got to be legit.
[1:38:09] It's got to be good.
[1:38:10] Yeah.
[1:38:11] sweet well thank you guys so much I'll move you down to attendee
[1:38:15] Jake and Sean are here I mean they're great guys so they're also both in demand collective
[1:38:24] in the private slack community you should highly recommend joining so you can meet them
[1:38:29] as you guys know this is free you're all marketers you get it so I'm gonna do one more
[1:38:35] evangilation, if that's a word, of our sponsors in case you guys would like an intro to them.
[1:38:46] So I'm going to relaunch this poll here.
[1:38:54] Again, they're the people who make these events free. If you're not interested in any of them,
[1:38:58] no worries at all. But these are the tools we got, Calibramind, Attribution for Enterprise
[1:39:03] complexity docket like a ai chatbot that's super good and much more affordable than alternative
[1:39:09] scrunch really good aeo tool uh vector which uh jake and sean actually use for contact level
[1:39:16] advertising website data organization and abm and then wildcard who the chain card team
[1:39:22] mentioned they're running the same personalized one-to-one abm gifting push button get meeting
[1:39:27] So yeah, these are our sponsors. If you want intros, just fill out this form and I will reach out and intro you. No pitch slap inbound. I'm just going to reach out and understand why you're interested and then make an intro if it makes sense.
[1:39:48] All right. We got Darren here. What's up, Darren? How's it going?
[1:39:52] Hello. Good. Thank you.
[1:39:55] You excited for this one?
[1:39:56] oh yeah what what time is it right now i was gonna say nothing gets me out of bed
[1:40:01] and talking about this kind of stuff it is 6 45 in the morning i'm down in sydney australia right
[1:40:07] now good man everyone say thank you darren for waking up early and this is this is a sleeping
[1:40:13] yeah that is insane um let's see we can start early but i'm curious who
[1:40:22] uh who has heard of beehive before in the put in the chat if you've heard of beehive and then
[1:40:28] put in the chat if you have engaged with their founder brand or a newsletter at all
[1:40:32] oh yeah we got a bunch of bunch of i don't know what you guys call them beehivers
[1:40:37] you have lovers uh by the way darren i saw um this is just a free marketing tip before we get
[1:40:45] into your session the uh the ramp ramp that they did you know where they had tony hawk skate on a
[1:40:51] ramp for ramp
[1:40:52] I mean you guys got to do something
[1:40:55] with a beehive right
[1:40:56] ramp are absolute masters
[1:40:59] at brand marketing
[1:41:00] can you do something
[1:41:01] like you bring a beehive to like
[1:41:04] a competitors conference or something and you're like
[1:41:06] you know you got stuck get everyone
[1:41:08] stuck
[1:41:08] you can hire me after this I'll do
[1:41:12] some consulting
[1:41:13] well thanks Darren
[1:41:16] we had a great
[1:41:18] Darren and I had a great prep call
[1:41:20] for during session, which is when I'm kind of like,
[1:41:25] do you have anything interesting to talk about?
[1:41:26] And you have like six things.
[1:41:27] So we're going to have to have you come on
[1:41:28] and share more things.
[1:41:29] But the thing that I landed on
[1:41:30] that was most interesting was this like,
[1:41:33] you write a founder newsletter,
[1:41:35] you monetize it as a business via sponsorships,
[1:41:38] but it drives like thousands of PLG signups per month.
[1:41:40] And it's like such a beautiful motion
[1:41:43] that I'm really excited for you to share with the group.
[1:41:45] So thanks for doing this.
[1:41:47] And yeah, I'll hand it over to you.
[1:41:50] Absolutely. Hello, everybody. Firstly, my name is Darren. I'm the CMO Beehive. I'm Australian
[1:41:57] originally, as you can hear. It's so interesting. Beehive is an incredible business that sounds
[1:42:05] like many of you are aware of. We power newsletters and podcasts for hundreds of thousands of
[1:42:12] creators and B2B brands out there. And we get asked all the time, how do we grow and what is
[1:42:19] driving beehives, you know, success over the years. And there's a whole lot of boring answers
[1:42:25] to that. But when I think about what's most interesting, which is what Eric and I were
[1:42:30] chatting about, it comes to this one strategy, this one tactic that I wanted to talk a bit about
[1:42:36] today. So I guess, you know, it sounds like some sort of lame dad joke riddle here, but what makes
[1:42:44] $500,000, drives thousands of signups and takes two hours a week. But essentially, we have a
[1:42:50] tactic that we rely on as a key part of our growth that essentially pays us to acquire customers,
[1:42:56] which is obviously super counterintuitive. And Eric, I know, loves to talk about negative CAC
[1:43:01] and we all do, but this is one of those special strategies. So here's the loop. Our hypothesis
[1:43:10] was that if we can build a newsletter-first media product
[1:43:15] that's genuinely valuable for our audience,
[1:43:18] we have a defensible, owned, low-cost acquisition strategy.
[1:43:23] And now, obviously, putting on our self-serving hat for a second,
[1:43:27] that allows us to use a platform that we've built,
[1:43:29] but it doesn't matter if we own it or not.
[1:43:32] We get to show off our product.
[1:43:34] And interestingly, on the profitability side,
[1:43:36] which I'll talk about in a second,
[1:43:37] sponsors are a forcing function
[1:43:39] because it obviously drives revenue. It pays the cost of operating this channel,
[1:43:43] but it also forces us to have a bar of quality or bar for quality where that demands sponsorship,
[1:43:51] right? No one's putting money behind something that's just self-serving marketing crap.
[1:43:55] So building a media property inside a SaaS company is not something that's that innovative. I mean,
[1:44:02] if you look around, you know, hundreds of millions of dollars have been spent in the last few years
[1:44:06] here. HubSpot acquire properties like this every year or two. We've seen brands like Ramp, who we're
[1:44:12] just talking about, have done an amazing job. Like they have Leading Indicators as a newsletter
[1:44:16] product. They've spun up an economics lab. Stripe has a publishing arm. And the list goes on and on
[1:44:22] where these brands are building full-on media brands to support their core business. So that
[1:44:29] was what we wanted to achieve here at Beehive. So in 2024, Tyler, our co-founder and CEO,
[1:44:38] launched a newsletter called Big Desk Energy. It was off the back of a Spotify playlist that he
[1:44:44] was sharing. And he said, if I can get a thousand subscribers on a wait list, I'll launch it and
[1:44:51] I'll publish every single week. And if you look at the journey since then, we've gone from zero to
[1:44:57] 140,000 subs. And actually we've, we've acquired probably three to four times that we're obviously
[1:45:03] in the deliverability game. Um, and we do a lot of list cleaning. We, we, we, we, we kick off people
[1:45:09] who aren't engaging, um, or, uh, very, you know, very tightly in our ICP or, or, or so on. Uh,
[1:45:17] so that list would be much greater, but we'd rather 139 high quality, uh, subscribers who
[1:45:22] engage with the content that we have potential to turn into something, which we'll talk about in a
[1:45:25] second. Now, what's cool about this is from those 140,000 subs, we're driving $40,000 a month in
[1:45:32] sponsorships. About half of them open it every week. And I guess most interesting for us marketers
[1:45:39] is it's driven 16,000 Beehive signups just from that list. And about just shy of 2,000 of them
[1:45:47] have turned into paying customers that are spending from tens of dollars to hundreds of
[1:45:53] thousands of dollars. And what's wild about this, it literally, not a word of a lie, takes two hours
[1:45:59] a week. That's what Tyler spends on this. Again, starting out in 2024 as this side hustle,
[1:46:08] we went from zero to 40,000 subs in about seven months. And then two years later,
[1:46:15] at that point in time, we were at 150,000 subs. As I said, we cleaned that list a lot.
[1:46:20] now what's it worth i guess having this attention um the amount of activity social activity press
[1:46:29] inbound investment opportunities um employee uh job applicant applicants that we get every week
[1:46:36] is is insane um the you can you can see it all on on x but the amount of inbound and email linkedin
[1:46:43] messages is just non-stop um and if you look through the list we you know as we enrich who
[1:46:48] the subscribers are some of the best brands out there, either, you know, on the, on the,
[1:46:52] on the business side or on the investor investing side, um, they're all watching and engaging with
[1:46:57] what we're writing. Um, and you can't buy that trust, right? You know, if you're, if you're,
[1:47:02] if you're creating content, that's genuinely valuable in a super open, transparent way,
[1:47:07] no marketing, true marketing, no advertising, no, uh, no, uh, strategy there can, can achieve that.
[1:47:14] so how do we do it and what does the playbook look like so every tuesday um tyler writes a
[1:47:22] newsletter um it's only a few hundred words typically depending on what the topic is and
[1:47:27] he's sharing um what our experience is building beehive warts and all um it could be uh wins
[1:47:34] losses learnings um new product from time to time um any any insight that's come to mind based on
[1:47:43] what's happened that week, we put into that newsletter.
[1:47:46] Each edition ships with a track that he's chosen with a link to listen to that on Spotify
[1:47:52] and a sponsor that is typically relevant to that audience naturally.
[1:47:59] And in it, real numbers, real successes, real failures, as real as it gets.
[1:48:08] We do this in two hours.
[1:48:09] Tyler on a Monday night will write the content himself. We use voice notes and screenshots for
[1:48:16] things during the week. So it's all sitting there ready to go. AI helps with the structure,
[1:48:20] helps with optimizing subject lines using our MCP. So it's really easy to do that,
[1:48:25] but it's not writing all the words. What people are subscribing to is the real founder voice here
[1:48:30] that with the real, you know, what's an all take on what's been happening.
[1:48:37] Then Tuesday morning, it sends.
[1:48:39] Usually there's an A-B test with a few different hooks or subject lines.
[1:48:43] The sponsor placement's in there.
[1:48:45] And then a couple of social posts that follow that Tuesday afternoon.
[1:48:48] From there, we watch what happens.
[1:48:52] And tracking and attributing all of the traffic, the signups, the subscribers that happen every week.
[1:48:58] And then we'll put some money from the sponsorship back into growing the newsletter,
[1:49:03] which in turn turns into Beehive customers, Beehive signups, Beehive customers.
[1:49:07] If we look at where our readers are coming from, and this is again the 139k readers.
[1:49:13] So this is 100k that we've picked up in the last 12 months. As I said, we're cycling through
[1:49:17] subscribers to have this really targeted high quality list of readers that engage.
[1:49:22] We're seeing about a third coming from meta ads, which is that sponsorship money that runs back
[1:49:26] into the flywheel. I'll show you in a second. Lots of recommendations from other newsletters
[1:49:31] who on the Beehive platform, you can share,
[1:49:35] you can recommend other newsletters.
[1:49:37] We pay for some of those recommendations
[1:49:39] when there's another newsletter
[1:49:40] that has really relevant audience
[1:49:42] that we want to jump onto.
[1:49:43] And then lots of direct and social
[1:49:45] and the long tail of other channels.
[1:49:48] From an ad standpoint with the sponsorships,
[1:49:51] it's very real too,
[1:49:53] because we've got the choice of who we want to advertise
[1:49:57] with all the inbound that's happening.
[1:49:58] We pick up the brands that Tyler can talk to that suits that ICP and he'll write about it himself.
[1:50:04] It's in the author's voice.
[1:50:06] Really quick kind of hook there to connect to why we care about that brand.
[1:50:12] And typically giving something away is the way to go there.
[1:50:20] From a dollar standpoint, how we're selling those sponsorships, typically we're seeing $35 to $40 CPMs.
[1:50:25] CPMs. So it's about five, sometimes $7,000 per slot. And secondary placements
[1:50:32] also support that too, to increase the revenue for some newsletters. And most of it's inbound.
[1:50:40] We don't really reach out and build that list of sponsors.
[1:50:46] So what I care about the most, obviously, leading growth at Beehive is what do we do with them? How
[1:50:51] do we turn them into those customers? Now, this is where the nuance happens, right? We're building
[1:50:57] a media brand that's independently valuable, that people want to see in their inbox every Tuesday,
[1:51:02] that they enjoy reading, that they engage with, that they click links in, et cetera.
[1:51:06] If that turns into a pure brand, a beehive brand asset or a pure product marketing channel,
[1:51:12] you obviously lose a lot of that engagement. So we have an advantage naturally where the
[1:51:16] newsletter itself is the demo. So people see that in action, which I know is unique to us.
[1:51:21] But that aside, we do use it as a channel.
[1:51:25] Every launch ends up in Big Desk Energy.
[1:51:27] We occasionally offer reader-only deals on Beehive.
[1:51:31] Readers get retargeted because they meet that ICP so well.
[1:51:34] We're out there taking that list and using that for other channels.
[1:51:40] And the very subtle story of how we're building Beehive and the decisions we make and the wins and losses is obviously a very organic way to remind people of what a great product and business we're building.
[1:51:51] And you see it in the numbers. The conversion rate to paid is, if we take an average of 3.7%
[1:51:58] across a whole lot of cohorts, it's 6.4% for those that are readers first. So they're much
[1:52:03] more likely to convert to paid. And if we look at the correlation rather than causation there,
[1:52:08] that goes up to 12%. So anyone who's a big desk energy reader at any time has more than three
[1:52:14] times the chance of paying for Beehive. And on the economics, we're spending about $150,000
[1:52:21] a year on paid growth to keep growing that audience of relevant subscribers that could
[1:52:25] become BeHive customers. The sponsorship revenue is just shy of 500. There are a few other revenue
[1:52:30] sources. We've been playing with digital products and other things that get that up. There's another
[1:52:34] 100 or so grand there. That's not repeatable. And that means we've got this income of an extra
[1:52:40] 300 and something thousand dollars, which obviously goes back into the business.
[1:52:44] why does it work so well i touched on this earlier the flywheel um so every week right
[1:52:51] we're putting this out we've got this we've got this super targeted readership that is engaging
[1:52:57] at a high rate with the newsletter we're selling sponsorships and getting in front and monetizing
[1:53:02] that audience we then spend some of that money on ads the ads bring new readers and then the
[1:53:07] flywheel converts those readers to beehive customers and this machine just keeps running
[1:53:12] every single week as a key source of our acquisition. And I guess the secret source,
[1:53:18] if you think about like why this works so well, one, the founder writes it. It doesn't have to
[1:53:24] be the founder. It could be your CMO. It could be any executive. And we've seen that in many
[1:53:27] other businesses. If you go look at ramps leading indicators I touched on earlier,
[1:53:31] they have an economist who's writing that. And there's lots of great examples like that.
[1:53:36] It's honesty. You can't get it anywhere else. We often talk about what the impact is for the
[1:53:40] newsletter business and email in general with generative AI and what's happening, how easy it
[1:53:45] is to create content. We've seen huge growth in engagement with newsletter content for that reason.
[1:53:52] Stratechery, for example, is a publication that AI just can't replace. I want to see
[1:53:58] Benton's personality and I want to learn things that I can't aggregate or infer from an AI
[1:54:05] generated piece of content. We run it as a media business with a P&L. And I think that's an
[1:54:10] important shift. It's not just another marketing channel. Obviously it is, but we think about it a
[1:54:16] lot as a media business. How do we, you know, what are the inputs, how we're measuring the
[1:54:21] success of it and the goals there and financial, you know, the cost of operating that and the fly
[1:54:27] will that feed your business. I think one of the temptations is to, this is the trade-off where
[1:54:31] you think you have to take a long-term approach and I'll talk about that in a second,
[1:54:35] but at the same time, you want to make sure that it's actually doing something for your business
[1:54:39] and not just another overhead and distraction.
[1:54:41] And the flywheel enables that.
[1:54:43] We can see it converting to traffic signups and paying customers.
[1:54:48] I guess the mistakes we made, it was hard to prove it initially.
[1:54:52] We argued a lot about whether it mattered
[1:54:54] and whether it was just a cost, you know, a time cost and so on.
[1:54:57] And we got a lot better at attribution and building out the tracking there
[1:55:01] and, you know, mapping email addresses and some of the integrations
[1:55:04] to make it really clear what was happening.
[1:55:07] Paid growth went on and off.
[1:55:09] And in general, with any channel, the economics of that changes over time.
[1:55:12] And we've got our sweet spot there now.
[1:55:15] But when you rely on your subscriber list growing, you want to make sure you've got the motions to keep growing that.
[1:55:22] And I think we waited too long.
[1:55:24] I think we were too risk averse in terms of talking more overtly about Beehive and really encouraging people to check it out in a really natural way.
[1:55:34] You know, we all as marketers, especially content marketers, were all reluctant to go in for the hard sell too early until we build that trust.
[1:55:43] We waited too long.
[1:55:44] And I think as soon as we started to talk more about Beehive, we saw the conversion increase and engagement didn't go anywhere.
[1:55:51] I guess finally, I mean, look, we have some unfair advantages.
[1:55:54] We're the platform, obviously.
[1:55:55] We don't charge Tyler to use Beehive, her secret.
[1:56:00] And our buyers read newsletters by definition.
[1:56:03] I get that.
[1:56:03] But at the same time, these are all advantages that you can get with Beehive or a similar platform.
[1:56:12] Yes, you might pay a few dollars extra, but it doesn't matter at this scale.
[1:56:16] What makes it hard, as I said, is that balance of not selling initially, but being willing to sell once you have an audience with real content, they come back to you.
[1:56:25] Being honest in public every week.
[1:56:28] You've got to be open.
[1:56:30] The human factor is what people are coming to you for.
[1:56:33] And showing up for 148 Tuesdays, which is how many issues have gone out the door, you need that regularity and cadence.
[1:56:41] And anyone who works in any sort of content role will tell you that the regularity, the cadence, showing up continuously is the secret to a great content business.
[1:56:53] And the biggest lesson for us is we don't want to rent attention.
[1:56:56] We're obviously very anti-algorithm there.
[1:56:59] I want to have an audience that I own, that's relevant, that I can convert into what I care about, which is growth for our business.
[1:57:05] So definitely encourage you to build it, sell it.
[1:57:07] And then the leads are yours.
[1:57:09] And without a doubt, one of the strongest drivers of Beehive's growth.
[1:57:15] I might jump in.
[1:57:16] I can see the chat going off a little bit.
[1:57:22] Well, that was great.
[1:57:23] We're done, right?
[1:57:24] Yeah.
[1:57:25] That was great.
[1:57:26] That was really, really good.
[1:57:27] I want to hear people's feedback in the chat.
[1:57:30] Give us a rating on this presentation from one to 10.
[1:57:34] Mine's an 11.
[1:57:35] I'm like baffled that more companies don't do this.
[1:57:39] And yeah, some good 11s.
[1:57:41] That's great.
[1:57:41] I'm baffled more companies.
[1:57:42] That's a really good question.
[1:57:43] And I feel like you guys are executing it very well.
[1:57:47] And you just explained it in a really clear way.
[1:57:49] My question is like,
[1:57:50] why don't you think other companies don't do this?
[1:57:55] Yeah.
[1:57:55] Yeah. Look, I think we're seeing, I mean, our imbalance from every, you know, B2B marketing org is popping.
[1:58:04] So we're definitely learning that way.
[1:58:06] And I think, you know, it's interesting in that in 2026, we've obviously seen a huge shift in search and what's happening there.
[1:58:13] And everyone's now looking for other channels that you own where you're not a victim of what Google do with the algorithm or what LLMs are doing to search traffic.
[1:58:21] So the answer is it's happening and everyone's moving that way.
[1:58:26] But in general, it's like any content strategy, right?
[1:58:28] Like we all know the hardest thing about being a content marketer is that leap of faith.
[1:58:32] You go in, you say, hey, I'm going to publish back in the day, you know, three blog posts
[1:58:36] a week and it's going to cost us this much.
[1:58:38] And we hope it's going to turn into traffic.
[1:58:40] And we hope that traffic is going to be qualified.
[1:58:42] And we hope that qualified traffic is going to convert.
[1:58:45] That's always the go with any sort of content strategy.
[1:58:48] Now, the cool thing about a newsletter is you have a lot of signals and you control the deliverability. As soon as you have an audience, the impressions are there. Times your open rate, you're in front of them. There's no hope of Google or some other social algorithm driving that. So that content in general is that.
[1:59:07] And then I think the other thing is people don't appreciate how effective it can be at converting to pipe or to signups or whatever your business's goal is.
[1:59:18] So it's not the economics of these kind of channels aren't known.
[1:59:23] We see it, you know, when I'm talking to these great brands like Profound and Brex and all these others.
[1:59:28] And you see, you know, you see a big line in their attribution model for newsletter, you realize.
[1:59:35] but I don't think it's well known out there.
[1:59:38] Yeah, it makes much sense.
[1:59:39] James asked about the meta ads.
[1:59:42] If you could double click,
[1:59:45] he was just curious about,
[1:59:46] let's see this,
[1:59:47] how much are you spending?
[1:59:49] What conversion events are you passing
[1:59:50] and how much are you?
[1:59:51] Totally.
[1:59:53] Yeah.
[1:59:53] So one, there's an agency out there
[1:59:56] headed up by Nathan May
[1:59:58] and they're experts in this stuff.
[2:00:00] He's got a lot of good content
[2:00:01] about meta ads for newsletter growth.
[2:00:03] You should check his stuff out.
[2:00:04] but they we typically pay about a dollar 50 to 250 a subscriber the conversion events are
[2:00:10] interesting and this is where nathan's the expert we used to obviously the typical conversion event
[2:00:14] is a confirmed subscriber so you can have a double opt-in for email where they they subscribe and
[2:00:20] then they get an email and once they confirm that that's the typical event but there's some cool
[2:00:25] other stuff you can do like second open and then so on it depends how often you publish your
[2:00:29] newsletter because the attribution window can get too wide. Um, but you can go for like your
[2:00:34] engaged subscribers, or you can also put some trait filtering, um, on the subscription form.
[2:00:39] Uh, so which is, which is what's worked for us in, in a couple of places where we'll say it will
[2:00:45] pay for subscribers as the conversion event that are in tech in the United States, et cetera, um,
[2:00:52] on the subscriber form, just so you're paying for like quality subscribers. But, uh, there's,
[2:00:57] there's a lot you can do with med off and newsletter growth without a doubt and you're
[2:01:00] doing like broad broad targeting this like creative is the targeting type thing that's right
[2:01:06] exactly because i've always thought like if you have a target account list and i know you guys
[2:01:12] are more plg than that but if you had like a target account that you really want to break into
[2:01:15] like you did you spend so much money to get those those like a bunch of people at those companies
[2:01:19] to start reading your newsletter right so if you did like targeted ads but just to get people to
[2:01:24] are consuming your media, like that's super valuable to you.
[2:01:27] Have you experimented anything along those lines or even outbound?
[2:01:29] Yeah.
[2:01:30] CEOs?
[2:01:31] Not outbound.
[2:01:33] Yeah.
[2:01:33] I mean, candidly, not a whole lot on the enterprise side.
[2:01:36] Our enterprise business is growing.
[2:01:37] It's increasing.
[2:01:39] Our sales-led business, I'd call it, is an increasing proportion
[2:01:42] of our overall revenue.
[2:01:43] It's getting up there.
[2:01:45] So it's not something we've tried a whole lot intentionally.
[2:01:49] I think, look, also Big Desk Energy, like this particular publication,
[2:01:52] is very PLG founder focused.
[2:01:55] I don't think it'd be perfect.
[2:01:57] We'd be better off leading.
[2:01:58] Yeah, that's right.
[2:02:00] Exactly.
[2:02:02] But I'm all for it.
[2:02:03] I mean, we all know the struggles of trying to nurture
[2:02:05] and offer value to pipe without selling too hard.
[2:02:09] And real thought leadership, that's super relevant to them,
[2:02:13] is the way to go rather than each week's nurture,
[2:02:17] checking in if they're ready to buy yet.
[2:02:19] So it's definitely a very strong strategy.
[2:02:21] And again, a lot of our customers are very enterprise oriented.
[2:02:25] Brex do a lot there.
[2:02:26] Their entire newsletter pipe is driving people to events, for example.
[2:02:31] So they get people in their local events, which are their enterprise customers that they're going to convert.
[2:02:36] Yeah.
[2:02:36] So just because we have like a couple more minutes, I'll just share.
[2:02:40] The interesting thing about this is not like this model of we build a media property and our audience,
[2:02:48] people in our ICP love it and then we make money through sponsorships and then also through
[2:02:52] selling our own stuff is not specific to newsletters like you can do that the other
[2:02:56] angles that I see specifically if you have a company where your executive is not good at writing
[2:03:02] would be in-person events so like a customer conference where you get people to sponsor to
[2:03:07] cover the cost of the conference and then you get to get your target accounts there
[2:03:09] could be like dinners where you partner with the company they or they sponsor the dinner and you
[2:03:14] bring your customers and they bring their customers uh it could be virtual events so i used to run
[2:03:19] a virtual event business that was like the part of the agency and it was like a million dollar
[2:03:25] business just the event and then we also fed like a whole our sales team with the virtual event so
[2:03:30] it can show up in a bunch of different ways if you if you're worried that your ceo is not going
[2:03:34] to be able to write uh gen z speak in a newsletter that people find super interesting which obviously
[2:03:42] So I think I totally agree that one other quick comment that I wanted to shout, just there's like three questions about it is tying it to a person and an executive where either where your founder or CEO or some executive doesn't like writing or maybe they're not the founder or CEO, but you're worried about the brand being built for them personally rather than the business.
[2:04:06] You don't absolutely don't need to build tied to a single human that people can name.
[2:04:12] So in our case, obviously, it's Tyler and that's the example.
[2:04:14] Check out Leading Indicators, Ramps publication.
[2:04:17] There's a huge amount of personality and it feels very human.
[2:04:21] I read it.
[2:04:21] I feel like I know that person, but I actually don't know who they are.
[2:04:24] I know who they are now, but it's not published who they are.
[2:04:28] There's no single brand.
[2:04:29] It's just Leading Indicators, but it's written in a very human way.
[2:04:32] And you develop rapport and a relationship with the reader that way.
[2:04:35] um so you can absolutely pursue this strategy without going and putting a physical human out
[2:04:41] there um and tying to that risk if that if that's you know the brand and how you want to do things
[2:04:46] well that's the other thing so like i used to work at this company called keyplay and we had
[2:04:50] a media company called peer signal which was like a big way that keyplay grew and their
[2:04:55] unique thing was data so we'd attract a bunch of data about the market and use that
[2:04:59] to create like endless level content and leading indicators has data or gong had
[2:05:03] data with their, I forget if it was Gong Labs or something, but like, yeah, you need something
[2:05:08] unique, but data is a great one. If you have data that comes off as exhaust from your existing
[2:05:12] customers. So this is sweet. Darren, anything you want to like, should people connect with
[2:05:17] you on LinkedIn? Absolutely. Yeah. Hit me up, connect on LinkedIn. Always happy to chat more
[2:05:22] about this. Happy to go deeper into specific plays. Yep. Hit me up, reach out. This was fun.
[2:05:28] Thanks for having me. Hey, thanks so much, Darren. This was great. See you soon.
[2:05:33] maybe two in attendee
[2:05:36] brendan how we doing what's up man i'm good how are you good to see you yeah i'm great
[2:05:46] i don't have as dialed in of a virtual background as you but you know
[2:05:51] one day you have fun yeah this has been uh been very good so far who else put in the chat if
[2:06:01] You're having fun.
[2:06:02] Thumbs up or thumbs down?
[2:06:03] Be honest.
[2:06:04] Thumbs down.
[2:06:04] Yeah.
[2:06:07] Epic.
[2:06:09] Any major takeaways so far, by the way?
[2:06:11] Thumbs up.
[2:06:12] Thank you, Katie.
[2:06:12] Appreciate it.
[2:06:16] Yeah, there were loads.
[2:06:18] There were loads.
[2:06:18] Yeah.
[2:06:19] Nice.
[2:06:20] Okay.
[2:06:21] Let's get into this session.
[2:06:23] This session is going to be fun, everyone.
[2:06:25] Brendan's going to walk through a marketer's guide to Outbound that actually works, his
[2:06:29] idea of micro campaigns.
[2:06:31] which is super interesting. And then we have a little, a little treat, some marketing applications
[2:06:38] of micro campaigns. And then the, the fun part about this session is going to be much more
[2:06:42] interactive. So we'll get to that stuff earlier, but then we're going to bring people up on stage
[2:06:47] to either get feedback on your existing outbound or to come up with micro campaigns on the fly.
[2:06:54] So a true live session. So make sure to pay attention and then be ready to drop your stuff
[2:06:59] in the chat if you want to come up and get some free micro campaigns brainstorming live.
[2:07:04] So with that, Brendan, I'll hand it over to you.
[2:07:06] You can take us away.
[2:07:08] Sweet.
[2:07:08] Thanks, man.
[2:07:08] And yeah, as you're thinking about that, I am excited about the interactive part.
[2:07:11] It's fun to brainstorm these things live because you'll see like, this is like a creative
[2:07:18] process.
[2:07:19] It's super fun.
[2:07:19] And so as we go through this, I just have a few slides I'll fly through.
[2:07:22] But think about that for your own business as I'm laying out these examples.
[2:07:26] and the other thing to note here is,
[2:07:31] and we'll talk about this in a second,
[2:07:32] but it's also like the best things
[2:07:34] are very, very specific to your business
[2:07:36] and they shouldn't be,
[2:07:38] like a great micro campaign
[2:07:40] is irrelevant for another business.
[2:07:43] Like they wouldn't be able to run it.
[2:07:45] So it's not like B2B SaaS in San Francisco, CIOs.
[2:07:48] So we'll get into it.
[2:07:49] All right, I'm gonna share my screen
[2:07:51] and we'll cruise through it.
[2:07:54] Alrighty.
[2:07:55] So micro campaigns, a marketer's guide to outbound that actually works.
[2:08:00] So first of all, the problem, I probably don't have to state this, but generating pipeline
[2:08:04] is very difficult.
[2:08:05] You've probably all felt this if you've been trying to generate pipeline the last few years.
[2:08:10] And my suspicion is this does not get any easier.
[2:08:14] I have these, I put dotted lines here of like what I think is going to happen.
[2:08:19] I don't know.
[2:08:19] Maybe this is controversial, but I don't think it is.
[2:08:21] Basically, reply rates are going down and the number of activities, the number of emails
[2:08:24] sent is going up. Everyone here probably already feels this. I'm inundated with notifications and
[2:08:30] emails and Slack messages all day long. And automated tools are only going to make this worse.
[2:08:37] So that is the problem. One solution is this concept of micro campaign. So the way I define
[2:08:43] this is it's a small relevant list built around a signal or a rich data point, which we'll talk
[2:08:48] about that indicates timing right now. So number one, think about 50 to 250 contacts. It's super
[2:08:54] targeted. I'll go through a couple examples in a minute here. Number two is it's specific. So I
[2:08:58] say these are like rich data points. I need to come up with a better name for this, but this is
[2:09:01] like not number employee, number of employees, or are they hiring or not? It's like very specific
[2:09:07] to your business. So like if you're selling toast or something like SMB software, it's like how many
[2:09:14] locations do they have? So like how many POS systems? What is the foot traffic at that location?
[2:09:19] Has there been a bad, a negative Yelp review because of slow service or something like this?
[2:09:24] Um, and then, or signals, which we can talk about.
[2:09:27] And then, uh, which is kind of relevant to the timing.
[2:09:30] Um, so it should be relevant now and it's not going to be relevant in a month or even
[2:09:37] a week.
[2:09:37] And I'll go through an example in just a second here.
[2:09:41] Um, Eric, anything to add before I continue on?
[2:09:45] No, I think that's great.
[2:09:46] Okay.
[2:09:47] Um, this is the way I'm just like making up, uh, for a fake company here, but this way
[2:09:51] I would think about is like TAM, you know, you could say SAM, you know, ICP is kind of smaller,
[2:09:58] but TAM say it's 150,000 accounts. You're going to revisit this annually. Frankly, it's like,
[2:10:02] you probably don't actually want to market to these people necessarily. Like if they come in
[2:10:06] down fine, but you're not going to be assigning these out to, you know, AEs, you're not going to
[2:10:10] be putting ad dollars behind all of these accounts. And then the ICP, these are like your 30,000 great
[2:10:16] accounts. So again, just making up numbers here, but let's say it's like you tier your 30,000
[2:10:21] accounts in HubSpot or Salesforce, and you say, you know, there's 15,000 tier three, 10,000 tier
[2:10:26] two, and a thousand, or sorry, 5,000 tier one, the signal based market that you can kind of run
[2:10:34] a micro campaign into might be 112 people today. So this is like, and this changes daily or weekly.
[2:10:44] And so this is very dynamic. Maybe if we have time, we can talk about this too. But as you
[2:10:48] implement this. This is one of the biggest challenges. I don't have a great answer for it,
[2:10:51] but it's not very predictable because you don't know, you know, uh, how many signals are going
[2:10:56] to fire on any given day or week. So it's not as predictable as just putting in a hundred people
[2:11:03] into a sequencer every day, but it should be much, much more effective. Um, again, just to kind of
[2:11:09] one more time, talk about sort of the old way versus the new way you're going to buy, you know,
[2:11:12] B2B database that might have stale data. It has a limited number of filters.
[2:11:18] And the output of that is like, it's basically just a volume game, right? So you want to reach
[2:11:21] out to a thousand people to get one meeting versus going really deep on specific data points
[2:11:29] that are specific to your product, which also probably require you to build like an agent,
[2:11:34] like AI workflow or an agent to get them or scrape certain data. And then same thing with
[2:11:41] signals. You want to have some sort of like place to capture these signals. And this is way more
[2:11:46] effective. So you might send 100 contacts an email or call into 100 people and get 10 meetings out of
[2:11:53] it. So it should be much, much better. Just to make this clear, I'm going to walk through a few
[2:11:59] examples. The first one that I use a lot is like, just think about as a consumer receiving a call
[2:12:05] or an email from someone. If I get an email or a call, you know, I'm in Austin, if they're like,
[2:12:10] hey, we just got a bunch of used Teslas on our lot. Do you want to come down on Saturday and
[2:12:15] check them out? That's not a great email. It actually didn't say anything. But if I'm in the
[2:12:19] market for a used Tesla, I'm going to be like, actually, yeah, that's perfect. I'll come check
[2:12:23] them out. And then the inverse is also true. They could send me a perfect email and say,
[2:12:29] hey, we have these common connections. And I know Eric too. And my favorite taco spot is this place
[2:12:34] in Austin. And I know it. If I'm not in the market for used Tesla, it's like, it doesn't matter.
[2:12:39] I'm actually not going to say yes to that because I'm not in the market for that product.
[2:12:44] And so this is like maybe contrarian, maybe not as much as it was a year or two ago.
[2:12:49] But I think timing or relevance is 10x or like literally 100x more important than personalization.
[2:12:55] So a lot of people think like, oh, I'm going to use AI and personalize all my emails.
[2:12:59] That's not going to get you more meetings.
[2:13:02] The timing is what's going to get you more meetings, which is what micro campaigns are built for.
[2:13:07] Brandon can you go back to the the concentric circles one yeah and then this is basically saying
[2:13:12] this smb 112 accounts in yellow that's the timing is right for them exactly they're like the 112 out
[2:13:20] of 30 000 people who are most likely to book a meeting right now because they're in markets
[2:13:24] for a used test and that's why it changes daily weekly because they come in and out of market
[2:13:28] quickly so that's exactly right yeah so there's 30 000 companies you could sell to
[2:13:34] but you want to find the people that are most likely to take a sales meeting with you this week
[2:13:41] and to convert into revenue. And this is one of those cool things that like a bunch of the smart
[2:13:45] people I talked to have all, you know, landed on the similar conclusion. So again, domain collective
[2:13:51] OGs and you remember inside Datadog's ABM machine newsletter with Kevin Driscoll, who runs the ABM
[2:13:56] machine. He did the same thing, which is like, oh, let's go, Michelle. This is huge.
[2:14:01] MLTB AM, the most likely to book a meeting list, which is the same thing. It's like,
[2:14:06] who's most likely to book a meeting list? Exactly.
[2:14:09] I didn't know someone would be quoting my own newsletter to be on virtual.
[2:14:14] All right, keep going, Fred. I chose some more.
[2:14:16] Yeah, exactly. I haven't heard that. Yeah, exactly. Most likely to book a meeting.
[2:14:20] And then, of course, convert. Okay, sweet. So let me go through a couple more examples that
[2:14:26] obviously for B2B that are more relevant here. So this is one that a real example from a security
[2:14:33] company when I was consulting, they care about when a company updates their privacy policy page.
[2:14:41] So they sell to consumer products. So like think Nike or United Airlines. And you've probably gotten
[2:14:49] these emails where it's like, hey, we update our privacy policy page or terms of service. And it's
[2:14:52] like, I don't know why I'm getting this. I'm just deleting all these, but you legally have to email
[2:14:56] everybody when you update those pages. And part of their product helps kind of that influx of
[2:15:02] responses when those emails go out to like sift through that and like take people out of their
[2:15:06] marketing automation software, make sure that they're all compliant. And so what we decided was
[2:15:14] that's a good time to go reach out to these companies because they just felt that pain.
[2:15:19] And so if they had 30,000 accounts or 15,000 accounts that are tier one in Salesforce, we want to know what are the whatever 212 who have updated their privacy policy page in the last week.
[2:15:32] And we're going to use that in our message, which is also important in a micro campaign.
[2:15:37] Sometimes you want to use the signal in the message.
[2:15:41] Sometimes you don't.
[2:15:42] So another one would be like somebody was on our pricing page this morning.
[2:15:44] It was probably a good person and company to go reach out to.
[2:15:47] It's kind of weird, in my opinion, to go reach out and be like,
[2:15:49] Saul, you're on our pricing page this morning.
[2:15:51] But you still want to reach out to them.
[2:15:52] But you might not actually want to say the exact signal of why you're reaching out.
[2:15:56] But in this example, you definitely do.
[2:16:00] And you're like, hey, Saul, you just updated your privacy policy page.
[2:16:02] Probably got an influx of responses.
[2:16:05] We help handle that in X, Y, and Z ways.
[2:16:07] You can try it out for here.
[2:16:08] And by the way, if you want to learn more, let's chat.
[2:16:10] The last example I'll share is this is a company that has a pre-vetted database of candidates that are actively looking for jobs or passively.
[2:16:24] And so when an open rec opens up, you would automatically query the database and reach out to the hiring manager.
[2:16:34] So in this case, there's three open recs for enterprise AEs.
[2:16:37] So you would automatically find who is the hiring manager, in this case, a VP of enterprise sales.
[2:16:44] Send them an email and say, so I just opened up three recs last week.
[2:16:48] Here's a handful of potential candidates that you can check out.
[2:16:55] And oh, by the way, if you want to see more, we have a database of pre-vetted candidates.
[2:17:00] That's what we offer.
[2:17:01] And so we'd love to hop on a call and talk with you.
[2:17:03] This is a good example of one where like you are reaching out today, but if you sent that same micro campaign in 30 days, that VP is going to be like, this was cool, but I just hired these people last week.
[2:17:17] And so it's super important that you reach out.
[2:17:20] And again, the email doesn't need to be amazing.
[2:17:22] It doesn't need to be like this magical personalized thing.
[2:17:24] It just needs to be relevant and timely.
[2:17:26] And so it's just like, hey, saw your hiring and then you're permissionlessly adding something of value.
[2:17:31] Here's five candidates that you can check out.
[2:17:33] And then we have a bunch more in our database of candidates.
[2:17:38] By the way, the last thing I'll say on this really quickly is I think the offer or like the call to action is super important.
[2:17:44] The examples here are like cold email or maybe a cold call or a message on social.
[2:17:52] I try to end an email, cold email, as much as possible with anything other than do you want to spend 15 minutes with me or do you want to take a 30 minute demo?
[2:18:01] It's like that's an ask.
[2:18:03] I want to end with an offer.
[2:18:05] I want to give them something.
[2:18:06] I want to say, hey, I've got five candidates for you.
[2:18:08] Or worst case scenario, if here's a case study of somebody that looks similar to you, I think
[2:18:13] it might be helpful for you.
[2:18:15] Give them something as opposed to hitting them with a cold email and asking them for
[2:18:19] time.
[2:18:22] All righty.
[2:18:23] Really quickly, just to run through this, it's probably intuitive, but oh, actually,
[2:18:27] one thing I will note for the example for the privacy policy page in that consulting
[2:18:31] process. I got that idea from their best sales rep. And so I would interview the top rep or top
[2:18:38] two, if you're in marketing, go interview the top rep at your company or a couple reps,
[2:18:43] interview your founder, and just ask them, what does a great meeting look like? What does that
[2:18:48] company look like? What does that person look like? And in that conversation with that rep,
[2:18:52] he was like, I do this one thing with my 200 target accounts where I go and look at their
[2:18:55] privacy policy pages. And then I noticed like they have to publish the date. And so then I can
[2:19:00] see if it's recent, I go reach out with this message. And it always seems to convert. I'm like,
[2:19:04] okay, great. Let's go build an AI workflow to scrape your 250 accounts. And oh, by the way,
[2:19:10] the other 15,000, and we can just run that scraper every seven days or every 30 days.
[2:19:15] And we can do this in bulk. So then you choose a signal, you build the list. Again, this is going
[2:19:19] to be dynamic, whether it's daily or weekly, depending on the micro campaign, there's probably
[2:19:23] going to be a different frequency, like a champion play might be weekly or monthly.
[2:19:26] somebody on your website might be a daily run
[2:19:29] you're going to
[2:19:31] message depending on if it's relevant or not
[2:19:33] the message should mention it
[2:19:35] and then ship it fast so again timely
[2:19:37] you want to
[2:19:38] ship these things quickly and think about
[2:19:41] this as an experiment
[2:19:43] many of these will fail
[2:19:44] more of them will fail than succeed
[2:19:47] and so how do you just find the winners
[2:19:49] double down on those and then cut the ones
[2:19:51] that aren't working and just experiment quickly
[2:19:53] that's it
[2:19:56] Yeah, this article is pretty old, actually.
[2:19:59] I should do an updated version, but you can look at it here.
[2:20:01] But this presentation is better than the article, frankly.
[2:20:06] Okay.
[2:20:06] In that article, though, by the way, I do mention how will this play into AVM, which I think is the most relevant thing here.
[2:20:13] The output in my world on the sales side is a sequence, a call, email, social touch.
[2:20:23] Eric, I'm curious.
[2:20:24] Do you ever think about what the output of this could be
[2:20:28] if it's not a sales sequence?
[2:20:30] Oh, that's crazy, Brendan.
[2:20:32] What a good question.
[2:20:34] If only I had an example of a play that I ran
[2:20:37] from your idea that dropped our cost per qualified meeting
[2:20:41] by 5x when I was in-house.
[2:20:44] What?
[2:20:45] Okay.
[2:20:45] And slides.
[2:20:46] Which I do.
[2:20:48] This is cool.
[2:20:48] Micro campaign to the power of ads.
[2:20:50] so i'll run through this quickly and then hopefully we'll still have time to do
[2:20:54] um the live stuff okay so long long story short um i worked at this company called keyplay what
[2:21:02] keyplay did is we did icp modeling software so we sold to marketers um and abm teams who needed to
[2:21:08] like basically build a list of target accounts and so we were doing normal ads and it was like
[2:21:13] not really working that well and then talked to brendan and had this macro campaigns idea and i
[2:21:18] I was like, damn, what can we do and how can we use ads to do this?
[2:21:22] And so this is slightly different, but the insight is the slot layer ads unit is really good.
[2:21:26] So what we would do is our CEO had a big personal brand.
[2:21:29] So he'd write a LinkedIn post and in the hook, it would say, last week I helped the 80 million
[2:21:32] era SaaS security company whose CMO is frustrated with their targeting approach.
[2:21:35] That's like the hook.
[2:21:37] And for this play, we're like, let's focus on security companies.
[2:21:40] Or if I was running AVM at a fast-growing screening company like these three companies,
[2:21:44] here's how I'd avoid wasting money on bad fit accounts.
[2:21:47] and so we create these posts they get organic reach and engagement we even got like i think
[2:21:53] we got a meeting with snick from this post just by tagging them in it because they see this whole
[2:21:56] pitch about like how you'd solve this problem for them and then we'd run this as an ad these
[2:22:01] thought leader ads to target accounts so we'd run these two thought leader ads and these would drive
[2:22:07] to a specific offer which is like if you're interested our team can do a free segmentation
[2:22:10] audit for you just to type form on a website and then we run these image ads as air cover which are
[2:22:16] like trusted by the smartest leaders in security, security company, secret weapon, right?
[2:22:21] All the, all our security customers we have as logos.
[2:22:25] Um, and then we take engagements from ads via Phantom Buzzer and Fibbler, and then filter
[2:22:30] and enrich and do outbound from the CEO.
[2:22:32] And the outbound would be like, Hey, I saw you like this post.
[2:22:35] Do you want me to do this segmentation audit for you and have my team set it up?
[2:22:37] And it'd be from the account that sent the ad.
[2:22:41] Um, and it crashed it, like dropped our cost per qualified meeting by 5X.
[2:22:46] And the beautiful thing, let's see if this works.
[2:22:50] Oh, I made an animation in Claude that doesn't work.
[2:22:52] The beautiful thing is if you want to change the hook,
[2:22:56] you just edit the thought leader post from,
[2:22:58] I helped an $80 million AR SaaS security company
[2:23:00] to I helped an $80 million AR HR tech company.
[2:23:04] Or if I was running ABM at a fast growing HR tech company,
[2:23:07] like Gusto or whatever.
[2:23:09] And then you just run it to a new audience.
[2:23:11] And the audience who would run it would be like
[2:23:13] a couple of thousand people and just do manual bids,
[2:23:17] way above recommended so we can make sure it worked.
[2:23:19] This is, so I think this is like how you do micro campaigns.
[2:23:22] If you were doing, you were a marketer.
[2:23:26] There's other examples.
[2:23:27] So like Kaylee from Thorapest, Kaylee Edmondson would,
[2:23:33] her target accounts, the signal they cared about was like,
[2:23:35] you have multiple security frameworks you have to deal with,
[2:23:41] which means that you have auditors for each different company.
[2:23:44] And so it was like this really bad pain point.
[2:23:46] And she called that with her team, the audit slog.
[2:23:49] And then they would find accounts that just had a job post that show that
[2:23:51] they were hiring someone to deal with multiple frameworks.
[2:23:54] And then they would run ads that are like, Hey, get out of the audit slog.
[2:23:56] Do you experience in the audit slog?
[2:23:57] And then follow up two weeks later to engagers in this first super well.
[2:24:02] And Lendio, the team that was just on had a similar thing where they had
[2:24:05] AEs film video ads and then run them just to target accounts that had the
[2:24:08] segment in them.
[2:24:10] So those are a couple examples of like how to use ads for micro campaigns, but I think that's a.
[2:24:17] Will you show the Fibbler slide again?
[2:24:18] People are asking.
[2:24:20] Oh, yeah.
[2:24:21] And then what was the other tool that you used?
[2:24:23] Was it Phantom Buster?
[2:24:25] Yeah.
[2:24:26] Yeah.
[2:24:29] By the way, when I look at this, yeah, my mind goes to, yeah, ads.
[2:24:36] Like this is ABM.
[2:24:38] It's like there's sort of this funnel that is like both sales and marketing coordinating against the same micro campaigns at the same time.
[2:24:48] Or you can sequence it like marketing is going to warm up the audience with ads.
[2:24:53] And then two weeks later, it's sequenced so that two weeks later or some period of time or based on interaction with those ads, then you have sales reach out.
[2:25:03] yeah and i would just do like we we would run this as like run play see how it worked decide
[2:25:11] if we want to double down or do a new play we can do it with every single micro campaign that
[2:25:15] you're running so like these companies that are um hiring for aes you could write a thought leader
[2:25:21] post from your ceo that's like i just talked to five aes who are looking for roles at these types
[2:25:25] of companies and then run that as a thought leader add to those accounts that are hiring
[2:25:29] right now right so there's like totally there's lovely idea of using the thought leader as a
[2:25:34] ad unit because you can edit the post so you can keep the meat and edit the post to whatever the
[2:25:38] new hook is it keeps all the engagement from running the ad but then is it pushing to a
[2:25:42] custom page or no custom website page either one yeah you can okay just leave it as a post okay
[2:25:48] we bit off a lot see maybe we bit off more than we could chew we got time for one person
[2:25:53] live to brainstorm some micro campaigns does anyone either have outbound you would like feedback on
[2:26:00] given this presentation or would you like to brainstorm a micro campaign idea live
[2:26:05] put in the chat if you do and we'll see if you can bring you up
[2:26:08] yeah by the way the like turing test for me of a great another turing test that i use sort of like
[2:26:14] of a good micro campaign is like i as an outsider actually usually can't come up with a good idea
[2:26:20] for that team, I can ask some questions and figure, you know, pull that information out.
[2:26:25] But like the marketer or the seller or the founder at that company is the one that typically
[2:26:31] finds like the best ideas.
[2:26:32] Like they have, they have that tacit knowledge in their head.
[2:26:35] Okay.
[2:26:36] Well, no one's answering.
[2:26:37] So I guess we'll just go questions.
[2:26:39] I don't have questions for us.
[2:26:41] I'll put them in the chat if you do.
[2:26:44] Oh, let's go.
[2:26:45] Yeah, Daniel, let's go.
[2:26:46] Harper.
[2:26:46] All right.
[2:26:47] Daniel, I'm going to bring you.
[2:26:50] Let's see if I can promote you to a panelist.
[2:26:52] Let's see one sec.
[2:26:55] One sec.
[2:26:56] Daniel Harper, who just ran the New York City Marathon.
[2:26:59] Let's go.
[2:27:00] Congrats.
[2:27:02] I'll just allow you to, yeah, okay.
[2:27:06] Okay, we'll do it live.
[2:27:07] I'm promoting you to panelist.
[2:27:08] All right, we should be up here in a sec.
[2:27:14] I wrote it, Daniel.
[2:27:15] Kick Eric and me both out.
[2:27:16] We'll have like three minutes to do this,
[2:27:18] we're gonna have to speed run a micro campaign idea okay pressure's on
[2:27:31] huh is it working yeah it said he's rejoining there we go i say sweet
[2:27:39] what's up daniel
[2:27:48] Yes. Okay.
[2:27:56] Good. That took a second.
[2:28:00] Yeah, it's okay. We got, you know, three minutes to come up with the micro campaign live.
[2:28:04] Sick. Okay. Let's go for it.
[2:28:07] So give us your, have you had any micro campaign ideas already that you want to kind of workshop or start off of?
[2:28:13] Or is this completely raw where you're like, let's come up with a...
[2:28:16] It's pretty raw.
[2:28:17] We just, so for context, just joined as head of growth marketing at Routerstack, I guess it was last week.
[2:28:28] Congratulations.
[2:28:29] Let's put, if I had a board, it would actually be last week.
[2:28:33] Yeah, we'll have to get a little keyboard with some samples on it next time.
[2:28:38] Anyway, yeah, so I joined as head of growth marketing, working closely with the sales org and the SDR team.
[2:28:47] on identifying and reaching out to a new,
[2:28:53] not necessarily a new ICP, but new persona at our ICP.
[2:28:59] So we'd love to work closely with her on APM campaigns to, you know,
[2:29:05] to get in front of the target audience when it's relevant with some like
[2:29:09] personalization, gifting, all of that stuff.
[2:29:12] And what is the person, what are you selling to this person?
[2:29:15] Who is the persona and what are you selling?
[2:29:17] We're selling to marketing ops.
[2:29:20] Okay.
[2:29:23] And we're selling an audience builder.
[2:29:25] Okay.
[2:29:26] Rudder Stack historically has been sold to the data teams.
[2:29:29] It's segment.
[2:29:30] It's an open source segment replacement.
[2:29:34] And the audience builder is a big piece of the CDP,
[2:29:37] the customer data platform.
[2:29:39] And why do they care about an audience builder?
[2:29:43] People care about audio?
[2:29:44] I think people can, audience builders, in order to ensure that you're hitting the right people in your ad campaigns, lifecycle marketing campaigns, etc.
[2:29:58] So running lots of ads, recently launched ads, maybe already using segment, I assume.
[2:30:05] So like scraping a job description is like maybe they're using segment or something similar.
[2:30:09] I would scrape job descriptions for that.
[2:30:11] obviously like they have somebody in seat so this is like sort of just layer one would be filters
[2:30:17] layer two would be okay they've launched 30 ads in the last week on facebook or whatever
[2:30:22] the metrics are yeah um what for someone in market for yeah audience builder is there a
[2:30:30] trigger to be like oh we need to this thing went wrong with segment or we need to break
[2:30:34] what is it a pain point that's a good question so the segment on the cdp side but on the audience
[2:30:39] building side, it's folks like high touch, perhaps.
[2:30:44] So if you're in market looking for high touch, then it's a good time
[2:30:48] for us to show up. Interesting. Looking for
[2:30:52] a competitor. And what would make them look for high touch?
[2:30:56] That's a good question.
[2:31:00] Anybody in market for a CDP would be looking
[2:31:04] at the likes of segment, router stack, high touch, etc.
[2:31:07] um that's a good question um what other signals outside of that that's i think what i'd love to
[2:31:14] brainstorm with but with three minutes i know well i like the so yeah job scraping drop posts
[2:31:22] for competitors yeah yeah maybe if they're connecting with sales people on the competitors
[2:31:28] team on linkedin that might be a signal that there's yeah i mean yeah and you know with an
[2:31:34] audience builder we connect to the data warehouse so having folks that use these tools that they
[2:31:40] use all the data warehouses that we connect with or we have integrations with the downstream
[2:31:46] destinations that you want to send those audiences to obviously our platforms everybody has those but
[2:31:51] you know ceps or maps um you know crms things like that um there's another thing we we've built
[2:31:58] the list in clay so we've got this motion started just trying to figure out how to scale it so
[2:32:02] are you scraping
[2:32:05] technographics from job description or getting that
[2:32:07] anywhere like that's probably not something that's
[2:32:09] in a yeah
[2:32:11] yeah
[2:32:13] yeah from job
[2:32:15] descriptions yeah
[2:32:17] nice so like it'll say they're hiring
[2:32:20] you know some new data engineer and it says
[2:32:21] we want you to have familiarity with
[2:32:23] snowflake and high touch
[2:32:26] and whatever and so it's like okay cool that
[2:32:27] company uses these tools
[2:32:28] yep you got it yeah nice
[2:32:31] yeah yeah combined with like blunt all right well this was a good yeah thanks for having me on
[2:32:38] you know we i don't know if we came up with my comment live but did you did you get anything
[2:32:44] useful out of this uh i would dig into the pain i would dig into the pain i would talk to sales
[2:32:48] reps and your founder and say like what is what is the pain that they're feeling that they might
[2:32:52] want to that makes them move really quickly to buy there's probably something in there that you
[2:32:57] could pull on the trigger that brings it in market which your reps would know because they're talking
[2:33:00] people with it. Give us a rating. This was a unique session. Give us a rating on the session
[2:33:06] and some feedback for us. I'm going to go ahead and drop you guys to attendees, Brendan.
[2:33:10] Thanks, Eric. See you.
[2:33:13] Thanks, Daniel, for coming up. I appreciate that.
[2:33:15] Of course.
[2:33:22] All right, Mark, how are we doing?
[2:33:28] Good.
[2:33:29] All right, sweet.
[2:33:32] That was a little bit hectic, but thanks for bearing with us.
[2:33:37] All right, well, Mark, thanks for...
[2:33:39] This session is really interesting.
[2:33:41] It's about using AI combined with sales calls to make Google Ads specifically more efficient.
[2:33:46] I think it's like a really tactical workflow that almost all of us can benefit from.
[2:33:51] It seems to be that Google Ads is one of those things that if we were to audit our own work,
[2:33:56] That's one of the biggest places where we're like, yeah, I know this is true.
[2:33:59] I just like haven't cleaned up these negative keywords or fix these, uh,
[2:34:03] partner issues.
[2:34:04] So this is a really cool way to use AI to help, help with that.
[2:34:07] So yeah, that's, that's all.
[2:34:08] Thanks Mark.
[2:34:09] I'm going to hand it over to you and you can get us.
[2:34:11] Great.
[2:34:12] Thanks.
[2:34:12] Thanks Eric.
[2:34:14] Glad to read everyone.
[2:34:16] Share the right screen here.
[2:34:22] It's on full screen.
[2:34:25] everybody's having screen sharing issues today
[2:34:30] so i have i'm going to talk to you about a couple of use cases i'm a i'm a consultant
[2:34:40] and have a bunch of different clients um and what i've done is i do a lot of paid marketing
[2:34:47] and i'm very claude pilled as they say and what i've discovered is making some connections
[2:34:54] between, here we go, making the connection between the different platforms that are
[2:35:04] available to you in Salesforce or other can be super powerful.
[2:35:09] And that's what I'm going to show to you in a second.
[2:35:16] We're getting the desktop right now.
[2:35:19] You're still on the desktop?
[2:35:20] Yeah.
[2:35:22] How about...
[2:35:24] How about now?
[2:35:26] Nope.
[2:35:31] We all practice this.
[2:35:36] Okay, how about now?
[2:35:38] Yep.
[2:35:39] Okay.
[2:35:42] Still good?
[2:35:48] Perfect.
[2:35:49] So I'm going to talk to you about how I've used the connection between gong
[2:35:54] and Salesforce and Google Ads.
[2:35:56] And making that connection has saved a lot of money
[2:35:59] in how I've done some of the campaigns.
[2:36:01] Feel free to jump in with questions as we go through.
[2:36:07] So one of my clients is a non-profit CRM
[2:36:13] and they had a campaign in Google all about fundraising
[2:36:18] that was really growing in spend
[2:36:22] and appeared to be doing really really well. So the orange is the growing spin and as you'll see
[2:36:28] as I go into this it there was a bunch of junk coming in and how I determined that using all
[2:36:35] the intelligence connected through quad is what I'm going to show you how it worked.
[2:36:42] So the Gong calls so Gong is the call recording service that the AEs use, SDRs use,
[2:36:51] connects into salesforce and then i connect that to google ads and so i'm taking the keywords google
[2:36:58] ads looking at what the actual words were the real biters were using as opposed to the ones
[2:37:05] who weren't in in market and then using that to optimize all the accounts so let's uh we're going
[2:37:14] going to do a live test so this is a Claude prompt so I can get my technology to work here
[2:37:21] so I've got this prompt here and some fake data so I'm telling Claude read the leads.csv
[2:37:28] and the eight transcripts classify each lead roll it up by keyword suggest the negatives
[2:37:34] and copy angles and change nothing so don't make any changes that's important
[2:37:39] so we're going to kick that off I'm going to go back and come back to that in a bit
[2:37:44] Here's an example of one of the keywords that came through.
[2:38:00] So show a thumbs up.
[2:38:03] Do you think fundraising for nonprofit organizations was a buyer or not a buyer?
[2:38:14] So they weren't a buyer.
[2:38:24] They wanted someone to give them money.
[2:38:27] So they weren't the right fit at all.
[2:38:32] Okay, next one.
[2:38:35] The keyword was member management.
[2:38:38] When they picked up the call, the transcript said,
[2:38:41] who are you?
[2:38:41] I didn't ask for a demo.
[2:38:42] I think it was a buyer or not. Thumbs up or not. What do you think?
[2:38:52] They were a buyer. So this person, someone had submitted a lead request, but they'd forgotten
[2:38:59] about it and didn't recognize the call, but it turned into a conversation and then turned into
[2:39:04] a client eight months later. Point being here that you need to pay attention to the full
[2:39:09] the full conversation, multiple conversations, if there's more than one.
[2:39:16] And so this did turn into business a little bit later.
[2:39:24] So let's go back to our example that we had here.
[2:39:28] So this is the results now from the command we ran.
[2:39:37] so it went in and pulled up all these leads
[2:39:40] there are eight leads that it pulled up
[2:39:42] it's looking at the transcripts and the salesforce stuff
[2:39:45] and pulling up whether they're a buyer or not
[2:39:49] by the context from the call
[2:39:51] so this first one Riverbend food pantry
[2:39:54] was definitely a buyer on donor management software
[2:39:58] so that was a good keyword
[2:39:59] next one was a bakery
[2:40:01] and the next one wasn't a charity
[2:40:04] the next one was
[2:40:06] they were switching they were a buyer it was a good one so this combining the text from the
[2:40:14] from the transcript all the way back through the keyword really powerful and then you can roll it
[2:40:20] up by keyword and look at the leads and then it's also pumped out all this suggested negatives and
[2:40:27] things on how to fix it so i didn't give it a lot of prompting here but by making the connection and
[2:40:32] pointing it the right way it gives negatives and all kinds of copy angles as well so really powerful
[2:40:39] stuff from tying those things together so here's here's some actual data from the from the campaign
[2:40:56] so you can see fundraising platforms for conversions so fundraising system
[2:41:00] nine conversions so in a traditional um traditional google ads campaign i would look at these and think
[2:41:09] these were pretty well pretty good performing performing awards potentially put more money
[2:41:14] against it as you saw i started to do when we looked at the beginning part but um here here's
[2:41:23] how i did how i actually did the analysis i connected all the data comes through meta base
[2:41:28] is the tool they use.
[2:41:31] And this was the verbatim command I gave to Claude.
[2:41:35] And I can share some of these things with you at the end.
[2:41:39] Find all the transcripts to calls
[2:41:40] from the fundraising campaign leads,
[2:41:42] analyze them.
[2:41:44] What topic are they interested in?
[2:41:46] Why were they not a good fit for the client?
[2:41:49] What information features of pricing
[2:41:50] would make them a better fit?
[2:41:52] Are there any insights we can pluck
[2:41:54] that would inform current and future
[2:41:56] fundraising keyword plans?
[2:41:58] So a detailed prompt, but not a specific.
[2:42:05] And it pumped out.
[2:42:07] Here's a couple of tables I'll go through with you.
[2:42:10] So it grouped them into the different groupings of keywords.
[2:42:15] And you can see the leads, lots of leads coming in across all these groups.
[2:42:20] Some junk, a bunch of ops, and almost no wins.
[2:42:24] And all the wins are bucketed around this first group.
[2:42:27] CRM, donor management ones, not around the other ones, which we're getting a lot of the spend.
[2:42:36] And so here's some more specifics. So those keywords, fundraising platform phrase, two
[2:42:43] conversions, fundraising system, five conversions looks good, but it had things like, I want to
[2:42:50] raise funds to buy some trucks or all kinds of junk that came through. And you could catch
[2:42:57] some of this stuff with traditional ways of figuring out whether this stuff was good or bad
[2:43:02] leads but this connecting through the actual transcripts of the calls is super powerful
[2:43:09] and the ones that turned into business all were crm related keywords that was the key
[2:43:18] here is an actual transcript and so i've highlighted a couple of things
[2:43:23] that just jump out. So this is the Gong transcript. And so it's got the search terms funding websites.
[2:43:30] It was a tier one MQL and it goes through the whole transcript and then the guy says,
[2:43:36] I need funds to start my clothing brand. So that's the that's the disqualification piece right there.
[2:43:42] and what the analysis that i showed you that spat out uh i turned that into a plan in this
[2:43:53] md file up above uh and asked google to enact the to to build all the changes that it suggested
[2:44:03] and then this screenshot is uh from my slack it's a change log so whenever i make a change in google
[2:44:10] I posted up a changelog
[2:44:12] and so this was all automated
[2:44:15] so it paused the money seeker ones
[2:44:17] paused the platform ones
[2:44:18] changed the budget
[2:44:19] added a bunch of terms to the negative lists
[2:44:22] and added a new list
[2:44:25] to some of the companies as well
[2:44:28] so
[2:44:30] find out what it is
[2:44:33] and then enact it
[2:44:35] and then label it
[2:44:37] so that everybody understands
[2:44:38] what change is going on
[2:44:40] and that resulted in the 85% drop in spend.
[2:44:47] Slight drop in MQLs, but cost per MQL was 4x lower because I'm spending the money on the right ones and not the junk.
[2:44:57] So the system is you pull the leads from the CRM and the call recorder,
[2:45:05] order and in this case i have 313 leads match them to calls and 73 of those leads had calls
[2:45:14] uh actually 154 calls across those 73 but a bunch were there are already about 25 conversations in
[2:45:22] there um because a lot of it was outbound and other stuff that didn't connect um and then
[2:45:28] classify what they what did they want and could they have been a buyer and then make changes in
[2:45:33] account. Here's the step I just showed you.
[2:45:41] So how does it work underneath the hood? So when the Google Ads click it
[2:45:47] captures the keyword which gets recorded in Salesforce and then
[2:45:54] the Salesforce link connects to Gong and it's got that Google Ads click and that
[2:45:59] allows all the connections to come together.
[2:46:01] if you don't have gong some of my clients have gong some don't the reps call notes are not are
[2:46:09] a good secondary option if you don't have a gong any free form sort of notes as to what's going on
[2:46:14] can can play the same role in this example so one more thing so that's all about saving money in a
[2:46:23] a very one specific uh campaign for this um for the account but i went back and i asked it to to
[2:46:33] do a deeper dive into all of our calls and how how how good our coverage was in terms of keywords
[2:46:43] for content on the site and this was eye-opening and i haven't i haven't fully acted on this yet
[2:46:48] this is fairly new um but the 63 of the calls talked about events but i'm spending very very
[2:46:58] little money on event related keywords right now so this is a this isn't definitive but it's a
[2:47:05] it's a good rule of thumb as to where there's some stuff missing so donor management's covered
[2:47:11] email and website builder are functions that a lot of people were looking at
[2:47:14] I'm very poorly covered in terms of keywords that are coming through on now.
[2:47:20] And then reporting and migration, their content gaps.
[2:47:24] So this is sort of more strategic level, looking at 2,000 calls and then the spend on the keywords and how those match, or in this case, don't match.
[2:47:35] So there's a whole set of work in there on figuring that out and how to make that coverage match better.
[2:47:44] really powerful stuff um one of the things that yeah well i i'm spending a lot of time in claude
[2:47:55] and i'll talk about that a little bit more but a lot a lot of my time goes into the checks and
[2:48:00] balances we've had other speakers today talk about that too and we all know the lms make mistakes
[2:48:07] and those mistakes can be very costly if you're not careful and so i spend a lot of time building
[2:48:13] in checks and balances and double checks um and this is an example so read only first and then
[2:48:20] automate last so whenever i want to do a bunch of changes uh like it suggested to me for those um
[2:48:30] like it suggested for the fundraising campaign i'll do a pass through read only sort of a test
[2:48:37] dry run before i actually make changes in the account um so nothing changed until i've seen it
[2:48:43] and then I'll automate it.
[2:48:48] The next one, daily control chart.
[2:48:50] So this is a system I built similar to the chart
[2:48:52] that I showed you at the front,
[2:48:54] where it looks at all the metrics on my campaigns,
[2:48:58] cost, cost per click, impressions, spend, conversions
[2:49:04] on all the campaigns, on all my clients.
[2:49:07] When something changes, it flags it for me to go and look at
[2:49:11] so that I'm not surprised 30 days later.
[2:49:17] And so I've been catching a lot of stuff
[2:49:19] because I've got a lot of these control charts built in.
[2:49:27] Labeling every change is the one I mentioned just previously.
[2:49:32] So whenever I'm making, this is mostly in Google,
[2:49:35] so whenever I make a change,
[2:49:36] I label it with the date and what the change is about.
[2:49:39] so I've got an audit log so I can go back and check what changed when and why
[2:49:45] it's very important for that loop making things better and trying out what's gone wrong and what's not
[2:49:52] I've got a weekly negatives check which so negative keywords I found that some of them in this case where I did some analysis
[2:50:03] There were a bunch of negatives that were actually blocking good words as well.
[2:50:08] And so looking at the negatives in the campaign every week to figure out, to make sure that I'm not blocking things that convert.
[2:50:17] Because it's very easy to get too aggressive in the negatives and needs to review it on a weekly basis.
[2:50:26] It's important.
[2:50:29] Reading the whole call history I mentioned.
[2:50:30] So some of that first call where the guy didn't recognize that he put in a lead,
[2:50:35] listening to his whole string of calls enabled us to figure out that it was a good one.
[2:50:42] And then this last one was counting every, not just the called ones.
[2:50:47] So there are only a few, most of the leads did not get calls.
[2:50:51] A lot of them turned into the junk.
[2:50:52] But you need to make sure you look at the whole bucket, not just the called ones,
[2:50:57] to do your analysis.
[2:50:59] Otherwise, it would be skewed.
[2:51:00] stuff um what i've heard this from a few of my friends that have been doing a lot of a lot of
[2:51:11] clotting like i have i i uh i got a bit out of control beginning of september um i was doing
[2:51:18] more and more stuff and automating stuff uh and claude was creating new tasks for me at a rate i
[2:51:25] couldn't keep up and I was waking up early in the morning and going to bed
[2:51:29] late at night and so this is an example I posting to slack there were 266 items
[2:51:38] and so he had replies that I didn't have slack didn't have the capacity to show
[2:51:43] it all this was all the stuff that fog was sending to me to get done and so I
[2:51:49] So I went on a clawed diet and I turned all my automated tasks off for a month and caught
[2:51:56] back up and slowly turned some of it back on, but regained some sanity and it's helped
[2:52:01] a lot.
[2:52:02] This is a, in GitHub doing clawed coding, this is a pull request heat map which shows
[2:52:10] you I started clawed coding in February and I had this chunk in September where things
[2:52:17] getting it out of control and then i've backed off and back in the light green same same status
[2:52:23] again now which is a much much better work life balance uh and that's that's that's it and so i've
[2:52:33] got a an artifact here where you can have a look at some of the props that i use to make those
[2:52:38] connections and hopefully that helps and as other speakers have said if you'd like to connect and
[2:52:44] chat some more and happy to do so.
[2:52:48] This is a really good group and I've got a lot out of it and I hope that
[2:52:52] helps all of you as well.
[2:52:54] Thanks, Mark. That was great. Yeah, I found that super useful.
[2:52:58] I'm excited to hear about the kind of YouTube where you are building out new
[2:53:04] keywords and content for stuff that's being mentioned. Just real quick,
[2:53:09] if anyone is um doesn't have their keywords to opportunities connected i just put a deep dive we
[2:53:18] did a long time ago about this just for hotspot specifically uh you can reach out to mark if you
[2:53:23] want the salesforce version but of getting keywords onto leads and opportunities is like
[2:53:29] a huge unlock if you don't have that you need that to save it down from impact so yeah um
[2:53:35] that's about it thanks mark this is great um yeah i'll see you i'll see you around in slack
[2:53:41] all right i'll leave you to attendee
[2:53:45] we got our last session of the day save the the best for last what's up chris
[2:53:55] hey how we doing what's going on how's everybody doing how many webinars have you done today
[2:54:02] uh two yeah we had two yeah i know ah well we had some pre-records actually so technically it's four
[2:54:11] wow yeah so yeah so you've been what's that been on all of them uh i've been on i was on three of
[2:54:22] them because uh i was tuning into one because that was actually uh we're lucky enough to like
[2:54:27] pay for it, but we've been waiting a long time for it. That was like a save up moment for us.
[2:54:32] But it was a really good one. Nice. Crazy. Crazy. So yeah, that's what the session's about.
[2:54:38] Rep runs like 400 plus webinars a year. And very grateful that Chris, we somehow convinced you to
[2:54:45] come on and share that process. Everyone knows Rep is a crazy well-run company. But I think this
[2:54:54] is a cool combination of really well-run innovative company with like the oldest marketing tactic in
[2:55:01] the book just webinars but taken seriously and really aggressively and you guys are doing really
[2:55:04] interesting stuff so i'll hand it over to you chris and you can uh you can get us going yeah
[2:55:09] for sure for sure yeah so thank thanks for the intro and thanks for uh for having me and um
[2:55:15] i'm a little soft spoken today i'm kind of it's that time of the year i'm so i'm fighting a little
[2:55:19] bit of some kind of virus or something, but I'm glad to be here. So I lead the RAM virtual events
[2:55:26] team. Background for some of us, just to give some background just to set the stage so some
[2:55:32] things kind of make sense that I'm explaining along the way here. And obviously RAM's got a
[2:55:37] pretty strong brand right now and pretty dynamic. It is a very aerodynamic company in the sense that
[2:55:44] it is very, very forward moving.
[2:55:47] So we are like, obviously all like, especially as team there is like responsible for our
[2:55:52] own programs and like the performance of those programs.
[2:55:55] And with that, something really important that I, I had to mention about our, our team
[2:56:02] and how we're gold as a team is that the rent webinar team is only a prospect top of funnel
[2:56:09] team.
[2:56:09] So we actually don't do any, not actively unless it's like requested, but we're not doing like cross sell.
[2:56:16] We're not doing like upsell necessarily.
[2:56:18] If it happens, it kind of happens like indirectly on accident, I guess you could say.
[2:56:23] Not really like doing like expansion opportunities.
[2:56:26] So we are very, very forward group, just like all the other like marketing groups at Ramp and that it is all about just filling the top of funnel as much as we possibly can and as quickly as we can.
[2:56:38] And so that's why we're doing such a high volume of webinars.
[2:56:42] And, you know, I know Eric mentioned that it's like we all think of like go to webinar and like webinars is like one of the oldest tactics.
[2:56:50] And so like there are some like traditional tried and true tactics that do work best for webinars just because of the timelines we're running on.
[2:56:56] And maybe you can grab some like interesting ideas about like how we are like filling all of those webinars because it is like a challenge to fill in fill so many when you're doing 19, 20.
[2:57:06] I think we were at one point we're averaging 19. I think we're like 20 a month. So these are some of my learnings from the year. This is the first year that the team was its own team and driving forward as a team.
[2:57:19] The first one, and I don't think it's actually going to surprise too many people, is that email is still like the king for webinar promotion and getting people in seats. It was our main driver, like our number one driver of registrations.
[2:57:32] it's also as you could expect i think when you get like registrations from social like that's a
[2:57:38] pretty um those are like pretty high intent high indicator uh for us it's just not as much of an
[2:57:44] option for for us to go the the route of getting like those promotions on social just because that
[2:57:49] channel is owned by you know other people i'm going to tap into that a little bit more once
[2:57:53] i get into some of like the linkedin stuff in a little bit but uh email for us uh is uh remains
[2:58:00] even with like the capacity issues we have with only being able to promote for
[2:58:04] we usually only do one or two emails per webinar and then we like lean into the channels of
[2:58:10] whoever like our speakers are or like third party like pay dedicated cents to drive people
[2:58:16] to the the due to the webinar so like one of the things that we'll do and I'll get into this when
[2:58:23] I start talking about like the titling and like how particular I am about titling is to call out
[2:58:28] like the personas and the titles and then like match those to like the third party, like dedicated
[2:58:33] databases that you're going to like the paid fors. So we'll like call out. And I know there's
[2:58:38] actually some like good data on this with like Jay Schwindelton. I can't pronounce his last name,
[2:58:42] his last name, but he, uh, follow him on LinkedIn about like calling out the personas, like in the
[2:58:47] title. So it's like finance, HR, et cetera. And then like go into like the relevant databases,
[2:58:52] like matching to those databases.
[2:58:56] And if you have a longer like timeline,
[2:58:58] which we don't necessarily always do at Rant
[2:59:00] because we, like I said, we do have so many.
[2:59:03] We do do some like ad launching
[2:59:05] and we have like our own proprietary tool now
[2:59:08] that we can like kind of quickly spin up ads.
[2:59:10] But, you know, that like three and a half
[2:59:12] to like five week timeline just like isn't enough for us.
[2:59:14] So we tend to go like the email route,
[2:59:18] like first and foremost,
[2:59:20] foremost like where those channels are you know i know like it's a it's a pain to like get sales to
[2:59:27] like promote your stuff like how are you going to like message that stuff out on linkedin i'm
[2:59:31] going to get into like how we do that um but just email being like you know i guess it's ironically
[2:59:37] for us and ramping kind of like a very like engineering like in our dna company like the
[2:59:43] most direct line and like the best way that we're getting them is like through email i don't think
[2:59:46] that's a super surprise but it is like just an ongoing learning for me and uh honestly we haven't
[2:59:52] seen any like diminishing returns on it yet um you know any i don't think i've actually like really
[2:59:58] talked to anybody too much here yet hopefully that changes but uh a call out to uh our i'm a
[3:00:04] millennial but our fellow gen z-ers that uh you know learning from me and this is a changeover from
[3:00:10] uh last year going into this year when i like came in and joined the group is like
[3:00:14] your titles have to slap like i sometimes will even tell people that if your title is not even
[3:00:19] good you might as well just like not even bother doing a webinar uh if your title is like too wide
[3:00:25] or if it's like promising way too much like if you're promising like a transformation
[3:00:31] or or something like that you're probably going too wide um luckily for us like we do all of our
[3:00:38] own titling we don't uh we actually completely avoid using ai despite all the ai tools and like
[3:00:44] data that we have to pull from um on our side for um to create these types of things i know that's
[3:00:52] you know something that's kind of suggested to marketing people that they should use it for is
[3:00:56] like writing but we go the opposite route with our titling that it is um like the one thing that we
[3:01:03] will absolutely not touch unless it's like on like a grammar standpoint or uh for like uh you know
[3:01:10] formatting or like to to stay close to like the brand because that's obviously like important too
[3:01:16] um but if i was like make kind of like take this into an example i'd say like one of the things i
[3:01:21] see that's most common and it might be just because other companies don't do quite as many as you know
[3:01:28] quite as many webinars as we do is that there's too much of an over promise of um you know like
[3:01:36] overhauling like a system or like modernizing something like modernizing like an hr function
[3:01:43] or something like that or like your operations or like changing like in cloud environment uh what and
[3:01:49] the reason that doesn't work is because it's it's you know it's just your product most of the time
[3:01:55] time the only um you know alternative i'd i'd offer to that is to tell those like broader like
[3:02:03] stories and not as like specific and like um singular as i'd as as i'd say is if you're working
[3:02:11] with like three like tech partners where it actually like really is the case or people are
[3:02:15] just not going to believe you like nobody's going to believe you if you say you're going to like
[3:02:19] modernize or uh change their their whole environment with just your your product even uh
[3:02:24] you know, I wouldn't even say that with like a place like ramp necessarily.
[3:02:28] But I'm very particular about that on our, on our team in that for the four of us,
[3:02:34] we obviously all like bounced them back and forth and stuff, but like,
[3:02:38] I'll actually check every single one before it goes out the door and we just do
[3:02:41] not use AI.
[3:02:43] So I'd stay away from anything that's like very like too transformational unless
[3:02:47] you've got, you know,
[3:02:48] a couple of like tech partners that you're like worth working with together.
[3:02:52] um i think another thing that i've seen and i'd maybe say this is more past companies because
[3:02:57] like we run our own show here and like virtual events and we're very specific is that um i think
[3:03:04] like there's a little bit of a an inclination and if you're like in demand gen or um like whichever
[3:03:11] group or department that you're you're within to kind of like pass the titling over to like
[3:03:18] product marketing or like possibly even content or even like product management to like create it
[3:03:23] and they're often writing for like for the product or they're writing for like search or like writing
[3:03:30] for seo and it's just not going to get picked up because as email is still like the main driver and
[3:03:35] you don't have the time you really want to write for the demand and for like the snap so you want
[3:03:40] to write for the um for it to sound like a singular event instead of something like much broader
[3:03:47] uh i put like one of the ones that was kind of like one of my favorites from the year which is
[3:03:51] like defending against deep fakes seven safeguards for your finance team you get the call out for
[3:03:56] like the finance team like i was mentioning earlier on the uh the last slide i know i kind
[3:04:01] of broke the rule when i say like seven like the number as a number and not necessarily as like a
[3:04:06] word even though you're not supposed to do that when it's under 10 but i just liked with like
[3:04:11] my audience being more like finance and accounting people that it would uh like the number would
[3:04:16] stand out to them um but like those elements that make writing good like there are certain things
[3:04:21] that are always timeless like art good art good writing if it's pleasing to the mind they're
[3:04:27] going to believe it's like a pleasing experience so i'm very particular about the titles and that's
[3:04:33] become even more of a thing especially like differentiating between all the different you
[3:04:37] know uh like webinars that we do here uh between um like i kind of always assume that everyone's
[3:04:44] getting getting an email from us uh even though that's obviously not the case and then nobody
[3:04:50] ever hears about us like i see i operate on that assumption and that uh they might be hearing us
[3:04:55] from us the first time but if they're hearing from us again it sounds like very differentiated
[3:05:00] this is actually a cool thing that i is actually something that is brought i'm gonna say it's like
[3:05:06] a newer thing to me because you know we're always trying to convince like sales to promote our stuff
[3:05:11] um you know we at ramp uh i think you could just see this on linkedin we've got at any given time
[3:05:19] we think we have over 200 business development sales development reps uh and you know obviously
[3:05:25] getting their attention is is uh at a premium and so what we've done is we've actually gone to
[3:05:32] there's plenty of them uh like external agencies to hire as essentially like external sdr for
[3:05:39] promotion and of course like they're going to use like email linkedin as their channels to like
[3:05:45] drive registrations for us one of the ones i'm like call out today because they're such a great
[3:05:49] partner to us are is growth today um they're one of clay's uh like i think premier um agencies uh
[3:05:59] users of clay so they're very like data driven uh they work really highly uh on intent and matching
[3:06:07] our upcoming like virtual events to like intense signals and like where those coming from like
[3:06:14] specific people specific personas we essentially work with them I think like a very fast-paced
[3:06:19] content syndication vendor in that we can give them a specific towel to target or if it's like
[3:06:27] industry-based or a specific type of customer or we can just give them the wide like hey suppress
[3:06:33] these people and like drive as many registrations as you want within like like this persona um it's
[3:06:40] kind of a nice proof point for us considering the fact that you know they're not necessarily
[3:06:45] operating out of like domains from our company they might be like kind of similar they might be
[3:06:51] kind of like a look-alike uh but we tell sales all the time to help you know promote our stuff
[3:06:57] and that's not always something that's easier the case or happens and it's a good proof point that
[3:07:05] like this actually like does work to like one-on-one or one-to-one promote like obviously
[3:07:10] catchy like catchy title good topic and like match to the right personas and it does dry registrations
[3:07:18] the last thing I'd add here is that the SQL rate all things considered is still pretty good
[3:07:24] and when I say worth it,
[3:07:27] like I don't know how many of you
[3:07:29] are going to vendors
[3:07:31] and looking for databases to tap into,
[3:07:33] but you're probably spending 5K, 6K, 7K, 8K.
[3:07:37] Maybe you only want to do one or two of those
[3:07:39] if you're promoting.
[3:07:40] No, obviously in our case it's going to be webinars,
[3:07:42] but like if it's an asset or something like that.
[3:07:47] But the cost of driving leads
[3:07:51] if you're working with the right vendor
[3:07:52] is actually not that expensive.
[3:07:54] relative to how many registrations you can be promised on like a month over month basis.
[3:08:01] So if this isn't something that you've like looked into, but it's been like super helpful
[3:08:05] for us this year, and we've actually got a couple of them that we work with.
[3:08:08] This is just one that I wanted to point out as a favorite, and they were
[3:08:11] referred to us by our provider, our webinar provider, which is Goldcast.
[3:08:17] This is something that I'm actually pretty proud of because it came from kind of a failure
[3:08:23] initially in that, as I mentioned, we have these external SDR, call them like promotional groups,
[3:08:30] but they're essentially like external business filming groups that we work with where they
[3:08:35] were, they unfortunately were, this is not growth today. We're using a bit of a, maybe like not the
[3:08:41] most like ethical way of, of promoting stuff on LinkedIn for us. And it was getting flagged a
[3:08:50] little a couple times uh by internal you know sdr ramp people because you know we have 200
[3:08:57] plus sdrs that are sending like a thousand messages per day so inevitably there's like
[3:09:03] a little bit of a crossover pattern in that uh in that case and there was some crossover and
[3:09:09] basically pointed out they're like oh like this is like this isn't real and stuff and blah blah
[3:09:13] i was like you know what why don't to like cover our bases why don't we just like
[3:09:18] since there's four of us on virtual events team we don't uh we don't own like linkedin we don't
[3:09:24] own social it's it's hard for us you know if you follow a ramp on social like it's very active we
[3:09:32] have much cooler stuff to promote than necessarily like a you know different webinars and like
[3:09:38] virtual events that we have uh like why don't we create our own avatars of ourselves that are
[3:09:44] only and explicitly mentioning that they are promoting our virtual events and especially
[3:09:50] like the educational ones where they're like master classes or workshops or something like that
[3:09:55] and then we'll have someone like manage like manage the back end for us so like the face
[3:10:00] is nice and friendly it's it's obviously like employees of company which is us very
[3:10:05] explicit about like what we do and they can almost become like their own like co-propping
[3:10:13] news centers and social media outlets in and amongst themselves because in a lot of ways like
[3:10:21] our team that's just we're only doing virtual events we're only getting attribution on those
[3:10:26] where um it's all we're responsible and all we're going to get credit for that they're like um
[3:10:32] co-promoting each uh each other's like reposting uh bumping uh like each other's posts so we're
[3:10:42] We're creating our own like LinkedIn,
[3:10:44] like command center for ourselves and like sharing those things out.
[3:10:47] So like adding people and stuff. So it's actually working quite well.
[3:10:51] I think we have like a high watermark of like 45 for an event that we've
[3:10:55] gotten people registered for on LinkedIn.
[3:10:59] It's like all those things add up, right?
[3:11:01] Like you get external agency doing email. That's like 30 people,
[3:11:05] 40 people here. Lifecycle is doing a couple hundred thousand.
[3:11:10] So this one is actually pretty cool.
[3:11:12] Chris, can I ask you a question?
[3:11:14] Go for it, man.
[3:11:15] What does LinkedIn avatar mean?
[3:11:19] Is it like you have your profile and then you have another one that's a...
[3:11:22] Yeah, so I have my main one and this is like a pseudo profile.
[3:11:28] And how many you have, four?
[3:11:31] There's one for each team member.
[3:11:33] Yep.
[3:11:34] You could have potentially more than that?
[3:11:37] Potentially.
[3:11:39] They are managed by real people though.
[3:11:41] so it's not like we're not like putting a bot behind it or something what yours is named
[3:11:46] christopher wingham yeah yeah you can you can find it pretty easily now you need to have like
[3:11:52] an id to create a new looking profile like a government id uh i'm not gonna go no not necessarily
[3:11:58] okay yeah yeah but it's it's uh like i have access to it and stuff it's it's pretty um
[3:12:08] yeah that's a cool idea yeah this it's very disarming too because it's they're not asking
[3:12:16] for like a sales meeting or anything they're just right hey you want to you want to come to this
[3:12:20] thing coming up and it's it's disarming and obviously like uh still working from like a towel
[3:12:26] or uh like net new list and like that's the name of the game for us it's just like getting to net
[3:12:31] new prospects. Okay. Keep going. That was great. Yeah. Uh, this is something that we talked about
[3:12:38] a lot, like, as you can imagine, uh, coming into ramp hearing about how much of a focus that events
[3:12:46] are, uh, you know, if you, if you look at like job descriptions for company, like even other
[3:12:52] companies, like tech companies, very, uh, progressive forward tech companies, events are
[3:12:57] a premium to create that like that unique experience. I think the reason why virtual
[3:13:02] events do so well for us is because people want to hear what other people are saying, especially in
[3:13:07] the, you know, AI age or like this AI life that we're living. And human judgments can be a big
[3:13:15] part of that. And so people are like looking for to hear what other people say. But our approach
[3:13:21] this year was to have like a database strategy. So every speaker, every partner, every influencer,
[3:13:26] every executive customer any of them that we were asking to do uh like a virtual event with us we
[3:13:33] wanted to be able to tap into like a database like we would specifically ask about it especially if
[3:13:39] you're working with partners i find that like the tech partners that you can like link up with and
[3:13:43] like you have those mutual relationships with are the best because of obviously like their uh like
[3:13:48] their databases that they're building themselves and we'll usually ask uh partners to like match
[3:13:55] like our spend as much as they can it doesn't have to be like proportional necessarily but
[3:14:01] we'll start at like 10k to to ask them to spend and whether that's like a email to like an external
[3:14:08] database or if they want to run an ad campaign campaign if they can we will make that ask of
[3:14:14] them and we see them drive about anywhere like as a program as a whole and we probably do one or two
[3:14:19] maybe three a month with partners probably driving about 15 of our registration rates and like
[3:14:25] a lot of those people are new and uh i would just add the caveat to them that uh we are like a top
[3:14:31] of funnel specific so if they're trying to reach rate customers it's probably not going to work out
[3:14:35] super well for them it might in some cases but uh not always uh another area that i have kind of
[3:14:42] started tap into more this year and i don't actually have it on here and i wish i did
[3:14:47] is to tap into like people's sub stacks maybe not specific people but like organizations small
[3:14:53] organizations because they do have databases that they build up and i've started to do that more
[3:14:58] recently um i'd say like me i wouldn't say every one i've done like tapped into and uh emailed into
[3:15:06] is like the yeah i wouldn't say it's all of them are amazing but most of them have been like pretty
[3:15:12] good so far and obviously it's like for us it's it's just reaching every like corner and crevice
[3:15:17] of like new possible prospects for us because uh we can make a lot of people ramp customers
[3:15:22] all right i got a little mini actually kind of like a couple there's actually a couple like
[3:15:29] mini stories i could take from this but uh and this is why i'm so like intentional on like titling
[3:15:35] and it being like pleasing that you're bringing like the good writing elements into it like the
[3:15:39] alliteration contrast compliment uh things like that is that the title to me is the intent and
[3:15:46] we don't see that much of a difference in whether somebody attended or did not, did not attend.
[3:15:54] I think for us, it's only like a 9% difference. Your, your sales and teams that are following up
[3:16:03] with might not know that initially. So I'd make sure you're sharing that with them, that there,
[3:16:09] that there is not that much of a difference in the conversion rates between people who attend
[3:16:13] your webinars and didn't do not attend your webinars uh as at least for us on like the
[3:16:19] conversion rates because we've actually had sdrs like i don't even call somebody if they didn't
[3:16:23] attend it's like well you know you knew what they were interested in because of what what they signed
[3:16:28] up for for us with this being such a volume game and like oh i realize i'm like already running out
[3:16:35] time being such a volume game um and we're trying to reach people as fast as we can and like
[3:16:41] sometimes we're reaching people at the exact same times as our SDRs.
[3:16:45] Sometimes people have already heard of you and they're using like, you know,
[3:16:50] you reach them in like a database or like on LinkedIn or something.
[3:16:53] They're using it as just like a hand raising moment.
[3:16:55] Like they're signing up cause they're like,
[3:16:56] I just haven't had the time to like go to your website and like sign up.
[3:16:59] And so like, they won't attend.
[3:17:01] But as soon as like you get, you email them like an SDR emails to them.
[3:17:04] They're like, yeah, I've heard of you all.
[3:17:06] I've been meaning to talk to you.
[3:17:06] Like let's set something up.
[3:17:08] So like, I wouldn't sleep on that.
[3:17:09] if you're like you're not used to like going to the did not attends we also will push like did
[3:17:16] not attends to like anything that we have that's that has like an incentive behind it in our like
[3:17:21] post event emails that works pretty well too all right um this is uh something actually i think
[3:17:29] like a big learning for me like this year is that uh like i said we're only getting the attribution
[3:17:35] on like virtual events. So we need them to go from like one virtual event to another. So it could be
[3:17:40] different for your companies that you're working with. One thing that I've seen that has worked
[3:17:44] extremely well is to do some sort of educational workshop masterclass type webinar as like a big
[3:17:52] capture moment. You don't even have to talk about your company. Maybe if you're like HR, you do like
[3:17:57] a, you know, like a, like workforce, like psychology session or something like that.
[3:18:02] and it's complete it's like just a sponsored by session and then once they're in session and once
[3:18:08] they're attending you can we call it drifting like drafting whatever you want to call it uh
[3:18:13] five to fifteen percent of those attendees to like the high converting stuff that you really
[3:18:18] want them to go to and we see this work really well because it's on the op it's on the operational
[3:18:23] principle of like the reciprocity rule so you're giving them something you're giving them education
[3:18:28] giving them something that's going to make them better at their jobs and then your like take is
[3:18:32] to like move them to your like high converting stuff we also do that in the post event emails
[3:18:37] but it works very very well in like the uh uh for the attendees of like your sessions
[3:18:44] what do you what do you mean by incentive or like you give me gift or something to
[3:18:48] yeah like a thank you for coming like uh if you want to do like a grub hub or
[3:18:52] or it could be even like just a raffle.
[3:18:55] That's like this other webinar, you get a door basket card?
[3:18:58] Yep, yep.
[3:18:59] Works well if it's like you really want them to get,
[3:19:02] you really want to get them to something with products.
[3:19:04] So if you, and you make it like really work their time.
[3:19:07] So if you're doing like a 30 minute product demo
[3:19:10] and you go, oh, I'll give you 35 bucks to Uber Eats.
[3:19:12] It's like, it's not that much,
[3:19:14] but it's just like the psychological principle.
[3:19:16] It's like, it's like worth every dollar of their time.
[3:19:19] Like literally.
[3:19:20] yeah uh i will go super quick i know i'm kind of over but uh one thing that's worked really well
[3:19:28] for us on just like the follow-up side is like we have such a giant set like sdr sales team that's
[3:19:34] like being routed leads individually it's not automatically done it's done quite manually is
[3:19:40] uh to put them in like monthly groups that are specific for chasing down webinar leads
[3:19:45] and this gives you a lot of control over like what is being followed up with and not being
[3:19:49] followed up with and it's like really easy education for them because you can like they're
[3:19:54] already in there and you can signal them beforehand that something's coming up like the amount of leads
[3:19:58] they should expect from their territory and honestly you can automate a lot of it like we
[3:20:03] created a bot that was just telling them like what was coming up that week uh like the day before
[3:20:09] as soon as leads were routed uh at the end of the week like a leaderboard like we had like
[3:20:15] had it all automated. We made some changes, just like an organizational thing,
[3:20:20] but it was just automatically updating people about like what was going on.
[3:20:24] It became like a really low lift for us.
[3:20:29] All right. This is, this is, I think this is the last thing I'm going to hit on.
[3:20:35] We have a, it's actually going to be released soon. It's,
[3:20:39] you can get waitlisted for it. It's super cool. You can go watch our
[3:20:42] user conference speech about it on YouTube. It's called Glass. It's an AI workplace tool that
[3:20:53] brings together everyone's knowledge together and can build workflows, build automations.
[3:21:01] It is an AI tool. It just has access to all the goodies within the company that you want.
[3:21:06] this is made it super super easy for us to create webinars because if you can imagine the types of
[3:21:13] tooling that you have internally and like the type of data that's saved if you have a speaker that
[3:21:18] you like really want to have on and do a webinar with you that doesn't have a lot of time but they
[3:21:23] have a lot of like gong calls then you can pull and create transcripts and you can create talking
[3:21:29] points and you can almost create an entire webinar from those calls if you have enough of them so
[3:21:35] So let's say if you were in like in a case like ours, if you have like an accounts payable webinar and you have someone who's like a specialist internally on that topic and you have a year of those calls, you can essentially like build a transcript for them or I say transcript.
[3:21:53] You could build a script for them to work from.
[3:21:56] And if you are even, you know, smarter than that, you can interview like their co-speaker and then like put those two things together.
[3:22:04] and before you know it, you've got your own whole script laid out for you
[3:22:09] in probably like half hour of their time or maybe even less.
[3:22:15] Depends if that person's external or not, but it's super cool
[3:22:18] and helps us get our time that we create these things down really, really fast.
[3:22:24] That was a pretty quick download, but that was nine things
[3:22:27] that I went through as fast as I possibly could.
[3:22:29] I took 24 minutes instead of 20, but hopefully everyone thought something that was cool.
[3:22:34] Three days is not enough.
[3:22:36] You're like, let me keep going.
[3:22:38] I know.
[3:22:39] Yeah, I didn't even have time to chat the chat,
[3:22:41] but maybe I'll read through and see if anyone,
[3:22:45] anyone can connect me on LinkedIn,
[3:22:46] not my avatar, hopefully,
[3:22:48] because you might not be talking to me at any given time,
[3:22:51] but hopefully everyone got something from it.
[3:22:54] Great.
[3:22:56] Any questions for Chris?
[3:23:01] It is a lot of webinars.
[3:23:02] We're at time, so we can.
[3:23:04] Yeah.
[3:23:07] Thank you everyone so much.
[3:23:08] This was another great demand day.
[3:23:13] So yeah, thank you all for joining.
[3:23:14] I want some feedback on the event.
[3:23:15] So give me a one out of 10 rating on this one with a reason.
[3:23:19] And if you have any other ideas, notes, feel free.
[3:23:21] I'm always a DM away.
[3:23:24] Yeah, so thank you all very much.
[3:23:26] Hope everyone has a great rest of your week and weekend.
[3:23:29] We're going to do a Sunday recordings either tomorrow or Monday.
[3:23:33] over email so you'll get the recordings and slides.
[3:23:36] So that is all good.
[3:23:39] All right, well, thanks, everyone.
[3:23:40] And I'll see you all soon.
