# Reasons why emails may look different for some subscribers
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/13092274099735-Reasons-why-emails-may-look-different-for-some-subscribers
- Section: Newsletter > Email Deliverability
- Updated: 2026-11-19 | Images: 1 (1 read) | Video: no
- One-line summary: Explains why emails render differently across clients (image blocking, dark mode, fonts, clipping) and recommends sending test emails before publishing.

## Key facts
- Banner: holiday-season lower open rates/engagement are expected and may not affect all senders; metrics should normalize after holidays.
- Best practice: send a test email before publishing to preview across inboxes.
- Image blocking by client/security/sender reputation can't be overridden; mitigations: web-version link (auto-added by beehiiv), set alt attribute on all images at upload, balance text and images.
- Strict firewalls may block images; admins must safelist media.beehiiv.net, *.beehiiv.com, *.beehiiv.net.
- Subscriber privacy settings may block images. The source suggests double opt-in, but supplies no evidence that confirmation changes rendering permissions.
- Large emails may be clipped by Gmail; beehiiv notifies during drafting when approaching the size limit.
- Dark mode: beehiiv generates darkened theme colors only for clients with dark mode detection (Apple Mail). Gmail inverts and ignores beehiiv dark values; Outlook differs Mac/Windows, typically inverts on mobile; Yahoo inverts less.
- Dark mode tips: transparent PNG logos, good contrast, off-white/light grey backgrounds, clear link colors, test on Outlook, Apple Mail, Gmail, Yahoo; Litmus mentioned as third-party.
- Preview views in Post Builder: Email, Web, Desktop, Mobile.
- Custom email header CSS: Style > Advanced > Email Header; footer colors: Style > Advanced > Email Footer.
- Fonts: Post Builder offers curated email-safe fonts; each has fallback list (Poppins falls back to Helvetica in Gmail and most clients). Uploaded custom fonts are not available in email at all.
- Most reliable fonts (12): Helvetica, Arial, Verdana, Trebuchet MS, Georgia, Garamond, Times New Roman, Didot, Palatino, Courier, Lucida Console, Monaco.
- Correction: [Google’s Gmail CSS reference](https://developers.google.com/workspace/gmail/design/css) supports eligible style blocks in the head for Google accounts; non-Google accounts in Gmail mobile have different limits. The source’s blanket stripping claim is false. Inline critical styles and test actual client/account combinations.
- Forwarding can shift formatting. If the issue appears across clients, likely the post's styling.

## What the images add
- img01: Shows the "Warnings And Errors" modal: text "We auto-detect potential issues with your post. Errors will keep you from publishing your post while warnings will not." Yellow warning "Your post is large and may get clipped by Gmail", Size Estimate 233 KB, footer "This will not prevent you from publishing your post". Reveals the warning/error distinction and that size warnings are non-blocking; the Gmail clipping threshold is not given in text.

## First-post relevance
- Test email is recommended before publishing; adds a step/decision for a first post.
- Pre-publish checks exist: errors block publishing, warnings (e.g. size) do not.
- Many style choices (fonts, dark mode, alt text) with client-dependent results may create uncertainty for a new user.
- Alt text prompted at image upload.

## Insight lines
- Pre-publish "Warnings And Errors" modal separates blocking errors from non-blocking warnings (e.g. 233 KB Gmail clipping) | publish | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/13092274099735-Reasons-why-emails-may-look-different-for-some-subscribers | high
- Help recommends sending a test email to several clients before publishing, adding effort ahead of first send | test | no-exp | https://beehiivhelp.zendesk.com/hc/en-us/articles/13092274099735-Reasons-why-emails-may-look-different-for-some-subscribers | med
