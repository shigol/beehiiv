# beehiiv podcast import wizard, live screens (4 December 2026)

Eugene's own screenshots of the live import flow, copied from his Miro frame "Podcast Redirect" (board uXjVEI1dZWQ=). Resized to 1100 px wide. Nothing here is from support docs.

| File | Screen |
|---|---|
| 01_host.jpg | "What podcast hosting platform are you importing from?" 20 hosts plus Other |
| 02_episodes.jpg | "How many episodes are in your podcast feed?" Under 50, 50 to 100, 100 to 250, 250+ |
| 03_format.jpg | "What format is your podcast in?" Audio, Video |
| 03b_format_video_warning.jpg | Ticking Video shows "Video hosting is coming soon" and a "Notify me when it's ready" button |
| 04_premium.jpg | "Is the podcast you're importing premium?" Yes, No. Missing from the 4 November help page |
| 05_monetization.jpg | "Do you monetize your podcast?" Baked in, dynamic, no ads. Only when premium is No |
| 06_feed_block.jpg | "Do you currently use the beehiiv Podcast Feed block?" Yes, No, I don't know |
| 07_summary_rss.jpg | Summary plus RSS field. "We'll use your feed to prepare your ad break template." Button "Check feed and continue" |
| 08_whats_next.jpg | "Here's what's next": review import, "Set up your redirect" in pink-red, sync distribution. "You're all set to create and publish all future episodes in beehiiv." |
| 09_show_page_redirect_card.jpg | Show page: "Complete your podcast import" checklist, redirect card for Spotify for Creators, "New episode" greyed out |
| 10_distribution_locked.jpg | Distribution tab: "You can publish new episodes and manage feed distribution when your redirect is in place." |
| 11_distribution_after_redirect.jpg | Distribution tab once unlocked: RSS feed and 9 podcast apps |

## Second walk, 4 December 2026, by Claude in Eugene's browser (Free plan, no paid tier)

Walked the wizard without submitting. Nothing was imported.

| File | What it shows |
|---|---|
| 12_free_plan_premium_yes_summary.jpg | Premium "Yes" on a Free plan with no paid tier: no warning. The wizard skips the ads question and ends on a 6-dot summary with "Submit for import" |
| 13_free_plan_dai_note.jpg | Premium "No", then "I insert ads dynamically": the wizard grows to 9 dots and says "Next we'll check your feed, then help you bring over your ad breaks so ads keep playing in the right spots." No warning that dynamic ads need a paid plan |
| 14_free_plan_dai_summary_step8of9.jpg | Summary is step 8 of 9. Button "Check feed and continue", note "We'll use your feed to prepare your ad break template." Step 9 was not opened |

## Third capture, 4 December 2026, Eugene's screenshot (Lenny's Podcast feed, dynamic ads)

Eugene ran the wizard with Lenny's Podcast (Substack feed, 372 episodes) and "I insert ads dynamically". This is the last step that the second walk did not open.

| File | What it shows |
|---|---|
| 15_dai_ad_breaks_last_step.jpg | Last of the dots. Title "Bring over your ad breaks". Blue note: ad breaks can be imported once, from one sheet; after that, breaks change in Monetization settings or per episode in the Ad Locator. Step 1: "Download .csv" template pre-filled with all 372 episodes, columns Episode title, GUID and Ad breaks. Step 2: a format tester on the newest episode ("Coding is solved, now what do we do?" with Simon Willison) with times like 00:00:00.000, 00:29:33.000 drawn as markers on a 73:53 waveform. Step 3: upload a CSV up to 5 MB. Buttons: Back, "Skip for now", "Submit for import" (disabled until a sheet is added) |

What this screen does not do: it says nothing about ads already stitched into the files on the old host, and it does not ask to turn dynamic ads off there before the copy. Our download test ([dai-download-test.md](dai-download-test.md)) shows that a feed with dynamic ads on serves files with that moment's ads baked in. So this flow can import old ads into every episode and then add beehiiv ads on top.

Two-download check on Lenny's feed, 4 December 2026 (Claude, from the cloud): the newest episode was downloaded twice. Both copies were 70,936,310 bytes with the same MD5 (af64b960…). Substack serves one static file through a Podscribe tracking link, so this feed has no ads stitched in at download time. Lenny's sponsor reads are part of the recording. So for this show the import is clean, and the risk above applies only to hosts that insert ads per download.
