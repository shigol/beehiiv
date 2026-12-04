# Live walk with Lenny's Podcast and dynamic ads (4 December 2026)

Claude walked the live import wizard in Eugene's browser on the Free plan with Lenny's Podcast (https://api.substack.com/feed/podcast/10845.rss). It stopped on the last step. "Submit for import" and "Skip for now" were not clicked, so nothing was imported.

| File | What it shows |
|---|---|
| 01_host.png | 20 hosts plus Other. Substack is not in the list, so "Other" was picked |
| 02_episodes.jpg | 250+ picked |
| 03_format.jpg | Audio picked |
| 04_premium.jpg | No picked |
| 05_monetization.jpg | Three options: bake in, insert dynamically, no ads |
| 06_dai_ticked_note.jpg | Ticking dynamic ads adds a dot and the note "Next we'll check your feed, then help you bring over your ad breaks so ads keep playing in the right spots." |
| 07_feed_block.jpg | Feed block question. No picked |
| 08_summary_rss.jpg | "Ready to import your podcast". New since the morning walk: a blue note "By importing, you confirm that you own or have a license to this content." Summary rows, then the RSS field and "We'll use your feed to prepare your ad break template." |
| 09_checking_feed.jpg | Spinner on "Check feed and continue", about 3 to 5 seconds |
| 10_ad_breaks_step.jpg | "Bring over your ad breaks". Template pre-filled with 372 episodes. Format tester on the newest episode, pre-filled with 00:00:00.000, 00:29:33.000 on a 73:53 waveform. CSV upload up to 5 MB. Back, "Skip for now", "Submit for import" (disabled) |
| 11_tester_bad_format.png | Typing "10:00, 80:00, abc" gives "Times must use HH:MM:SS.mmm, separated by commas." and "No breaks yet" on the waveform |
| 12_tester_valid_three_breaks.png | Three valid times show as three purple markers |
| 13_tester_out_of_order_and_too_late.png | Times out of order give "Breaks must be in order, with no repeated times." A time after the episode end (01:20:00 on a 73:53 episode) is drawn as a red marker at the end, but the only message is the order one |

Not tested: downloading the CSV, uploading a sheet, "Skip for now" and "Submit for import", because these could start a real import.
