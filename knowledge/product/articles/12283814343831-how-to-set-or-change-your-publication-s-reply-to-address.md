# How to set or change your publication's reply-to address
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/12283814343831-How-to-set-or-change-your-publication-s-reply-to-address
- Section: Getting Started > Setting Up Your Publication
- Updated: 2026-09-22 | Images: 4 (4 read) | Video: no
- One-line summary: Every publication must have a reply-to address; set it in Settings > Emails, with verification required if the address is not tied to a team member.

## Key facts
- Every beehiiv publication must have a reply-to address (required); it controls where subscriber replies go.
- If none is set, the account email (login email) becomes the default reply-to automatically.
- Recommended: a custom-domain address (name@yoursite.com) for brand recognition and trust.
- Distinct from: account email (login only), sender name (the "From" name; should not be an email address), email username (address newsletters are sent from; Settings > Domains).
- Sender name is edited in the same area as the reply-to address.
- Path: left dashboard panel > Settings > Emails (left panel) > "Email Sending Details" section > reply-to field. Changes save automatically and show in a preview below.
- If the new reply-to is not already associated with a team member, the user is prompted to verify ownership; a verification email with a confirmation link is sent and the address is not active until confirmed.
- Verification emails come from the publication's sending domain (custom domain, or yourpubname@mail.beehiiv.com on default).
- Troubleshooting order: check spam/promotions/quarantine; safelist sending address; click Resend in Settings > Emails (max 3 resends per 24 hours); try a different provider; check login to correct account if link fails.
- Alternative verification: invite the address as a team member; accepting the invite auto-verifies the matching pending reply-to; the member can be removed afterward and the address stays verified.
- Auto-replies/out-of-office go directly to the reply-to address; beehiiv does not receive or filter them.

## What the images add
- img01: Gmail header popup shows "reply-to" row (value shows "beehiiv Support", different from the From name) with an arrow pointing at it.
- img02: Settings sidebar shows publication switcher ("Daily Meditation"), items General Info, Emails (highlighted), Content Import.
- img03: Email Sending Details section contains a "Use Post's Author Name as Sender Name" toggle (off), a Sender Name field with helper text "This should NOT be an email address", a read-only From preview, a "Reply To Address" field with helper "Replies to all emails will be sent to this address.", and a Reply-to preview. The text does not mention the author-name toggle. The shown reply-to preview is a @beehiiv.com address.
- img04: crop of the Reply-to preview line (Name <...@beehiiv.com>); duplicates text.

## First-post relevance
- A reply-to is required, but a default exists (account email), so it does not block a first send.
- A non-team-member reply-to triggers a verification step that can stall on deliverability (inbox filtering); the address is inactive until verified.
- Verification emails are sent from the publication sending domain, which on a new publication is the default beehiiv subdomain.
- Settings sit in a separate area (Settings > Emails) from the post flow.

## Insight lines
- Reply-to defaults to the account email, so the required setting does not block first send unless the user changes it to an unverified address | publish | all | https://beehiivhelp.zendesk.com/hc/en-us/articles/12283814343831-How-to-set-or-change-your-publication-s-reply-to-address | med
- Changing the reply-to to a non-team-member address adds an email verification step (resend limit 3 per 24h) with a documented non-delivery failure path | onboarding | no-exp | https://beehiivhelp.zendesk.com/hc/en-us/articles/12283814343831-How-to-set-or-change-your-publication-s-reply-to-address | med
