# How beehiiv measures podcast downloads  (IAB v2.2 certified)
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/41525805853847-How-beehiiv-measures-podcast-downloads-IAB-v2-2-certified
Category: Podcasts > Section: Podcast Analytics
Updated: 2026-10-09T18:03:24Z  Images: 1

[[IMAGE 1: img01.png alt='Podcast compliance badge']](https://iabtechlab.com/compliant-companies/#podcast-compliance)

Podcast analytics on beehiiv are measured in accordance with [IAB Tech Lab Podcast Measurement Guidelines v2.2](https://iabtechlab.com/wp-content/uploads/2024/02/PodcastMeasurement_v2.2_final.pdf). This article explains how downloads are counted, what traffic is filtered out, and how the metrics in your analytics dashboard are calculated.

---

## What counts as a download?

A download is counted when a listener's app or player requests your episode file from beehiiv's servers and transfers enough data to cover at least one minute of audio. For episodes shorter than one minute, the entire file must be downloaded for it to count.

---

## How beehiiv filters invalid traffic

Raw download data includes requests from bots, crawlers, and automated systems that aren't real listeners, beehiiv removes all such requests before reporting any numbers.

* **Bots and crawlers**: Every request is checked against the IAB/ABC International Spiders & Bots List and the [OPAWG List](https://github.com/opawg/user-agents-v2). Any known non-human traffic is excluded.

* **Data center traffic**: Requests from known data centers and cloud providers (e.g., AWS, Google Cloud) are excluded using the [IPHub list](https://iphub.info/), which is updated regularly.

* **Pre-loads**: Some apps automatically load episode files before a listener presses play. We exclude any request that doesn't transfer enough data to cover 1 minute of audio and any embedded metadata, such as title, artist, or artwork, so pre-loads don't inflate your numbers. The player present on beehiiv-hosted websites is set to preload=none by default.

  > The podcast player on beehiiv-hosted websites does not auto-play. Playback only begins when a listener clicks the play button.

* **Apple Watch downloads**: When someone listens on an Apple Watch, their iPhone automatically downloads the same episode in the background. Per IAB 2.2 guidelines, that duplicate download is excluded.

* **Header-only requests**: Requests that only check whether a file exists or has changed, without actually downloading content, are excluded.

---

## How unique listeners are counted

Unique listeners are counted using a combination of IP address and user agent (the app or podcast player making the request).

**Deduplication window**: A fixed 24-hour window is used, split by day in Coordinated Universal Time (UTC). If the same listener downloads the same episode more than once within the same day, it counts as one download and one listener.

**Play-pause-play**: If a listener pauses an episode and resumes later, the separate requests are combined and counted as a single download.

### IPv4 and IPv6 differences

IP addresses are used to identify unique listeners. beehiiv handles IPv4 and IPv6 addresses differently during deduplication.

| **IP version** | **How it is handled** |
| --- | --- |
| IPv4 | Full address used for deduplication; may be hashed for privacy. |
| IPv6 | Truncated to the first 64 bits before calculating uniques; may be hashed for privacy. |

---

## Your metrics explained

**Download** (‘Downloads’): A unique, validated request for an episode that passed all validation filters.

**Listener** (‘Unique Listeners’): A unique IP and user agent combination within a given time period (day, week, month). One listener can account for downloads across multiple episodes.

**Ad Delivered** (coming soon): Will count an ad as delivered when logs confirm the portion of the episode containing the ad was downloaded as part of a valid download.

> Metrics are available at the Show and Episode level. Full filtering runs daily, so numbers for the current day may adjust slightly once processing is complete. Historical data reflects fully filtered counts.

---

## Self-audit and transparency

In accordance with IAB 2.2 requirements, beehiiv:

* Conducts a self-audit at least twice per year to verify our filtering logic matches IAB 2.2 specifications.
* Re-validates the IP exclusion list at least every 90 days.
* Runs automated daily monitoring to catch anomalous traffic spikes.
* Maintains records of all self-audit findings, available to relevant parties on request.

---

## Frequently asked questions about podcast downloads

Why do my download numbers sometimes change?

Today's numbers are an estimate. Full filtering runs daily, so counts for the current day may shift slightly once processing is complete.

Does streaming count as a download?

Yes, any time at least 1 minute of audio is transferred from beehiiv's servers, it counts, whether the listener is streaming or downloading for offline playback.

What if someone plays the same episode twice in one day?

Only the first request within any rolling 24-hour window counts for that listener.

Where can I learn more about IAB 2.2?

See the full [IAB Tech Lab Podcast Measurement Guidelines v2.2](https://iabtechlab.com/wp-content/uploads/2024/02/PodcastMeasurement_v2.2_final.pdf).

What if I still have questions about this methodology?

For additional questions about this methodology, please select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).