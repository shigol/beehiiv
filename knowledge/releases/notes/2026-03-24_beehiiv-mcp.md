# beehiiv MCP

- Date: 2026-03-24 (datePublished, measured)
- URL: https://product.beehiiv.com/p/beehiiv-mcp
- Raw text: ../raw/posts/2026-03-24_beehiiv-mcp.md
- Type: major launch
- Case tags: MCP, AI, ONBOARDING

## What shipped
- MCP v1, read-only, paid early access via form and a private Slack community
- Signup flows: multi-step new-subscriber journeys (recommendation modal, onboarding survey, welcome page), different flows per source; v2 Website Builder only
- Website Dashboard with recommended actions and needs-attention warnings

## The bet behind it (our reading, not stated by beehiiv unless quoted)
beehiiv as 'the operating system underneath it all', whatever the interface.

## Quotes
> AI interfaces are becoming the new dashboard.
> beehiiv is the operating system underneath it all.

## Why it matters for first-post activation
- Signup flows are for a creator's readers, not for new creators; beehiiv has strong tooling for reader onboarding. Whether the creator's own onboarding gets the same care is an open question.
- Website Dashboard 'recommended actions' is an existing next-best-action pattern.

## What the images show
- **[case]** Blue graphic: a 'beehiiv MCP' box connected to six AI-app icon tiles (ChatGPT, Copilot-style, Claude asterisk highlighted, Perplexity-style, Gemini star, and a cube logo). (`01_PU____beehiivmcp.png`, marketing-graphic)
- **[case]** OAuth consent screen connecting Claude to beehiiv: 'Claude wants to access your workspace', 'Read access to your workspace data.' (locked on) and a checked 'Write access to your workspace data.', with 'Grant Access' and 'Cancel'. (`02_claude.png`, ui-screenshot)
- **[case]** Claude chat demo: user asks 'Who are my most engaged free subscribers on beehiiv, and what do they have in common?'; Claude asks 'Which publication do you want to analyze?' (list; 'Creators Toolbox' chosen), requests permission to use 'Get subscription from beehiiv' ('Always allow' / 'Deny'), then returns a written analysis. (`03_claude-2.gif`, ui-animation)
- Settings > Signup Flows editor with a flow canvas: a 'Signed up' trigger, a 'Recommendations modal' step, then 'Select a page' dialog (Default pages / Dynamic pages / Custom pages, with Home, Subscribe, Link in bio, Upgrade, Archive, Authors, Tag, Survey) and a 'Go to Welcome' / survey redirect step; hint 'Most signup flows are 2-3 steps long'. Ends with 'Saved'. (`04_sign_up.gif`, ui-animation)
- Website section of the dashboard for 'Creators Toolbox': Website overview, a modal 'Set up meta titles and descriptions so search engines can index your pages' listing pages with 'No custom SEO metadata set up' and 'Fix' buttons, then 'Website analytics' with unique visitors, page views, sessions, bounce rate, session duration and Pages/Traffic tables. (`05_analytics.gif`, ui-animation)
