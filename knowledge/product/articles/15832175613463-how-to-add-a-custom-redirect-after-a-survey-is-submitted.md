# How to add a custom redirect after a survey is submitted
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/15832175613463-How-to-add-a-custom-redirect-after-a-survey-is-submitted
- Section: Newsletter > Polls & Surveys
- Updated: 2026-10-01 | Images: 2 (not read, text-only pass) | Video: no
- One-line summary: Uses Google Tag Manager (custom trigger plus Custom HTML tag) to redirect subscribers after a survey instead of the confirmation page.

## Key facts
- Plan gating: paid plans.
- Prerequisites: a Google Tag Manager account, GTM connected to beehiiv, an existing survey.
- Subscribe surveys: signup-flow redirects are a separate route.
- beehiiv step: Audience > Surveys > menu on the survey > Copy url.
- GTM trigger: Triggers > New; type Click - All Elements; Some Clicks; filters Click text equals "Continue" and Page URL contains the survey URL; name it descriptively.
- GTM tag: Tags > New > Custom HTML with script setting window.location.href to the redirect URL; attach trigger; name and Save.
- Publish GTM changes, test by submitting the survey and clicking Continue.
- 16 steps, split between beehiiv and GTM; no native redirect setting.

## First-post relevance
- None directly.

## Insight lines
- Survey post-submit redirect has no native setting and needs a third-party tag manager workaround | create | experienced | https://beehiivhelp.zendesk.com/hc/en-us/articles/15832175613463-How-to-add-a-custom-redirect-after-a-survey-is-submitted | med
