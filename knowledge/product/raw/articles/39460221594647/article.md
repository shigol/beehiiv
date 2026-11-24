# Importing your podcast to beehiiv
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/39460221594647-Importing-your-podcast-to-beehiiv
Category: Podcasts > Section: Podcast Hosting
Updated: 2026-11-04T18:28:25Z  Images: 9

Already hosting a podcast somewhere else? You can import your existing podcast directly into beehiiv, setup a 301 redirect, and nothing about your existing show is lost in the process:

* Your show metadata and episodes carry over as-is.
* Each episode keeps its unique ID number (called a GUID) behind the scenes, so podcast apps recognize your imported episodes as ones you've already published, not new ones, meaning your listeners won't be prompted to re-download your entire back catalog.
* Your old RSS feed can be redirected to beehiiv, so listeners on your old feed automatically start receiving new episodes from beehiiv once you're ready.

Moving your podcast over to beehiiv is a three-step process:

1. **Import** your existing episodes and show details into beehiiv.
2. **Redirect** your old feed so listening apps know to look at beehiiv going forward.
3. **Publish new episodes on beehiiv** from that point on. This is the ongoing step, not a one-time task; import only brings over your back catalog.

For information on creating a new podcast from scratch, not a content import, see [Creating a podcast on beehiiv](https://www.beehiiv.com/support/article/39459323549591-creating-a-podcast-on-beehiiv).

> This tool is for bringing in podcasts hosted on other platforms. It can’t move a show between beehiiv publications yet. If your podcast is already hosted on beehiiv, please don’t import it into a second publication. Doing so can create duplicate episodes, break your RSS feed, and interrupt distribution to your listening apps. Moving a podcast between publications is on our roadmap, and we know how much it matters to creators who run more than one.   
>   
> Have questions about your setup in the meantime? Select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).

---

## How to import your podcast

Importing brings over your show metadata and episodes from your current host, and preserves your original episode GUIDs so your subscribers' podcast apps won't treat imported episodes as new downloads.

1. From the left panel, go to **Podcasts**.
2. If you haven’t created a show yet, select the option to **Import podcast.**  
     

   [IMAGE 1: img01.png alt='']

     
   If you have a show set up, your Podcasts dashboard will open. In the top right corner, click the **arrow** next to Create show and then select **Import show.**  
     

   [IMAGE 2: img02.png alt='']
