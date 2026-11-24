# Raw extract

URL: https://sacra.com/research/notion
Fetched: 2026-11-24 13:35 UTC
HTTP: 200
Method: direct fetch, verbatim visible text (scripts/styles stripped)

---

-->
Notion revenue, valuation & funding | Sacra
Features
Customers
Docs
Pricing
Unlock Full Access
Sign In
-->
Your Feed
Workspace
Saves
Charts
Questions
Explore
Companies
Categories
Reports
About
Features
Customers
Docs
Pricing
Community
New Chat
Your Feed
Briefings
Workspace
Saves
Charts
Questions
Explore
Companies
Categories
Reports
Community
Home
>
Companies
>
Notion
Notion
Follow
Save
Workspace software for notes, tasks, and databases with customizable layouts and collaboration
#productivity
#documents
Revenue
$865.00M
2026
Valuation
$11.00B
2026
Funding
$344.09M
2025
Growth Rate (y/y)
52.5%
2025
View PDF
Embed PDF
View Model
Details
Headquarters
San Francisco, United States
CEO
Ivan Zhao
Website
notion.so
Milestones
FOUNDING YEAR
2013
Listed In
#productivity
#documents
Notion
Overview
Metrics
Reports
News
Filings
Highlight
Unhighlight
Revenue
Sacra estimates that Notion hit $865M in ARR in July 2026, up from $610M at the end of 2025 (+53% YoY).
The acceleration reflects three compounding factors: the May 2025 decision to bundle Notion AI exclusively into Business and Enterprise tiers forced whole-team upgrades rather than seat-by-seat AI purchases, lifting ARPU ; Notion 3.0 (September 2025) and Custom Agents (February 2026) created hard gates at the Business tier, since downgrading pauses all existing agents; and a new consumption revenue line— Notion credits at $10 per 1,000—went live in May 2026, adding a variable layer on top of seat subscriptions for the first time. Notion disclosed that at the end of 2025, more than 50% of ARR came from AI-enabled customers, a share that more than doubled over the prior year.
Revenue is driven primarily by seat-based SaaS subscriptions across Plus, Business, and Enterprise plans (list prices of $10 and $20 per seat/month for Plus and Business, respectively), with AI features packaged at Business and Enterprise levels and agent usage billed separately via credits. Product-led growth remains the top-of-funnel motion, while enterprise features (SSO, governance, cross-tool search, audit logging) and Custom Agents are designed to increase conversions and seat expansions within larger accounts.
Valuation & Funding
Notion is valued at $11 billion following a $270 million employee tender offer that closed January 26, 2026, with GIC joining existing investors Sequoia Capital and Index Ventures as participants. Its previous $275 million Series C round in October 2021 was led by Coatue Management and Sequoia Capital, with participation from Base10 Partners. The company has raised approximately $344 million in total primary funding since its founding and has not raised primary capital since the 2021 Series C.
Previous funding rounds include a $50 million raise in April 2020 that valued the company at $2 billion. Key investors throughout the company's funding history include Index Ventures and First Round Capital, alongside the Series C participants. Notion has stated it is cash-flow positive and holds more cash on hand than it has ever raised in total.
Product
Notion is a flexible workspace platform built on a block-and-page architecture that integrates documents, databases, project management, and AI capabilities into a unified interface. Each piece of content in Notion exists as a block, which can take the form of text, images, tables, or entire databases, enabling users to create custom workflows and applications without requiring traditional coding.
The platform's database engine allows each database record to function as a full Notion page, capable of containing both structured data and unstructured content. Users can view the same data in multiple formats, including tables, Kanban boards, calendars, timelines, or galleries, allowing teams to interact with shared information in ways that align with their specific workflows.
Agents have become the central axis of the product. Notion 3.0 introduced an autonomous Agent capable of multi-step work lasting over 20 minutes, using Notion pages and databases as its memory system. Custom Agents—shareable, trigger-driven, and multiplayer—appear in a team's shared workspace, can be @-mentioned on pages, assigned tasks, triggered by database status changes, and connected to external tools via MCP (launched February 2026). Customers built more than one million Custom Agents in the first two months after launch. The agent is explicitly designed around Notion's existing permissions model: an agent inherits exactly the access rights of the user who created it , a property that Notion markets as foundational to enterprise governance.
Notion AI is embedded throughout the platform with a multi-model picker (GPT-5, Claude Opus/Sonnet, Gemini , Grok, and an "Auto" routing option) and includes cross-platform Enterprise Search, AI Meeting Notes, database autofill, and content generation. Lightweight models (Haiku 4.5, GPT-5 Mini/Nano) are available to reduce per-run costs by up to 10x.
The Developer Platform adds Workers (a hosted Node/TypeScript runtime for syncs, agent tools, and webhook handlers), a CLI, database sync from any external API, an External Agents API (for bringing third-party agents like Claude and Cursor into the workspace as first-class participants), and an Agent SDK (for calling Notion agents from outside Notion ). Production deployments include Vercel routing agent prompts and logic through Notion so that non-engineers can iterate without touching GitHub , and Ramp running more than 300 active Custom Agents across operations and sales workflows.
Notion Calendar, developed from the acquired Cron app, integrates with the workspace and supports Google, iCloud, and Outlook as providers. Notion Sites converts pages into public websites. Notion Mail launched in April 2025 and was subsequently announced for shutdown (September 22, 2026); its email workflows have been absorbed into agent tools and Gmail/Outlook AI Connectors rather than removed from the platform . A standalone Notion Agents iOS app, which replaces the inbox-style interface with an agent-first one, launched in July 2026. The platform's adaptability allows it to serve as anything from a basic note-taking app to a comprehensive business operating system, with the agent layer increasingly handling the work that previously required switching between tools.
Business Model
Notion operates a freemium SaaS model designed to encourage viral adoption by individual users and convert teams to paid plans as usage scales. The business model relies on offering free access to core functionality while introducing upgrade paths through usage limits and premium features.
The Free plan provides unlimited pages and blocks for individual users but enforces block limits for teams, creating a usage-based trigger for conversion. Pricing starts at $10 per user per month for the Plus plan, increases to $20 for Business, and includes custom pricing for Enterprise. Each tier adds advanced collaboration, security, and administrative features.
In May 2025, Notion bundled Notion AI—Enterprise Search, Research Mode, and AI Meeting Notes—exclusively into Business and Enterprise plans, requiring organizations seeking AI features to upgrade entire teams rather than purchasing AI seat by seat . This increased contract values and shifted the mix toward higher tiers.
In May 2026, Notion introduced a second revenue layer: Notion credits at $10 per 1,000, billed as an add-on to Business and Enterprise, consumed by Custom Agents on a per-run basis. This is Notion's first non-seat revenue line. Benchmarked use cases range from roughly $0.05–0.15 per agent run for task routing to $0.10–0.30 for a daily brief agent. Credits are workspace-shared, reset monthly with no rollover, and agents auto-pause when the balance is exhausted. Workers, the developer runtime, will move onto the same credit system in October 2026. Co-founder Akshay Kothari framed the transition explicitly: "We're moving from selling seats to selling work." From August 2026, bundled Notion AI in Business plans carries a usage allowance rather than being fully unlimited, a further step toward consumption-based billing.
The company's go-to-market strategy combines product-led growth with an enterprise sales motion. Individual users and small teams typically adopt Notion organically, often through community-generated templates and word-of-mouth. As usage grows within organizations, sales teams engage larger accounts requiring enterprise features such as SAML SSO, advanced permissions, and audit logging. The May 2026 Developer Platform adds a third go-to-market layer: by enabling developers to build and host agent automations on Notion 's infrastructure, the company is pursuing a platform ecosystem strategy designed to generate network effects and deepen integration lock-in within enterprise accounts .
Competition
Enterprise suite incumbents
Microsoft presents a significant competitive challenge through its Loop product and Copilot, priced at $30 per user per month as an add-on to existing M365 licenses. Microsoft's primary advantage is its extensive enterprise presence, enabling Loop to be bundled at minimal incremental cost for organizations already subscribing to E3 or E5 licenses, and Copilot to leverage Teams, Outlook, and the broader Office 365 graph.
Atlassian competes via Confluence for knowledge management and Jira for project tracking, and has bundled its Rovo AI agent product across all paid Standard, Premium, and Enterprise plans at no additional cost—Confluence Standard is $6.05 per user versus Notion Business at $20. Atlassian reported 2.4 million Rovo-driven workflow automations across its customer base in six months and has opened Confluence to third-party agents including Lovable, Replit, and Gamma, running the same external-agent-orchestration play Notion launched in May 2026 .
Google Workspace competes through its suite of Docs, Sheets, and newer collaborative tools, with Gemini bundled into Business Standard at $14 per user per month with no opt-out. Google's bundling sets the effective CFO reference price for "AI at work" at near-zero incremental cost for organizations already in the Google ecosystem.
Modern workspace platforms
Airtable was Notion 's closest architectural competitor, with a database-first approach and stronger API capabilities. In August 2026, Bending Spoons agreed to acquire Airtable for a $1.285 billion enterprise value—down from an $11.7 billion peak in 2021—against approximately $480 million in ARR growing roughly 20% year over year. Notably, Airtable 's agent business (Hyperagent) was carved out into a separate entity before the deal closed, with Bending Spoons acquiring the database and recurring-revenue business only. Bending Spoons ' documented playbook of price increases and cost extraction rather than product investment effectively removes Airtable as an independent product-development competitor .
Coda offers a similar doc-meets-database architecture with more advanced formula capabilities and a pricing model that charges per "Doc Maker" rather than per user, which can be more cost-effective for large teams. Coda has merged with Grammarly, broadening its surface area, though the combined entity's growth rate remains well below Notion's.
Specialized project management and AI tools
ClickUp expanded from project management into document editing and knowledge management with ClickUp 4.0 agents in November 2025, but cut 22% of its workforce in May 2026. Linear focuses on software development workflows with highly specialized tooling that some engineering teams prefer over Notion 's broader flexibility.
The most structurally novel competitive threat comes from the model labs directly. Anthropic 's Claude Cowork (launched January 2026) and OpenAI 's Codex target the same general knowledge-worker audience as Notion 's agent layer, with no intermediary markup on inference. Notion is simultaneously a reseller of Claude and Codex (via External Agents billed through Notion credits) and a competitor for the same budget —a tension that is the defining competitive dynamic of the current period. The loudest user objection to Notion 's credit pricing is that Claude with MCP connectors accomplishes similar workflows at roughly a tenth of the cost.
TAM Expansion
Agent platform and consumption revenue
Notion's most significant near-term expansion vector is the transition from pure seat revenue to seat-plus-consumption revenue via Notion credits . Custom Agents, priced at $10 per 1,000 credits, enable high-value workflows—internal data analysis, automated research, operations routing—where a single team's monthly spend can reach hundreds or thousands of dollars above their seat cost. Kothari has described use cases where willingness to pay reaches "thousands of dollars" for a single agent replacing a senior analyst function. Workers, the developer runtime, move onto the same credit system in October 2026, expanding the addressable consumption base to developer-built automations.
Developer platform and AI ecosystem
The Developer Platform opens Notion to third-party development through hosted Workers (a Node/TypeScript runtime), an External Agents API, and an Agent SDK. Workers enable any developer to build syncs, webhooks, and agent tools that run on Notion 's infrastructure—connecting external systems like Salesforce, Postgres, or Zendesk into Notion databases automatically. The External Agent API allows enterprise platform teams to register internally-built agents as first-class workspace participants, while the Agent SDK allows Notion agents to be triggered from outside the workspace entirely (from a CRM button, a Teams channel, or an external dashboard). This positions Notion as infrastructure for AI-powered workflows rather than purely an end-user application , competing for developer tooling and AI application budgets. Named production deployments include Vercel routing all agent prompts and logic through Notion and Brainlabs building a PR-style agent-skill review system on top of Workers.
Enterprise and vertical market penetration
Notion 's enterprise strategy focuses on replacing fragmented tool stacks with a unified platform whose agent layer can automate workflows across connected applications. Named enterprise deployments—including OpenAI , Ramp (300+ active Custom Agents, roughly 70% reduction in productivity-tool costs), and Vercel (35% faster shipping)— provide proof points for displacing multiple-point-solution budgets with a single consolidated platform .
Notion targets regulated industries through enhanced compliance features: data residency for the US, EU, Japan, and Korea; HIPAA compliance via Business Associate Agreements; MCP activity and Custom Agent actions in enterprise audit logs; and Slack Enterprise Grid support for Custom Agents. These additions enable access to healthcare, financial services, and government sectors, as well as large enterprise accounts with specific integration requirements.
Geographic and developer ecosystem expansion
International markets represent a significant opportunity, with roughly 80% of Notion 's user base outside the United States. Localized templates, right-to-left language support, and regional data centers in Japan and Korea reduce adoption barriers in key EMEA and Asia-Pacific markets. Japan is Notion 's fastest-growing employee location and a top-three traffic geography.
The developer platform strategy emphasizes expanding MCP coverage—database create and update calls are 91% more token-efficient, MCP protocol support reflects the current specification, and a Markdown Content API optimized for how agents process content broadens the integration surface. A growing ecosystem of Workers, external agents, and integration builders could generate network effects that deepen Notion 's value as more of a company's agent logic moves into the platform.
Risks
Platform complexity : Notion's flexibility can become a liability in enterprise environments requiring standardization and governance. Without dedicated administration, workspaces risk devolving into inconsistent collections of user-created tools, and the added complexity of managing agent permissions, credit budgets, and audit trails increases that burden.
Incumbent distribution power : Microsoft and Google benefit from extensive distribution advantages through existing enterprise agreements and bundled pricing, effectively making their competing AI products free or near-free for many organizations . Atlassian bundles its Rovo agent product across all paid Confluence tiers at no incremental cost, creating a direct pricing disadvantage against Notion 's $20 Business seat plus variable credit charges.
Inference resale margin and supplier competition : Notion resells model inference via Notion credits at a markup, into a market where buyers can access the same underlying models (Claude, GPT-5) directly at lower cost. Anthropic and OpenAI are simultaneously Notion's model suppliers, External Agent partners, and direct competitors —Claude Cowork and Codex target the same general knowledge-worker workflows—while Notion has publicly committed to continuously reducing per-workflow costs, compressing the margin on its newest revenue line.
DISCLAIMERS
This report is for information purposes only and is not to be used or considered as an offer or the solicitation of an offer to sell or to buy or subscribe for securities or other financial instruments. Nothing in this report constitutes investment, legal, accounting or tax advice or a representation that any investment or strategy is suitable or appropriate to your individual circumstances or otherwise constitutes a personal trade recommendation to you.
This research report has been prepared solely by Sacra and should not be considered a product of any person or entity that makes such report available, if any.
Information and opinions presented in the sections of the report were obtained or derived from sources Sacra believes are reliable, but Sacra makes no representation as to their accuracy or completeness. Past performance should not be taken as an indication or guarantee of future performance, and no representation or warranty, express or implied, is made regarding future performance. Information, opinions and estimates contained in this report reflect a determination at its original date of publication by Sacra and are subject to change without notice.
Sacra accepts no liability for loss arising from the use of the material presented in this report, except that this exclusion of liability does not apply to the extent that liability arises under specific statutes or regulations applicable to Sacra. Sacra may have issued, and may in the future issue, other reports that are inconsistent with, and reach different conclusions from, the information presented in this report. Those reports reflect different assumptions, views and analytical methods of the analysts who prepared them and Sacra is under no obligation to ensure that such other reports are brought to the attention of any recipient of this report.
All rights reserved. All material presented in this report, unless specifically indicated otherwise is under copyright to Sacra. Sacra reserves any and all intellectual property rights in the report. All trademarks, service marks and logos used in this report are trademarks or service marks or registered trademarks or service marks of Sacra. Any modification, copying, displaying, distributing, transmitting, publishing, licensing, creating derivative works from, or selling any report is strictly prohibited. None of the material, nor its content, nor any copy of it, may be altered in any way, transmitted to, copied or distributed to any other party, without the prior express written permission of Sacra. Any unauthorized duplication, redistribution or disclosure of this report will result in prosecution.
Valuation & Funding History
Detailed breakdown of all valuation events
Date
Event
Valuation
Amount
Price
Status
Jan 2026
Tender Offer
Sources
Gic Sequoia Index Purchase Notion Shares
notion.com
"Today, we’re pleased to share that we held a private tender offering over the last quarter. Returning investors Sequoia Capital and Index Ventures are doubling down on their commitment to Notion, while we’re thrilled to partner with new investor GIC, a global institutional investor. These investors are purchasing shares directly from current and former Notion employees, for a total tender of around $270M at an $11B valuation."
Notion Kicks Off Employee Share Sale At 11 Billion Valuation As Ai Accelerates Its Growth
forbes.com
"The privately-held company's last tender offer in 2022 was at a $10 billion valuation, the same valuation as its series C round in 2021."
$11.0B
$270.0M
—
Closed
Unlock Notion data
Sign up for data access
Jan 2023
Growth
—
—
—
Closed
Oct 2021
Series C
—
—
—
Closed
Apr 2020
Series B
—
—
—
Closed
Jul 2019
Series A
—
—
—
Closed
Jun 2013
Seed
—
—
—
Closed
Revenue Metrics
Signals-backed revenue observations
Time
Metric
Measurement
Type
2025
Revenue growth
2x YoY
Sources
Notion Launches Ai Agent As It Crosses 500 Million In Annual Revenue
CNBC
""We're doubling this year and likely going to double the sales team next year," Kothari said. ([www.cnbc.com](https://www.cnbc.com/amp/2025/09/18/notion-launches-ai-agent-as-it-crosses-500-million-in-annual-revenue.html#:~:text=,or%20teams%20of%20workers))"
historical
Unlock Notion data
Sign up for data access
Dec 2025
ARR
—
historical
Sep 2025
Annualized revenue
—
historical
2023
Revenue
—
historical
Jun 2023
ARR
—
historical
Apr 2020
Annualized revenue
—
historical
Create a free account, or log in.
Gain access to limited free reports, models, datasets, interviews and memos.
Continue with Google
or
Email
Continue
By continuing, you agree to our Privacy Policy and Terms of Service .
Free article limit reached.
Upgrade your account to get unlimited access to all reports, interviews, and community features.
Upgrade
Cancel anytime. No commitment required.
By continuing, you agree to our Privacy Policy and Terms of Service .
Standard membership required.
Upgrade your account to get unlimited access to all reports, interviews, and community features
Upgrade
Cancel anytime. No commitment required.
By continuing, you agree to our Privacy Policy and Terms of Service .
Standard membership required.
Sign up or log in to your Standard account to get unlimited access to all reports, interviews, and community features
Continue with Google
or
Email
Continue
By continuing, you agree to our Privacy Policy and Terms of Service .
Drop files to attach
Upload files or images
View PDF
Embed PDF
View Model
Details
Headquarters
San Francisco, United States
CEO
Ivan Zhao
Website
notion.so
Milestones
FOUNDING YEAR
2013
Listed In
#productivity
#documents
Outline
Revenue
Valuation & Funding
Product
Business Model
Competition
TAM Expansion
Risks
Embed Document PDF
Embed code is missing!
Embed options
Height
Width
By embedding Sacra content on your site, you are agreeing to Sacra Terms of Service
Copy
The private markets research you need to be a better investor.
Privacy Policy | Terms of Service
Sacra 2025 © All Rights Reserved
Home
Features
Customers
Pricing
About
Sign Up
Login
Support
Companies
Categories
Reports
Q&A
Search
Docs
Integrations
Join the Sacra community and get private markets research and data straight to your inbox.
Join
