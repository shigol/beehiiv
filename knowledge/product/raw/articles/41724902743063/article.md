# Using third-party podcast analytics prefixes
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/41724902743063-Using-third-party-podcast-analytics-prefixes
Category: Podcasts > Section: Podcast Analytics
Updated: 2026-10-01T14:02:17Z  Images: 2

> paid plans

Podcasts hosted on beehiiv automatically include detailed analytics for every show and episode you publish. For those who want even deeper insights into your audience, you can connect third-party analytics providers using podcast prefixes: an industry-standard way to share listener data with external analytics platforms.

> Prefixes are completely optional. Your beehiiv analytics work perfectly without them, and enabling prefixes won't change anything about how your podcast functions or how listeners experience your show.

---

## What are podcast analytics prefixes?

Think of a podcast prefix like a tracking pixel for your audio files. Just like websites use tools like Google Analytics or Meta Pixel to understand visitor behavior, podcast prefixes let specialized analytics companies collect data about who is downloading and listening to your episodes.

Each prefix provider offers something different:

* **Audience insights**: Some providers estimate listener demographics by cross-referencing data across thousands of podcasts.
* **Industry rankings**: Others use listening data to create public charts showing how podcasts rank in different categories.
* **Advertising validation**: Certain prefixes help verify ad impressions for sponsorship deals.

Some prefix providers are free to use. Others require a paid subscription. You'll need to create an account directly with any provider you want to use.

> beehiiv is not a prefix provider, and does not have an analytics prefix. If you use a third-party analytics or attribution provider, you’ll need to work with that provider directly to configure your account reporting and any required set up on their end. Beehiiv can add a third-party provider’s prefix to your RSS feed, but third-party account setup and configuration happens outside of beehiiv.

---

## How prefixes work

When you enable a prefix, it gets added to the front of your episode audio file URLs in your RSS feed. Here's what that looks like:

**Without a prefix:**

https://podcasts.beehiiv.com/…

**With the Open Podcast Prefix Project (OP3) prefix:**

https://op3.dev/e/podcasts.beehiiv.com/…

When someone presses play on your episode in whether they're listening on Apple Podcasts, Spotify, your beehiiv website, or another audio platform, here's what happens behind the scenes:

1. The listener's app requests the audio file from the prefix URL.
2. The prefix provider captures anonymous data (like IP address and device type).
3. The request is instantly redirected to your actual audio file on beehiiv's servers.
4. The episode plays normally. Listeners won't notice any difference.

> You can add up to five prefixes to a single show. When multiple prefixes are enabled, they chain together: each provider captures data and passes the request to the next one in sequence before finally reaching your audio file.

---

## Prefix providers beehiiv supports

beehiiv supports 12 different prefix providers, divided into two categories:

### Fixed prefixes (one-click setup)

These providers use the same URL for every podcast. Just create an account with the provider (if required) and toggle them on in beehiiv. No custom configuration needed.