3. A **Podcast import details** wizard opens. Answer each question, then click **Continue** to move to the next step:  
     
   **What podcast hosting platform are you importing from?** Select your current host from the list (Acast, ART19, Blubrry, Buzzsprout, Captivate, Castos, Libsyn, Megaphone, Omny Studio, Podbean, Podigee, Podomatic, Podspace, RedCircle, RSS.com, Simplecast, SoundCloud, Spotify for Creators, Spreaker, Transistor) or **Other** if it isn't listed.   
     

   [IMAGE 3: img03.png alt='']

     
   **How many episodes are in your podcast feed?** Choose an estimate from the dropdown (an exact count isn't required).   
     

   [IMAGE 4: img04.png alt='']

     
   **What format is your podcast in?** Check all that apply: **Audio** (audio-first episodes distributed by RSS) and/or **Video** (episodes include video or a separate video upload workflow).   
     

   [IMAGE 5: img05.png alt='']

     
   **Do you monetize your podcast?** Check all that apply: **I bake ads into the episodes** (ads are part of the audio file you upload), **I insert ads dynamically** (ads are inserted with dynamic ad insertion, or DAI, by an ad server), or **No, it does not have ads**.   
     

   [IMAGE 6: img06.png alt='']

     
   **Do you currently use the beehiiv Podcast Feed block?** Select **Yes** or **No**. This refers to the content block in Website Builder that pulls in episodes from an externally hosted podcast RSS feed.   
     

   [IMAGE 7: img07.png alt='']
4. On the final step, review a summary of your answers (current host, episodes in feed, format, and monetization, and whether you use the Podcast Feed block). Confirm the details, then paste your **Podcast RSS feed URL** into the field provided. Once you’ve added your URL, click on **Submit for import**.

   > This must be an RSS or XML feed address (often labeled "RSS feed" or "Podcast feed" in your host's settings). Page links for Spotify, YouTube, or Apple Podcasts will not work. By submitting, you confirm that you own or have a license to the content being imported.

   [IMAGE 8: img08.png alt='']

     
   **Where to find your RSS feed URL:** Your current host's dashboard usually has this listed under a section called Distribution, Destinations, Feed, or Settings. A few common examples:  
     
   **Buzzsprout**: the Directories tab, then RSS Feed  
   **Libsyn**: the Destinations tab  
   **Spotify for Creators**: Settings > Podcast availability, under RSS Distribution  
   **Simplecast**: the gear icon in the top left, then Distribution  
   **Acast**: your show's Distribution tab  
     
   If your host isn't listed here, check its help center for 'RSS feed' or 'podcast feed,' most platforms label it one of those two ways.  
     

   [IMAGE 9: img09.png alt='']
5. Import progress can be monitored from your Podcasts dashboard.

> Original episode GUIDs are preserved during import, preventing your subscribers' podcast apps from treating imported episodes as new downloads.

---

## What is a podcast redirect?

Think of a podcast 301 redirect like a change-of-address notice for your show. Once it's in place, apps like Apple Podcasts and Spotify stop checking your old feed and start looking to beehiiv for new episodes and updates instead, the same way mail gets forwarded to a new address.

You set this up with your previous podcast host, not with beehiiv. It does not delete, cancel, or disable your show on your old host, and it doesn't touch the metadata, episodes, or episode IDs that already carried over during import. Your account there and your existing episodes stay exactly as they are. The redirect only changes where podcast apps look for new content going forward.

If you skip this step, listeners who are still subscribed to or following your old host's feed won't automatically see new episodes you publish on beehiiv, and your beehiiv download numbers won't reflect your full audience.

---

## How to redirect your existing podcast to beehiiv

After importing your episode archive to beehiiv, you'll need to set up a 301 redirect on your current hosting platform. Without a 301 redirect to the new beehiiv RSS feed in place, your existing subscribers will no longer see new episodes in the podcast platform they're subscribed under once you stop publishing via the old platform and start publishing via beehiiv.

> Confirm your full episode import is complete in beehiiv before setting up the redirect on your original host. This way, listening apps only pick up your new feed once everything has come over.

Find the redirect instructions for your current host below:

* [Spotify for Podcasters (fka Anchor)](https://support.spotify.com/us/creators/article/switching-away-from-spotify-for-creators-with-a-301-redirect/)
* [Buzzsprout](https://www.buzzsprout.com/help/9-transfer-away-from-buzzsprout)
* [Libsyn](https://five.libsynsupport.com/hc/en-us/articles/11224588495387-Move-Your-Podcast-from-Libsyn-to-a-New-Host)
* [Podbean](https://help.podbean.com/support/solutions/articles/25000013419-setting-a-301-feed-redirect)
* [Transistor](https://support.transistor.fm/en/article/how-to-forward-your-transistor-podcast-feed-301-redirect-1r1j8lj/)
* [Simplecast](https://help.simplecast.com/hc/en-us/articles/21953692033437)
* [Megaphone](https://support.megaphone.fm/en/articles/2105029)
* [RSS.com](https://help.rss.com/en/support/solutions/articles/44001245023)
* [Captivate](https://help.captivate.fm/en/articles/3385348-how-do-i-cancel-a-podcast)
* [Spreaker](https://help.spreaker.com/en/articles/3746357-podcast-settings-on-your-spreaker-rss-feed)
* [Blubrry](https://blubrry.com/manual/syndicating-your-podcast-rss-feeds/changing-your-podcast-rss-feed-address-url/)
* [Acast](https://learn.acast.com/en/articles/5087325-how-to-redirect-your-podcast-cancel-your-subscription-or-delete-your-account)
* [SoundCloud](https://help.soundcloud.com/hc/en-us/articles/115003564088-Redirecting-your-SoundCloud-RSS-feed-to-another-host)
* [Podomatic](https://www.podomatic.com/help-center/articles/301-redirect)
* [RedCircle](https://support.redcircle.com/redirecting-your-podcast-away-from-redcircle)

If you don't see your host listed, check your platform's help center for instructions on setting up a 301 redirect or feed forwarding.

---

## Frequently asked questions about importing podcasts

Which podcast platforms can I import from?

Any podcast hosted on another platform that provides a public RSS feed can be imported into beehiiv. This includes platforms like Spotify for Creators, Transistor, Buzzsprout, and others. Shows that are already hosted on beehiiv can't be imported into another beehiiv publication. See the FAQ below for more information.

Can I use import to move my podcast to a different beehiiv publication?

Not yet. Moving a podcast between beehiiv publications is on our roadmap, and we know it matters to creators who manage more than one publication.

Please don't use the import tool for this. Importing a show that's already hosted on beehiiv into a second publication can create duplicate episodes, break your RSS feed, and interrupt distribution to your listening apps.

If you have questions about your setup, select **Ask beehiiv** in the left panel of your account and ask the beehiiv Agent to help you submit a support ticket, or submit one directly from the [Help page](https://app.beehiiv.com/help).

Will my subscribers lose access to my episodes during the import?

No. Original episode GUIDs are preserved during import, so your subscribers' podcast apps will not treat imported episodes as new downloads. Your listeners will continue to have uninterrupted access to your show.

What happens to my old RSS feed after I redirect it?

A 301 redirect is set up from your old RSS feed to your new beehiiv RSS feed. Most podcast apps will automatically update their feed URL within a few days, ensuring your existing subscribers are pointed to your new feed.

Do I need to resubmit my show to Spotify and Apple Podcasts after importing?

No. If your show is already listed on Spotify and Apple Podcasts, your existing listings will continue to work. Once your redirect is set up, both platforms will pick up your new beehiiv RSS feed automatically.

How do I migrate my podcast away from beehiiv?

If you're moving your podcast to a new hosting platform, we’re sad to see you go. You can set up a 301 redirect from your beehiiv RSS feed to your new host. For more information on how to do this, read [How to migrate your podcast away from beehiiv](https://beehiivhelp.zendesk.com/hc/en-us/articles/42122854137623).

Where do I publish new episodes after importing my podcast?

The same place as any beehiiv episode: go to **Podcasts**, open your show, and click **New episode**. Importing only brings over your existing back catalog — it doesn't automatically publish future episodes for you. For full steps, see [Creating a podcast on beehiiv](https://www.beehiiv.com/support/article/39459323549591-creating-a-podcast-on-beehiiv).

Will my download or analytics history transfer from my old host?

No. beehiiv doesn't import historical download statistics or analytics from other podcast hosting platforms — tracking starts fresh from your import date forward. We recommend exporting your analytics from your previous host before you redirect, so you have that history on hand for comparison. See [Creating a podcast on beehiiv](https://www.beehiiv.com/support/article/39459323549591-creating-a-podcast-on-beehiiv) for more detail.