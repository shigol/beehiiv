# Current published prototype · revision 2

Published 4 December 2026 at 14:22 UTC. Native Sites deployment succeeded. A subsequent hosted browser pass verified automatic search, the inline workspace, questions, review, 312-episode import, explicit redirect-check feedback, exact-target unlock, all six platform logos, deletion cancellation, confirmed deletion, and a fresh search afterward. The tab was left ready to choose a show. The captured hosted warning/error log was empty.

- [Try the updated prototype](https://beehiiv-podcast-import.evgeny-shigol.chatgpt.site)
- [Developer overview](https://beehiiv-podcast-import.evgeny-shigol.chatgpt.site/handoff.html)
- [GitHub source](https://github.com/shigol/beehiiv/tree/main/case/experiments/podcast-import-prototype)
- [Final local QA](../qa/qa-v2.md), [design review](../qa/design-round6.md), [product review](../qa/product-round6.md), [release receipt](../qa/release-checks-v2.json)
- [Published workspace screenshot](../qa/screenshots/revision-2/19-hosted-workspace.jpg) and [completed show](../qa/screenshots/revision-2/18-hosted-complete.jpg)

The same owner-private Site was updated. Access was not expanded.

| Provenance | Value |
| --- | --- |
| GitHub implementation commit | `8c8db32bccf13afe750a1f2c9b6830683fb15e03` |
| Sites project | `appgprj_6b12bc9b904c81919690a830e2f7eedc` |
| Sites source commit | `162fb466c0ba5a1d28ce0cdb085e73f227ab2dda` |
| Deployment | `appgdep_6b12ccb61e908191a26daf211a6372d4` |
| Archive | `/tmp/beehiiv-podcast-import-v2.tar.gz` |

All deployed runtime files match the canonical runtime byte for byte. Later GitHub changes add documentation and hosted evidence only. Versioned app/model/CSS references prevent a cached revision-1 module from mixing with the new interface. The earlier short browser wait expired before the six-tick import finished; the next observation confirmed the completed 312 count. This was a test-wait timeout, not an import failure.

Deletion clears only local demo data; no live podcast, account, feed or app was changed. The design and PM reviews are simulated independent perspectives, not beehiiv employee endorsements. This release has no known blocking findings in the tested paths; it is not a claim of zero possible defects or pixel equality with inaccessible production source.

---

# Revision 1 historical deployment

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
