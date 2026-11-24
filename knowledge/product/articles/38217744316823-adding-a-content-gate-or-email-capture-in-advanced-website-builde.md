# Adding a content gate or email capture in Advanced Website Builder
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/38217744316823-Adding-a-content-gate-or-email-capture-in-Advanced-Website-Builder
- Section: Website Builder > Growth & Conversion Tools (Advanced Website Builder)
- Updated: 2026-11-23 | Images: 16 (not read, text-only pass) | Video: no
- One-line summary: How to set a default Content Gate or Email Capture popup on web posts in the Advanced builder, override it per post, and gate individual blocks.

## Key facts
- Three post capture settings: Content Gate (must subscribe/sign in to read), Email Capture popup (post readable, popup prompts), None. Both gate and popup require free or paid sign-in; they do not restrict to paid only (use Web Audience in Post Builder Audience tab / paywalls).
- Only one default popup can be enabled at a time.
- Setup: Advanced builder > Pages icon > Post > Layers icon > Popups section > 3-dots next to Content Gate or Email Capture > Edit; edit text on canvas; design panel (layout, style, click actions; search bar); Email Capture visibility: "Percentage scrolled" and "Show every". Then "← Back to main editor", 3-dots > "Show on posts" (green circle = active); "Unset from posts" to disable. Must publish site changes.
- Pages available depend on onboarding choices; add Post page via "+ Add page".
- Default applies automatically to new posts. Per-post override: Post Builder > Web tab > "Advanced email capture": None / Gated / Popup. Per-post setting overrides global; None suppresses the popup.
- Block-level Visibility (6-dots menu > Visibility): free subscribers, paid subscribers, referral milestone, anonymous web visitors. Options adjust to avoid conflicts. Preview via "Search tiers and conditions" or "Search for a specific subscriber".
- Other pages: conversion blocks (Full gate popup, Inline gate popup, Email capture popup, Subscribe form) or Globals tab Login modal / Signup modal.
- Subscribe forms visible to logged-in users by default; set Visibility "Show to" = Logged Out per element. Default gates/popups suppress themselves for logged-in subscribers.

## First-post relevance
- Default popup choice applies to new posts automatically if enabled; otherwise not required to publish. Post-level "Advanced email capture" setting sits in the post's Web tab, adding a decision point per post.
- Changes in Advanced builder do not go live until site is published, a separate publish step from the post.

## Insight lines
- Web-post gating involves two layers (site default in builder, per-post Web tab) and a separate site publish, a source of "why isn't it showing" confusion | publish | experienced | https://beehiivhelp.zendesk.com/hc/en-us/articles/38217744316823 | med
