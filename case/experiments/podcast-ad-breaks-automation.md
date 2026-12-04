# Bringing over ad breaks without manual work (4 December 2026)

Today the live import asks dynamic-ads shows to fill in a sheet of break times for every episode (see [the live walk](../../archive/raw/product/podcast-import-wizard-20261204/lenny-dai-walk/README.md)). This note covers how other hosts handle it and how beehiiv could skip the manual work.

## What other hosts do (checked 4 December 2026)

1. The RSS does not carry ad break positions. Lenny's feed has no chapters tag either. Confidence: high.
2. Acast, Triton (Omny Studio) and PRX (Dovetail) all move breaks with a CSV: episode GUID plus times. Confidence: high. Sources: [Acast](https://learn.acast.com/en/articles/8924266-migrating-your-ad-marker-positions-from-your-previous-host), [Triton CSV export](https://help.tritondigital.com/docs/ad-marker-csv-export-format), [PRX](https://help.prx.org/hc/en-us/articles/22912382769179-Importing-Midroll-Timings-into-Dovetail).
3. The old host does not hand the file out from a button. Acast says to email the old host's support for it. Omny's team exports it for you. Confidence: high.
4. Acast places mid-rolls automatically on the back catalogue with silence detection: one break for episodes of 10 to 20 minutes, two for longer, none under 10. Manual breaks are kept. Confidence: high. Source: [Acast auto mid-rolls](https://learn.acast.com/en/articles/15068702-automatically-add-midroll-markers-to-your-episodes).

Why it matters: a sheet is the industry norm, so beehiiv is not behind. But an automatic default already exists at a big rival, so the manual sheet is not the only way.

## Proposed approach (not built, not checked with beehiiv engineering)

1. Default: beehiiv places the breaks itself. A pre-roll at the start and mid-rolls at natural pauses, found from silence and the transcript. The step then says how many breaks were placed and shows a few episodes on the waveform to review. One click to accept.
2. If the show already has breaks on the old host: accept that host's own export file as it is (for example Triton's columns), so nobody retypes it.
3. If dynamic ads are still on at the old host: download each episode twice. Where the two copies differ is where the old host inserts ads, so those are the old break positions. Needs an engineering spike, because a host can serve the same ad twice.
4. The manual sheet stays as the fallback, and breaks never block the import.

## Bottom line

Ad break positions are not in the RSS, and Acast, Triton and PRX all move them with a GUID-and-times CSV that the old host's support has to export. Acast already places back-catalogue mid-rolls automatically with silence detection (one break for 10 to 20 minutes, two above that). So beehiiv could default to automatic breaks with a one-click review, accept old-host export files as they are, and keep the manual sheet only as a fallback.
