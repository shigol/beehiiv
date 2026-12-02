# beehiiv MCP live test, 2 December 2026

Account: Eugene's trial publication (created 29 November 2026, shows as the Free plan with the 2,500 cap). Website builder: advanced. No tiers, 1 podcast show, 2 posts before the test. Times are UTC.

| Time | Tool | What we sent | Result |
|---|---|---|---|
| 16:33:25 | save_post | Draft "MCP test: recreated old post (delete me)" with a heading and a paragraph | Created as a draft. Audience defaulted to the free tier |
| 16:33:25 | save_tier | "MCP test tier" | Refused: "The save_tier tool is not available on your current plan. It is included from the Lite plan." |
| 16:33:26 | save_subscribe_form | "MCP test form", inline | Created |
| 16:33:26 | save_site_redirect | /mcp-test-old-link to /, inactive | Refused: "This publication has used every site redirect its plan allows." The publication has none, so the plan allows zero |
| 16:33:26 | save_podcast_show | "MCP test show" | Refused: "You have reached the maximum number of podcast shows allowed on your plan." The plan allows one, already used |
| 16:33:26 | save_sponsorship_product | "MCP test sponsor slot", $100 weekly | Refused: "not available on your current plan. It is included from the Pro plan." |
| 16:33:35 | save_post_template | "MCP test email template" | Created |
| 16:33:35 | schedule_post | The test draft, for 10 December | Not sent to beehiiv: our own assistant's safety check blocked scheduling a real send. Not a beehiiv answer |
| 16:33:40 | save_post_template_theme | Background color on the test template | Applied |
| 16:33:43 | save_podcast_episode | Draft episode in the existing show, no audio | Created as a draft with no audio file |
| 16:33:50 | delete_podcast_episode | The test episode | Deleted |

Left on the account, with no delete tool in the MCP: the draft post, the subscribe form and the email template, all named "MCP test".
