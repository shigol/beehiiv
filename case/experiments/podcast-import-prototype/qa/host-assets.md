# Official podcast host assets

Retrieved 2026-12-04 from [Buzzsprout](https://www.buzzsprout.com/) and [Libsyn](https://libsyn.com/). These files are original vendor-hosted bytes, not illustrations, approximations, or traced logos. Libsyn requests required a normal browser User-Agent after an initial HTTP 403.

| File in `dist/assets/hosts/` | Format / intrinsic size | Source | Use |
| --- | --- | --- | --- |
| `buzzsprout.ico` | ICO; embedded 16×16, 32×32, 48×48 | [Official asset](https://www.buzzsprout.com/favicon.ico) | Compact sprout/lightning symbol. Official homepage shortcut icon. |
| `buzzsprout.svg` | SVG; 525×92 viewBox | [Official asset](https://assets.buzzsprout.com/assets/home/logo_buzzsprout-2520328ab0f28350d5096cecc4bdcdfaebbf423d54c9904203580631d63c2fdd.svg) | Original homepage wordmark; alternative for wide placement. |
| `libsyn.png` | PNG; 300×300 | [Official asset](https://libsyn.com/wp-content/uploads/2021/09/android-chrome-512x512-1-300x300.png) | Teal circular symbol. Official homepage icon and Apple touch icon. |
| `libsyn.webp` | WebP; 250×74 | [Official asset](https://libsyn.com/wp-content/uploads/2021/09/libsyn-logo.webp) | Original homepage wordmark; alternative for wide placement. |

## Display and verification

Use `buzzsprout.ico` and `libsyn.png` for compact host labels, rendered with `object-fit: contain` and preserved aspect ratio. Native Chrome successfully rendered the original Buzzsprout ICO, which contains the green sprout/lightning symbol. Libsyn's icon and wordmark were individually visually inspected from the downloaded files. The Buzzsprout wordmark's SVG dimensions, fills and absence of external references were checked; its rendering has not been separately visually reviewed.

Keep the vendor's original colors and internal padding; do not stretch the wide wordmarks into square boxes. A small fixed slot around 20–24 CSS px is appropriate for the compact marks. A visible adjacent host name provides identification; mark the image decorative (`alt=""`) when that name is already present. These are vendor identity assets, not an endorsement or a claim of broad reuse licensing.

## Integrity

- `buzzsprout.ico`: SHA-256 `0282953790e9073a73bce4598829372d980fa741ff6d6153da55a266bb0129c4`
- `buzzsprout.svg`: SHA-256 `83b58b4d81c8d6a305238c799b091130755492b765b82f287c8245044e2a0dc1`
- `libsyn.png`: SHA-256 `c7ef0eaeaac85e482fcd2f2eb126420ff4ab05e3f69fcfa08172bb5ac7730225`
- `libsyn.webp`: SHA-256 `90f0d51f70d6bfcf7d3250cf3922936ace72633216d0b3201abc5e9262adbfc1`

## Bottom line

Two official compact host marks are available, with unchanged original wordmarks retained as alternatives. Integration should use the correct `.ico` extension for Buzzsprout.
