# beehiiv creator economics calculator

Independent research tool, verified 30 November 2026. [Open the private calculator](https://beehiiv-creator-economics-eugene.evgeny-shigol.chatgpt.site). Canonical source: this GitHub repository. A private hosted copy is a delivery artifact; edit these files first.

## Run and test

No installation, API key, model call, account connection or build is required. Use Node's built-in runner and any static server:

```sh
node --test calculator/tests/engine.test.mjs
python3 -m http.server 27745 --bind 127.0.0.1 --directory calculator/dist
```

Open http://127.0.0.1:27745. All calculations run in the browser. Export downloads the entered scenario, monthly-equivalent results and source links as JSON. The app has no account integration or server-side financial data store. Google Fonts is the only external presentation dependency; system fonts remain available.

## Evidence and model

- [Official fee and value map](../knowledge/revenue/OFFICIAL-FEE-MAP.md): each revenue mechanism, beneficiary, fee, known unknown and cash timing.
- [Plan/value map](../knowledge/revenue/PLAN-VALUE-MAP.md): eligibility, limits and contradictions.
- [Fresh pricing receipt](../archive/raw/revenue/price-ladder-2026-11-30.md): all 11 subscriber tiers in both billing modes.
- [18-source verification receipt](../archive/raw/revenue/official-fee-check-20261130.md).
- [Simplified worked example](../knowledge/revenue/CREATOR-ECONOMICS.md).

The engine uses deterministic formulas. Activity volumes are editable assumptions; official prices and fee rules are evidence. A coding model produced and reviewed the implementation, but no AI model generates calculator totals.

## What the interface supports

Free, Lite and Pro; subscriber tiers; monthly or annual billing; monthly and annual paid readers; product sales and product eligibility; tips; newsletter storefront; newsletter Ad Network publisher payout; public programmatic podcast revenue; podcast downloads and usage override; paid recommendations and acquisition spending; actual direct podcast net proceeds; approved Partner Program income; other business costs. Enterprise formulas remain in the research engine and tests, but Enterprise is excluded from the interface at the user’s request.

The display period is independent of plan billing. Annual activity assumes 12 identical months, with annual memberships charged once. Annual invoices are shown upfront. It is an economics view, not a dated bank-cash projection. It does not forecast growth, churn, fill or demand.

## Accuracy boundaries

Known fee, zero fee and unknown fee remain different. Unknown newsletter margin and the podcast non-creator allocation never silently become beehiiv profit. `totalBeehiivRevenue` is deliberately null. `creatorGross` is null when gross receipts cannot be established from payout-only inputs. A partner payout is a beehiiv expense, not a positive fee.

Card fees round per transaction to cents, then sum. Annual normalization retains fractional cents internally until display. All entered dollar amounts must have at most two decimal places. The starting processing rate is the pricing page's illustration; account-specific rates, taxes, refunds, currency conversion, international fees and unentered services can alter actual receipts. Actual invoice rounding can differ. Fractional-thousand podcast overage is expressly an estimate unless overridden with an actual charge.

Plan comparison checks modeled monetization constraints only. It does not check every seat, show, publication, premium-feed, paid-tier or automation limit. The source map lists these separately. Complex multi-placement sponsorship packages and buyer-paid tip-fee coverage require actual transaction records; the simple default does not invent their algorithms.

## Verification

27 Node tests, including 1,000 independent decimal-oracle cases, cover the worked example, all price tier boundaries, invalid inputs, per-payment rounding, plan gates, annual processing, podcast shares and allowance boundaries, unknowns, embedded recommendation fees, quotes and actual external flows. Independent review caught and fixed fractional-cent input acceptance and a misleading gross-export field.

[Desktop redesign and QA receipt](qa/UX-REVIEW-20261130.md). Thirty recorded browser assertions passed, covering plan changes, annual totals, invalid inputs, exact Enterprise quotes, and keyboard selection. The final desktop console had no warnings or errors. [Before and after](qa/before-after.html). Historical first-version checks remain in Git history.

The interface uses regular prices only, excluding temporary promotions. Plan and billing choices are visible branded radio buttons. Income rows expand individually. The results show creator proceeds, plan and other expenses, and a separate creator/beehiiv mapping. Sources, eligibility details and formulas remain available on demand.

[Currency-input and fee-total correction](qa/currency-input-fix.md): a user-reported CSS overlap was missed in the initial QA. All 14 currency fields were checked after repair. Income sections now show named deductions, and the money table ends with an explicit total.

## Review rationale

PM: choose Pro for the selected storefront, not merely for multiple channels. Design: put creator proceeds first and keep an auditable flow table nearby. Engineering: deterministic math and source-specific fee semantics. Finance/investor: known fees are neither complete recognized revenue nor profit. These are analytical lenses, not employee interviews.

Five Whys: a precise fee sum can still mislead because advertising has multiple parties; a residual can include partners; creator offers omit advertiser charges; public terms omit accounting treatment; missing inputs cannot be recovered by arithmetic. Stop there until a matched invoice or contract supplies evidence. A stronger next version would import anonymized real statements and reconcile calculated charges, with user-authorized access. No live account access or transactions occurred.
