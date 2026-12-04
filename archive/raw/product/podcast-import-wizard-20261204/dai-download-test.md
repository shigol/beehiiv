# Dynamic ads test: does downloading the same episode twice give the same file? (4 December 2026)

Why: Eugene asked if an importer simply gets the "source file". The only file address a third party gets is the `<enclosure>` URL in the public RSS.

Method: took the sixth `<enclosure>` URL from two public feeds, downloaded it twice from a cloud machine with curl (default user agent), compared size and MD5.

| Show (feed) | Enclosure path | Run 1 | Run 2 | Same file? |
|---|---|---|---|---|
| SmartLess (feeds.simplecast.com/hNaFxXpO) | mgln.ai > podtrac > stitcher.simplecastaudio.com | 61,635,410 bytes, md5 9ec875db3c46 | same | Yes |
| Pod Save America (audioboom.com/channels/5166624.rss) | clrtpod > pscrb.fm > mgln.ai > arttrk > podtrac > audioboom | 90,480,873 bytes, md5 ac0c33462f45 | 90,480,873 bytes, md5 21007a4dd4ee | No |

Pod Save America: the two files differ in about 25 MB of audio, from byte 64,572,271 to the end. The ID3 header (51 KB) is identical. So the audio itself changes between downloads: ads are stitched in at download time.

SmartLess came back identical twice. The URL still passes through Simplecast's "stitcher" server, so it may simply have had no campaign to serve to this machine.

What it means: an importer that follows the RSS gets whatever ads the host stitches in at that moment, and saves them into the file. There is no public "clean source file" in the RSS. Whether beehiiv's importer has another route to clean files is not documented. Transistor's import guide says to turn dynamic ads off first, "or they'll be baked into the audio files we import."

## Follow-up: a small slice is enough (same day)

Asked for the same 1 MB slice (bytes 85,000,000 to 85,999,999) of the Pod Save America episode twice, with an HTTP range request. The server honoured it (status 206). Each request took about 3 seconds. The two slices differed (md5 851a7377576f against 08145045aecb). So the check doesn't need the whole file: a few small slices spread across one episode are enough, whatever the episode's length.
