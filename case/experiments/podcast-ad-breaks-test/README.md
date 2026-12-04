# Can beehiiv find the old ad breaks by comparing downloads? Test, 4 December 2026

Eugene asked whether beehiiv can put ad breaks exactly where the old host had them, with no work from the creator. This is the test of the idea "download each episode several times and compare".

## Method

1. For each show, take the newest episode's `<enclosure>` URL from the public RSS.
2. Download it four times (six for Pod Save America) from a cloud machine, with different podcast-app user agents.
3. Split each MP3 into its audio frames and fingerprint each frame. Frames that appear in the same order in every copy are the show. Frames that differ between copies are inserted ads. Script: [consensus2.py](consensus2.py), using [frames.py](frames.py). [feedtest.sh](feedtest.sh) runs one show.
4. A break is a spot in the show where at least one copy has extra audio. "Seen in" says how many copies had an ad there.

## Results

| Show (host) | Copies | Same file every time? | Breaks found (time in the show without ads) |
|---|---|---|---|
| Pod Save America (Audioboom) | 6 | No | 1:21, 31:37, 49:48, end (show 1:08:13) |
| Pivot (Megaphone) | 4 | No | 1:21, 52:40, 1:07:26, 1:18:26, end (show 1:18:57) |
| Call Her Daddy (Simplecast) | 4 | No | 0:32 and 1:02 (likely one break, see edge case 3), 14:11, 28:17, 48:04, end (show 1:04:05) |
| The Rest Is History (Megaphone) | 4 | Two of four identical | 1:14 and 2:07 (likely one break), end. No mid-rolls found in a 70-minute episode |
| The Rest Is Politics, short episode (Megaphone) | 4 | No | End only (show 7:38) |
| Ask a Spaceman (Libsyn) | 4 | No | Start, end (show 13:27) |
| SmartLess (Simplecast) | 4 | Yes, all four identical | None. Nothing to compare |

The analysis takes about one second per episode. The hard part is not the maths; it is getting copies that differ.

## Edge cases found

1. **Every copy got the same ads.** SmartLess gave four identical files, and two of the four Rest Is History copies were identical. Then the method sees no break. More copies, or copies fetched from other places and times, are needed.
2. **A slot gets the same ad in most copies.** In Pod Save America, the three mid-rolls showed in only 2 of 6 copies. The other four got the same thing there. With only two downloads we would have missed them more often. Confidence that 4 downloads are enough: low.
3. **One break shows as two.** Call Her Daddy (0:32 and 1:02) and The Rest Is History (1:14 and 2:07) have two points about 30 to 50 seconds apart. Most likely, three copies got the same 30-second ad there, so the method counted it as show. The true break is one of the two points, and the "show" between them is probably an ad. Needs a rule, for example: an identical segment between two nearby breaks that also appears in other episodes is an ad.
4. **Breaks that are empty at download time.** If the host fills a slot with nothing for every copy, that break is invisible. That is the most likely reason no mid-roll was found in The Rest Is History.
5. **Ads that are part of the recording.** Host-read sponsor reads are the same in every copy, so they count as show. Per Eugene, that is fine.
6. **Pre-roll and post-roll.** Both are found. Their place is simple: the start and the end of the show.
7. **Downloads count as plays on the old host.** Each copy is a new download in the old host's stats and may be billed to the advertiser as an ad impression. Four copies of 372 episodes is about 1,500 extra downloads. Hosts filter some data-centre traffic, but not reliably. This is the biggest risk, ethically and legally, and needs beehiiv's ad team to decide.
8. **Data and time.** These episodes were 10 to 100 MB each. Four copies of 372 episodes of about 70 MB is about 100 GB to download per show. A range request cannot be used here, because the positions need the whole file.
9. **Where the server sits.** Ads are often targeted by country. A cloud server in one region may get no ads, or always the same ones (a likely cause of edge case 1).
10. **Hosts that re-encode the whole file.** All tested hosts stitch pre-encoded pieces, so show frames matched byte for byte. A host that re-encodes after stitching would break this method. An audio fingerprint method would be needed instead.
11. **The file beehiiv imports.** The comparison also gives a clean copy: keep only the show frames. If beehiiv imports a copy with old ads in it instead, break times must be moved to that copy's timeline, and new ads would play next to the old ones.

## What this does not prove

- There is no ground truth. I did not listen to the audio or check the positions with the hosts. Two shows (Pod Save America, Pivot) gave clean, plausible results. Two gave doubled breaks and one gave nothing.
- No Acast-hosted show was tested. The Acast feed tried serves its audio from Megaphone.

## Bottom line

Comparing downloads did find old break positions in four of seven shows, for example Pod Save America's three mid-rolls at 1:21, 31:37 and 49:48. It failed when the host served the same ads every time (SmartLess) and blurred breaks when some copies shared an ad (Call Her Daddy, The Rest Is History). Each copy also counts as a play and possibly a billed impression on the old host, about 1,500 extra downloads for a 372-episode show. So it works as a best-effort first pass, but it cannot promise exact positions for every show, and beehiiv's own placement is still needed as the fallback.
