# Interactive case tables

Updated 30 November 2026 from the user-supplied [case PDF](../../Growth_PM_Case_study.pdf), pages 2 and 3. Baseline numbers come only from the PDF. Confidence: high for transcription and checked arithmetic. The figures are illustrative, not production telemetry.

## Interaction

The primary Case tables view preserves both original cohort tables. Click a milestone percentage to open a compact editor with the original rate, a new percentage input and a prominent added-monthly-revenue result. Targets start blank. Paid conversion calculates directly. Earlier milestones require an explicit assumption about the share of extra milestone achievers who become genuinely additional paying customers. Missing assumptions remain unknown, including after blur; zero means zero.

Show gaps replaces achieved counts and percentages with people who have not reached each milestone. Darker red means a higher not-reached percentage. Largest marks the highest percentage in each column, excluding the total. Clicking a gap percentage models reducing that gap. These are gaps from signups, not measured transitions from the previous column. The two cohort cuts cannot be added.

Explore groups retains a compact comparison by missing-milestone population. Supporting data retains the four earlier evidence views through one selector. Questions and competing hypotheses remain separate from calculations and do not recommend a priority.

The user explicitly rejected the earlier multi-screen calculator and chose the original case tables as the interface. This interaction supersedes that design. All baseline rows remain unchanged.

## Calculation contract

Additional milestone achievers = signups times target achieved rate minus the existing milestone count. In gap mode, target achieved rate is one minus the entered not-reached rate. For paid conversion, extra milestone achievers are additional payers. For earlier milestones, multiply by the user's incremental paid share. Additional monthly revenue = additional payers times supplied segment ARPU.

Calculations use exact counts. The Case figures view reproduces rounded source percentages; the editor shows the current rate to two decimals. Expected fractional accounts are retained. Targets must improve or preserve the exact baseline, stay between zero and one hundred percent, and not imply more paying accounts than remaining unpaid users. Blank inputs stay blank through blur and suppress a result. Numeric controls normalize out-of-range finite inputs on blur.

Revenue is a hypothetical monthly amount from one illustrative signup cohort, with paid conversion measured within ninety days. It is not company MRR, cumulative revenue or a forecast. ARPU and retention are held fixed. No causal lift is inferred from publishing associations. The separate creator and product cuts imply $42,358 and $42,513 because their segment ARPUs are rounded independently. The displayed total ARPU of $95 comes directly from the case, not a new model assumption.

## Rebuild

Canonical source: `prepare.py`, `reviewed.json`, `DashboardContent.jsx`, `DecisionViews.jsx`, `model.mjs`, `decision.css`, `model.test.mjs`. The generated local Data app is `outputs/beehiiv-data-dashboard`, stable artifact ID `dashboard:d7586e50-03c5-42b5-b310-3ae791a71fc4`.

Run `python3 case/data/dashboard-source/prepare.py`. For a new app, initialize the Data dashboard starter with this snapshot; do not prepare over an existing app. Copy the reviewed snapshot to `src/data.json` and the two JSX files, model and CSS to `src/content/dashboard/`. Retain the generated shared NumericScenario helper. Read the generated AGENTS.md and build through the installed Data plugin's `output_formats/html/scripts/data-app.mjs build --project-dir` with `--separate-data`.

Serve the whole dist directory with `python3 -m http.server 4178 --bind 127.0.0.1 --directory outputs/beehiiv-data-dashboard/dist`. It is a local preview, not a published site. Run `node case/data/dashboard-source/model.test.mjs` and `python3 tools/audit/check_case.py` for the mathematical checks. Browser checks are recorded in [validation.json](validation.json).

## Next evidence questions

The PDF does not supply cohort dates, event order, segment intersections, survey sampling or achievable causal lift. Those remain questions for future investigation. No external benchmarks, plan pricing or GitHub revenue figures feed this dashboard.

## Bottom line

The case tables now expose revenue scenarios directly from their milestone percentages. Show gaps highlights the largest not-reached percentages while preserving their signup denominators. Original counts remain fixed, hypothetical inputs are separate, and revenue stays unknown when an upstream paid-conversion assumption is missing.