| **Provider** | **What they offer** | **Prefix URL** |
| --- | --- | --- |
| [**Podtrac**](https://analytics.podtrac.com/) | Industry-standard measurement and rankings | <https://dts.podtrac.com/redirect.mp3/> |
| [**Podscribe**](https://podscribe.com/) | Ad verification and attribution | <https://pscrb.fm/rss/p/> |
| [**Spotify Ad Analytics**](https://ads.spotify.com/en-US/ad-analytics/) (formerly Podsights) | Ad measurement and analytics | <https://prfx.byspotify.com/e/> |
| [**Claritas**](https://www.claritas.com/) | Audience insights and segmentation | <https://claritaspod.com/measure/> |
| [**Open Podcast Prefix Project (OP3)**](https://op3.dev/) | Free, open-source analytics | <https://op3.dev/e/> |
| [**Podcorn**](https://podcorn.com/) | Podcast advertising platform | <https://pdcn.co/e/> |

### Custom prefixes (unique URL required)

These providers give you a unique URL specific to your show. After toggling the provider on in beehiiv, you'll paste your custom URL into the field that appears.

| **Provider** | **What they offer** | **Supported URL patterns** |
| --- | --- | --- |
| [**AdsWizz**](https://www.adswizz.com/) | Digital audio advertising | URLs ending in adswizz.com |
| [**Magellan**](https://magellan.ai/) | Podcast advertising analytics | URLs ending in mgln.ai |
| [**Blubrry**](https://blubrry.com/) | Podcast hosting and stats | URLs ending in media.blubrry.com |
| [**Podroll**](https://podroll.fm/) | Podcast promotion network | URLs ending in pdrl.fm |
| [**Swap.fm**](https://swap.fm/) | Cross-promotion and analytics | URLs ending in swap.fm or tracking.swap.fm |
| [**Veritonic**](https://www.veritonic.com/) | Audio ad testing and analytics | URLs ending in pfx.veritonicmetrics.com |

> beehiiv validates custom prefix URLs to ensure they match the provider's official domain. This prevents malicious URLs from being inserted into your feed.

---

## How to enable prefixes in your beehiiv account

### For fixed prefixes [IMAGE 1: img01.png alt='']

1. Create an account with the prefix provider (if they require one).
2. In your beehiiv dashboard, go to **Podcasts** and click your show to open it.
3. Your show will open on the Episodes tab. Click the **Distribution** tab to open it.
4. Find the prefix provider you want to enable and toggle it on.

### For custom prefixes [IMAGE 2: img02.png alt='']

1. Create an account with the prefix provider and copy your unique prefix URL.
2. In your beehiiv dashboard, go to **Podcasts** and click your show to open it.
3. Your show will open on the Episodes tab. Click the **Distribution** tab to open it.
4. Find the prefix provider and toggle it on.
5. Paste your custom URL into the input field that appears below the toggle

> Changes to prefixes take effect immediately for new downloads. However, some podcast apps cache RSS feed data, so it may take up to 24 hours for prefix data to appear in the provider's dashboard.

---

## Why prefix data may differ from beehiiv analytics

You may notice that download numbers in your prefix provider's dashboard don't exactly match what you see in beehiiv. Here's why:

### Different measurement standards

beehiiv's analytics follow the [IAB Tech Lab Podcast Measurement Guidelines v2.2](https://beehiivhelp.zendesk.com/hc/en-us/articles/41525805853847), which require:

* At least 1 minute of audio data transferred (or the entire file for episodes under 1 minute).
* Bot and crawler filtering.
* Duplicate request filtering within a 24-hour window.

### Why prefixes may show different numbers

Most prefix providers follow similar guidelines, but they have a key limitation: **they only see the initial request, not how much data is actually downloaded.**

When a prefix provider captures data, the listener's request hasn't yet reached beehiiv's servers. The prefix provider can see that someone clicked play, but they can't verify whether:

* The full audio file was transferred.
* The download completed successfully.
* Multiple requests came from the same listener.

Because of this, prefix providers often report higher numbers than beehiiv, since they count requests that may not have resulted in complete downloads.

> This doesn't mean prefix data is "wrong." It's just measuring something slightly different. Prefixes are excellent for trend analysis and demographic insights, while beehiiv's IAB-compliant numbers are designed for advertising and sponsorship reporting.

---

## Frequently asked questions about podcast prefixes

Do I need to enable prefixes?

No. Prefixes are completely optional. Your podcast will work perfectly without them, and your beehiiv analytics will track downloads and listeners accurately.

Will prefixes change how my podcast sounds or functions?

No. Listeners won't notice any difference. Episodes play exactly the same way. Prefixes simply capture anonymous data in the split second before the audio file loads.

Can I use multiple prefixes at once?

Yes. beehiiv supports up to 5 prefixes per show. They chain together automatically, with each provider passing the request to the next before reaching your audio file.

Do I need to reconnect prefixes if I import my podcast to beehiiv?

If you're importing a podcast from another host, you'll need to re-enable any prefixes you were using previously. Your prefix provider accounts and settings don't transfer automatically, but you can set them up again in your beehiiv podcast **Distribution** tab.

Why don't I see data in my prefix provider dashboard yet?

Most prefix providers update their dashboards on a delay, typically within 24 hours. Additionally, podcast apps cache RSS feeds, so it may take a day for new prefixes to start collecting data. Check your provider's documentation for specific timing.

Will enabling prefixes affect my podcast's availability on Spotify or Apple Podcasts?

No. Prefixes are invisible to podcast directories. Your show remains available on all platforms exactly as before.

Can I remove a prefix after enabling it?

Yes. Simply toggle off any prefix in your podcast **Distribution** tab. The change takes effect immediately, though podcast apps may take up to 24 hours to refresh their cached version of your feed.