# Creating an embedded subscribe form
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/12977090590487-Creating-an-embedded-subscribe-form
- Section: Newsletter > Email List Management
- Updated: 2026-10-09 | Images: 17 (not read, text-only pass) | Video: no
- One-line summary: Build a subscribe form in the form builder and embed it on an external site via a single script tag, with layout, trigger, styling, and post-signup settings.

## Key facts
- For external sites only; separate from the beehiiv Subscribe page and Website Builder subscribe forms (which connect to signup flows). Builder updated April 30, 2026 (embed layouts, triggers, draft/publish); most existing forms migrated.
- Create: Subscribers > Subscribe forms > Create new form; Content tab opens with Header expanded; name via pencil icon (internal only).
- Builder: live preview, Undo/Redo, button reads "Save changes" then "Get embed code", exit arrow top-left.
- Content: Title defaults to publication name; Subtitle from publication settings one-line description; Email field required and default; Add Field from existing custom fields (any type supported); Label toggle; Button text required, default "Subscribe", plus required "While submitting" text; beehiiv Consent Text toggle; own ToS and Privacy Policy links (need full https:// URL).
- Layout: Regular (full) or Slim (single row, email + button; no ToS or extra fields). Embed types: Inline, Slide left, Slide right, Popup, Sticky top, Sticky bottom. Each form has a single layout.
- Trigger (non-Inline): Immediately, After time delay, After scrolling, When an element is visible, On click or DOM event, Exit intent. Frequency: Every visit or After X days.
- Style: Background, Header, Form sections (color/gradient/image, border, shadow, width, padding, fonts etc.).
- Settings tab: success message (default on, up to 80 characters) or redirect to external URL (full https://); remove emails from redirect URL (uses subscription ID); Require double opt-in per form (overrides publication setting only if publication-level is disabled).
- Publish: Save & get embed code, or Save changes then Publish via dropdown. Live embed shows previous published version until published; embed script auto-serves latest published version. Editing may generate a new embed code per FAQ; safest to duplicate form before editing live one.
- Embed code: single script tag; Inline pasted where it should appear; others anywhere in page HTML (once only, otherwise duplicates). Optional Attribution tracking script (UTM forwarding) before closing body.
- Tips: preview on mobile and desktop; prefer Regular for mobile-heavy audiences.
- Enterprise only: Duplicate to publications (3 dots menu); custom fields matched by name and created if missing.
- Platform steps given for WordPress, Shopify, Squarespace; tested on WordPress, Squarespace, Webflow, Wix, Shopify, Framer, plain HTML.
- Form name appears as Embed name in subscriber acquisition details; deleting a form removes that acquisition data from profiles.
- No multi-step signup flows in embedded forms; one redirect only. Bot protection with inline verification challenge.
- Troubleshooting: not appearing, submissions failing (ad blockers, redirect conflicts, already-subscribed test email, low contrast, form-level double opt-in, stuck "Subscribing..."), popup showing multiple times.

## First-post relevance
- Not a first-post step; relevant to audience growth. Large option surface (6 embed types, 6 triggers, extensive styling) before the embed code is obtained.
- Code must be pasted to an external site, which depends on the user's website platform.

## Insight lines
- Embedded form setup spans many decisions and an external paste step before any signups arrive | onboarding | exploring | https://beehiivhelp.zendesk.com/hc/en-us/articles/12977090590487 | low
