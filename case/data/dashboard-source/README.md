# PDF dashboard

Created 30 November 2026 from the user-supplied [case PDF](../../Growth_PM_Case_study.pdf), pages 2 and 3. The PDF was read as text, and the two data pages were visually inspected. This is a visualization of directionally representative case figures, not production telemetry. Confidence: high for transcription and reconciled arithmetic; causal effects remain unknown.

The dashboard has four views: creator segments, first intended product, publishing and payment, and survey and other signals. Group filters affect only the milestone section. Both counts and rates retain their actual denominators. Counts overlap across milestones; there is no sequential funnel or invented calendar trend.

The canonical inputs and calculations are in `prepare.py`, the reviewed snapshot in `reviewed.json`, and the authored component in `DashboardContent.jsx`. The local Data app lives at `outputs/beehiiv-data-dashboard`. Its preview is served on loopback port 4178 while the server runs. This is not a hosted or publicly shared site.

## Rebuild

Requires the installed Data plugin and Node. Run from the repository root:

```sh
python3 case/data/dashboard-source/prepare.py
```

For a new generated app, use the installed Data plugin's `output_formats/html/scripts/prepare-data-app.mjs` with `--surface dashboard`, `--snapshot` pointing to the absolute reviewed snapshot, and `--output` pointing to the absolute `outputs/beehiiv-data-dashboard` path. Do not prepare over an existing app. Then copy `reviewed.json` to the app's `src/data.json` and `DashboardContent.jsx` to its `src/content/dashboard/DashboardContent.jsx`. Preserve the stable artifact ID recorded in the snapshot.

Read the generated app's AGENTS.md. Build with the plugin's `output_formats/html/scripts/data-app.mjs build --project-dir` and the absolute app path, with `--separate-data`. Serve the complete app `dist` directory:

```sh
python3 -m http.server 4178 --bind 127.0.0.1 --directory outputs/beehiiv-data-dashboard/dist
```

The generated runtime is not duplicated in this source folder. Data plugin 1.2.2 supplied the verified build runtime. Direct `EvidenceChart` specs are used; the installed `chartConfigEntries` rejects the older multi-field configuration shown in one component guide.

## Validation and next work

See `validation.json` for the actual checks. Both independent cohort cuts reconcile to 10,000 signups, 6,380 onboarded users, 4,570 post creators, 3,150 test senders, 1,900 publishers and 447 paid accounts. The 3 exclusive first-post status groups also reconcile. Browser checks covered all four views, beginner selection and return to All, matching filtered source rows, and mobile creator/signal views. The tables retain horizontal scrolling on narrow screens.

The next evidence questions remain the cohort dates, event order and intersections, survey sampling and feature-exposure denominators. They cannot be recovered from this PDF. Publishing the dashboard or adding scenarios is separate follow-up work, not part of this visualization request.

## Bottom line

The dashboard visualizes the supplied case figures with four navigable views and inspectable source data. It preserves the distinction between overlapping milestones, subgroup rates, and associations. No source values were changed and no live account was accessed.
