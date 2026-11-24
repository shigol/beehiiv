# How to embed your beehiiv hosted podcast on an external website
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/42149280990487-How-to-embed-your-beehiiv-hosted-podcast-on-an-external-website
Category: Podcasts > Section: Podcast Publishing
Updated: 2026-11-17T15:34:56Z  Images: 3

If you host your website with beehiiv, we recommend using your Podcast page to showcase your show and episodes. It's automatically connected to your beehiiv-hosted podcast and gives listeners a dedicated place to browse and play your content. For more on this page, see [How the podcast page works in Advanced Website Builder](https://beehiivhelp.zendesk.com/hc/en-us/articles/41630118694551).

If you need to add your podcast to a website hosted outside of beehiiv, you can use an embeddable player from a third-party listening platform. beehiiv does not currently offer a standalone player that can be embedded on external websites. This guide will walk you through two of the most popular third-party platform options, Spotify and Apple Podcasts.

> Looking to feature an externally-hosted podcast feed *on* your beehiiv website instead? Read [Featuring a podcast feed in Advanced Website Builder](https://beehiivhelp.zendesk.com/hc/en-us/articles/36316069641495) for more details.

---

## Before you begin

Review your podcast analytics before choosing a third-party player. You may want to use a platform where more of your audience already listens.

Before creating an embed, confirm that:

* Your podcast is distributed to the platform you choose.
* Your show or episode is publicly available there.
* Your website supports iframe or HTML embed code.

> Some website builders may require a custom HTML or embed block.

---

## How to use third-party embeddable players with your beehiiv podcast

The options below are some of the most common, but this is not an exhaustive list. We recommend choosing a third-party player that best matches where your audience already listens.

> The options listed here are players from third-party platforms. Third-party platforms generally exist outside the realm of beehiiv support and what we can assist with directly. This means that we cannot assist with the maintenance, or troubleshooting of custom code or third-party embeds and integrations.

### Spotify

Spotify offers embed players for full shows and individual episodes.

To create one:

1. Open Spotify on desktop or in the web player.
2. Find your show or episode.
3. Select the three-dot menu.
4. Select **Share**.
5. Select **Embed show** or **Embed episode**.
6. Copy the embed code and paste it into your website.

Spotify also lets you adjust the player's size and appearance.

[IMAGE 1: img01.png alt='']

### Apple Podcasts

Apple Podcasts offers embed players for shows, episodes, and trailers.

To create one:

1. Find your show or episode on the Apple Podcasts website.
2. Select the **Share** button.
3. Select **Copy Embed**.
4. Paste the embed code into your website.

[IMAGE 2: img02.png alt='']

You can also generate and customize an embed through [Apple Podcasts Marketing Tools](https://toolbox.marketingtools.apple.com/en-us/apple-podcasts/us).

[IMAGE 3: img03.png alt='']

---

## Recommended player settings

When adding any third-party player to your website:

### Playback Controls

* Keep play, pause, seek, and volume controls visible at all times.
* Ensure the player works well on both desktop and mobile.
* Use the official embed code provided by the listening platform.

### Autoplay & Preloading

* Do not implement autoplay — it results in a bad experience for users who hear audio they weren't expecting.
* Do not preload episodes unless the user's intent is clearly to play the podcast.
* Use the header information at the start of the podcast file to avoid triggering a full download when one isn't needed.

### Download Behavior

* Distinguish full downloads from progressive downloads by how the file is requested: a full download requests the entire file in one go, while a progressive download requests it in byte-range slices.
* Do not modify the enclosure URL when requesting media, and don't add extra parameters.
* Do not cache episodes on your servers — always pull the latest episode from the enclosure URL for each listen request.

### Episode Identification & Auto-Download

* Use the GUID, not the episode URL, title, or publication date, to identify new episodes in the RSS feed for automatic download. The GUID persists through changes to hosting, titles, etc.
* Use an ‘automatic download unsubscribe’ behavior, for example, stop auto-downloading after 5 episodes with no listens.
* Do not automatically download all episodes (e.g., the back catalog) by default, since this drains publisher server resources and consumes user bandwidth unnecessarily.

These settings help create a better listener experience and reduce playback activity that does not reflect intentional listening.

> Because these players are managed by third parties, their design and functionality may change independently of beehiiv.

---