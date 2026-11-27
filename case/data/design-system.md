# beehiiv look for our case pages

This is the small design system behind [case-numbers.html](case-numbers.html). Use it for any page or deck we build for the case, so everything looks like one family and close to beehiiv's own brand.

## Where it comes from

- Colors and fonts come from the CSS of the live site, beehiiv.com, read on 24 November 2026. The site defines them as named tokens, for example `--button-primary-fill: #2f39ba` and `--button-accent-fill: #ff5ec4`.
- The light report style (white cards, thin borders, dark buttons, pink for the active item, uppercase table headers) follows beehiiv's app screens on Mobbin. Those screens are from April 2024, so they guide the style only. They are not evidence about today's product.
- There was no Manus connection, so this was built by hand.

## Colors

The dark band and the hover cards use beehiiv's site colors in both themes:

| Role | Hex | beehiiv's own name |
|---|---|---|
| Page navy | #060419 | surface-page |
| Card navy | #0d0b28 | surface-1 |
| Raised navy | #1c1940 | surface-3 |
| Fusion blue (primary) | #2f39ba | button-primary-fill |
| Flamingo pink (accent) | #ff5ec4 | button-accent-fill |
| Pink for text on white | #c42d8c | text-accent-pink |
| Lavender | #bcbef3 | text-accent-lavender |
| Periwinkle | #7079d5 | text-accent-blue |
| Yellow | #fcd34d | used in the site's gradients |
| Soft text on navy | #c4c2d6 | text-tertiary |

How we use them:

- Pink always means publishing, the goal metric. It also marks the active menu item.
- Yellow marks paying users.
- The five user groups keep one color on every chart. No experience is fusion blue, experienced is green (#0f9d74), migrating is orange-red (#eb4f2b, from the site's gradients), business is amber (#e2a200), and just exploring is grey-lavender (#a3a2c2). Green and amber are our additions, because beehiiv's palette has only two strong hues.
- Case data is drawn in fusion blue. Model results and what-ifs are drawn in pale grey-lavender (#c9c8dc), so the reader can tell them apart at a glance.

The light theme uses #f8f7fc for the page, white cards, #0d0b28 for text and #4e4e6c for secondary text. The dark theme uses beehiiv's navy surfaces with white text and lighter versions of each group color.

## Type

- Headings: Clash Grotesk, weight 600, tight letter-spacing. This is the face on beehiiv.com.
- Body, labels and numbers: Satoshi, weights 400, 500 and 700, with tabular numbers.
- Both are free fonts from Fontshare. The page embeds them, because the artifact host only loads fonts from Google Fonts.

## Components

- Cards: white, 1px border, 14px corners, no shadow. The border darkens on hover.
- Buttons and toggles: dark navy fill when selected, like beehiiv's app buttons. They shrink slightly when pressed.
- Hover cards: navy box with a color square and title, then two columns of label and value, then a short grey note. They fade and scale in over 140 milliseconds and switch instantly between neighbours.
- Charts: hovering a row tints it and fades the other rows, so the reader sees which bar the hover card belongs to.

## Bottom line

Our case pages use beehiiv's own colors and fonts, taken from the live site's CSS on 24 November 2026. Pink always means publishing, yellow means paying, and each of the five user groups keeps one color on every chart. Case data is blue and model results are pale grey, so a reader can tell fact from estimate at a glance.
