# Platform asset provenance

Retrieved and inspected 4 December 2026. These are authentic files served by each platform's official website/CDN, not reconstructed glyphs or generated approximations. All six PNGs were downloaded unchanged, decoded successfully and individually inspected with the local image viewer. The local filenames are the only modification. Each is self-contained: no external fonts, scripts or runtime asset requests.

Use these marks to identify their respective podcast destinations in the prototype. Their trademarks remain owned by their respective brands; this provenance record does not claim endorsement or a new trademark license. No third-party logo aggregator was used.

## Source receipt

| Platform | Local file | Source page | Direct asset | Dimensions | SHA-256 |
|---|---|---|---|---:|---|
| Spotify | [spotify.png](../dist/assets/platforms/spotify.png) | [Official site](https://open.spotify.com) | [Original file](https://open.spotifycdn.com/cdn/images/favicon32.b64ecc03.png) | 32 × 32 | `b64ecc030dcc47688f94d6c4b14d747f2b8dbcdc7012e5c69574f8354eac7257` |
| Apple Podcasts | [apple-podcasts.png](../dist/assets/platforms/apple-podcasts.png) | [Official site](https://podcasts.apple.com) | [Original file](https://podcasts.apple.com/assets/app-icons/podcasts-icon_512.png) | 512 × 512 | `edeb363e88d0e1658a45a84cc81ff2d18b08e8d1d6fbf146dfe970c219f67933` |
| YouTube | [youtube.png](../dist/assets/platforms/youtube.png) | [Official site](https://www.youtube.com) | [Original file](https://www.youtube.com/s/desktop/83407742/img/favicon_144x144.png) | 144 × 144 | `e39dc3d8c2f82ad2375132a8efcf521c232d5e2cf08abeb9bebe1ad94afb2157` |
| Pocket Casts | [pocket-casts.png](../dist/assets/platforms/pocket-casts.png) | [Official site](https://support.pocketcasts.com) | [Original file](https://support.pocketcasts.com/wp-content/uploads/2025/07/pocket-casts-hi-res-icon.png) | 512 × 512 | `2d86bef0a4a0ed23d4ad66fe51a5d854fd28170b3b1787a0ce1752f8de490355` |
| Overcast | [overcast.png](../dist/assets/platforms/overcast.png) | [Official site](https://overcast.fm) | [Original file](https://overcast.fm/apple-touch-icon.png) | 152 × 152 | `862a9656ea41d15838430020b9c6763b07c9230dc99504178291b05eef4b9c2a` |
| Castro | [castro.png](../dist/assets/platforms/castro.png) | [Official site](https://castro.fm) | [Original file](https://castro.fm/favicon.ico/apple-touch-icon.png) | 180 × 180 | `7a673741dfcf97424a69c602342f120e0a470a2a99b5396a18165e610657c3c9` |

## Rendering contract

Render each in a consistent 24 × 24 CSS-pixel slot with `object-fit: contain`. Preserve the supplied aspect ratio, built-in transparent padding and colors. Do not crop, stretch, trace, recolor or replace with the platform initial. Place the platform name immediately beside it. With that visible name, the image can use empty alt text to avoid duplicate announcement. Represent locking with a separate lock and disabled action rather than altering the mark.

YouTube’s visible mark occupies approximately 24 × 17 pixels within its square transparent image; that is its real horizontal proportion, not a normalization defect. The other marks fill their square or circular bounds. A white backing container may provide consistent alignment, but should not crop the art.

- **Spotify:** Official web-player favicon. Native32px; suitable for24CSSpx at1×, softer on high-DPI screens. Keep the circular mark; do not upscale it as presentation artwork.
- **Apple Podcasts:** Official website app icon, named Apple Podcasts in its image markup.
- **YouTube:** Official website144px icon. Native transparent space preserves the horizontal play-mark ratio.
- **Pocket Casts:** Official support-site icon linked in its head. Main-site HTML returned403; official support source remained available.
- **Overcast:** Official website apple-touch-icon. Original orange square with radio-tower mark.
- **Castro:** Official website apple-touch-icon. Original green circular mark with transparent corners.

Spotify's official PWA manifest also supplies a 512 px app icon, but it includes a dark square and a smaller inset green mark. It was inspected and not substituted because its app-tile framing would give inconsistent optical bounds in the destination rows. The official 32 px transparent favicon was retained rather than inventing or redrawing a higher-resolution logo. A future production integration may replace it with an approved vector from Spotify's brand kit.

## Visual validation boundary

All six originals were visually inspected individually. The parent integrated the PNG filenames into the runtime. Revision-2 screenshot06 shows five marks, with the final Castro row below the captured visible area. Complete-list desktop/mobile rendering must be checked separately before final design approval. This receipt alone does not approve the finished UI.

## Bottom line

Six genuine, locally bundled platform marks replace generic stand-ins. Keep this provenance with the asset files and preserve their original artwork.
