# Published prototype

Published 4 December 2026 at 13:42 UTC. The native Sites deployment returned `succeeded`. The hosted import-to-redirect journey and developer overview were subsequently checked in the browser. The preview was left at the first step for the user.

- [Private preview](https://beehiiv-podcast-import.evgeny-shigol.chatgpt.site)
- [Hosted developer overview](https://beehiiv-podcast-import.evgeny-shigol.chatgpt.site/handoff.html)
- [Canonical GitHub source](https://github.com/shigol/beehiiv/tree/main/case/experiments/podcast-import-prototype)
- [Final QA gate](../qa/qa-final.md) and [release checks](../qa/release-checks.json)
- [Hosted review screenshot](../qa/screenshots/14-hosted-review.jpg)

The Site remains owner-private. The GitHub handoff can be used independently of preview access. No sharing permissions were expanded.

Sites project: `appgprj_6b12bc9b904c81919690a830e2f7eedc`.

Sites source commit: `d7a9f39f2c8eac459462e46490e1b31d3c358461`.

Deployment: `appgdep_6b12c31e31a48191b13fe8868fcf7cde`.

Archive used: `/tmp/beehiiv-podcast-import-v1.tar.gz`.

The isolated deployment checkout is `/Users/evgenyshigol/Documents/ChatGPT/Beehiiv-sites/beehiiv-podcast-import/.sites-checkout`. It has its own Sites Git history. Never push the entire beehiiv knowledge repository to that remote. The runtime files in canonical GitHub and the deployed source were compared byte for byte. Hosted test evidence was added to GitHub afterward without changing runtime assets.

For updates, change the canonical prototype, run the affected checks and review, synchronize only this folder to the deployment checkout, and publish through the Sites workflow with a fresh short-lived credential. Preserve this Site identity and private audience. Credentials belong in tool-session memory and helper stdin, never in source files or shell arguments.
