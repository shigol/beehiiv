# Ways to migrate audio and video posts from Substack to beehiiv
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/35448935420951-Ways-to-migrate-audio-and-video-posts-from-Substack-to-beehiiv
- Section: Getting Started > Migrating to beehiiv
- Updated: 2026-11-17 | Images: 22 (22 read) | Video: no
- One-line summary: Content Import does not bring over Substack audio/video posts, so users manually recreate them in the Post Builder via the Audio block, YouTube block, or an HTML Snippet iframe, then publish web-only and backdated.

## Key facts
- Content Import tool (app.beehiiv.com/settings/publication/content_import/new) does not support importing audio or video posts; they must be recreated manually.
- Option 1, Audio block: type /audio on the canvas. Supported formats: .mp3, .wav, .ogg, .flac, .aac, .webm. Shows in the web version of the post.
- Option 1 steps: download audio from Substack (3 dots icon > Download); Posts > Start writing (top right, or left panel); /audio; click block, black toolbar > Upload audio file; paste remaining content in chunks.
- Audio block customization: upload/pick image, edit title, change background color, download audio, upload new audio file, delete block.
- Polls, Buttons, Embeds may not carry over when pasting; recreate them with built-in blocks. Authors, content tags and thumbnail must be added manually.
- Tip: open two browser tabs (Substack post and beehiiv post) and paste section by section.
- Audience page: under Email Audience uncheck all options so no email is sent; under Web Audience keep one or more checked.
- Backdate: Web page > Advanced settings > calendar icon, pick the original publish date.
- Post URL: edit at top of Web post settings to match the original Substack slug (to keep backlinks working, if a custom domain was used on Substack).
- Publish: Review page > choose Publish now (not schedule) > click Publish Now to confirm.
- Option 2, YouTube block: copy the YouTube URL, /youtube, paste URL and press Enter; the player embeds on canvas. Then same remaining-content, audience, backdate, URL, publish steps (9 steps).
- Option 3, HTML Snippet block: /html, paste iframe embed code from Spotify, Vimeo, Apple Podcasts, Transistor, RSS.com or YouTube. Requires audio/video to be hosted elsewhere first (8 steps).
- Iframe embeds do not display in email clients. Workarounds: (a) block Visibility settings (6 dots menu to left of block > toggle Web off so block is email-only, to link readers to the web post); (b) Embed Link block with a YouTube or Spotify episode URL, which renders in email and opens in YouTube/Spotify on click.
- FAQ: beehiiv offers native podcast hosting (separate articles for importing an existing show and creating a new one).
- FAQ: with a beehiiv website and a Podcast block, an episode page is auto-published on each new episode, with embedded audio player, interactive transcript and links to Spotify, Apple Podcasts and others.

## What the images add
- img01: Substack player 3-dots menu shows "Download MP3" and "Your private RSS feed" (Copy link / Email link).
- img02 (also img08, img15): beehiiv Posts list with left nav (Dashboard, Posts, Audience, Grow, Monetize, Website, Analyze, Settings) and a dark "Start writing" button top right with dropdown arrow plus a second "Start writing" in left rail; header also has View site, Wallet, Share & earn, Help.
- img03: editor top stepper shows five stages: Compose, Audience, Email, Web, Review. Slash menu lists Audio under an "Embeds" group. Compose shows "Add thumbnail / Add authors / Add content tags", title, "Add a subtitle", word counter.
- img04: Audio block toolbar has 5 icon buttons plus trash; tooltip says "Add a custom image, edit the title, and modify the background of the player with this toolbar". Player shows 10-sec back/forward and 1x speed.
- img05 (also img12, img19): Audience page headed "Publish to Web Only" once email is unchecked; Email Audience has "All Free Subscribers (6 subscribers)" and an "Include and exclude segments" toggle (off); Web Audience has same checkbox checked by default.
- img06 (also img13, img20): Web page stepper shows only Compose, Audience, Web, Review in this view (Email step absent when web only). Advanced settings > "Custom display date (Eastern Daylight Time)" with note "By default, the publish date is displayed in the post. You can override this without affecting the actual publish time." Also on that page: Open Graph, X, "Post Visibility > Hide the post from feed" toggle (off).
- img07 (also img14, img21): Web post settings has Post URL (https://<pub>.beehiiv.com/p/<slug>) with a refresh icon, Post thumbnail upload (1200px x 630px recommended), Advanced email capture (default None), Comments (default All subscribers).
- img09: slash menu shows YouTube under "Embeds".
- img10: YouTube block starts as a URL input field with a YouTube icon.
- img11: embedded YouTube player renders in canvas, followed by text content.
- img16: slash menu shows HTML Snippet under a "Premium" group heading.
- img17: HTML Snippet block with "HTML code" and "Preview" tabs and a trash icon; sample Spotify iframe pasted.
- img18: rendered Spotify player inside an HTML Snippet block, labeled "HTML Snippet".
- img22: Website builder editing a dynamic Podcast page: left panel lists Synced data blocks (Post, Authors, Tags, Socials, Recs, Testimonials, Pricing, Podcast, Products), Integration blocks (YouTube, RSS search), Widget blocks; page shows "Listen on" Apple Podcasts, Spotify, YouTube, Pocket Casts, Overcast, Castro.

## First-post relevance
- A migrating Substack user with audio/video posts cannot rely on import; each post is a manual multi-step rebuild across Compose, Audience, Web, Review (8-9 steps).
- Publishing web-only requires the user to actively uncheck the email audience; the Audience page labels this "Publish to Web Only", which is a decision forced on the user.
- Publish is a separate explicit step on the Review page (Publish now vs schedule), with a confirmation button.
- HTML Snippet sits under a "Premium" menu group; email-rendering limits for iframes add a further decision for senders.
- Thumbnail, authors, tags are not auto-carried and are optional-looking fields on Compose.

## Insight lines
- Content Import skips Substack audio/video posts, forcing manual per-post rebuild with a 8-9 step flow | create | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/35448935420951-Ways-to-migrate-audio-and-video-posts-from-Substack-to-beehiiv | high
- Web-only publish needs manual unchecking of email audience on the Audience step and an explicit Publish now on Review | publish | migrating | https://beehiivhelp.zendesk.com/hc/en-us/articles/35448935420951-Ways-to-migrate-audio-and-video-posts-from-Substack-to-beehiiv | high
- Editor shows a 5-stage stepper (Compose, Audience, Email, Web, Review) that a post must traverse before publish | publish | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/35448935420951-Ways-to-migrate-audio-and-video-posts-from-Substack-to-beehiiv | med
- Iframe embeds do not render in email, so podcast/video creators must choose between embed types before sending | create | podcast | https://beehiivhelp.zendesk.com/hc/en-us/articles/35448935420951-Ways-to-migrate-audio-and-video-posts-from-Substack-to-beehiiv | med
