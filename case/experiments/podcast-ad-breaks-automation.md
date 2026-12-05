# Bringing over ad breaks without manual work

Written 4 December 2026. Updated 5 December 2026 with Eugene's current design.

Today the live import asks dynamic-ads shows to fill in a sheet of break times for every episode (see [the live walk](../../archive/raw/product/podcast-import-wizard-20261204/lenny-dai-walk/README.md)). This note covers how other hosts handle it and how beehiiv could skip the manual work.

## What other hosts do (checked 4 December 2026)

1. The RSS does not carry ad break positions. Lenny's feed has no chapters tag either. Confidence: high.
2. Acast, Triton (Omny Studio) and PRX (Dovetail) all move breaks with a CSV: episode GUID plus times. Confidence: high. Sources: [Acast](https://learn.acast.com/en/articles/8924266-migrating-your-ad-marker-positions-from-your-previous-host), [Triton CSV export](https://help.tritondigital.com/docs/ad-marker-csv-export-format), [PRX](https://help.prx.org/hc/en-us/articles/22912382769179-Importing-Midroll-Timings-into-Dovetail).
3. The old host does not hand the file out from a button. Acast says to email the old host's support for it. Omny's team exports it for you. Confidence: high.
4. Acast places mid-rolls automatically on the back catalogue with silence detection: one break for episodes of 10 to 20 minutes, two for longer, none under 10. Manual breaks are kept. Confidence: high. Source: [Acast auto mid-rolls](https://learn.acast.com/en/articles/15068702-automatically-add-midroll-markers-to-your-episodes).

Why it matters: a sheet is the industry norm, so beehiiv is not behind. But an automatic default already exists at a big rival, so the manual sheet is not the only way.

## Eugene's rule (4 December 2026, 19:19 Tbilisi)

This step shows only to shows that already run dynamic ads, so every one of them has break positions on the old host.
1. Ideal: put the breaks exactly where they were on the old host.
2. Acceptable: beehiiv decides where to put them.
3. Not allowed: manual work from the customer.

## First proposed approach, 4 December 2026 (replaced, see the current design below)

1. Exact positions, no customer work: download each episode two or three times while dynamic ads are still on. The parts that match in every copy are the show itself. The parts that differ are the inserted ads, and where they start are the old break positions. Subtract the ad lengths before each break to get its time in the clean episode. The same comparison also yields a clean file without the old ads, by keeping only the matching parts. Engineering spike needed: a host can serve the same ad in every download, a break can be empty at that moment, and each extra download counts as a play on the old host.
2. If the comparison finds nothing for an episode, beehiiv places the breaks itself: one at the start and mid-rolls at natural pauses from silence and the transcript, like Acast's back-catalogue feature.
3. The step only shows the result ("Breaks placed in 372 episodes, 364 where they were on your old host, 8 chosen by beehiiv") with a few episodes on the waveform. No sheet, no upload.

## Test result (4 December 2026)

Tested on seven real shows: see [the test](podcast-ad-breaks-test/README.md). It found break positions in four of seven, failed when every copy had the same ads, and every copy counts as a play on the old host.

## Transcripts (checked 4 December 2026)

1. beehiiv makes its own: "Transcripts are generated automatically after upload", with timestamps ([beehiiv help](https://www.beehiiv.com/support/article/39459323549591-creating-a-podcast-on-beehiiv)). They are also readable through the MCP. Whether imported episodes get one is not documented. Confidence: medium.
2. Some feeds carry their own: Lenny's Substack RSS has a VTT transcript tag on 353 of 372 episodes. The seven dynamic-ads shows tested (Audioboom, Megaphone, Simplecast, Libsyn) have none. Confidence: high.
3. The transcript only helps choose a good pause. It cannot say where the old host's breaks were.

## The current design (Eugene, 5 December 2026)

This replaces the 4 December choice "ask after the import" and the recommendation that followed the test. The PRD has the full rules: [How beehiiv places ad breaks](podcast-import-flow.html).

1. In step 2, picking "Dynamic" shows a blue note: "We'll place your ad breaks for you". Ready within 24 hours of the import. Any break can be changed at any time.
2. An unticked checkbox under it says the creator will add the breaks by hand. Ticking it adds step 2b, today's sheet step unchanged. Skip on step 2b falls back to beehiiv placing the breaks.
3. beehiiv places the breaks from the imported audio and its own transcript, at natural pauses, by length rules taken from PRX, Acast, RedCircle and Spotify. AI reads the transcript to mark baked-in sponsor reads and keeps breaks away from them. The breaks also become the template for new episodes.
4. The download check runs while the RSS is read. It only pre-selects "Dynamic". It shows no message.
5. Ads stitched into imported files are treated as part of the episode. We don't design for them (Eugene, 4 December 2026).
6. Accepted risk: if the creator redirects before the breaks are placed, episodes play without ads for up to 24 hours.
7. Post-MVP: breaks exactly where they were on the old host. Our test found them in only 4 of 7 shows, so not yet.

Dynamic podcast ads work on the trial: Eugene checked his trial account on 5 December 2026. After the trial they need Lite or above.

## Earlier choices, replaced

- 4 December 2026, 19:19: the proposed approach above, which compared downloads to recover exact positions.
- 4 December 2026, 19:34: ask after the import and before the redirect, "Let beehiiv do it" or "I'll do it myself".
- 4 December 2026, after the test: version 1 places breaks with a "Looks good" button, version 2 adds a second download per episode.

## Bottom line

Ad break positions are not in the RSS, and Acast, Triton and PRX all move them with a GUID-and-times CSV that the old host's support has to export. Acast already places back-catalogue mid-rolls automatically with silence detection (one break for 10 to 20 minutes, two above that). A test on seven shows found the old breaks by comparing downloads in four and failed where the host served the same ads every time, so exact positions are post-MVP. The current design, set by Eugene on 5 December 2026, has beehiiv place the breaks by default within 24 hours of the import, with an opt-out checkbox for creators who want today's manual sheet.
