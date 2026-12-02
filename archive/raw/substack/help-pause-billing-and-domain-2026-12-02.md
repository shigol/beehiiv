# Substack help: pausing billing and custom domains (fetched 2 December 2026)

Fetched through the Substack help-center API, because the web pages sit behind a bot check.

## Can I pause payments on my publication on Substack? (updated 25 November 2026)
https://support.substack.com/hc/en-us/articles/360041618252
- "The billing cycles for your subscribers will be frozen. New readers will not be able to purchase a paid subscription plan. Existing paid subscribers won't be charged."
- "Your current paid subscribers will not be notified when you pause payments on your publication."
- "Existing paid subscribers keep access to all paywalled posts."
- "Subscriptions made in the iOS app are managed by Apple and cannot be paused by Substack. They will continue to bill while your publication is paused."

## How do I set up my custom domain on Substack? (updated 1 December 2026)
https://support.substack.com/hc/en-us/articles/360051222571
- One-time $50 fee. CNAME to target.substack-custom-domains.com, optional root A record. Verification up to 36 hours.

## Custom domain issues (updated 25 November 2026)
https://support.substack.com/hc/en-us/articles/22564682355732
- "From the Domain section of the settings page, you can select Disable Custom Domain to remove your custom domain and revert to the default Substack domain."
- Support can disable a broken or unused custom domain.

## How do I delete my Substack publication? (updated 30 November 2026)
https://support.substack.com/hc/en-us/articles/360037465892
- To delete a paid publication you first "need to turn off paid subscriptions and disconnect your Stripe account".

## What this settles for the migrator journey
- Pausing Substack billing does not cut paying readers off on Substack. So billing can be paused right after the Stripe copy.
- iPhone-app subscriptions keep billing on Substack even when paused. These readers get charged twice unless they cancel in Apple themselves.
- No Substack article says the domain must be removed from Substack before pointing it elsewhere. Disabling it is possible, and is a sensible clean-up step after the switch.
