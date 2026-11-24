# Understanding your beehiiv podcast analytics dashboard
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/41299965806103-Understanding-your-beehiiv-podcast-analytics-dashboard
Category: Podcasts > Section: Podcast Analytics
Updated: 2026-11-11T18:32:40Z  Images: 15

The podcast analytics dashboard gives you a publication-wide view of how your podcast shows and episodes are performing. From download trends to audience geography, every report is designed to help you understand who is listening, which content resonates, and how your podcast is growing over time.  
  

[IMAGE 1: img01.png alt='']

> Your podcast analytics are unique to your podcast and audience. The data shown in this article are examples only; your results will vary based on listenership, engagement, and growth trends.

---

## How to access your podcast analytics

1. From the left panel, go to [**Podcasts**](https://app.beehiiv.com/podcasts).
2. Click [**Analytics**](https://app.beehiiv.com/podcasts/analytics) in the secondary side panel.

[IMAGE 2: img02.png alt='']

If you have multiple podcasts, the dashboard loads with an overview of all your shows by default. Use the dropdown at the top of the page to aggregate specific shows together or isolate a single show.  
  

[IMAGE 3: img03.png alt='']

> At any time, you can export your analytics data by clicking on the **Export CSV** button.
>
> [IMAGE 4: img04.png alt='']

---

## Setting your date range

A date picker at the top of the dashboard controls the time window for all reports on the page. Choose from preset ranges: **Last 24 hours**, **Last 7 days**, **Last 30 days**, **Last 90 days**, or **All time**. Or, if you prefer, set a custom start and end date.

How far back you can view podcast analytics depends on your [beehiiv plan](https://www.beehiiv.com/pricing):

|  |  |
| --- | --- |
| **Plan** | **Analytics history** |
| **Free** | 3 months |
| **Lite** | 12 months |
| **Pro** | All time |
| **Enterprise** | All time |

[IMAGE 5: img05.png alt='']

> The **Top Episodes** section has its own independent date tabs (24 hours, 7 days, 30 days), so you can compare episode rankings across different windows without changing the overall page date range.

---

## Key metrics

Two headline numbers appear at the top of the dashboard and summarize overall performance for the selected date range.

### Downloads

[IMAGE 6: img06.png alt='']

* **What it is:** The number of times your podcast audio was successfully delivered to listeners across podcast platforms, filtered for bots and invalid traffic using IAB standards.
* **Why it matters:** Downloads are the standard unit of measurement across the podcast industry. Advertisers, sponsors, and directory rankings all use downloads as the primary signal of audience size. Tracking downloads over time tells you whether your show is growing, plateauing, or declining, and which episodes drove spikes in traffic.
* **How it's measured:** beehiiv counts a download when an audio file is successfully delivered to a listener's podcast app or device. Traffic is filtered using IAB (Interactive Advertising Bureau) standards to exclude bots, crawlers, and invalid requests, so the number reflects real human listening activity.

### Unique listeners

[IMAGE 7: img07.png alt='']

* **What it is:** An estimated count of individual people exposed to your content, based on unique IP address and device combinations across the measurement period.
* **Why it matters:** While downloads count every play, unique listeners give you a sense of your actual audience size. The same person listening to three episodes counts as three downloads but one unique listener. This metric helps you understand reach and is useful for identifying whether growth is coming from new listeners or repeat listens from your existing audience.
* **How it's measured:** Unique listeners are estimated by counting distinct IP address and device combinations within the selected date range. Because listeners may use multiple devices or share a network, this is an estimate rather than an exact count.

  > If you migrate from a platform that is not IAB compliant, including Substack, your reported downloads may decrease because beehiiv’s IAB-standard filtering may exclude bots, duplicate requests, and other invalid traffic counted by your previous platform.

---

## Performance over time

[IMAGE 8: img08.png alt='']

A line chart showing downloads by day (or another interval, depending on the date range selected).

Use this chart to:

* Spot release-day spikes and see how quickly episodes trail off.
* Identify growth trends across weeks or months.
* Track the impact of promotion, cross-posts, or platform distribution changes.

---

## Geolocation

A breakdown of downloads by country and by city. Hover over the map to see a visual breakdown of each country’s listeners by percentage.   
  

[IMAGE 9: img09.png alt='']

Or, use the table view. In the **Country** tab, you can see the top countries your listeners are coming from, with the percentage of total listeners.   
  

[IMAGE 10: img10.png alt='']

In the **City** tab, you can view the top cities that your listeners are coming from, with the percentage of total listeners.

[IMAGE 11: img11.png alt='']

Use this report to:

* Understand where in the world your listeners are based.
* Inform decisions about event attendance, sponsorship pitches, or localized content.
* Benchmark whether your promotion efforts are reaching the intended markets.

---

## Top episodes

[IMAGE 12: img12.png alt='']

A ranked list of your episodes sorted by downloads. Switch between date windows (**24 hours**, **7 days**, **30 days**) using the tabs above the list, independent of the main date picker.

[IMAGE 13: img13.png alt='']

> All published episodes are included in the ranking regardless of when they were published, so a back-catalog episode that gets a traffic surge will surface here.

Use this report to:

* Identify your best-performing content.
* Understand which topics, formats, or guests resonate most with your audience.
* Decide which episodes to highlight in promotion or newsletters.

---

## Listening platforms

A breakdown of downloads by the app or directory your listeners used. For example: Apple Podcasts, Spotify, Overcast, or your beehiiv website.

[IMAGE 14: img14.png alt='']

Use this to:

* Understand where your audience is concentrated.
* Prioritize platform-specific promotion and engagement.
* Spot distribution gaps if expected platforms are missing or underrepresented.

> Spotify download data is not yet available for **premium** podcast feeds in beehiiv. To view that platform traffic, [claim your podcast](https://beehiivhelp.zendesk.com/hc/en-us/articles/40914732202903) and access analytics in [Spotify for Creators.](https://creators.spotify.com/)

---

## Changelog

Podcast measurement standards, listening platforms, and industry best practices continue to evolve. beehiiv will update its analytics dashboard to align with new standards, platform changes, and improvements in measurement methodology, so you may occasionally see changes in your reported data even when your audience behavior has not changed.

This changelog documents significant analytics updates so you have a clear record of what changed and when. If you notice an unexpected shift in your metrics, reviewing these updates can help provide important context.

|  |  |
| --- | --- |
| **Date** | **Update** |
| November 9, 2026 | Expanded user-agent classification and bot detection. Added identification for Cadence, Apple Podcasts Scout, and Google Lens. |
| November 7, 2026 | Expanded user-agent classification and bot detection. Added identification for Parasocial, Podcast Buzz, and Podhaven, plus the Podcast Buzz transcription crawler. |
| November 6, 2026 | Expanded user-agent classification. Added identification for ELLE écoute. |
| November 5, 2026 | Expanded user-agent classification. Added identification for Aurio. |
| November 2, 2026 | Updated our identification to match the latest IAB Spiders and Bots criteria. |
| October 30, 2026 | Expanded user-agent classification. Added identification for Shuttle Podcasts. |
| October 29, 2026 | Expanded user-agent classification. Added identification for Alarmcast and OppnabolagBot (feed and audio crawler). |
| October 26, 2026 | Updated our identification to match the latest IAB Spiders and Bots criteria. |
| October 26, 2026 | Improved operating system and device detection for Apple devices, including Mac, iPad, Apple Watch, and smart features |
| October 22, 2026 | Expanded bot detection. Added identification for the Meow Podcast transcription bot. |
| October 20, 2026 | Expanded bot detection. Added identification for the Christianity at Scale research crawler. |
| October 17, 2026 | Expanded user-agent classification and bot detection. Added identification for Mediamax Waves and PodcastArchiver. |
| October 10, 2026 | Expanded user-agent classification. Added identification for Spool and its feed poller. |
| October 8, 2026 | Expanded user-agent classification and bot detection. Added identification for od·tune and Once Upon a Pod (app and feed fetcher). |
| September 30, 2026 | Expanded bot detection. Added identification for Podnado, PodmixBot, and the server-side fetcher for The Podcast App (Magnolia Apps). |
| August 17, 2026 | Expanded user-agent classification and bot detection. Added identification for The Podcast App (Magnolia Apps), Castria, Gertrude Podcasts, Apple AirPlay devices, Deepgram, Podbean Podcast Service, and Castro automated actions. |
| August 2, 2026 | Expanded user-agent classification. Added identification for Car Curious. |
| July 30, 2026 | Expanded user-agent classification. Added identification for Earshot, Momo, and Podcast Ever. |
| July 22, 2026 | Expanded user-agent classification. Added identification for Podcast Parrot. |
| June 22, 2026 | Expanded user-agent classification and bot detection. Added identification for ReadYou, CloudConvert, Google Gemini, Metapodcast, Bruno, and Samsung Smart TVs, and refined AppleCoreMedia detection on iOS devices. |
| June 2026 | Spotify data passthrough enabled. |

---

## Frequently asked questions about the podcast analytics dashboard

Does the analytics dashboard show data for all my shows or just one?

By default, the dashboard loads data across all shows in your publication. Use the dropdown at the top of the page to aggregate specific shows together or view a single show on its own.

[IMAGE 15: img15.png alt='']

Why do my downloads look different from what I see in Spotify for Creators or Apple Podcasts?

Each platform measures and reports downloads differently. beehiiv counts IAB-filtered downloads from your RSS feed across all distribution channels. Platform-native dashboards like Spotify for Creators only show consumption within that platform and may use different bot-filtering rules. Neither view is wrong; they're measuring different things.

Does beehiiv import historical analytics from my previous host?

No. Analytics tracking starts from the date your RSS feed was live on beehiiv. For shows migrated from another host, you can export your historical data from your previous platform before making the switch. For more, see [Creating a podcast on beehiiv](https://www.beehiiv.com/support/article/39459323549591-creating-a-podcast-on-beehiiv).

Why are unique listeners lower than downloads?

This is expected. Unique listeners count distinct people (by IP and device), while downloads count every individual play. If someone listens to five episodes, that is five downloads and one unique listener. Unique listeners will always be equal to or lower than downloads.

Can I export my data?

Yes. From the podcast analytics dashboard, click the **Export CSV** button to download your analytics data.