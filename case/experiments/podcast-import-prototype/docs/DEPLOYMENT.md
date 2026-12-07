# 7 December 2026 · Notifications and redirect handoffs

Published release `20261207.2` to the existing public URL. GitHub implementation `c07d35f`; Sites source `3c14584a94a370d9244763fa79b855d966c837c7`; saved version 8; deployment `appgdep_6b16d8d335f48191bdf0ada04e3b4a9f` succeeded at 16:03 UTC. Existing public audience preserved.

Chrome verified the updated host-retention callout and 384px bell popover on the published site. The first post-deployment load briefly combined fresh JavaScript with the old stylesheet; a reload fetched the complete release. The final inspected page uses `app.js?v=20261207.2`, a 384px notification panel and the expected amber callout surface. Hosted warning/error log was empty. Screenshot: `qa/screenshots/notifications-20261207/hosted-desktop.png`.

58 automated tests pass. Independent AI design review passed the desktop and 320px screenshots after findings were fixed; parent browser QA verified keyboard dismissal, read state, notification navigation and import/check/cancel/restart behavior. Detailed evidence and remaining prototype boundaries: `qa/NOTIFICATIONS-20261207.md`.

---

# Current published prototype · Reset experience

Published 5 December 2026 at 08:38 UTC. Release `20261205.3`, GitHub implementation `91fb8b4`, Sites source `20611fd2acbc546d1e9ea5912d459d44abfeaf17`, deployment `appgdep_6b13cd90c2448191984b7a12d684a4c3`. The same public URL and user-authorized anyone-with-link audience were preserved.

The sticky prototype toolbar includes a prominent Reset experience CTA. It starts the default flow, clears saved demo progress, cancels pending callbacks and focuses the empty search. This uses the existing RESET transition rather than adding a second state-reset implementation.

52 model tests pass; JavaScript syntax and diff checks pass. Chrome desktop and 320px local checks verified toolbar visibility, pending-redirect reset, keyboard activation, focus return, reload persistence and no horizontal overflow. Hosted Chrome verified the button, resetting a populated search, empty first-step persistence after reload, and an empty warning/error log. One fresh-tab navigation timed out; the existing hosted Chrome tab reloaded successfully and was used for the verified live interaction. No claim is made about the cause of that transient navigation delay.

[Published reset screenshot](../qa/screenshots/dynamic-ads-20261205/hosted-reset-experience.png). The prototype remains browser-only; reset does not affect a real podcast account.

---

# Dynamic ads update · historical deployment

Published 5 December 2026 at 08:09 UTC. Release `20261205.2`. The same owner-private Site and audience were preserved.

