# Review round 1 (4 December 2026)

AI reviewers, not beehiiv staff. Each reviewer worked from the code and a live browser, without the builder's notes.

## Who looked

| Reviewer | Lens | Findings |
|---|---|---|
| Design committee, fidelity | Match to the live beehiiv app (captures of 4 December) and pixel craft | 23 |
| Design committee, UX | PRD match, every word, keyboard and screen reader | 25 |
| QA | Every case by real clicks, at 1440 by 900 and on an iPhone 13 | About 115 checks a device, 7 failures |

## What changed because of it

- Shell: the sidebar no longer squashes its search and New button. Tabs now match the live app (Episodes, Analytics, Monetization with "New"), below the move card. Distribution is gone because the PRD moves the apps onto the page.
- Look: selections are pink, as the component library says. Input and radio borders reach 3 to 1 contrast. Badges, the dialog footer and the Back button match the live wizard. The dialog sits at a fixed height, so it stops jumping as messages appear. The RSS is a read-only field with an attached Copy button, as in the live app.
- Words: "Follow Buzzsprout's instructions". The wrong-address state names the beehiiv RSS. Errors name their question. Host-down offers "Try now" next to "Nothing to do on your side".
- Behaviour: paid-only shows skip the ads question, so step 2 asks one or two questions, as the PRD says. "Open your show" opens an existing show, not a moved one. Large numbers are formatted. Emails keep the numbers they were sent with. The overdue email is sent once. The every-minute check runs after a real import.
- Accessibility: no live region repeats on every progress tick. Focus lands on the show title after the window hides and after the redirect is found. Escape in the search clears it before it closes the window. Tab stays inside the dialog. Inline links are underlined.
- Prototype controls moved to a strip above the app, so they never cover the product.

## Kept on purpose

- Done steps are muted, not struck through as in the live app. A strike-through reads as cancelled.
- "Upgrade to Lite and import" keeps the PRD wording.

## Re-run

QA re-ran its full suite after the fixes: desktop 157 checks pass, phone 158 pass, 1 phone failure caused by a toast covering a button, since fixed. No console errors.
