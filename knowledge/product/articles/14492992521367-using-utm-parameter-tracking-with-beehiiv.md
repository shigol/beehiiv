# Using UTM parameter tracking with beehiiv
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/14492992521367-Using-UTM-parameter-tracking-with-beehiiv
- Section: Getting Started > Setting Up Your Publication
- Updated: 2026-09-22 | Images: 1 (1 read) | Video: no
- One-line summary: beehiiv automatically adds UTM source/medium/campaign to post links by default, configurable in Settings > General Info > UTM Analytics.

## Key facts
- Five UTM params supported: Source, Medium, Campaign, Term, Content. Term and Content cannot be configured in publication settings.
- Automatic UTM tagging is on by default; applied to links in published posts with no setup needed.
- Defaults: Source = publication domain; Medium = "Email" if received by email, "Referral" if viewed online; Campaign = URL-friendly version of post title (e.g. my-awesome-post).
- Customize at Settings > General Info > UTM Analytics: fields for Source, Medium, Campaign; changes save automatically.
- Toggle off "Automatic UTM Tagging" to disable (default on).
- Manually added utm_source/medium/campaign on a link are not overwritten; they take precedence.
- Other manual UTMs (utm_term, utm_content) appear before beehiiv-generated ones in the link.
- Subscriber first-discovery UTMs appear in Acquisition Details on the subscriber profile (Source=utm_source, Medium=utm_medium, Campaign=utm_campaign).
- Can segment subscribers using utm_term and utm_content.
- External third-party signup forms using the API must include UTM parameters in the POST call.

## What the images add
- img01: Screenshot of the UTM Analytics settings card: three text fields (UTM Source shows a domain ending .beehiiv.com, helper "Default source is your publication domain"; UTM Medium empty with placeholder "Enter information here", helper says defaults are "newsletter" for emails and "referral" for web posts; UTM Campaign placeholder "my-awesome-post") and the Automatic UTM Tagging toggle shown ON ("Enable to automatically add UTM parameters to links in your emails that don't already have them"). Note: image says medium default "newsletter", text says "Email" - a discrepancy.

## First-post relevance
- Nothing to configure before first post; tagging is automatic by default.
- Optional setting found in Settings, not in the post flow.
- Article text and UI image disagree on default medium label (Email vs newsletter), a possible confusion point.

## Insight lines
- UTM tagging is on by default and needs no setup, so it is not a blocker to first publish | publish | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/14492992521367-Using-UTM-parameter-tracking-with-beehiiv | high
