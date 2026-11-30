# Validation of the November 30 audit changes

This record describes checks actually performed. It is not a claim that every source assertion, browser state or raw artifact is verified.

## Case and experiment arithmetic

- Read all four pages of the original case PDF as extracted text and rendered images. Reconciled both signup tables and the payment-status totals.
- Ran [check_case.py](../../tools/audit/check_case.py), which independently checks totals, paid-rate arithmetic, opposite segment-overlap counterexamples, beginner test-only bounds, the zero minimum device-switcher counterexample and scenario rounding.
- Reran [calc.py](../../case/data/calc.py) and updated its saved output. The script retains explicitly hypothetical models; successful execution does not validate their causal assumptions.
- Reran [power.py](../methods/power.py). At the specified assumptions, a 10% relative publication lift needs 6,944 users per arm; a 5% lift needs 27,276. Fully serial capacity includes maturation. Prospective eligibility and baseline rates still need actual data.
- An independent area reviewer checked the parent’s counterexample calculations and flagged the shared-cohort/window assumption.

## Charts and analytical page

Regenerated all seven static case charts and visually inspected the changed outputs. Replaced the nested-stage graphic with separate event counts, the imputed paid-status split with actual paid totals, and log-scaled bars with audience dots. Separated model coloring and removed survey extrapolations from the static chart. Scenario values remain assumptions, visibly labeled.

The [interactive analysis](../../case/data/case-numbers.html) was opened locally in Chrome. The rendered hero correctly showed the three supplied status groups (1,900 published, 1,500 test-only and 6,600 neither). The Migrating selector changed the displayed counts, and the revenue toggle displayed the modeled revenue view. Added UTF-8 metadata after the browser exposed broken punctuation. Rechecked the rendered state after reloading. The inline JavaScript passed Node’s syntax check.

This was desktop inspection and selected interaction verification, not exhaustive responsive, accessibility or every-hover testing. The document uses an external D3 dependency. The local preview did not publish a website or alter beehiiv content. Browser screenshots were viewed in-session; no screenshot archive is claimed.

## Repository integrity

Checked changed/new Markdown’s local file targets with [check_links.py](../../tools/audit/check_links.py). This checks file existence, not external website availability or every anchor. Parsed audit JSON and modified Python source, and ran Git’s whitespace/error check. The complete baseline inventory and explicit review receipts provide a reproducible coverage checkpoint.

The revenue source-search tool’s description was corrected: matching a phrase is a retrieval smoke check, not verification of every number or its interpretation. That network script was not rerun as part of this check; selected source verification is recorded in the dated evidence memos instead.

## Source capture and second review pass

Ran [check_product_capture.py](../../tools/audit/check_product_capture.py) with markdownify 1.2.4. All 400 November 25 article bodies reproduce their saved Markdown exactly. Four paginated API captures contain the same article objects except absent versus empty user-segment metadata. The November 27 capture has 394 unchanged objects, four voting/updated-time changes and two body additions; both additions were read and integrated into canonical notes. This verifies capture equivalence, not correctness of the source claims. The [receipt](../../archive/process/audit-product-capture-equivalence.json) records the checks.

Parsed all regular members of the compressed sitemap archive in memory, preserving the original archive. Read all 359 news records and four redirect bodies. Ordinary URL entries were counted and structurally inspected, not all read individually or visited. The archive remains explicitly partial in coverage.

The text pass completed original Markdown reading and corrected additional source interpretation errors. The subsequent individual-image pass covers all 3,419 saved images, with version hashes and review receipts. New visual findings distinguish documented interface states from current production behavior. The final image-receipt check matched current SHA-256 hashes or the recorded baseline Git blobs; four older receipts received hashes only after verifying their files were unchanged from baseline.

## Bottom line

The case arithmetic, corrected visuals and selected interactive controls have concrete verification. All original Markdown and saved images have review receipts. Source interpretation remains open to challenge, and machine-payload, legibility and linked-media limits are explicitly tracked in [COVERAGE.md](COVERAGE.md).
