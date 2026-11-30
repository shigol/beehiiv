# Test subscriber list

[test-subscribers.csv](test-subscribers.csv) is a three-row list for testing the beehiiv subscriber import. Each row has a made-up name and one of Eugene's own real addresses, so every test email lands in an inbox he controls.

The three addresses come from the accounts connected to our Claude session on 2026-11-29:

- evgeny.shigol@gmail.com, the Gmail, Linear, Figma and Lovable account.
- eugene.segal.pm@gmail.com, the Google Calendar account.
- letstalk@eugenesegal.com, the beehiiv login itself.

The columns follow beehiiv's help article on importing subscribers ([source](https://www.beehiiv.com/support/article/4412705350679-how-to-import-free-subscribers-and-map-custom-fields-or-tags), updated 2026-10-01). The email column must be called "email", "email address" or "emailaddress". First and last name are mapped to custom fields in the "Map fields" step.

The list includes the publication owner's login address. This alone does not establish that beehiiv will reject it. If an import fails, inspect the actual row-level error, existing subscription status and validation rules before diagnosing the cause.

## Bottom line

The file has three subscribers with fake names and Eugene's three real addresses. It uses the column names beehiiv's import help article asks for, with first and last name as custom fields.
