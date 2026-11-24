# Raw support-center extracts (S1)
- `zendesk-api/`: the raw API responses (articles pages a1 to a5, sections, categories), pulled 2026-11-24 from https://beehiivhelp.zendesk.com/api/v2/help_center/en-us/.
- `articles/<id>/article.md`: each article's body converted to Markdown, with `[IMAGE n: imgNN.png]` markers. `imgNN.png` are its images, resized to at most 1200 px. All 400 articles and all 2,979 images are here. Only the 119 first-publish articles had their images read.
- `scripts/`: prep (fetch and convert), the briefs given to the reading agents, and publish and index (build notes, inbox, INDEX).
