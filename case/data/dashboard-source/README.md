# PDF dashboard

Created 30 November 2026 from the user-supplied [case PDF](../../Growth_PM_Case_study.pdf), pages 2 and 3. The PDF was read as text, and the two data pages were visually inspected. This is a visualization of directionally representative case figures, not production telemetry. Confidence: high for transcription and reconciled arithmetic; causal effects remain unknown.

The dashboard adds Explore groups and Revenue scenarios to the four original evidence views: creator segments, first intended product, publishing and payment, and survey and other signals. Explore groups compares missing-milestone counts, rates and shares without recommending an intervention. Revenue scenarios provides a segment and milestone selector, target slider, exact input, small percentage-point steps and an independent-scenario comparison table. Group filters affect only the milestone section. Both counts and rates retain their actual denominators. Counts overlap across milestones; there is no sequential funnel or invented calendar trend.

The canonical inputs and calculations are in `prepare.py`, the reviewed snapshot in `reviewed.json`, and the authored components in `DashboardContent.jsx` and `DecisionViews.jsx`. `model.mjs` holds the pure scenario arithmetic, `model.test.mjs` checks examples and boundaries, and `decision.css` styles only authored content. The local Data app lives at `outputs/beehiiv-data-dashboard`. Its preview is served on loopback port 4178 while the server runs. This is not a hosted or publicly shared site.

## Rebuild

Requires the installed Data plugin and Node. Run from the repository root:

```sh
python3 case/data/dashboard-source/prepare.py
```

For a new generated app, use the installed Data plugin's `output_formats/html/scripts/prepare-data-app.mjs` with `--surface dashboard`, `--snapshot` pointing to the absolute reviewed snapshot, and `--output` pointing to the absolute `outputs/beehiiv-data-dashboard` path. Do not prepare over an existing app. Then copy `reviewed.json` to the app's `src/data.json` and copy `DashboardContent.jsx`, `DecisionViews.jsx`, `model.mjs` and `decision.css` into its `src/content/dashboard/` directory. Retain the generated `src/content/shared/NumericScenario.jsx` helper and its dependency. Preserve the stable artifact ID recorded in the snapshot.

Read the generated app's AGENTS.md. Build with the plugin's `output_formats/html/scripts/data-app.mjs build --project-dir` and the absolute app path, with `--separate-data`. Serve the complete app `dist` directory:

```sh
python3 -m http.server 4178 --bind 127.0.0.1 --directory outputs/beehiiv-data-dashboard/dist
```

The generated runtime is not duplicated in this source folder. Data plugin 1.2.2 supplied the verified build runtime. Direct `EvidenceChart` specs are used; the installed `chartConfigEntries` rejects the older multi-field configuration shown in one component guide.

## Validation and next work

See `validation.json` for the actual checks. Both independent cohort cuts reconcile to 10,000 signups, 6,380 onboarded users, 4,570 post creators, 3,150 test senders, 1,900 publishers and 447 paid accounts. The 3 exclusive first-post status groups also reconcile. Browser checks covered all four views, beginner selection and return to All, matching filtered source rows, and mobile creator/signal views. The tables retain horizontal scrolling on narrow screens.

The next evidence questions remain the cohort dates, event order and intersections, survey sampling and feature-exposure denominators. They cannot be recovered from this PDF. Publishing remains separate. Scenarios were added at the user’s request. Next work is to test an explicitly chosen hypothesis once event intersections and experiment evidence are available; the dashboard does not choose a priority or claim an attainable lift.

## Scenario contract

The user’s 30 November instructions are to operate only on case-study numbers, expose questions and hypotheses rather than conclusions, and make each percentage change easy to explore. GitHub research can inform questions but cannot supply extra numeric baselines, pricing, benchmarks or effect estimates.

All baseline counts and ARPU come from the PDF. Targets and the optional upstream incremental paid share are hypothetical user inputs. The latter is disabled initially; enabling it exposes a clearly labeled editable 10% example. Missing assumptions show unknown revenue. Explicit zero shows zero. Target rates below the exact current rate are rejected in this improvement-only model. Native numeric controls normalize to their 0–100 bounds on blur, and blank target drafts suppress the result before reverting to the last committed target on blur. A blank upstream assumption remains unknown after blur and reload. Selecting a different segment or milestone resets to an illustrative one-percentage-point increase and clears the upstream assumption. Selected scenarios travel in the app’s current-view link.

The displayed monthly revenue belongs to one illustrative signup cohort, with paid conversion measured within 90 days. It is not company MRR, cumulative revenue or a forecast. ARPU and retention are held fixed. The two independently rounded ARPU cuts imply different baseline totals and must not be added. The 8.44 association is never used as a causal multiplier.

Run `node case/data/dashboard-source/model.test.mjs` for the independent expected examples and boundary checks. All baseline rows were compared with the prior reviewed snapshot and are unchanged.

## Bottom line

Six views retain the PDF evidence and add group exploration and adjustable revenue scenarios. The user can change percentages and inspect the additional expected accounts and monthly revenue while keeping source facts separate from assumptions. Questions and competing hypotheses are surfaced without choosing an intervention. No baseline source values were changed and no live account was accessed.