[Live prototype](https://beehiiv-podcast-import.evgeny-shigol.chatgpt.site) · [GitHub implementation](https://github.com/shigol/beehiiv/commit/09bbc32426d339bb0110880b8c66975accaebe53)

Dynamic ads now defaults to automatic ad-break placement, with the requested blue note and unticked manual opt-out. Optional step 2b is only a grey **Current upload process / Unchanged** placeholder. No CSV controls or upload implementation are included. Continue simulates returning from the existing completed process; production must retain that process and its success gate. Skip restores automatic placement. Automatic imports show a persistent deadline 24 hours after import completion and a future email promise. Emails remain local simulation placeholders.

The final independent AI design review covered desktop and 320px; functional QA covered the final placeholder branches. All 52 model tests pass. These are scoped prototype reviews, not beehiiv employee endorsements or a guarantee of all possible cases.

Hosted smoke verified the new browser title and release, silent Dynamic preselection, all three note bullets, the unticked opt-out, the blank step, Continue's manual summary without the automatic promise, Back, Skip's automatic summary, completed 312-episode import, the ready-by deadline and its persistence after reload. The captured warning/error console log was empty. Existing step 4 reassurance remains visible within its numbered row. All deployed runtime files match canonical `dist` byte for byte.

- [Published blank placeholder](../qa/screenshots/dynamic-ads-20261205/hosted-placeholder.png)
- [Published automatic note](../qa/screenshots/dynamic-ads-20261205/hosted-automatic-note.png)
- [Published import completion](../qa/screenshots/dynamic-ads-20261205/hosted-automatic-import.png)
- [Design review](../qa/design-dynamic-ads-20261205.md) · [QA review](../qa/dynamic-ads-qa-20261205.md)

| Provenance | Value |
| --- | --- |
| GitHub implementation | `09bbc32426d339bb0110880b8c66975accaebe53` |
| Sites source | `ebde93ed5a7cdee9a3da1088aefa628bb973f7dd` |
| Deployment | `appgdep_6b13c653630881919160a8d29eba897c` |
| Saved version | `appgprj_6b12bc9b904c81919690a830e2f7eedc~appgver_10e062b069b881918ef56497e0d3ec3b` |
| Archive | `/tmp/beehiiv-podcast-import-dynamic-ads.tar.gz` |

Later GitHub changes add these deployment receipts and hosted screenshots only. The separately pushed PRD update `820373c` was preserved; its contents navigation, explanatory logic and email table do not require changes to this placeholder boundary.

---

# Revision 5 historical deployment

Published 4 December 2026 at 15:26 UTC. Restores the user-requested reassurance directly inside step 4, during idle, checking and waiting: checks every 60 seconds, redirects usually taking up to 24 hours, and email with next steps if still unconfirmed. The 10-second mock acceptance remains unchanged; its instructions are removed from customer-facing copy. Paused checks still explicitly say paused. This is proposed product messaging; the static prototype sends no emails.

Hosted visual verification confirmed the full reassurance above Checking Buzzsprout and Cancel, within the same numbered row. [Screenshot](../qa/screenshots/revision-5/hosted-reassurance.png). JavaScript syntax and diff checks passed. No model changes or new model tests were required.

GitHub implementation: `acd6d51`. Sites source: `a73e06196b72226b36b7fc73be7e6817c5dedf3d`. Deployment: `appgdep_6b12db9978788191b65ef217e095533e`. Release: `20261204.5`. Same private audience and [live URL](https://beehiiv-podcast-import.evgeny-shigol.chatgpt.site).

---

# Revision 4 historical deployment

Published 4 December 2026 at 15:21 UTC. Same private Site and audience. Runtime release `20261204.4` was confirmed in the hosted browser.

- [Live prototype](https://beehiiv-podcast-import.evgeny-shigol.chatgpt.site)
- [Design review](../qa/design-redirect-confirmation.md), [timing QA](../qa/timed-check-review.md), [rationale](../qa/polish-v4.md)
- [Published checking state](../qa/screenshots/revision-4/hosted-checking.png)

GitHub implementation: `ae5ac373b6073f22c337c37ec659042b7ddd6069`. Sites source: `5a4b458e7c821932980e992655f29b9a1f4ee577`. Deployment: `appgdep_6b12da73e1748191b36f292b9c81b69a`. Archive: `/tmp/beehiiv-podcast-import-v4.tar.gz`.

The user explicitly requested manual checks that simulate acceptance after 10 seconds. Cancellation invalidates that attempt; Start new check receives a fresh 10 seconds. Step 4 now groups its stable title, current feedback and controls in the same row. The detached future-information section is removed. Production still requires actual redirect verification.

43 model tests pass. Independent local reviews covered timing, reload, cancellation, keyboard focus and 320px layout. Hosted keyboard activation focused Cancel; cancel/restart cleared stale feedback; success was observed 10,059 ms after restarting and unlocked New episode. No host settings were required for this deliberate mockup shortcut. The captured browser warning/error log was empty. The final view was left paused with Start new check available.

---

# Revision 3 historical deployment

Published 4 December 2026 at 15:06 UTC. Native Sites returned `succeeded`; the hosted page served `app.js?v=20261204.3`. The existing owner-private audience was preserved.

- [Try the prototype](https://beehiiv-podcast-import.evgeny-shigol.chatgpt.site)
- [Source and developer handoff](https://github.com/shigol/beehiiv/tree/main/case/experiments/podcast-import-prototype)
- [Design review](../qa/design-round7.md), [product review](../qa/product-round7.md), [QA](../qa/qa-v3.md), [change rationale](../qa/polish-v3.md)
- [Published search](../qa/screenshots/revision-3/hosted-search.png), [Libsyn deletion](../qa/screenshots/revision-3/hosted-delete-libsyn.png), [neutral no-results state](../qa/screenshots/revision-3/hosted-no-results.png)

| Provenance | Value |
| --- | --- |
| GitHub implementation commit | `d3f609b17d68e2c1e87366df03847fb7433812b6` |
| Sites project | `appgprj_6b12bc9b904c81919690a830e2f7eedc` |
| Sites source commit | `65c44ce212ce14e592a61517435380530a592da3` |
| Deployment | `appgdep_6b12d6cf4b3c8191b80fe98dddc4d61d` |
| Archive | `/tmp/beehiiv-podcast-import-v3.tar.gz` |

Hosted smoke verified both official host assets loaded, automatic search, Libsyn selection, ad tooltip keyboard handling, No ads selection, review, a 48-episode import, Cancel check, paused reload, Check again, normal waiting, exact-target verification and publishing unlock with focus on main content. Delete cancellation preserved the show; confirmed deletion followed by reload returned to an empty Find state. A no-results search used neutral recovery; the final view was left with both matching shows ready to select. The captured warning/error log was empty.

The local design and QA passes covered the actual reported 320/761/780/900px collisions and keyboard/touch paths. The 25-scenario live pass preceded these repairs; focused regressions cover the changed build. These receipts do not claim every possible device or failure is proven bug-free. The design and PM reviews are independent AI perspectives, not beehiiv employee endorsements. All import, redirect and deletion actions remain browser-only simulations.

---

# Revision 2 historical deployment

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
