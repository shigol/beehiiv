# Brief: read beehiiv support articles into knowledge notes

Context: we are building a knowledge base on beehiiv (newsletter platform) for a Growth PM case about raising the % of NEW users who publish their first non-test post within 14 days. Do NOT propose solutions or experiments. Record facts; flag friction neutrally.

For each article ID you are given:
1. Read /tmp/claude-0/s1/work/<id>/article.md (the article text; images appear as [IMAGE n: imgNN.png ...]).
2. Open EVERY image (to save tokens, open them in parallel: issue up to 10 Read calls in ONE message, not one per turn) /tmp/claude-0/s1/work/<id>/imgNN.png with the Read tool. Look for what the image shows that the text does NOT say: UI labels, default values, button names/placement, layout, empty states, plan badges/paywalls, numbers of steps/fields, warnings.
3. Write /tmp/claude-0/s1/notes/<id>.md in exactly this shape (markdown, no preamble):

```
# <title>
- URL: <url>
- Section: <category> > <section>
- Updated: <YYYY-MM-DD> | Images: <n> (<n> read) | Video: yes/no
- One-line summary: <one sentence>

## Key facts
<bulleted, dense, specific facts: steps, paths (Settings > X > Y), defaults, limits, plan gating (which plan), names of features. Keep every number. 5-25 bullets depending on length.>

## What the images add
<per image that adds something: "- img03: <what it shows that the text does not>". Say "- imgNN: duplicates text" collapsed into one line listing those numbers. Omit this section for zero-image articles.>

## First-post relevance
<2-6 bullets: what in this article bears on a new user getting to a first published (non-test) post: required steps, decisions forced on the user, defaults, gating, confusing terms, mobile vs desktop, time/effort. "None directly" if none.>

## Insight lines
<0-4 lines, each exactly: insight | funnel step (signup/onboarding/create/test/publish/paid) | segment (no-exp/experienced/migrating/business/exploring; newsletter/podcast/digital; mobile/desktop; or all) | <article url> | confidence (high/med/low)>
```

Rules: only facts stated or shown in the article; no outside knowledge. Do not invent UI. If an image fails to open, say so in the header count. Do not write anywhere else. Handle articles one after another; write each note as soon as it is done. Final reply: one line per article: "<id> ok, <images read>/<images>".
