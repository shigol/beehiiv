# Currency input and fee breakdown correction

Verified 30 November 2026 after the user reported that the dollar prefix hid the first digit.

## Cause and fix

The general `.field input[type=number]` padding rule had higher CSS specificity than the currency padding rule. The intended left padding did not apply. Currency wrappers now have an explicit class and a stronger selector reserving 36 pixels before the number. The prefix is vertically centered and stays outside the editable text area.

Every income explanation now names the actual processing charge and beehiiv fee using the existing calculated rows. Annual reader payments are labeled as monthly averages. The mapping ends with separate creator take-home and known beehiiv fee totals. Approved customer-referral income is included in the creator column with a dash in the fee column because it is a payment from beehiiv, not a fee.

## Verification

- All 14 currency fields have the corrected computed left padding.
- Expanded desktop subscription, product, tip, sponsorship, newsletter-ad, podcast-ad, recommendation, partner-income and cost sections were opened. Annual reader fields and payment-fee and actual-usage sections were also opened.
- The inspected prefix ends about 14 pixels before the number starts. The default $10 and a test value of $1,234.56 display their first digits. Count fields retain their ordinary padding.
- Default reader payments reconcile: $1,000 minus $59 processing minus $0 beehiiv commission equals $941 received per month. Storefront: $300 minus $9.30 processing minus $20 beehiiv service fees equals $270.70.
- Twelve yearly readers at $100 produce the expected combined monthly average: $1,100 payments minus $62.20 processing equals $1,037.80.
- At 25,000 subscribers, the $349 plan is shown separately from $394 in total known beehiiv fees. Adding a $50 partner reward raises creator take-home from $1,375.50 to $1,425.50 without changing the $394 fee total.
- Default values restored. Creator take-home remains $1,485.50 and known beehiiv fees $284. The browser console had no warnings or errors. All 27 existing engine tests pass.

[Desktop evidence](currency-input-fix.jpg).

## Bottom line

The overlap was a CSS specificity bug, not an incorrect input value. Currency values now have reserved space, explanations show where the deductions go, and the mapping has an explicit total row.
