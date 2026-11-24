# How to set up Google AdSense on your Advanced Website Builder site
URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/44618634272535-How-to-set-up-Google-AdSense-on-your-Advanced-Website-Builder-site
Category: Website Builder > Section: Settings
Updated: 2026-11-11T15:39:35Z  Images: 5

You can monetize traffic on your beehiiv-hosted website with Google AdSense. Both **Auto ads** and **Ad units** are supported, so you can let Google place ads for you or choose exactly where each ad appears.

---

## Before you start

You’ll need:

* A Google AdSense account.
* Your website added and verified in AdSense.
* Your AdSense **Publisher ID** (it starts with ca-pub-).
* For ad units: an ad unit already created in AdSense.

---

## Verify your website in AdSense

Before AdSense lets you create an ad unit, it needs to confirm you own your website. As part of this process, AdSense gives you an ads.txt line. beehiiv adds this line to your site’s ads.txt file automatically, and it happens instantly when you save your Publisher ID. You don’t need to upload anything yourself.

Even after the ads.txt line is in place, AdSense can take a few days to verify your site ownership. Until AdSense approves your site, you won’t be able to finish creating ad units or serve ads.

---

## Add your Publisher ID to beehiiv

1. In AdSense, open the **Code generator** for your ad unit.
2. Find the data-ad-client value. This is your Publisher ID, and it starts with ca-pub-.
3. Copy the Publisher ID.
4. In beehiiv, go to **Website** > **Settings** > **Tracking pixels**.  

   [IMAGE 1: img01.png alt='']
5. Scroll to the **Google AdSense** section.
6. Paste your ID into the **Publisher ID** field.  

   [IMAGE 2: img02.png alt='']
7. Click **Save**. You’ll see a 'Google AdSense saved!' confirmation.

Saving your Publisher ID connects your AdSense account, adds the authorization line to your ads.txt file, and loads the AdSense script on your site so ads can be served. You only need to do this once for your site, and it’s required for both Auto ads and Ad units.

---

## Choose how to show ads

You can use either method, or both together.

* **Ad units:** You choose exactly where each ad appears by adding an AdSense block to a page.
* **Auto ads:** Google decides where ads appear on your site.

---

## Add an AdSense ad unit to a page

### Get your slot ID from AdSense

1. In AdSense, open the **Code generator** for your ad unit.
2. Find the data-ad-slot value. This is your slot ID, a number.
3. Copy it. You can also copy the entire ad unit code, and beehiiv will pull out the slot ID for you.

### Add the block to your page

1. In the Advanced Website editor, open the page where you want the ad.
2. Open the **Add** menu in the left panel, then expand to **Advanced blocks**.
3. Under **Advanced blocks**, select **AdSense** (Google AdSense ad unit), or drag it onto your page.  

   [IMAGE 3: img03.png alt='']
4. Select the **Ad Slot** block you just added on the canvas.
5. In the right panel, under **Ad unit**, paste your slot ID or ad unit code into the **Slot ID** field.  

   [IMAGE 4: img04.png alt='']
6. Click **Publish**, then **Publish to live site**.  

   [IMAGE 5: img05.png alt='']

---

## Use Auto ads

With Auto ads, Google places ads on your site for you. After you save your Publisher ID in beehiiv, manage Auto ads from your AdSense account. AdSense gives you options to turn different ad types on or off, depending on what you want to show.

Because Google chooses where Auto ads appear, you can’t control their exact placement. Some ads may land in spots that don’t look great with your design. This is true on any website, not just beehiiv. If you want full control over placement, use ad units instead.

---

## What you’ll see in the Advanced Website Builder

Ads don’t display on your website builder canvas. Instead, the Ad Slot block shows a placeholder. Here are some messages you might see in the placeholder Ad Slot block:

* **'Set the ad unit slot id in the settings panel, and add your AdSense publisher id in site settings to enable ads.'** The block is missing its slot ID, your Publisher ID, or both.
* **'Your AdSense ad (slot [number]) will render here on the published site.'** The block is set up correctly. Publish your site to see the live ad.

Real ads only appear on your live, published website. It usually takes a few minutes for ads to appear after publishing, but occasionally it can take up to an hour.

### Tips for placement and sizing

* Ads size themselves to fit the space around them. To control the width of an ad, place the Ad Slot block inside a **Container** or **Columns** block.
* Placing the Ad Slot inside a container or section also lets you adjust spacing and make the ad blend in with your design.
* The ad resizes dynamically based on the space available.

---

## Frequently asked questions about using Google Adsense with beehiiv

Can I use Auto ads, or is this only for ad units?

Both are supported. Save your Publisher ID in beehiiv, then use Auto ads, ad units, or both.

Why isn’t my ad showing on my site?

Check that you published your site, since ads don’t render in the editor or in draft previews. Also confirm that your Publisher ID is saved in **Website > Settings > Pixels**, that the block has a slot ID, and that AdSense has finished verifying your site. New ad units can take up to an hour to start serving.

How long does AdSense site verification take?

Sometimes a few days. This happens on Google’s side, so there’s nothing to do in beehiiv while you wait.

Do I need to add the ads.txt line myself?

No. beehiiv adds your authorization line to your ads.txt file instantly when you save your Publisher ID.

Can I put more than one ad on a page?

Yes. Add an AdSense block for each ad unit and enter the matching slot ID in each one.

Can I enter just the slot number?

Yes. You can paste either the slot ID number or the entire ad unit code. beehiiv extracts the slot ID from the code for you.

Why do some Auto ads look out of place?

Google decides where Auto ads appear, so placement isn’t something you can control. If an ad doesn’t fit your design, adjust your Auto ads settings in AdSense or switch to ad units for precise placement.