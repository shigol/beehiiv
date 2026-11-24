# Using HTML in Advanced Website Builder
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/40444576905111-Using-HTML-in-Advanced-Website-Builder
- Section: Website Builder > Pages, Blocks & Layout (Advanced Website Builder)
- Updated: 2026-11-23 | Images: 7 (not read, text-only pass) | Video: yes (tutorial on AI-created custom components)
- One-line summary: How to add and write custom HTML blocks (with an AI helper or manual code) in the Advanced Website Builder, including supported features and limits.

## Key facts
- Paid plans label. Advanced builder is "continuously evolving"; details may differ in-app.
- Reach builder: Website > Overview > Edit website / Edit website in Advanced builder.
- Add block: + icon in left panel > Elements modal > Advanced blocks > HTML > drag to canvas > select block > Configure (right design panel) opens code editor.
- Modal opens on AI HTML Block: describe what you want on the right, preview on left; AI asks questions; switches to Code tab as code populates; Save returns to canvas; Reset starts over.
- Manual route: Code tab, test in Preview tab, Save.
- Supported: iFrames, video tag, custom Tailwind CSS (scoped to block), interactive widgets (test in Preview). Not allowed: DOCTYPE/html/head/body tags, global CSS resets (*, body, html), viewport styles (100vh, position: fixed).
- Must begin with a single container div; scope styles to its class; external stylesheets via link tag inside the block.
- Interactive elements do not run in the editor, only in Preview and Live.
- 50,000 character limit applies to total content in the editor, not per block; split large embeds across blocks.
- Embedded subscribe forms are for external sites only; use the native subscribe form block instead.
- beehiiv cannot guarantee externally created HTML works; always test in Preview.

## First-post relevance
- None directly (website customization).

## Insight lines
